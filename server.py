#!/usr/bin/env python3
"""Local standalone server for FridgeChef (食谱、营养摄入与食材保鲜助手).

Serves static frontend files from ./public and provides a local API proxy
for OpenAI-compatible LLM recipe generation (supporting OpenAI, DeepSeek,
Gemini OpenAI-compatible endpoints, local Ollama, etc.) plus a built-in
deterministic recipe synthesis fallback when no API key is configured.
"""

from __future__ import annotations

import json
import mimetypes
import os
import random
import urllib.error
import urllib.request
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any, Dict, List, Optional

import sys

BASE_DIR = Path(__file__).resolve().parent
PUBLIC_DIR = BASE_DIR / "public"
DEFAULT_PORT = int(os.environ.get("PORT", "8799"))


def _safe_json_extract(text: str) -> Optional[Dict[str, Any]]:
    """Extract a JSON object from an LLM response string."""
    cleaned = text.strip()
    if cleaned.startswith("```"):
        lines = cleaned.splitlines()
        if lines and lines[0].startswith("```"):
            lines = lines[1:]
        if lines and lines[-1].strip().startswith("```"):
            lines = lines[:-1]
        cleaned = "\n".join(lines).strip()

    try:
        parsed = json.loads(cleaned)
        if isinstance(parsed, dict):
            return parsed
    except json.JSONDecodeError:
        pass

    start = cleaned.find("{")
    end = cleaned.rfind("}")
    if start != -1 and end > start:
        try:
            parsed = json.loads(cleaned[start : end + 1])
            if isinstance(parsed, dict):
                return parsed
        except json.JSONDecodeError:
            return None
    return None


def _synthesize_fallback_recipe(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Deterministic culinary synthesis when no external LLM key is configured."""
    lang = payload.get("lang") if payload.get("lang") in ("en", "zh", "fr") else "en"
    ingredients: List[Dict[str, Any]] = payload.get("ingredients") or []
    cuisine = payload.get("cuisinePreference") or "不限"
    temp_pref = payload.get("tempPreference") or "不限"
    meal_type = payload.get("mealType") or "午餐"
    target = payload.get("nutritionTarget") or {}

    proteins = [i for i in ingredients if i.get("category") == "protein"]
    vegs = [i for i in ingredients if i.get("category") == "vegetable"]
    staples = [i for i in ingredients if i.get("category") == "staple"]
    fruits = [i for i in ingredients if i.get("category") == "fruit"]
    dairies = [i for i in ingredients if i.get("category") == "dairy"]

    chosen_cuisine = (
        random.choice(["中餐", "法餐", "美式快餐", "意餐", "日韩"])
        if cuisine == "不限"
        else cuisine
    )
    chosen_temp = (
        ("冷盘" if (not proteins and vegs) else "热菜")
        if temp_pref == "不限"
        else temp_pref
    )

    p_item = proteins[0] if proteins else None
    v_items = vegs[:2]
    s_item = staples[0] if staples else None
    f_item = fruits[0] if fruits else None
    d_item = dairies[0] if dairies else None

    main_parts = [x["name"] for x in [p_item, *v_items, s_item] if x]
    if not main_parts:
        main_parts = (
            ["Seasonal Greens", "Pantry Eggs"]
            if lang == "en"
            else (["Légumes de saison", "Œufs"] if lang == "fr" else ["时蔬", "常备蛋奶"])
        )

    all_cuisine_names = {
        "en": {"中餐": "Chinese", "法餐": "French", "美式快餐": "American", "意餐": "Italian", "日韩": "Japanese-Korean", "东南亚": "Southeast Asian"},
        "fr": {"中餐": "Chinois", "法餐": "Français", "美式快餐": "Américain", "意餐": "Italien", "日韩": "Japonais-Coréen", "东南亚": "Asiatique"},
        "zh": {"中餐": "中餐", "法餐": "法餐", "美式快餐": "美式快餐", "意餐": "意餐", "日韩": "日韩", "东南亚": "东南亚"},
    }
    all_temp_names = {
        "en": {"热菜": "Hot Stir/Sear", "冷盘": "Chilled Salad", "汤羹": "Warm Soup", "主食": "Main Bowl"},
        "fr": {"热菜": "Poêlé chaud", "冷盘": "Salade fraîche", "汤羹": "Velouté chaud", "主食": "Bol complet"},
        "zh": {"热菜": "快炒热菜", "冷盘": "爽口冷盘", "汤羹": "暖胃汤羹", "主食": "营养主食"},
    }

    meat_g = int(target.get("proteinG") or 120)
    veg_g = int(target.get("vegG") or 180)
    staple_g = int(target.get("stapleG") or 150)
    fruit_g = int(target.get("fruitG") or 80)
    kcal = int(target.get("calories") or 550)

    recipe_ingredients = []
    if p_item:
        recipe_ingredients.append({"id": p_item.get("id"), "name": p_item["name"], "amountG": meat_g, "displayAmount": f"{meat_g}g"})
    for v in v_items:
        portion = max(60, veg_g // max(1, len(v_items)))
        recipe_ingredients.append({"id": v.get("id"), "name": v["name"], "amountG": portion, "displayAmount": f"{portion}g"})
    if s_item:
        recipe_ingredients.append({"id": s_item.get("id"), "name": s_item["name"], "amountG": staple_g, "displayAmount": f"{staple_g}g"})
    if d_item:
        recipe_ingredients.append({"id": d_item.get("id"), "name": d_item["name"], "amountG": 30, "displayAmount": "30g"})
    if f_item:
        recipe_ingredients.append({"id": f_item.get("id"), "name": f_item["name"], "amountG": fruit_g, "displayAmount": f"{fruit_g}g"})
    seasoning_label = (
        "Pantry Seasonings (oil, salt, pepper, soy sauce)"
        if lang == "en"
        else ("Assaisonnements de base (huile, sel, poivre, soja)" if lang == "fr" else "基础调味（盐/黑胡椒/生抽/食用油）")
    )
    recipe_ingredients.append({"id": "salt_pepper", "name": seasoning_label, "amountG": 10, "displayAmount": "to taste" if lang == "en" else ("selon goût" if lang == "fr" else "适量"), "optional": True})

    def _build_copy(target_lang: str) -> Dict[str, Any]:
        c_lbl = all_cuisine_names.get(target_lang, all_cuisine_names["en"]).get(chosen_cuisine, chosen_cuisine)
        t_lbl = all_temp_names.get(target_lang, all_temp_names["en"]).get(chosen_temp, chosen_temp)

        def _item_name(item: Dict[str, Any]) -> str:
            names = item.get("names") or {}
            return names.get(target_lang) or item.get("name") or ""

        parts = [_item_name(x) for x in [p_item, *v_items, s_item] if x]
        if not parts:
            parts = (
                ["Seasonal Greens", "Pantry Eggs"]
                if target_lang == "en"
                else (["Légumes de saison", "Œufs"] if target_lang == "fr" else ["时蔬", "常备蛋奶"])
            )
        core_join = " & ".join(parts[:2]) if target_lang in ("en", "fr") else "".join(parts[:2])
        fruit_name = _item_name(f_item) if f_item else ""

        if target_lang == "en":
            cook_step = (
                "Blanch or chill vegetables crisp, toss with herbs, olive oil/vinegar, and sliced protein."
                if chosen_temp == "冷盘"
                else "Heat a lightly oiled skillet, sear protein first until golden, then stir-fry or simmer vegetables until tender-crisp."
            )
            return {
                "title": f"AI Chef · {c_lbl} {t_lbl}: {core_join}",
                "desc": f"Custom {c_lbl} recipe tailored from your fridge ({', '.join(parts)}) to match your meal gram targets.",
                "steps": [
                    f"Prep ingredients: wash and cut {', '.join(parts)} into bite-sized pieces (prioritizing older fridge items).",
                    f"Portion accurately: measure ~{meat_g}g protein and ~{veg_g}g vegetables to match your target.",
                    cook_step,
                    f"Complete the plate: serve with ~{staple_g}g staple carbs" + (f" and enjoy {fruit_g}g {fruit_name}." if f_item else f" plus ~{fruit_g}g fresh fruit."),
                ],
                "advice": f"Portioned to your meal goal: ~{meat_g}g protein, ~{veg_g}g vegetables, ~{staple_g}g staples.",
            }
        if target_lang == "fr":
            cook_step = (
                "Blanchissez ou rafraîchissez les légumes puis assaisonnez avec huile d’olive/vinaigre et protéines."
                if chosen_temp == "冷盘"
                else "Saisissez d’abord les protéines dans une poêle légèrement huilée, puis ajoutez les légumes et assaisonnez."
            )
            return {
                "title": f"Chef IA · {c_lbl} ({t_lbl}) : {core_join}",
                "desc": f"Recette {c_lbl} sur mesure à partir de votre frigo ({', '.join(parts)}) et de vos objectifs.",
                "steps": [
                    f"Préparation : lavez et coupez {', '.join(parts)} (utilisez d’abord les produits les plus anciens).",
                    f"Dosage précis : prévoyez ~{meat_g}g de protéines et ~{veg_g}g de légumes.",
                    cook_step,
                    f"Accompagnement : servez avec ~{staple_g}g de féculents" + (f" et {fruit_g}g de {fruit_name}." if f_item else f" et ~{fruit_g}g de fruit frais."),
                ],
                "advice": f"Calibré sur votre repas : ~{meat_g}g protéines, ~{veg_g}g légumes, ~{staple_g}g féculents.",
            }
        cook_step = (
            "食材焯水过凉沥干，淋入蒜末、生抽、香醋或橄榄油柠檬汁拌匀即可。"
            if chosen_temp == "冷盘"
            else "热锅少油先将蛋白主料煎炒至金黄断生，再合入蔬菜翻炒调味出锅。"
        )
        return {
            "title": f"AI主厨定制·{c_lbl}{t_lbl}{core_join}",
            "desc": f"基于你冰箱现有的 {'、'.join(parts)}，结合你设定的单顿营养目标生成的{chosen_cuisine}{chosen_temp}方案。",
            "steps": [
                f"准备食材：将{'、'.join(parts)}洗净切配成适口大小（优先消耗先入库食材）。",
                f"控制分量：按当前目标准备约 {meat_g}g 蛋白类与 {veg_g}g 蔬菜。",
                cook_step,
                f"主食与水果搭配：主食控制在约 {staple_g}g，" + (f"餐后搭配 {fruit_g}g {fruit_name}。" if f_item else f"建议补充约 {fruit_g}g 应季水果。"),
            ],
            "advice": f"已按你当前「{meal_type}」的推荐摄入量自动配比：肉蛋约 {meat_g}g、蔬菜约 {veg_g}g、主食约 {staple_g}g。",
        }

    i18n = {
        "en": _build_copy("en"),
        "zh": _build_copy("zh"),
        "fr": _build_copy("fr"),
    }
    active = i18n[lang]
    diff = "Easy" if lang == "en" else ("Facile" if lang == "fr" else "简单")

    return {
        "id": f"ai-local-{random.randint(10000, 99999)}",
        "title": active["title"],
        "cuisine": chosen_cuisine,
        "tempType": chosen_temp,
        "mealTypes": [meal_type],
        "prepMinutes": 15 if chosen_temp == "冷盘" else 20,
        "difficulty": diff,
        "description": active["desc"],
        "ingredients": recipe_ingredients,
        "nutritionPerServing": {
            "calories": kcal,
            "proteinG": meat_g if p_item else 40,
            "vegG": veg_g if v_items else 80,
            "fruitG": fruit_g if f_item else 0,
            "stapleG": staple_g if s_item else 0,
        },
        "steps": active["steps"],
        "portionAdvice": active["advice"],
        "i18n": i18n,
    }


def _call_openai_compatible(
    base_url: str,
    api_key: str,
    model: str,
    messages: List[Dict[str, str]],
    timeout: int = 45,
) -> Dict[str, Any]:
    """Call an OpenAI-compatible /chat/completions endpoint via stdlib urllib."""
    clean_base = base_url.rstrip("/")
    if not clean_base.endswith("/chat/completions"):
        endpoint = f"{clean_base}/chat/completions"
    else:
        endpoint = clean_base

    body = json.dumps(
        {
            "model": model,
            "messages": messages,
            "temperature": 0.7,
        }
    ).encode("utf-8")

    headers = {"Content-Type": "application/json"}
    if api_key:
        headers["Authorization"] = f"Bearer {api_key}"

    req = urllib.request.Request(endpoint, data=body, headers=headers, method="POST")
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        raw = resp.read().decode("utf-8")
        return json.loads(raw)


class FridgeChefHandler(BaseHTTPRequestHandler):
    """HTTP handler serving static files and local AI endpoints."""

    def log_message(self, format: str, *args: Any) -> None:
        # Keep server output concise
        print(f"[FridgeChef] {self.address_string()} - {format % args}")

    def _send_json(self, status: int, data: Any) -> None:
        payload = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(payload)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(payload)

    def _read_json_body(self) -> Dict[str, Any]:
        length = int(self.headers.get("Content-Length", "0"))
        if length <= 0:
            return {}
        raw = self.rfile.read(length).decode("utf-8")
        return json.loads(raw)

    def do_GET(self) -> None:
        path = self.path.split("?", 1)[0]
        if path == "/api/health":
            self._send_json(HTTPStatus.OK, {"status": "ok", "service": "FridgeChef"})
            return

        if path == "/":
            path = "/index.html"

        rel = path.lstrip("/")
        target = (PUBLIC_DIR / rel).resolve()
        if not str(target).startswith(str(PUBLIC_DIR.resolve())) or not target.is_file():
            target = PUBLIC_DIR / "index.html"

        mime, _ = mimetypes.guess_type(str(target))
        if not mime:
            mime = "application/octet-stream"
        if mime.startswith("text/") or mime in ("application/javascript", "application/json"):
            mime = f"{mime}; charset=utf-8"

        data = target.read_bytes()
        self.send_response(HTTPStatus.OK)
        self.send_header("Content-Type", mime)
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self) -> None:
        path = self.path.split("?", 1)[0]
        try:
            payload = self._read_json_body()
        except Exception as exc:
            self._send_json(HTTPStatus.BAD_REQUEST, {"error": f"无效的 JSON 请求: {exc}"})
            return

        if path == "/api/ai/test":
            self._handle_ai_test(payload)
            return
        if path == "/api/ai/generate-recipe":
            self._handle_generate_recipe(payload)
            return

        self._send_json(HTTPStatus.NOT_FOUND, {"error": "API 路径不存在"})

    def _handle_ai_test(self, payload: Dict[str, Any]) -> None:
        ai_cfg = payload.get("aiConfig") or {}
        base_url = (ai_cfg.get("baseUrl") or "").strip()
        api_key = (ai_cfg.get("apiKey") or os.environ.get("OPENAI_API_KEY") or "").strip()
        model = (ai_cfg.get("model") or "gpt-4o-mini").strip()

        if not base_url:
            self._send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "error": "请填写 API Base URL"})
            return
        is_local_ollama = "localhost" in base_url or "127.0.0.1" in base_url
        if not api_key and not is_local_ollama:
            self._send_json(HTTPStatus.BAD_REQUEST, {"ok": False, "error": "请填写 API Key（本地 Ollama 除外）"})
            return

        try:
            res = _call_openai_compatible(
                base_url,
                api_key,
                model,
                [{"role": "user", "content": "请回复 OK"}],
                timeout=15,
            )
            content = res.get("choices", [{}])[0].get("message", {}).get("content", "")
            self._send_json(HTTPStatus.OK, {"ok": True, "reply": content, "model": model})
        except urllib.error.HTTPError as exc:
            err_body = exc.read().decode("utf-8", errors="ignore")
            self._send_json(
                HTTPStatus.BAD_GATEWAY,
                {"ok": False, "error": f"HTTP {exc.code}: {err_body[:240]}"},
            )
        except Exception as exc:
            self._send_json(HTTPStatus.BAD_GATEWAY, {"ok": False, "error": str(exc)})

    def _handle_generate_recipe(self, payload: Dict[str, Any]) -> None:
        ai_cfg = payload.get("aiConfig") or {}
        use_llm = bool(ai_cfg.get("enabled"))
        base_url = (ai_cfg.get("baseUrl") or "").strip()
        api_key = (ai_cfg.get("apiKey") or os.environ.get("OPENAI_API_KEY") or "").strip()
        model = (ai_cfg.get("model") or "gpt-4o-mini").strip()

        is_local_ollama = "localhost" in base_url or "127.0.0.1" in base_url
        can_call_llm = use_llm and bool(base_url) and (bool(api_key) or is_local_ollama)

        if not can_call_llm:
            recipe = _synthesize_fallback_recipe(payload)
            self._send_json(
                HTTPStatus.OK,
                {
                    "source": "local-fallback",
                    "note": "当前未配置外部大模型 API Key，已使用内置本地智能配菜引擎生成方案；在设置中填入 API Key 或连接本地 Ollama 即可启用大模型实时创作。",
                    "recipe": recipe,
                },
            )
            return

        ingredients = payload.get("ingredients") or []
        ing_summary = "、".join(
            f"{i.get('name')}({i.get('storage', '冷藏')})" for i in ingredients
        ) or "常见基础食材"
        cuisine = payload.get("cuisinePreference") or "不限"
        temp_pref = payload.get("tempPreference") or "不限"
        meal_type = payload.get("mealType") or "午餐"
        extra_note = (payload.get("extraPrompt") or "").strip()
        target = payload.get("nutritionTarget") or {}

        lang = payload.get("lang") if payload.get("lang") in ("en", "zh", "fr") else "en"
        lang_instruction = {
            "en": "Output all text fields (title, description, ingredients.name, displayAmount, steps, portionAdvice, difficulty) strictly in natural English.",
            "fr": "Output all text fields (title, description, ingredients.name, displayAmount, steps, portionAdvice, difficulty) strictly in natural French.",
            "zh": "Output all text fields (title, description, ingredients.name, displayAmount, steps, portionAdvice, difficulty) strictly in Simplified Chinese.",
        }[lang]
        system_prompt = (
            "You are a registered dietitian and world-cuisine chef (Chinese, French, Italian, Japanese/Korean, American fast food; hot and cold dishes). "
            f"{lang_instruction} Return strictly valid JSON only, with no extra prose."
        )
        user_prompt = f"""请根据用户家里现有的食材和个人本顿营养目标，设计 1 道可直接下厨的美味菜谱。

用户现有食材：{ing_summary}
偏好菜系：{cuisine}
偏好冷热类型：{temp_pref}
当前餐次：{meal_type}
用户本顿建议摄入目标：热量约 {target.get('calories', 550)} kcal，肉蛋蛋白约 {target.get('proteinG', 120)}g，蔬菜约 {target.get('vegG', 180)}g，水果约 {target.get('fruitG', 80)}g，主食约 {target.get('stapleG', 150)}g。
用户额外要求：{extra_note or '无'}

请严格按以下 JSON 结构返回：
{{
  "title": "菜谱名称",
  "cuisine": "中餐|法餐|美式快餐|意餐|日韩|东南亚",
  "tempType": "热菜|冷盘|汤羹|主食",
  "prepMinutes": 20,
  "difficulty": "简单|中等|进阶",
  "description": "一句话亮点介绍",
  "ingredients": [
    {{"name": "食材名", "amountG": 150, "displayAmount": "150g"}}
  ],
  "nutritionPerServing": {{
    "calories": 520,
    "proteinG": 120,
    "vegG": 180,
    "fruitG": 0,
    "stapleG": 140
  }},
  "steps": ["步骤1", "步骤2", "步骤3"],
  "portionAdvice": "结合用户目标克数的份量建议"
}}"""

        try:
            res = _call_openai_compatible(
                base_url,
                api_key,
                model,
                [
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt},
                ],
            )
            content = res.get("choices", [{}])[0].get("message", {}).get("content", "")
            parsed = _safe_json_extract(content)
            if not parsed or "title" not in parsed or "steps" not in parsed:
                raise ValueError("大模型返回内容未包含合法菜谱 JSON")

            parsed.setdefault("id", f"ai-llm-{random.randint(10000, 99999)}")
            parsed.setdefault("mealTypes", [meal_type])
            self._send_json(
                HTTPStatus.OK,
                {
                    "source": "llm",
                    "model": model,
                    "recipe": parsed,
                },
            )
        except Exception as exc:
            # Fallback clearly reports LLM error while still giving a usable fallback
            fallback = _synthesize_fallback_recipe(payload)
            self._send_json(
                HTTPStatus.OK,
                {
                    "source": "local-fallback",
                    "llmError": str(exc),
                    "note": f"外部 AI 接口调用失败（{exc}），已自动回退至本地智能配菜引擎。",
                    "recipe": fallback,
                },
            )


def run_server(port: int = DEFAULT_PORT, host: Optional[str] = None) -> None:
    bind_host = host or os.environ.get("HOST") or ("0.0.0.0" if os.environ.get("PORT") else "127.0.0.1")
    server = ThreadingHTTPServer((bind_host, port), FridgeChefHandler)
    print(f"FridgeChef running at http://{bind_host}:{port}")
    server.serve_forever()


if __name__ == "__main__":
    cli_port = int(sys.argv[1]) if len(sys.argv) > 1 and sys.argv[1].isdigit() else DEFAULT_PORT
    run_server(cli_port)

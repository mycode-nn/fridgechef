import io
import json
import re
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

import server  # noqa: E402


class _InMemorySocket:
    """Minimal socket-like wrapper so BaseHTTPRequestHandler runs in-memory without TCP sockets."""

    def __init__(self, raw_request: bytes):
        self._rfile = io.BytesIO(raw_request)
        self._wfile = io.BytesIO()

    def makefile(self, mode: str, *args, **kwargs):
        return self._rfile if "r" in mode else self._wfile

    def sendall(self, data: bytes):
        self._wfile.write(data)

    def raw_response(self) -> bytes:
        return self._wfile.getvalue()


def _dispatch_http(method: str, path: str, body=None):
    payload = b""
    headers = f"{method} {path} HTTP/1.1\r\nHost: localhost\r\n"
    if body is not None:
        payload = body if isinstance(body, bytes) else json.dumps(body).encode("utf-8")
        headers += f"Content-Type: application/json\r\nContent-Length: {len(payload)}\r\n"
    raw_req = (headers + "\r\n").encode("utf-8") + payload

    sock = _InMemorySocket(raw_req)
    # Suppress BaseHTTPRequestHandler stderr/stdout logging during tests
    handler = server.FridgeChefHandler.__new__(server.FridgeChefHandler)
    handler.rfile = sock.makefile("rb")
    handler.wfile = sock.makefile("wb")
    handler.request = sock
    handler.client_address = ("127.0.0.1", 0)
    handler.server = None
    handler.log_message = lambda *args, **kwargs: None
    handler.setup()
    try:
        handler.handle()
    finally:
        handler.finish()

    raw_resp = sock.raw_response()
    head, _, resp_body = raw_resp.partition(b"\r\n\r\n")
    head_lines = head.decode("utf-8").split("\r\n")
    status_code = int(head_lines[0].split(" ")[1])
    resp_headers = {}
    for line in head_lines[1:]:
        if ":" in line:
            k, v = line.split(":", 1)
            resp_headers[k.strip().lower()] = v.strip()
    return status_code, resp_headers.get("content-type", ""), resp_body.decode("utf-8")


class TestFridgeChefDataAndServer(unittest.TestCase):
    def test_all_recipe_ingredient_ids_exist_in_ingredients_catalog(self):
        ing_src = (ROOT / "public" / "data" / "ingredients.js").read_text("utf-8")
        rec_src = (ROOT / "public" / "data" / "recipes.js").read_text("utf-8")

        ing_ids = set(re.findall(r"id:\s*'([a-z0-9_]+)'", ing_src))
        ref_ids = set(re.findall(r"\{\s*id:\s*'([a-z0-9_]+)',\s*amountG:", rec_src))

        self.assertGreater(len(ing_ids), 35)
        self.assertGreater(len(ref_ids), 25)
        missing = ref_ids - ing_ids
        self.assertEqual(missing, set(), f"Missing ingredient IDs in catalog: {missing}")

    def test_trilingual_translations_coverage(self):
        ing_src = (ROOT / "public" / "data" / "ingredients.js").read_text("utf-8")
        rec_src = (ROOT / "public" / "data" / "recipes.js").read_text("utf-8")
        tr_src = (ROOT / "public" / "data" / "translations.js").read_text("utf-8")

        ing_ids = set(re.findall(r"id:\s*'([a-z0-9_]+)',\s*\n\s*name:", ing_src))
        rec_ids = set(re.findall(r"id:\s*'([a-z0-9_]+)',\s*\n\s*title:", rec_src))

        for iid in ing_ids:
            self.assertIn(f"  {iid}:", tr_src, f"Missing ingredient translation for {iid}")
        for rid in rec_ids:
            self.assertIn(f"  {rid}:", tr_src, f"Missing recipe translation for {rid}")

    def test_safe_json_extract(self):
        raw = '```json\n{"title": "Test", "steps": ["a"]}\n```'
        parsed = server._safe_json_extract(raw)
        self.assertEqual(parsed["title"], "Test")

        noisy = 'Here is the recipe: {"title": "Pasta", "steps": ["Boil"]} enjoy!'
        parsed2 = server._safe_json_extract(noisy)
        self.assertEqual(parsed2["title"], "Pasta")
        self.assertIsNone(server._safe_json_extract("not json at all"))

    def test_http_health_and_static_index(self):
        status, ctype, raw = _dispatch_http("GET", "/api/health")
        self.assertEqual(status, 200)
        self.assertIn("application/json", ctype)
        self.assertEqual(json.loads(raw)["status"], "ok")

        status_html, ctype_html, html = _dispatch_http("GET", "/")
        self.assertEqual(status_html, 200)
        self.assertIn("text/html", ctype_html)
        self.assertIn("FridgeChef", html)

    def test_http_generate_recipe_trilingual_fallback(self):
        for lang, expected_prefix in [("en", "AI Chef"), ("fr", "Chef IA"), ("zh", "AI主厨定制")]:
            status, _, raw = _dispatch_http(
                "POST",
                "/api/ai/generate-recipe",
                {
                    "lang": lang,
                    "ingredients": [
                        {"id": "chicken_breast", "name": "Chicken Breast", "category": "protein"},
                        {"id": "broccoli", "name": "Broccoli", "category": "vegetable"},
                        {"id": "rice", "name": "Rice", "category": "staple"},
                    ],
                    "cuisinePreference": "法餐",
                    "tempPreference": "热菜",
                    "mealType": "Lunch",
                    "nutritionTarget": {"calories": 600, "proteinG": 140, "vegG": 200, "fruitG": 90, "stapleG": 160},
                },
            )
            self.assertEqual(status, 200)
            data = json.loads(raw)
            self.assertEqual(data["source"], "local-fallback")
            self.assertIn(expected_prefix, data["recipe"]["title"])
            self.assertEqual(data["recipe"]["ingredients"][0]["id"], "chicken_breast")

    def test_http_error_handling(self):
        status_404, _, _ = _dispatch_http("POST", "/api/unknown", {})
        self.assertEqual(status_404, 404)

        status_bad_json, _, _ = _dispatch_http("POST", "/api/ai/generate-recipe", b"{bad json")
        self.assertEqual(status_bad_json, 400)

        status_test, _, raw_test = _dispatch_http("POST", "/api/ai/test", {"aiConfig": {"baseUrl": ""}})
        self.assertEqual(status_test, 400)
        self.assertFalse(json.loads(raw_test)["ok"])


if __name__ == "__main__":
    unittest.main()

# FridgeChef · Smart Recipes, Meal Portions & Food Storage Guide

![CI](https://img.shields.io/badge/tests-Python%20%2B%20JS-245C46)
![Languages](https://img.shields.io/badge/i18n-EN%20%7C%20%E4%B8%AD%E6%96%87%20%7C%20FR-blue)
![Zero Dependencies](https://img.shields.io/badge/dependencies-zero%20external-brightgreen)

**Live guest demo:** https://fridgechef-guest-demo-20261126.pleasantcider16.chatgpt.site/

The public demo opens in English with sample fridge items. Recipe generation uses the built-in local fallback there; connecting an external LLM requires running the Python server.

A local-first, trilingual (**English default**, Simplified Chinese, French) web application that connects **what is in your fridge** with **what you should eat today**, **how many grams of each food group your meal needs**, and **how long ingredients keep in the refrigerator or freezer**.

---

## Key Features

1. **Fridge Inventory & Expiring-First Matching**
   * Search 52+ standardized ingredients by name or alias (e.g., *tomato / cherry tomato / 番茄*), assign **Fridge (0–4°C)** or **Freezer (-18°C)** storage, and track remaining shelf life automatically.
   * Recipes are ranked by ingredient availability (`All Ingredients Ready`, `Missing ≤ 1 item`) with priority boosts for ingredients nearing expiration.

2. **Personalized Per-Meal Portion Calculator**
   * Enter gender, height, weight, age, activity level, diet goal (*Balanced Maintain*, *Gentle Fat Loss*, *Lean Muscle Gain*), and meal (*Breakfast 30%*, *Lunch 40%*, *Dinner 30%*).
   * Computes **BMR** (Mifflin-St Jeor), **TDEE**, meal calorie target, and recommended per-meal gram weights for **Protein (meat/eggs/tofu)**, **Vegetables**, **Fruit**, and **Staple Carbs**, comparing every recipe against your personal target.

3. **Global Hot & Cold Recipe Catalog**
   * 45 curated classic & everyday home-style dishes spanning **Chinese**, **French**, **American Fast Food**, **Italian**, **Japanese & Korean**, and **Southeast Asian** cuisines across hot dishes, cold platters/salads, soups, and main bowls.

4. **Dynamic AI Chef (Live LLM + Built-in Fallback)**
   * Supports any OpenAI-compatible `/v1/chat/completions` API (**OpenAI**, **DeepSeek**, **Gemini OpenAI-compatible**, or local **Ollama**) via the Python proxy (`server.py`) to avoid CORS issues.
   * Works out of the box with zero API keys via a deterministic culinary synthesis fallback (both server-side in Python and client-side in JS for static deployments).

5. **Guest Demo & Local Multi-Profile Accounts**
   * Opens directly into a pre-loaded **Guest Demo** with sample fridge items, plus local family profile creation/switching and JSON export/import.

---

## Architecture

```mermaid
flowchart LR
    UI["Browser SPA (HTML / CSS / ES Modules)"] -->|LocalStorage| Store["Profiles, Fridge, Saved Recipes & Lang (EN/ZH/FR)"]
    UI -->|POST /api/ai/generate-recipe| Proxy["Python Stdlib HTTP Server (server.py)"]
    Proxy -->|API Key / Ollama configured| LLM["OpenAI / DeepSeek / Gemini / Ollama"]
    Proxy -->|No key or offline fallback| Synth["Deterministic Recipe Synthesizer"]
    UI -->|Static hosting fallback| ClientSynth["Client-Side JS Synthesizer"]
```

---

## Nutrition Model

* **BMR (Mifflin-St Jeor)**:
  * Male: $10 \times \text{weight}_{\text{kg}} + 6.25 \times \text{height}_{\text{cm}} - 5 \times \text{age} + 5$
  * Female: $10 \times \text{weight}_{\text{kg}} + 6.25 \times \text{height}_{\text{cm}} - 5 \times \text{age} - 161$
* **TDEE & Goal Adjustment**: Multiplied by activity factor (`1.2`–`1.725`), adjusted by goal offset (`-350`, `0`, `+300` kcal) with minimum safety floors (`1200` kcal female / `1450` kcal male), then split into meal calories and concrete food-group gram targets.

---

## Quick Start (Local)

Requires only **Python 3** (no Node build step or third-party pip packages required):

```bash
git clone <your-repo-url>
cd fridge-chef
python3 server.py
```

Open `http://127.0.0.1:8799` in your browser (or specify a custom port with `python3 server.py 9000`).

---

## Running Tests

```bash
# Python HTTP server, API validation, dataset integrity & translation coverage tests
python3 -m unittest discover -s tests -v

# JavaScript nutrition math, shelf-life & recipe-matching tests (Node.js 18+)
node tests/test_nutrition.mjs
```

---

## One-Click Deployment Options

* **GitHub Pages (Static)**: Publish the `public/` directory (the frontend automatically falls back to client-side recipe synthesis when no `/api` backend is present).
* **Vercel**: Included `vercel.json` serves `public/` directly with zero configuration.
* **Render / Railway (Full Proxy + LLM Support)**: Included `render.yaml` runs `python3 server.py $PORT`.

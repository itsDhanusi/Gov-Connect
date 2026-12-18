import os
import re
from html import escape
from pathlib import Path

from dotenv import load_dotenv
from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS

from tavily_service import search_schemes

BASE_DIR = Path(__file__).resolve().parent
FRONTEND_DIR = BASE_DIR.parent

load_dotenv(BASE_DIR / ".env")

app = Flask(__name__, static_folder=str(FRONTEND_DIR), static_url_path="")
CORS(app)

GREETINGS = {"hi", "hello", "hey", "vanakkam", "hai", "good morning", "good afternoon", "good evening"}


def clean_text(value: str) -> str:
    text = str(value or "")
    text = re.sub(r"</?u\s*>", "", text, flags=re.IGNORECASE)
    text = re.sub(r"[#*_`]+", " ", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text


@app.get("/api/health")
def health():
    return jsonify(
        {
            "status": "ok",
            "tavily_configured": bool(os.getenv("TAVILY_API_KEY", "").strip()),
        }
    )


@app.get("/api/search")
def api_search():
    query = request.args.get("q", "").strip()
    category = request.args.get("category", "all").strip().lower()
    state = request.args.get("state", "all").strip()
    level = request.args.get("level", "all").strip()

    if not query and category == "all":
        return jsonify({"ok": False, "error": "Provide a search query or category.", "results": []}), 400

    result = search_schemes(query=query, category=category, state=state, level=level)
    status_code = 200 if result.get("ok") else 502
    return jsonify(result), status_code


@app.post("/api/chat")
def api_chat():
    body = request.get_json(silent=True) or {}
    query = str(body.get("query", "")).strip()
    lang = "ta" if str(body.get("lang", "en")).strip().lower() == "ta" else "en"

    if not query:
        return jsonify({"ok": False, "error": "Question is required."}), 400

    normalized = query.lower().strip("!.?")
    if normalized in GREETINGS or len(normalized) <= 2:
        msg = (
            "வணக்கம்! மாணவர்கள், விவசாயிகள், பெண்கள் அல்லது முதியோர் ஓய்வூதியத் திட்டங்களைப் பற்றி கேளுங்கள்."
            if lang == "ta"
            else "Hello! Ask about Central or State Government schemes such as PM-KISAN, Pudhumai Penn, scholarships, or pensions."
        )
        return jsonify(
            {
                "ok": True,
                "greeting": True,
                "reply": msg,
                "reply_html": f"<p>{escape(msg)}</p>",
                "items": [],
                "sources": [],
            }
        ), 200

    search_data = search_schemes(query=query, max_results=3)
    results = search_data.get("results", [])

    if not search_data.get("ok") or not results:
        fallback = (
            "அதிகாரப்பூர்வ இணையதளத்தில் நேரடி முடிவு கிடைக்கவில்லை. மீண்டும் முயற்சிக்கவும்."
            if lang == "ta"
            else "Could not fetch official results right now. Please try again."
        )
        return jsonify(
            {
                "ok": False,
                "greeting": False,
                "reply": fallback,
                "reply_html": f"<p>{escape(fallback)}</p>",
                "items": [],
                "sources": [],
            }
        ), 200

    items = []
    sources = []
    table_rows = []
    bullet_items = []

    col_scheme = "திட்டம்" if lang == "ta" else "Scheme"
    col_level = "பிரிவு" if lang == "ta" else "Level"
    col_link = "இணைப்பு" if lang == "ta" else "Source"
    heading = "பொருத்தமான திட்ட விவரங்கள் (வழிகாட்டுதல் மட்டும்)" if lang == "ta" else "Scheme Summary (Guidance Only)"
    note = (
        "இறுதி தகுதியை சம்பந்தப்பட்ட அரசுத் துறை உறுதி செய்யும்."
        if lang == "ta"
        else "Final eligibility is verified by the relevant government department."
    )

    for item in results:
        title_clean = clean_text(item.get("name", "Government Scheme"))
        level_clean = clean_text(item.get("level", "Central"))
        desc_clean = clean_text(item.get("desc", ""))[:190]
        url = item.get("link", "")

        items.append({"name": title_clean, "level": level_clean, "desc": desc_clean, "link": url})
        sources.append({"title": title_clean, "url": url})

        t_esc = escape(title_clean)
        l_esc = escape(level_clean)
        d_esc = escape(desc_clean)
        u_esc = escape(url)

        table_rows.append(
            f"<tr><td><strong>{t_esc}</strong></td><td>{l_esc}</td>"
            f"<td><a href='{u_esc}' target='_blank' rel='noopener noreferrer'>{escape(col_link)}</a></td></tr>"
        )
        bullet_items.append(f"<li><strong>{t_esc}:</strong> {d_esc}...</li>")

    reply_html = (
        f"<div class='chat-summary'>"
        f"<div class='chat-title'>{escape(heading)}</div>"
        f"<table class='chat-table'><thead><tr><th>{escape(col_scheme)}</th><th>{escape(col_level)}</th><th>{escape(col_link)}</th></tr></thead>"
        f"<tbody>{''.join(table_rows)}</tbody></table>"
        f"<ul class='chat-points'>{''.join(bullet_items)}</ul>"
        f"<small style='color:#475569;'>{escape(note)}</small>"
        f"</div>"
    )

    return jsonify(
        {
            "ok": True,
            "greeting": False,
            "reply": items[0]["desc"],
            "reply_html": reply_html,
            "items": items,
            "sources": sources,
        }
    ), 200


@app.get("/")
def serve_index():
    return send_from_directory(FRONTEND_DIR, "index.html")


@app.get("/<path:filename>")
def serve_frontend_files(filename: str):
    file_path = FRONTEND_DIR / filename
    if file_path.exists() and file_path.is_file():
        return send_from_directory(FRONTEND_DIR, filename)
    return jsonify({"error": "Not found"}), 404


if __name__ == "__main__":
    port = int(os.getenv("PORT", "5000"))
    app.run(host="127.0.0.1", port=port, debug=True)
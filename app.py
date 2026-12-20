"""Web Studio – Invoice Generator (Flask backend).

The backend keeps the running invoice number (#0001, #0002, ...) in
data/counter.json and serves the compiled TypeScript (React + Vite) UI.
"""
import json
import os
import threading
from pathlib import Path

from flask import Flask, jsonify, request, send_from_directory

BASE_DIR = Path(__file__).resolve().parent
COUNTER_FILE = BASE_DIR / "data" / "counter.json"
FRONTEND_DIST = BASE_DIR / "frontend" / "dist"
_lock = threading.Lock()

# ---- Edit your business / bank details here --------------------------------
BUSINESS = {
    "name": "WEB STUDIO",
    "tagline": "GRAPHIC DESIGN & PRINTING",
    "currency": "LKR",
    "bank": {
        "method": "BANK TRANSFER",
        "bank_name": "Hatton National Bank (HNB)",
        "branch": "Bandaragama",
        "account_name": "Sandaruwan I D D",
        "account_number": "201020122006",
    },
}
# -----------------------------------------------------------------------------

app = Flask(__name__, static_folder=str(BASE_DIR / "static"))


def _read_next() -> int:
    try:
        return max(1, int(json.loads(COUNTER_FILE.read_text())["next"]))
    except (FileNotFoundError, KeyError, ValueError, json.JSONDecodeError):
        return 1


def _write_next(n: int) -> None:
    COUNTER_FILE.parent.mkdir(parents=True, exist_ok=True)
    tmp = COUNTER_FILE.with_suffix(".tmp")
    tmp.write_text(json.dumps({"next": n}))
    tmp.replace(COUNTER_FILE)


def _fmt(n: int) -> str:
    return f"{n:04d}"


@app.get("/")
def index():
    return send_from_directory(FRONTEND_DIST, "index.html")


@app.get("/<path:path>")
def frontend_files(path: str):
    target = FRONTEND_DIST / path
    if target.is_file():
        return send_from_directory(FRONTEND_DIST, path)
    return send_from_directory(FRONTEND_DIST, "index.html")


@app.get("/api/config")
def get_config():
    return jsonify(BUSINESS)


@app.get("/api/next-number")
def next_number():
    with _lock:
        return jsonify(number=_fmt(_read_next()))


@app.post("/api/issue-number")
def issue_number():
    """Reserve the current number for a download and move the counter forward."""
    with _lock:
        n = _read_next()
        _write_next(n + 1)
        return jsonify(number=_fmt(n), next=_fmt(n + 1))


@app.post("/api/revert-number")
def revert_number():
    """Give a number back if the PDF could not be created (only if nobody issued a newer one)."""
    data = request.get_json(silent=True) or {}
    try:
        n = int(data.get("number", ""))
    except (TypeError, ValueError):
        return jsonify(error="invalid number"), 400
    with _lock:
        if _read_next() == n + 1:
            _write_next(n)
        return jsonify(number=_fmt(_read_next()))


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5001))
    debug = os.environ.get("FLASK_DEBUG", "false").lower() == "true"
    app.run(host="0.0.0.0", port=port, debug=debug)

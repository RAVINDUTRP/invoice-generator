# Web Studio – Invoice Generator

TypeScript (React + Vite + Tailwind CSS) frontend + Python (Flask) backend. Fill the form, see the live A5 preview (with mobile Form/Preview tabs), and download the A5 PDF.

## Prerequisites
- Python 3.10+
- Node.js 18+ (with `npm`)

## Setup & Run

### 1. Build the TypeScript frontend
```bash
cd frontend
npm install
npm run build
cd ..
```

### 2. Start the Python (Flask) backend
```bash
python3 -m venv .venv
source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
flask --app app run --host 0.0.0.0 --port 5001 --debug
```
Then open **http://127.0.0.1:5001** (or `http://<your-PC-IP>:5001` from a phone on the same Wi-Fi).

> Note: Port `5001` is used because macOS AirPlay Receiver often occupies port `5000`.

### Development Mode (Hot Reload)
Run the Python backend on port `5001` and the Vite TypeScript dev server in a second terminal:
```bash
cd frontend
npm run dev
```
Open **http://localhost:5173** (API requests to `/api` and `/static` are proxied to Flask on port `5001`).

## Notes
- Invoice number is stored in `data/counter.json` and increases on every download (`#0001`, `#0002`, ...).
- Bank details, business name, and currency are configured in `BUSINESS` at the top of `app.py` and served via `/api/config`.
- Max 8 item rows per invoice (fits one A5 page).

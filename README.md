# Web Studio – Invoice Generator

Flask + Tailwind CSS. Fill the form, see the live A5 preview, download the PDF.

## Run in VS Code
1. Open this folder in VS Code (File > Open Folder).
2. Open a terminal (Ctrl + `) and run:

```bash
python -m venv .venv
# Windows:  .venv\Scripts\activate        Mac/Linux:  source .venv/bin/activate
pip install -r requirements.txt
python app.py
```
3. Open http://127.0.0.1:5000

Phone test: same Wi-Fi, open `http://<your-PC-IP>:5000`.

## Notes
- Invoice number is stored in `data/counter.json` and increases on every download (#0001, #0002 ...). To restart or change the start number, edit `"next"` in that file.
- Bank details, business name, currency: edit `BUSINESS` at the top of `app.py`.
- Invoice look (colours, sizes): `<style>` block in `templates/index.html`.
- Needs internet for Tailwind, Google Fonts (Sinhala font) and the PDF libraries (CDN).
- Max 8 item rows per invoice (fits one A5 page).

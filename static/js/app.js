(() => {
  const MAX_ITEMS = 8;      // rows that fit on one A5 page
  const MIN_ROWS = 4;       // empty rows are shown like the template
  const INV_W = 559, INV_H = 794;   // A5 at 96 dpi

  const $ = (id) => document.getElementById(id);
  const fmt = (n) => (Number(n) || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const pad2 = (n) => { const v = Number(n) || 0; return Number.isInteger(v) ? String(v).padStart(2, '0') : String(v); };
  const todayISO = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };
  const fmtDate = (iso) => { if (!iso) return ''; const [y, m, d] = iso.split('-'); return `${d} / ${m} / ${y}`; };
  const amountOf = (it) => Math.round((parseFloat(it.qty) || 0) * (parseFloat(it.price) || 0) * 100) / 100;
  const isFilled = (it) => it.desc.trim() !== '' || String(it.price).trim() !== '';
  const nextFrame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

  const newItem = () => ({ desc: '', qty: 1, price: '' });
  let items = [newItem()];
  let invoiceNo = '0001';
  let busy = false;
  let amountEls = [];

  /* ---------------- invoice number ---------------- */
  function setNumber(n) {
    invoiceNo = n;
    $('navNo').textContent = '#' + n;
    $('inNo').value = '#' + n;
    $('pvNo').textContent = '#' + n;
  }
  async function loadNumber() {
    try { setNumber((await (await fetch('/api/next-number')).json()).number); } catch (e) { /* keep default */ }
  }

  /* ---------------- toast ---------------- */
  let toastTimer;
  function toast(msg, ok = true) {
    const t = $('toast');
    t.textContent = msg;
    t.className = 'pointer-events-none fixed left-1/2 top-4 z-30 max-w-[90vw] -translate-x-1/2 rounded-lg px-4 py-2.5 text-sm font-medium text-white shadow-lg ' + (ok ? 'bg-emerald-600' : 'bg-red-600');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.add('hidden'), 3500);
  }

  /* ---------------- item form ---------------- */
  const inputCls = 'w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-navy focus:ring-2 focus:ring-navy/20';

  function renderItems() {
    const wrap = $('items');
    wrap.innerHTML = '';
    amountEls = [];
    items.forEach((it, i) => {
      const card = document.createElement('div');
      card.className = 'rounded-xl border border-slate-200 bg-slate-50/70 p-3';
      card.innerHTML = `
        <div class="mb-2 flex items-center justify-between">
          <span class="text-sm font-semibold text-navy">Item ${i + 1}</span>
          <button type="button" class="rm rounded-md px-2 py-1 text-xs font-medium text-slate-500 hover:bg-red-50 hover:text-red-600">Remove</button>
        </div>
        <label class="block"><span class="mb-1 block text-xs font-medium text-slate-600">Description</span>
          <textarea rows="2" class="desc ${inputCls} resize-none" placeholder="e.g. Poster Printing Charges&#10;(A3 Size - Shine Paper)"></textarea></label>
        <div class="mt-2 grid grid-cols-3 gap-2">
          <label class="block"><span class="mb-1 block text-xs font-medium text-slate-600">Qty</span>
            <input type="number" inputmode="decimal" min="0" step="any" class="qty ${inputCls}"></label>
          <label class="block"><span class="mb-1 block text-xs font-medium text-slate-600">Unit price</span>
            <input type="number" inputmode="decimal" min="0" step="any" placeholder="0.00" class="price ${inputCls}"></label>
          <div><span class="mb-1 block text-xs font-medium text-slate-600">Amount</span>
            <div class="amt flex h-[42px] items-center justify-end rounded-lg bg-slate-200/70 px-3 text-sm font-semibold text-slate-700">0.00</div></div>
        </div>`;
      const d = card.querySelector('.desc'), q = card.querySelector('.qty'), p = card.querySelector('.price');
      d.value = it.desc; q.value = it.qty; p.value = it.price;
      d.addEventListener('input', () => { it.desc = d.value; update(); });
      q.addEventListener('input', () => { it.qty = q.value; update(); });
      p.addEventListener('input', () => { it.price = p.value; update(); });
      const rm = card.querySelector('.rm');
      rm.addEventListener('click', () => {
        if (items.length === 1) { items = [newItem()]; } else { items.splice(i, 1); }
        renderItems(); update();
      });
      amountEls.push(card.querySelector('.amt'));
      wrap.appendChild(card);
    });
    $('btnAdd').disabled = items.length >= MAX_ITEMS;
    $('itemCount').textContent = `${items.length} of ${MAX_ITEMS} rows`;
  }

  /* ---------------- preview ---------------- */
  function td(text, cls) {
    const c = document.createElement('td');
    if (cls) c.className = cls;
    c.textContent = text;
    return c;
  }

  function update() {
    // form amounts
    items.forEach((it, i) => { if (amountEls[i]) amountEls[i].textContent = fmt(amountOf(it)); });
    const filled = items.filter(isFilled);
    const total = filled.reduce((s, it) => s + amountOf(it), 0);
    $('formTotal').textContent = fmt(total);
    $('barTotal').textContent = fmt(total);

    // header fields
    $('pvDate').textContent = fmtDate($('inDate').value);
    const name = $('inName').value.trim(), addr = $('inAddr').value.trim();
    const pn = $('pvName'), pa = $('pvAddr');
    pn.textContent = name; pn.classList.toggle('inv-blank', !name);
    pa.textContent = addr; pa.classList.toggle('inv-blank', !addr);

    // table rows
    const body = $('pvRows');
    body.innerHTML = '';
    const rowCount = Math.max(MIN_ROWS, filled.length);
    for (let i = 0; i < rowCount; i++) {
      const tr = document.createElement('tr');
      const it = filled[i];
      if (it) {
        tr.append(td(String(i + 1).padStart(2, '0')), td(it.desc.trim(), 'd'), td(pad2(it.qty)),
                  td(it.price === '' ? '' : fmt(it.price)), td(fmt(amountOf(it))));
      } else {
        tr.append(td(''), td('', 'd'), td(''), td(''), td(''));
      }
      body.appendChild(tr);
    }
    $('pvTotal').textContent = fmt(total);

    // overflow check + button state
    const inv = $('invoice');
    const overflow = inv.scrollHeight > inv.clientHeight + 1;
    const warn = $('warn');
    warn.classList.toggle('hidden', !overflow);
    if (overflow) warn.textContent = 'The content is too long to fit on one A5 page. Shorten some descriptions or remove an item.';
    $('btnDownload').disabled = busy || overflow || filled.length === 0;
    fit();
  }

  function fit() {
    const box = $('previewBox');
    const s = Math.min(1, box.clientWidth / INV_W);
    $('scaler').style.transform = `scale(${s})`;
    box.style.height = `${INV_H * s}px`;
  }

  /* ---------------- PDF ---------------- */
  async function download() {
    if (busy) return;
    busy = true;
    const btn = $('btnDownload');
    btn.disabled = true;
    $('dlText').textContent = 'Preparing PDF…';
    let issued = null, host = null;
    try {
      const res = await fetch('/api/issue-number', { method: 'POST' });
      if (!res.ok) throw new Error('Could not get an invoice number from the server.');
      issued = (await res.json()).number;
      setNumber(issued);
      update();

      // render an un-scaled copy off-screen so the PDF is always full A5 quality
      host = document.createElement('div');
      host.style.cssText = `position:fixed;left:-10000px;top:0;width:${INV_W}px;height:${INV_H}px;`;
      const clone = $('invoice').cloneNode(true);
      clone.removeAttribute('id');
      host.appendChild(clone);
      document.body.appendChild(host);
      await nextFrame();
      await document.fonts.ready;

      const canvas = await html2canvas(clone, {
        scale: 4, useCORS: true, backgroundColor: '#ffffff', width: INV_W, height: INV_H, windowWidth: 1200,
      });
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({ unit: 'mm', format: 'a5', orientation: 'portrait', compress: true });
      pdf.addImage(canvas.toDataURL('image/jpeg', 0.96), 'JPEG', 0, 0, 148, 210);
      pdf.save(`Invoice-${issued}.pdf`);

      toast(`Invoice #${issued} downloaded`);
      issued = null;
    } catch (err) {
      console.error(err);
      if (issued) {
        await fetch('/api/revert-number', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ number: issued }) }).catch(() => {});
      }
      toast('Could not create the PDF. Check your internet connection and try again.', false);
    } finally {
      if (host) host.remove();
      busy = false;
      $('dlText').textContent = 'Download A5 PDF';
      await loadNumber();
      update();
    }
  }

  /* ---------------- init ---------------- */
  function clearForm() {
    if (!confirm('Clear the customer details and all items?')) return;
    $('inName').value = ''; $('inAddr').value = '';
    $('inDate').value = todayISO();
    items = [newItem()];
    renderItems(); update();
  }

  $('inName').addEventListener('input', update);
  $('inAddr').addEventListener('input', update);
  $('inDate').addEventListener('input', update);
  $('btnAdd').addEventListener('click', () => { if (items.length < MAX_ITEMS) { items.push(newItem()); renderItems(); update(); } });
  $('btnClear').addEventListener('click', clearForm);
  $('btnDownload').addEventListener('click', download);
  new ResizeObserver(fit).observe($('previewBox'));

  $('inDate').value = todayISO();
  renderItems();
  update();
  loadNumber().then(update);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(update);
})();

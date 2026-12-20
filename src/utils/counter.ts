const STORAGE_KEY = 'webstudio_invoice_next';

function readNext(): number {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? parseInt(raw, 10) : 1;
    return Number.isFinite(parsed) && parsed >= 1 ? parsed : 1;
  } catch {
    return 1;
  }
}

function writeNext(n: number): void {
  try {
    localStorage.setItem(STORAGE_KEY, String(Math.max(1, n)));
  } catch {
    // ignore storage quota errors
  }
}

function formatNumber(n: number): string {
  return String(n).padStart(4, '0');
}

export function getNextInvoiceNumber(): string {
  return formatNumber(readNext());
}

export function issueInvoiceNumber(): string {
  const current = readNext();
  writeNext(current + 1);
  return formatNumber(current);
}

export function revertInvoiceNumber(issued: string): void {
  const n = parseInt(issued, 10);
  if (!Number.isFinite(n)) return;
  if (readNext() === n + 1) {
    writeNext(n);
  }
}

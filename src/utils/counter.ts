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

export function formatInvoiceNumber(n: number): string {
  return String(n).padStart(4, '0');
}

export function getNextInvoiceNumber(): string {
  return formatInvoiceNumber(readNext());
}

export function setNextInvoiceNumber(raw: string): void {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return;
  const parsed = parseInt(digits, 10);
  if (Number.isFinite(parsed) && parsed >= 1) {
    writeNext(parsed);
  }
}

export function issueInvoiceNumber(currentRaw?: string): string {
  const digits = (currentRaw ?? '').replace(/\D/g, '');
  const current = digits ? Math.max(1, parseInt(digits, 10)) : readNext();
  writeNext(current + 1);
  return formatInvoiceNumber(current);
}

export function revertInvoiceNumber(issued: string): void {
  const n = parseInt(issued, 10);
  if (!Number.isFinite(n)) return;
  if (readNext() === n + 1) {
    writeNext(n);
  }
}

import type { InvoiceItem } from '../types/invoice';

export const MAX_ITEMS = 8; // rows that fit on one A5 page
export const MIN_ROWS = 4;  // empty rows are shown like the template
export const INV_W = 559;   // A5 width at 96 dpi
export const INV_H = 794;   // A5 height at 96 dpi

export function createEmptyItem(): InvoiceItem {
  return {
    id: crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
    desc: '',
    qty: '1',
    price: '',
  };
}

export function fmt(n: number | string): string {
  return (Number(n) || 0).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function pad2(n: number | string): string {
  const v = Number(n) || 0;
  return Number.isInteger(v) ? String(v).padStart(2, '0') : String(v);
}

export function todayISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function fmtDate(iso: string): string {
  if (!iso) return '';
  const [y, m, d] = iso.split('-');
  if (!y || !m || !d) return iso;
  return `${d} / ${m} / ${y}`;
}

export function amountOf(item: InvoiceItem): number {
  return Math.round((parseFloat(item.qty) || 0) * (parseFloat(item.price) || 0) * 100) / 100;
}

export function isFilled(item: InvoiceItem): boolean {
  return item.desc.trim() !== '' || item.price.trim() !== '';
}

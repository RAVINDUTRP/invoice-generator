import type { InvoiceItem } from '../types/invoice';
import { MAX_ITEMS, amountOf, fmt } from '../utils/format';

interface ItemsFormProps {
  items: InvoiceItem[];
  currency: string;
  total: number;
  onUpdateItem: (id: string, field: 'desc' | 'qty' | 'price', value: string) => void;
  onRemoveItem: (id: string) => void;
  onAddItem: () => void;
}

const inputCls =
  'w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-base sm:text-sm outline-none transition-colors focus:border-navy focus:ring-2 focus:ring-navy/15';

export function ItemsForm({
  items,
  currency,
  total,
  onUpdateItem,
  onRemoveItem,
  onAddItem,
}: ItemsFormProps) {
  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-navy/10 text-navy">
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h6a1 1 0 110 2H4a1 1 0 01-1-1z" />
            </svg>
          </span>
          <h2 className="text-base font-semibold text-navy">Invoice Items</h2>
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
          {items.length} / {MAX_ITEMS} rows
        </span>
      </div>

      <div className="space-y-3">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5 transition-colors hover:border-slate-300/80"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy">
                <span className="flex h-5 w-5 items-center justify-center rounded-md bg-navy text-[11px] text-white">
                  {idx + 1}
                </span>
                Item {idx + 1}
              </span>
              <button
                type="button"
                onClick={() => onRemoveItem(item.id)}
                className="min-h-[30px] rounded-lg px-2.5 py-1 text-xs font-medium text-slate-500 transition-colors hover:bg-red-50 hover:text-red-600"
              >
                Remove
              </button>
            </div>

            <label className="block">
              <span className="mb-1 block text-xs font-medium text-slate-600">
                Description
              </span>
              <textarea
                rows={2}
                value={item.desc}
                onChange={(e) => onUpdateItem(item.id, 'desc', e.target.value)}
                placeholder={'e.g. Poster Printing Charges\n(A3 Size - Shine Paper)'}
                className={`${inputCls} resize-none`}
              />
            </label>

            <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              <label className="block">
                <span className="mb-1 block text-xs font-medium text-slate-600">Qty</span>
                <input
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="any"
                  value={item.qty}
                  onChange={(e) => onUpdateItem(item.id, 'qty', e.target.value)}
                  className={inputCls}
                />
              </label>

              <label className="block">
                <span className="mb-1 block text-xs font-medium text-slate-600">
                  Unit price
                </span>
                <input
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="any"
                  placeholder="0.00"
                  value={item.price}
                  onChange={(e) => onUpdateItem(item.id, 'price', e.target.value)}
                  className={inputCls}
                />
              </label>

              <div className="col-span-2 sm:col-span-1">
                <span className="mb-1 block text-xs font-medium text-slate-600">
                  Amount
                </span>
                <div className="flex h-[44px] items-center justify-end rounded-xl border border-slate-200/80 bg-slate-200/60 px-3 text-sm font-bold text-navy sm:h-[42px]">
                  {fmt(amountOf(item))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <button
        type="button"
        disabled={items.length >= MAX_ITEMS}
        onClick={onAddItem}
        className="mt-3.5 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-dashed border-navy/35 bg-navy/[0.02] px-4 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-navy hover:bg-navy/5 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
          <path d="M10 4a1 1 0 011 1v4h4a1 1 0 110 2h-4v4a1 1 0 11-2 0v-4H5a1 1 0 110-2h4V5a1 1 0 011-1z" />
        </svg>
        Add item
      </button>

      <div className="mt-4 flex items-center justify-between rounded-xl bg-navy px-4 py-3.5 text-white shadow-sm">
        <span className="text-sm font-medium text-slate-200">Total ({currency})</span>
        <span className="text-xl font-bold text-gold">{fmt(total)}</span>
      </div>
    </div>
  );
}

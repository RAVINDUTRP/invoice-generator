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
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base sm:text-sm outline-none focus:border-navy focus:ring-2 focus:ring-navy/20';

export function ItemsForm({
  items,
  currency,
  total,
  onUpdateItem,
  onRemoveItem,
  onAddItem,
}: ItemsFormProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold text-navy">Items</h2>
        <span className="text-xs text-slate-500">
          {items.length} of {MAX_ITEMS} rows
        </span>
      </div>

      <div className="space-y-3">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="rounded-xl border border-slate-200 bg-slate-50/70 p-3"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-semibold text-navy">Item {idx + 1}</span>
              <button
                type="button"
                onClick={() => onRemoveItem(item.id)}
                className="min-h-[32px] rounded-md px-2.5 py-1 text-xs font-medium text-slate-500 hover:bg-red-50 hover:text-red-600"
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

            <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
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
                <div className="flex h-[44px] items-center justify-end rounded-lg bg-slate-200/70 px-3 text-sm font-semibold text-slate-700 sm:h-[42px]">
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
        className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-dashed border-navy/40 px-4 py-2.5 text-sm font-medium text-navy hover:bg-navy/5 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
          <path d="M10 4a1 1 0 011 1v4h4a1 1 0 110 2h-4v4a1 1 0 11-2 0v-4H5a1 1 0 110-2h4V5a1 1 0 011-1z" />
        </svg>
        Add item
      </button>

      <div className="mt-4 flex items-center justify-between rounded-lg bg-navy px-4 py-3 text-white">
        <span className="text-sm font-medium">Total ({currency})</span>
        <span className="text-lg font-semibold text-gold">{fmt(total)}</span>
      </div>
    </div>
  );
}

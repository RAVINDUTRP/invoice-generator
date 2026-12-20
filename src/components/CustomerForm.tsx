import { formatInvoiceNumber, getNextInvoiceNumber } from '../utils/counter';

interface CustomerFormProps {
  name: string;
  address: string;
  date: string;
  invoiceNo: string;
  onNameChange: (value: string) => void;
  onAddressChange: (value: string) => void;
  onDateChange: (value: string) => void;
  onInvoiceNoChange: (value: string) => void;
  onClear: () => void;
}

const inputCls =
  'w-full rounded-xl border border-slate-200 bg-slate-50/40 px-3.5 py-2.5 text-base sm:text-sm outline-none transition-colors focus:border-navy focus:bg-white focus:ring-2 focus:ring-navy/15';

export function CustomerForm({
  name,
  address,
  date,
  invoiceNo,
  onNameChange,
  onAddressChange,
  onDateChange,
  onInvoiceNoChange,
  onClear,
}: CustomerFormProps) {
  const handleInvoiceBlur = () => {
    const digits = invoiceNo.replace(/\D/g, '');
    if (!digits) {
      onInvoiceNoChange(getNextInvoiceNumber());
      return;
    }
    const parsed = Math.max(1, parseInt(digits, 10));
    onInvoiceNoChange(formatInvoiceNumber(parsed));
  };
  return (
    <div className="rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm sm:p-6">
      <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-navy/10 text-navy">
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
            </svg>
          </span>
          <h2 className="text-base font-semibold text-navy">Customer Details</h2>
        </div>
        <button
          type="button"
          onClick={onClear}
          className="min-h-[34px] rounded-lg border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-navy"
        >
          Clear form
        </button>
      </div>

      <div className="space-y-3.5">
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600">
            Customer name
          </span>
          <input
            type="text"
            autoComplete="off"
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            placeholder="e.g. ABC Trading (Pvt) Ltd"
            className={inputCls}
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600">
            Contact / address
          </span>
          <textarea
            rows={2}
            value={address}
            onChange={(e) => onAddressChange(e.target.value)}
            placeholder="Address or phone number"
            className={`${inputCls} resize-none`}
          />
        </label>

        <div className="grid grid-cols-2 gap-3.5">
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600">
              Invoice no
            </span>
            <div className="relative flex items-center">
              <span className="pointer-events-none absolute left-3.5 text-base font-semibold text-slate-400 sm:text-sm">
                #
              </span>
              <input
                type="text"
                inputMode="numeric"
                value={invoiceNo}
                onChange={(e) => onInvoiceNoChange(e.target.value.replace(/\D/g, ''))}
                onBlur={handleInvoiceBlur}
                placeholder="0001"
                className={`${inputCls} pl-7 font-semibold text-navy`}
              />
            </div>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-600">
              Date
            </span>
            <input
              type="date"
              value={date}
              onChange={(e) => onDateChange(e.target.value)}
              className={inputCls}
            />
          </label>
        </div>
      </div>
    </div>
  );
}

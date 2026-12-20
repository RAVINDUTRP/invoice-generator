interface CustomerFormProps {
  name: string;
  address: string;
  date: string;
  invoiceNo: string;
  onNameChange: (value: string) => void;
  onAddressChange: (value: string) => void;
  onDateChange: (value: string) => void;
  onClear: () => void;
}

const inputCls =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base sm:text-sm outline-none focus:border-navy focus:ring-2 focus:ring-navy/20';

export function CustomerForm({
  name,
  address,
  date,
  invoiceNo,
  onNameChange,
  onAddressChange,
  onDateChange,
  onClear,
}: CustomerFormProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold text-navy">Customer</h2>
        <button
          type="button"
          onClick={onClear}
          className="min-h-[36px] px-1 text-sm font-medium text-slate-500 underline-offset-2 hover:text-navy hover:underline"
        >
          Clear form
        </button>
      </div>
      <div className="space-y-3">
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-700">Customer name</span>
          <input
            type="text"
            autoComplete="off"
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            placeholder="e.g. සී / ස කොළමැදිරිය සර්වෝදය ශ්‍රමදාන සමිතිය"
            className={inputCls}
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-700">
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
        <div className="grid grid-cols-2 gap-3">
          <label className="block">
            <span className="mb-1 block text-sm font-medium text-slate-700">Invoice no</span>
            <input
              type="text"
              readOnly
              value={`#${invoiceNo}`}
              className="w-full cursor-not-allowed rounded-lg border border-slate-200 bg-slate-100 px-3 py-2.5 text-base font-semibold text-slate-600 sm:text-sm"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium text-slate-700">Date</span>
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

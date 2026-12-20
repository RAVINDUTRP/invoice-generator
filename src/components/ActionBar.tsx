interface ActionBarProps {
  currency: string;
  totalLabel: string;
  busy: boolean;
  disabled: boolean;
  onDownload: () => void;
}

export function ActionBar({
  currency,
  totalLabel,
  busy,
  disabled,
  onDownload,
}: ActionBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-20 border-t border-slate-200/80 bg-white/95 shadow-[0_-4px_20px_-4px_rgba(15,23,42,0.08)] backdrop-blur">
      <div className="flex w-full items-center gap-4 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:gap-6 sm:px-6 lg:px-8">
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
            Total ({currency})
          </p>
          <p className="truncate text-xl font-bold leading-tight text-navy">
            {totalLabel}
          </p>
        </div>
        <button
          type="button"
          disabled={disabled}
          onClick={onDownload}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-gold px-5 py-3 text-sm font-semibold text-navy shadow-sm transition-all hover:bg-gold-600 hover:text-white active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-navy focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-gold disabled:hover:text-navy sm:px-6"
        >
          <svg className="h-4 w-4 shrink-0" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 3a1 1 0 011 1v7.59l2.3-2.3a1 1 0 111.4 1.42l-4 4a1 1 0 01-1.4 0l-4-4a1 1 0 111.4-1.42L9 11.59V4a1 1 0 011-1zM4 15a1 1 0 011 1v1h10v-1a1 1 0 112 0v1a2 2 0 01-2 2H5a2 2 0 01-2-2v-1a1 1 0 011-1z" />
          </svg>
          <span>{busy ? 'Preparing PDF…' : 'Download PDF'}</span>
        </button>
      </div>
    </div>
  );
}

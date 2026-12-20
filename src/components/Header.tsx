interface HeaderProps {
  businessName: string;
  invoiceNo: string;
}

export function Header({ businessName, invoiceNo }: HeaderProps) {
  return (
    <header className="border-b-4 border-gold bg-navy shadow-sm">
      <div className="flex w-full items-center gap-2.5 px-3 py-2.5 sm:gap-3.5 sm:px-6 sm:py-3 lg:px-8">
        <img
          src="/logo.png"
          alt={businessName}
          className="h-8 w-auto shrink-0 sm:h-11"
        />
        <div className="min-w-0 flex-1">
          <h1 className="text-base font-bold leading-tight tracking-wide text-white sm:text-xl">
            {businessName}
          </h1>
          <p className="text-[11px] font-medium leading-tight tracking-wide text-gold sm:text-sm">
            Invoice Generator
          </p>
        </div>
        <div className="ml-auto flex shrink-0 flex-col items-end rounded-xl border border-white/15 bg-white/10 px-2.5 py-1 backdrop-blur-sm sm:flex-row sm:items-center sm:gap-2.5 sm:px-3.5 sm:py-1.5">
          <span className="text-[9px] font-semibold uppercase tracking-wider text-slate-300 sm:text-[10px] sm:tracking-widest">
            Invoice No
          </span>
          <span className="hidden h-4 w-px bg-white/20 sm:inline-block" />
          <span className="text-xs font-bold leading-tight tracking-wide text-gold sm:text-base">
            #{invoiceNo}
          </span>
        </div>
      </div>
    </header>
  );
}

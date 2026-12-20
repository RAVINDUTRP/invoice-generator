interface HeaderProps {
  businessName: string;
  invoiceNo: string;
}

export function Header({ businessName, invoiceNo }: HeaderProps) {
  return (
    <header className="border-b-4 border-gold bg-navy shadow-sm">
      <div className="flex w-full items-center gap-3.5 px-4 py-3 sm:px-6 lg:px-8">
        <img
          src="/logo.png"
          alt={businessName}
          className="h-10 w-auto shrink-0 sm:h-11"
        />
        <div className="min-w-0">
          <h1 className="truncate text-lg font-bold tracking-wide text-white sm:text-xl">
            {businessName}
          </h1>
          <p className="truncate text-xs font-medium tracking-wide text-gold sm:text-sm">
            Invoice Generator
          </p>
        </div>
        <div className="ml-auto flex shrink-0 items-center gap-2.5 rounded-xl border border-white/15 bg-white/10 px-3.5 py-1.5 backdrop-blur-sm">
          <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-300">
            Invoice No
          </span>
          <span className="h-4 w-px bg-white/20" />
          <span className="text-sm font-bold tracking-wide text-gold sm:text-base">
            #{invoiceNo}
          </span>
        </div>
      </div>
    </header>
  );
}

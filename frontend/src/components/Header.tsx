interface HeaderProps {
  businessName: string;
  invoiceNo: string;
}

export function Header({ businessName, invoiceNo }: HeaderProps) {
  return (
    <header className="border-b-4 border-gold bg-navy">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
        <img src="/static/img/logo.png" alt={businessName} className="h-9 w-auto sm:h-10" />
        <div className="min-w-0">
          <h1 className="truncate text-base font-semibold text-white sm:text-lg">
            Invoice Generator
          </h1>
          <p className="truncate text-xs text-gold">
            {businessName} · Graphic design &amp; printing
          </p>
        </div>
        <div className="ml-auto shrink-0 text-right">
          <p className="text-[11px] text-slate-300">Next invoice</p>
          <p className="text-sm font-semibold text-white">#{invoiceNo}</p>
        </div>
      </div>
    </header>
  );
}

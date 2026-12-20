import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  fetchBusinessConfig,
  fetchNextNumber,
  issueInvoiceNumber,
  revertInvoiceNumber,
} from './api/invoiceApi';
import { ActionBar } from './components/ActionBar';
import { CustomerForm } from './components/CustomerForm';
import { Header } from './components/Header';
import { InvoicePreview } from './components/InvoicePreview';
import { ItemsForm } from './components/ItemsForm';
import type { BusinessConfig, InvoiceItem } from './types/invoice';
import {
  MAX_ITEMS,
  amountOf,
  createEmptyItem,
  fmt,
  isFilled,
  todayISO,
} from './utils/format';
import { exportA5Pdf } from './utils/pdf';

const DEFAULT_BIZ: BusinessConfig = {
  name: 'WEB STUDIO',
  tagline: 'GRAPHIC DESIGN & PRINTING',
  currency: 'LKR',
  bank: {
    method: 'BANK TRANSFER',
    bank_name: 'Hatton National Bank (HNB)',
    branch: 'Bandaragama',
    account_name: 'Sandaruwan I D D',
    account_number: '201020122006',
  },
};

type MobileTab = 'form' | 'preview';

interface ToastState {
  message: string;
  ok: boolean;
}

export function App() {
  const [biz, setBiz] = useState<BusinessConfig>(DEFAULT_BIZ);
  const [invoiceNo, setInvoiceNo] = useState('0001');
  const [customerName, setCustomerName] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [date, setDate] = useState(todayISO);
  const [items, setItems] = useState<InvoiceItem[]>(() => [createEmptyItem()]);
  const [busy, setBusy] = useState(false);
  const [overflow, setOverflow] = useState(false);
  const [mobileTab, setMobileTab] = useState<MobileTab>('form');
  const [toast, setToast] = useState<ToastState | null>(null);

  const invoiceRef = useRef<HTMLDivElement>(null);
  const toastTimerRef = useRef<number | undefined>(undefined);

  const showToast = useCallback((message: string, ok = true) => {
    setToast({ message, ok });
    window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3500);
  }, []);

  const loadNumber = useCallback(async () => {
    try {
      const next = await fetchNextNumber();
      setInvoiceNo(next);
    } catch {
      // keep current number on transient failure
    }
  }, []);

  useEffect(() => {
    fetchBusinessConfig()
      .then(setBiz)
      .catch(() => {
        // fallback to default config
      });
    loadNumber();
  }, [loadNumber]);

  const filledItems = useMemo(() => items.filter(isFilled), [items]);
  const total = useMemo(
    () => filledItems.reduce((sum, item) => sum + amountOf(item), 0),
    [filledItems],
  );

  const handleUpdateItem = (
    id: string,
    field: 'desc' | 'qty' | 'price',
    value: string,
  ) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item)),
    );
  };

  const handleRemoveItem = (id: string) => {
    setItems((prev) => {
      if (prev.length === 1) return [createEmptyItem()];
      return prev.filter((item) => item.id !== id);
    });
  };

  const handleAddItem = () => {
    setItems((prev) => (prev.length < MAX_ITEMS ? [...prev, createEmptyItem()] : prev));
  };

  const handleClear = () => {
    if (!window.confirm('Clear the customer details and all items?')) return;
    setCustomerName('');
    setCustomerAddress('');
    setDate(todayISO());
    setItems([createEmptyItem()]);
  };

  const handleDownload = async () => {
    if (busy || !invoiceRef.current) return;
    setBusy(true);
    let issued: string | null = null;

    try {
      const res = await issueInvoiceNumber();
      issued = res.number;
      setInvoiceNo(issued);

      // Wait one tick so the issued number renders in the preview DOM before cloning
      await new Promise((r) => setTimeout(r, 30));
      await exportA5Pdf(invoiceRef.current, issued);

      showToast(`Invoice #${issued} downloaded`, true);
      issued = null;
    } catch (err) {
      console.error(err);
      if (issued) {
        await revertInvoiceNumber(issued).catch(() => {});
      }
      showToast(
        'Could not create the PDF. Check your internet connection and try again.',
        false,
      );
    } finally {
      setBusy(false);
      await loadNumber();
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <Header businessName={biz.name} invoiceNo={invoiceNo} />

      {/* Mobile / Tablet view switcher */}
      <div className="sticky top-0 z-10 border-b border-slate-200 bg-white/95 px-4 py-2 backdrop-blur lg:hidden">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-1 rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setMobileTab('form')}
            className={`min-h-[38px] rounded-lg text-sm font-semibold transition-colors ${
              mobileTab === 'form'
                ? 'bg-navy text-white shadow-sm'
                : 'text-slate-600 hover:text-navy'
            }`}
          >
            Edit Form
          </button>
          <button
            type="button"
            onClick={() => setMobileTab('preview')}
            className={`min-h-[38px] rounded-lg text-sm font-semibold transition-colors ${
              mobileTab === 'preview'
                ? 'bg-navy text-white shadow-sm'
                : 'text-slate-600 hover:text-navy'
            }`}
          >
            A5 Preview
          </button>
        </div>
      </div>

      <main className="mx-auto grid max-w-6xl gap-6 px-4 pb-32 pt-4 sm:pt-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,580px)]">
        <section className={`space-y-5 ${mobileTab === 'form' ? 'block' : 'hidden lg:block'}`}>
          <CustomerForm
            name={customerName}
            address={customerAddress}
            date={date}
            invoiceNo={invoiceNo}
            onNameChange={setCustomerName}
            onAddressChange={setCustomerAddress}
            onDateChange={setDate}
            onClear={handleClear}
          />

          <ItemsForm
            items={items}
            currency={biz.currency}
            total={total}
            onUpdateItem={handleUpdateItem}
            onRemoveItem={handleRemoveItem}
            onAddItem={handleAddItem}
          />

          {overflow && (
            <p className="rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
              The content is too long to fit on one A5 page. Shorten some descriptions or
              remove an item.
            </p>
          )}
        </section>

        <aside
          className={`lg:sticky lg:top-4 lg:self-start ${
            mobileTab === 'preview' ? 'block' : 'hidden lg:block'
          }`}
        >
          <InvoicePreview
            ref={invoiceRef}
            biz={biz}
            invoiceNo={invoiceNo}
            date={date}
            customerName={customerName}
            customerAddress={customerAddress}
            filledItems={filledItems}
            total={total}
            visible={mobileTab === 'preview'}
            onOverflowChange={setOverflow}
          />
        </aside>
      </main>

      <ActionBar
        currency={biz.currency}
        totalLabel={fmt(total)}
        busy={busy}
        disabled={busy || overflow || filledItems.length === 0}
        onDownload={handleDownload}
      />

      {toast && (
        <div
          className={`pointer-events-none fixed left-1/2 top-4 z-30 max-w-[90vw] -translate-x-1/2 rounded-lg px-4 py-2.5 text-sm font-medium text-white shadow-lg ${
            toast.ok ? 'bg-emerald-600' : 'bg-red-600'
          }`}
        >
          {toast.message}
        </div>
      )}
    </div>
  );
}

export default App;

import { forwardRef, useEffect, useRef, useState } from 'react';
import type { BusinessConfig, InvoiceItem } from '../types/invoice';
import { INV_H, INV_W, MIN_ROWS, amountOf, fmt, fmtDate, pad2 } from '../utils/format';

interface InvoicePreviewProps {
  biz: BusinessConfig;
  invoiceNo: string;
  date: string;
  customerName: string;
  customerAddress: string;
  filledItems: InvoiceItem[];
  total: number;
  visible?: boolean;
  onOverflowChange: (overflow: boolean) => void;
}

export const InvoicePreview = forwardRef<HTMLDivElement, InvoicePreviewProps>(
  function InvoicePreview(
    {
      biz,
      invoiceNo,
      date,
      customerName,
      customerAddress,
      filledItems,
      total,
      visible = true,
      onOverflowChange,
    },
    ref,
  ) {
    const boxRef = useRef<HTMLDivElement>(null);
    const invRef = useRef<HTMLDivElement | null>(null);
    const [scale, setScale] = useState(1);

    const setInvoiceRef = (node: HTMLDivElement | null) => {
      invRef.current = node;
      if (typeof ref === 'function') {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    };

    useEffect(() => {
      const box = boxRef.current;
      if (!box) return;

      const updateScale = () => {
        const w = box.clientWidth;
        if (w > 0) {
          setScale(Math.min(1, w / INV_W));
        }
      };

      updateScale();
      const raf = requestAnimationFrame(updateScale);
      const observer = new ResizeObserver(updateScale);
      observer.observe(box);
      window.addEventListener('resize', updateScale);
      return () => {
        cancelAnimationFrame(raf);
        observer.disconnect();
        window.removeEventListener('resize', updateScale);
      };
    }, [visible]);

    useEffect(() => {
      const inv = invRef.current;
      if (!inv) return;
      onOverflowChange(inv.scrollHeight > inv.clientHeight + 1);
    }, [customerName, customerAddress, date, filledItems, invoiceNo, onOverflowChange]);

    const rowCount = Math.max(MIN_ROWS, filledItems.length);
    const trimmedName = customerName.trim();
    const trimmedAddress = customerAddress.trim();

    return (
      <div className="min-w-0 overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-3 shadow-sm sm:p-5">
        <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-navy/10 text-navy">
              <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm1 3h10v2H5V6zm0 4h10v1H5v-1zm0 3h6v1H5v-1z" />
              </svg>
            </span>
            <h2 className="text-base font-semibold text-navy">Live Preview</h2>
          </div>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
            A5 · 148 × 210 mm
          </span>
        </div>

        <div className="rounded-xl bg-slate-100/80 p-2 sm:p-3">
          <div
            ref={boxRef}
            className="preview-box rounded-lg bg-white shadow-md ring-1 ring-slate-200/80"
            style={{ height: `${INV_H * scale}px` }}
          >
          <div
            className="preview-scaler"
            style={{ transform: `scale(${scale})` }}
          >
            <div ref={setInvoiceRef} className="inv">
              <div className="inv-head">
                <div className="inv-top">
                  <img className="inv-logo" src="/logo.png" alt={biz.name} />
                  <div className="inv-brand">
                    <h2>{biz.name}</h2>
                    <p>{biz.tagline}</p>
                  </div>
                </div>
                <div className="inv-title-row">
                  <div className="inv-title">INVOICE</div>
                  <div className="inv-meta">
                    <div>
                      INVOICE NO : <b>#{invoiceNo}</b>
                    </div>
                    <div>
                      DATE: <b>{fmtDate(date)}</b>
                    </div>
                  </div>
                </div>
              </div>
              <div className="inv-stripe" />

              <div className="inv-body">
                <div className="inv-billto">BILL TO:</div>
                <div className="inv-line">
                  Customer Name:{' '}
                  <span className={`inv-val inv-name ${!trimmedName ? 'inv-blank' : ''}`}>
                    {trimmedName}
                  </span>
                </div>
                <div className="inv-line">
                  Contact / Address:{' '}
                  <span className={`inv-val ${!trimmedAddress ? 'inv-blank' : ''}`}>
                    {trimmedAddress}
                  </span>
                </div>

                <table className="inv-table">
                  <colgroup>
                    <col style={{ width: '34px' }} />
                    <col />
                    <col style={{ width: '44px' }} />
                    <col style={{ width: '84px' }} />
                    <col style={{ width: '92px' }} />
                  </colgroup>
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>DESCRIPTION</th>
                      <th>QTY</th>
                      <th>UNIT PRICE</th>
                      <th>AMOUNT</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Array.from({ length: rowCount }).map((_, idx) => {
                      const item = filledItems[idx];
                      if (!item) {
                        return (
                          <tr key={`empty-${idx}`}>
                            <td />
                            <td className="d" />
                            <td />
                            <td />
                            <td />
                          </tr>
                        );
                      }
                      return (
                        <tr key={item.id}>
                          <td>{String(idx + 1).padStart(2, '0')}</td>
                          <td className="d">{item.desc.trim()}</td>
                          <td>{pad2(item.qty)}</td>
                          <td>{item.price === '' ? '' : fmt(item.price)}</td>
                          <td>{fmt(amountOf(item))}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="inv-total">
                <div>
                  <span>TOTAL ({biz.currency})</span>
                  <span>{fmt(total)}</span>
                </div>
              </div>

              <div className="inv-spacer" />

              <div className="inv-foot">
                <div className="inv-pay">
                  <h4>PAYMENT METHOD: {biz.bank.method}</h4>
                  <div>Bank Name: {biz.bank.bank_name}</div>
                  <div>Branch: {biz.bank.branch}</div>
                  <div>Account Name: {biz.bank.account_name}</div>
                  <div>Account Number: {biz.bank.account_number}</div>
                </div>
                <div className="inv-sign">
                  <div className="inv-sign-line">
                    <img
                      src="/signature.png"
                      alt="Authorized Signature"
                      className="inv-sign-img"
                    />
                  </div>
                  <p>Authorized Signature</p>
                </div>
              </div>
              <div className="inv-thanks">Thank you for your business!</div>
              <div className="inv-bar" />
            </div>
          </div>
        </div>
        </div>
      </div>
    );
  },
);

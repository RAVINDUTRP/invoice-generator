import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { INV_H, INV_W } from './format';

const nextFrame = () =>
  new Promise<void>((resolve) =>
    requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
  );

export async function exportA5Pdf(invoiceEl: HTMLElement, invoiceNo: string): Promise<void> {
  const host = document.createElement('div');
  host.style.cssText = `position:fixed;left:-10000px;top:0;width:${INV_W}px;height:${INV_H}px;`;

  const clone = invoiceEl.cloneNode(true) as HTMLElement;
  clone.removeAttribute('id');
  host.appendChild(clone);
  document.body.appendChild(host);

  try {
    await nextFrame();
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }

    const canvas = await html2canvas(clone, {
      scale: 4,
      useCORS: true,
      backgroundColor: '#ffffff',
      width: INV_W,
      height: INV_H,
      windowWidth: 1200,
    });

    const pdf = new jsPDF({
      unit: 'mm',
      format: 'a5',
      orientation: 'portrait',
      compress: true,
    });
    pdf.addImage(canvas.toDataURL('image/jpeg', 0.96), 'JPEG', 0, 0, 148, 210);
    pdf.save(`Invoice-${invoiceNo}.pdf`);
  } finally {
    host.remove();
  }
}

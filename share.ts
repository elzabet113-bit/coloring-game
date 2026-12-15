import QRCode from 'qrcode';
import { svgToPng } from './svgToPng';

export async function buildShareCard(svgEl: SVGElement, nickname: string, appUrl: string): Promise<Blob> {
  const W = 1080;
  const H = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas is not supported');

  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, '#FFE5EC');
  grad.addColorStop(1, '#E5F4FF');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = '#222';
  ctx.font = 'bold 64px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(nickname, W / 2, 80, 950);

  const drawingBlob = await svgToPng(svgEl, 900);
  const drawingUrl = URL.createObjectURL(drawingBlob);
  try {
    const img = new Image();
    img.src = drawingUrl;
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('Could not load drawing'));
    });
    ctx.drawImage(img, 90, 140, 900, 900);
  } finally {
    URL.revokeObjectURL(drawingUrl);
  }

  ctx.fillStyle = '#007AFF';
  ctx.font = 'bold 48px system-ui, sans-serif';
  ctx.fillText('لوّن إنت كمان!', W / 2, 1090);

  const qrDataUrl = await QRCode.toDataURL(appUrl, { width: 360, margin: 1 });
  const qrImg = new Image();
  qrImg.src = qrDataUrl;
  await new Promise<void>((resolve, reject) => {
    qrImg.onload = () => resolve();
    qrImg.onerror = () => reject(new Error('Could not create QR code'));
  });
  ctx.drawImage(qrImg, (W - 180) / 2, 1140, 180, 180);

  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Could not create share image')), 'image/png');
  });
}

export type ShareOutcome = 'shared' | 'downloaded';

function downloadBlob(blob: Blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'drawing.png';
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export async function shareBlob(blob: Blob, nickname: string): Promise<ShareOutcome> {
  const file = new File([blob], 'drawing.png', { type: 'image/png' });
  if (navigator.share && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({
        files: [file],
        title: 'رسمتي!',
        text: `${nickname} لوّن رسمة جديدة 🎨 جرّب إنت كمان!`
      });
      return 'shared';
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return 'shared';
      console.error('Native share failed, falling back to download', error);
    }
  }

  downloadBlob(blob);
  return 'downloaded';
}
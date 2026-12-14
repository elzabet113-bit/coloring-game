import { Canvg } from 'canvg';

export async function svgToPng(svgEl: SVGElement, size = 1024): Promise<Blob> {
  const clone = svgEl.cloneNode(true) as SVGElement;
  clone.setAttribute('width', String(size));
  clone.setAttribute('height', String(size));
  clone.removeAttribute('style');

  clone.querySelectorAll('.region').forEach(el => {
    const s = (el as SVGElement).style;
    s.removeProperty('cursor');
    s.removeProperty('pointer-events');
  });

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas is not supported');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, size, size);

  const svgString = new XMLSerializer().serializeToString(clone);
  const renderer = await Canvg.from(ctx, svgString);
  await renderer.render();

  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('PNG export failed')), 'image/png');
  });
}
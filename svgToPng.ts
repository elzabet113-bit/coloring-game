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
  try {
    const renderer = await Canvg.from(ctx, svgString);
    await renderer.render();
  } catch (error) {
    console.error('canvg render failed, using native SVG image fallback', error);
    await drawViaNativeImage(ctx, svgString, size);
  }

  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('PNG export failed')), 'image/png');
  });
}

async function drawViaNativeImage(ctx: CanvasRenderingContext2D, svgString: string, size: number) {
  const { blob, url } = await svgStringToBlobUrl(svgString);
  try {
    const img = new Image();
    img.decoding = 'sync';
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('Could not load SVG as image'));
      img.src = url;
    });
    ctx.clearRect(0, 0, size, size);
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, size, size);
    ctx.drawImage(img, 0, 0, size, size);
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function svgStringToBlobUrl(svgString: string) {
  const svgWithXmlns = svgString.includes('xmlns')
    ? svgString
    : svgString.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
  const blob = new Blob([svgWithXmlns], { type: 'image/svg+xml;charset=utf-8' });
  return { blob, url: URL.createObjectURL(blob) };
}

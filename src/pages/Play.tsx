import { useEffect, useRef, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ColorPalette } from '../components/ColorPalette';
import { buildShareCard, shareBlob } from '../utils/share';
import { pickNickname } from '../utils/nicknames';
import { sfx } from '../utils/sfx';
import { loadState, saveState } from '../utils/storage';
import { PAGES } from '../pages-list';

const DEFAULT_COLOR = '#FF3B30';
type FillAction = { el: SVGElement; prev: string };

export function Play() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const canvasRef = useRef<HTMLDivElement>(null);
  const selectedColorRef = useRef(DEFAULT_COLOR);
  const hasFilledRef = useRef(false);

  const [selectedColor, setSelectedColor] = useState(DEFAULT_COLOR);
  const [history, setHistory] = useState<FillAction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hasFilled, setHasFilled] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [nickname, setNickname] = useState('');
  const [sharing, setSharing] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const page = PAGES.find(p => p.id === id);

  useEffect(() => {
    selectedColorRef.current = selectedColor;
    const saved = loadState();
    saveState({ ...saved, lastColor: selectedColor });
  }, [selectedColor]);

  useEffect(() => {
    if (!id || !page) {
      setError('الرسمة غير موجودة');
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError(null);
    setHasFilled(false);
    hasFilledRef.current = false;
    setHistory([]);

    fetch(`/pages/${id}.svg`)
      .then(response => {
        if (!response.ok) throw new Error('not found');
        return response.text();
      })
      .then(svgText => {
        if (cancelled || !canvasRef.current) return;
        canvasRef.current.innerHTML = svgText;
        const svg = canvasRef.current.querySelector('svg');
        if (!svg) throw new Error('invalid svg');
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '100%');
        svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
        svg.querySelectorAll('.region').forEach(el => {
          const region = el as SVGElement;
          region.setAttribute('fill', '#ffffff');
          region.setAttribute('stroke', '#222222');
          region.setAttribute('stroke-width', '5');
          region.setAttribute('stroke-linejoin', 'round');
          region.setAttribute('stroke-linecap', 'round');
          region.style.cursor = 'pointer';
          region.style.pointerEvents = 'all';
        });
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) {
          setError('مش قادرين نحمّل الرسمة. تأكد من وجود ملف SVG داخل public/pages.');
          setLoading(false);
        }
      });

    return () => { cancelled = true; };
  }, [id, page]);

  useEffect(() => {
    const container = canvasRef.current;
    if (!container) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = (event.target as Element).closest('.region') as SVGElement | null;
      if (!target) return;
      event.preventDefault();
      const previous = target.getAttribute('fill') || '#ffffff';
      const next = selectedColorRef.current;
      if (previous === next) return;
      target.setAttribute('fill', next);
      sfx.fill();
      setHistory(items => [...items, { el: target, prev: previous }].slice(-100));
      if (!hasFilledRef.current) {
        hasFilledRef.current = true;
        setHasFilled(true);
      }
    };
    container.addEventListener('pointerdown', onPointerDown);
    return () => container.removeEventListener('pointerdown', onPointerDown);
  }, [id]);

  const undo = () => {
    setHistory(items => {
      const last = items[items.length - 1];
      if (!last) return items;
      last.el.setAttribute('fill', last.prev);
      const remaining = items.slice(0, -1);
      if (remaining.length === 0) {
        const anyColored = Array.from(canvasRef.current?.querySelectorAll('.region') || [])
          .some(el => (el as SVGElement).getAttribute('fill') !== '#ffffff');
        hasFilledRef.current = anyColored;
        setHasFilled(anyColored);
      }
      sfx.tap();
      return remaining;
    });
  };

  const clear = () => {
    canvasRef.current?.querySelectorAll('.region').forEach(el => el.setAttribute('fill', '#ffffff'));
    setHistory([]);
    hasFilledRef.current = false;
    setHasFilled(false);
    setShowClearConfirm(false);
    sfx.tap();
  };

  const openShare = () => {
    const saved = loadState();
    setNickname(typeof saved.lastNickname === 'string' ? saved.lastNickname : pickNickname());
    setShowShare(true);
  };

  const doShare = async () => {
    const svg = canvasRef.current?.querySelector('svg');
    if (!svg) return;
    setSharing(true);
    try {
      const name = nickname.trim() || pickNickname();
      const saved = loadState();
      saveState({ ...saved, lastNickname: name });
      const blob = await buildShareCard(svg, name, window.location.href);
      await shareBlob(blob, name);
      sfx.done();
      setShowShare(false);
    } catch (err) {
      console.error(err);
      window.alert('حصلت مشكلة أثناء تجهيز الصورة. جرّب مرة تانية.');
    } finally {
      setSharing(false);
    }
  };

  if (error) {
    return (
      <main className="play" dir="rtl">
        <div className="play-top">
          <button className="btn" onClick={() => navigate('/')}>رجوع</button>
          <h2>تنبيه</h2><span className="top-spacer" />
        </div>
        <div className="error">{error}</div>
      </main>
    );
  }

  return (
    <main className="play" dir="rtl">
      <div className="play-top">
        <button className="btn" onClick={() => navigate('/')}>← رجوع</button>
        <h2>{page?.name || 'لوّن'}</h2>
        <button className="btn primary" onClick={openShare} disabled={!hasFilled}>شارك</button>
      </div>

      {loading ? <div className="loading">جاري تحميل الرسمة...</div> : <div className="canvas" ref={canvasRef} />}

      <div className="play-bottom">
        <ColorPalette selected={selectedColor} onSelect={setSelectedColor} />
        <div className="tools">
          <button className="btn" onClick={undo} disabled={history.length === 0}>↶ تراجع</button>
          <button className="btn" onClick={() => setShowClearConfirm(true)} disabled={!hasFilled}>🗑 مسح الكل</button>
        </div>
      </div>

      {showClearConfirm && (
        <div className="modal-backdrop" onClick={() => setShowClearConfirm(false)}>
          <div className="modal" role="dialog" aria-modal="true" onClick={event => event.stopPropagation()}>
            <h3>نمسح الرسمة كلها؟</h3>
            <p>مش هتقدر ترجع الألوان بعد المسح.</p>
            <div className="modal-actions">
              <button className="btn" onClick={() => setShowClearConfirm(false)}>إلغاء</button>
              <button className="btn primary" onClick={clear}>امسح</button>
            </div>
          </div>
        </div>
      )}

      {showShare && (
        <div className="modal-backdrop" onClick={() => !sharing && setShowShare(false)}>
          <div className="modal" role="dialog" aria-modal="true" onClick={event => event.stopPropagation()}>
            <h3>شارك رسمتك 🎨</h3>
            <input
              value={nickname}
              onChange={event => setNickname(event.target.value)}
              placeholder="اكتب اسم مستعار"
              maxLength={20}
              disabled={sharing}
              aria-label="الاسم المستعار"
            />
            <div className="modal-actions">
              <button className="btn" onClick={() => setShowShare(false)} disabled={sharing}>إلغاء</button>
              <button className="btn primary" onClick={doShare} disabled={sharing}>
                {sharing ? 'جاري التحضير...' : 'جهّز الصورة وشارك'}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
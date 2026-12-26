import sizes from '../data/sizes.json';
import { useEffect, useRef, useState } from 'react';
import { PageFlip } from 'page-flip/dist/js/page-flip.module.js';
import { PORTFOLIO_ITEMS as pages } from '../data/portfolio';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, ZoomIn, ZoomOut } from 'lucide-react';

export default function Album() {
  const host = useRef<HTMLDivElement>(null);
  const flip = useRef<PageFlip | null>(null);
  const current = useRef(0);
  const [position, read] = useState(0);
  const [flat, change] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [single, portrait] = useState(false);
  const [full, expand] = useState(false);
  const [zoom, scale] = useState(false);
  const last = pages.length + 1;
  function turn(next: boolean) {
    const book = flip.current;
    if (!book) return;
    if (flat) next ? book.turnToNextPage() : book.turnToPrevPage();
    else next ? book.flipNext('bottom') : book.flipPrev('bottom');
  }
  useEffect(() => {
    const frame = host.current!;
    const mount = document.createElement('div');
    frame.appendChild(mount);
    const sheets = Array.from({ length: last + 1 }, (_, n) => {
      const item = pages[n - 1];
      const sheet = document.createElement('div');
      sheet.className = 'folio-sheet';
      const face = document.createElement('div');
      face.className = 'folio-face';
      sheet.appendChild(face);
      const image = document.createElement('img');
      image.draggable = false;
      image.alt = item?.title || '';
      const src = item?.image || pages[0].image;
      image.loading = n < 4 ? 'eager' : 'lazy';
      image.dataset.original = src;
      if (sizes[src]) {
        image.sizes = '(max-width: 650px) 95vw, 48vw';
        image.srcset = sizes[src];
      }
      image.src = src;
      image.decoding = 'async';
      face.appendChild(image);
      const label = document.createElement('span');
      face.appendChild(label);
      if (!item) {
        sheet.dataset.density = 'hard';
        sheet.classList.add('binding');
        label.textContent = n === 0 ? 'Wedding Memories' : 'ASN Photography';
        const brand = document.createElement('b');
        brand.textContent = n === 0 ? 'ASN' : 'Memories';
        face.prepend(brand);
      } else {
        label.textContent = String(n).padStart(2, '0') + '   /   ' + item.category;
      }
      return sheet;
    });
    const book = new PageFlip(mount, {
      size: 'stretch',
      width: 480,
      height: 545,
      minWidth: 290,
      minHeight: 100,
      maxWidth: 1050,
      maxHeight: 1192,
      autoSize: false,
      showCover: true,
      usePortrait: true,
      drawShadow: true,
      maxShadowOpacity: 0.46,
      flippingTime: 920,
      showPageCorners: !flat,
      useMouseEvents: !flat,
      swipeDistance: 22,
      startPage: current.current,
    });
    flip.current = book;
    function sync() {
      current.current = book.getCurrentPageIndex();
      read(current.current);
      for (const sheet of sheets.slice(Math.max(0, current.current - 1), current.current + 4)) {
        sheet.querySelector('img')!.loading = 'eager';
      }
      portrait(book.getOrientation() === 'portrait');
    }
    book.on('flip', sync);
    book.on('changeOrientation', () =>
      requestAnimationFrame(() => {
        if (flip.current === book) sync();
      }),
    );
    book.loadFromHTML(sheets);
    sync();
    const observer = new ResizeObserver(() => {
      book.update();
      sync();
    });
    observer.observe(frame);
    const keys = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        turn(e.key === 'ArrowRight');
      }
      if (e.key === 'Escape') {
        expand(false);
        scale(false);
      }
    };
    window.addEventListener('keydown', keys);
    return () => {
      observer.disconnect();
      window.removeEventListener('keydown', keys);
      flip.current = null;
      book.destroy();
      frame.replaceChildren();
    };
  }, [flat]);
  useEffect(() => {
    if (!full) return;
    const before = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = before;
    };
  }, [full]);
  useEffect(() => {
    const images = host.current?.querySelectorAll<HTMLImageElement>('img[data-original]');
    images?.forEach((image) => {
      const src = image.dataset.original!;
      if (!sizes[src]) return;
      const sheet = image.closest('.folio-sheet');
      const visible = sheet instanceof HTMLElement && sheet.style.display !== 'none';
      if ((zoom || full) && visible) image.removeAttribute('srcset');
      else image.srcset = sizes[src];
    });
  }, [zoom, full, position, flat]);
  const cover = position === 0,
    back = position === last;
  return (
    <div className={'album stack ' + (full ? 'viewer' : '')}>
      <div className="line">
        <span className="eyebrow">ASN · {pages.length} photographs</span>
        <div className="row">
          <button onClick={() => change(!flat)}>{flat ? '3D view' : '2D view'}</button>
          <button aria-label={zoom ? 'Fit' : 'Zoom'} onClick={() => scale(!zoom)}>
            {zoom ? <ZoomOut size={17} /> : <ZoomIn size={17} />}
          </button>
          <button aria-label={full ? 'Exit fullscreen' : 'Fullscreen'} onClick={() => expand(!full)}>
            {full ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
          </button>
        </div>
      </div>

      <div className="album-rail">
        <button
          type="button"
          className="page-arrow"
          disabled={cover}
          onClick={() => turn(false)}
          aria-label="Previous page"
        >
          <ChevronLeft size={24} strokeWidth={1.6} />
        </button>
        <div className={'folio-stage ' + (zoom ? 'magnified' : '')}>
          <div
            ref={host}
            className={'folio-host ' + (!single && cover ? 'front' : !single && back ? 'rear' : '')}
          />
        </div>

        <button
          type="button"
          className="page-arrow"
          aria-label={back ? 'Restart album' : 'Next page'}
          onClick={() => (back ? flip.current?.turnToPage(0) : turn(true))}
        >
          <ChevronRight size={24} strokeWidth={1.6} />
        </button>
      </div>
    </div>
  );
}

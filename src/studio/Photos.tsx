import { useEffect, useState } from 'react';
import { SmartImage } from '../components/SmartImage';
import { motion, useReducedMotion } from 'framer-motion';
import { PORTFOLIO_ITEMS as photos } from '../data/portfolio';
import { useSwipe } from './shared';
export default function Photos() {
  const [pos, move] = useState(-1),
    [zoom, scale] = useState(false),
    [auto, play] = useState(false);
  const list = ['Engagement', 'Pre-Wedding', 'Haldi', 'Mehendi', 'Wedding', 'Reception'].map((t) =>
    photos.find((x) => x.category === t)!,
  );
  const active = list[pos],
    reduce = useReducedMotion();
  const turn = (n: number) => {
    scale(false);
    move((i) => (i + n + list.length) % list.length);
  };
  const swipe = useSwipe(turn);
  useEffect(() => {
    if (!active) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') move(-1);
      if (e.key === 'ArrowRight') turn(1);
      if (e.key === 'ArrowLeft') turn(-1);
    };
    window.addEventListener('keydown', key);
    const t = auto ? window.setInterval(() => turn(1), 3500) : 0;
    return () => {
      window.removeEventListener('keydown', key);
      clearInterval(t);
    };
  }, [active, auto, list.length]);
  return (
    <div className="stack">
      {list.map((p, i) => (
        <motion.div
          key={p.id}
          initial={reduce ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="frame"
        >
          <button className="shot" onClick={() => move(i)}>
            <SmartImage src={p.image} alt={p.title} />
            <strong>
              0{i + 1}　{p.category}
            </strong>
          </button>
        </motion.div>
      ))}
      {active && (
        <div className="viewer" role="dialog" aria-label="Photo viewer">
          <div className="row">
            <button
              onClick={() => {
                move(-1);
                play(false);
                scale(false);
              }}
            >
              Close
            </button>
            <button onClick={() => scale(!zoom)}>{zoom ? 'Fit' : 'Zoom'}</button>
            <button onClick={() => play(!auto)}>{auto ? 'Pause' : 'Play'}</button>
            <a className="gold" href={active.image} download>
              Download
            </a>
          </div>
          <div
            className="screen"
            style={{ touchAction: zoom ? 'auto' : 'pan-y' }}
            {...(!zoom ? swipe : {})}
          >
            <img
              draggable={false}
              className={zoom ? 'large' : ''}
              src={active.image}
              alt={active.title}
            />
          </div>
          <div className="row">
            <button onClick={() => turn(-1)}>←</button>
            {pos + 1} / {list.length}
            <button onClick={() => turn(1)}>→</button>
          </div>
        </div>
      )}
    </div>
  );
}

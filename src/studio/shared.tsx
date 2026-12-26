import { useState, useEffect } from 'react';
import { BUSINESS } from '../data/business';
export function useLocal<T>(name: string, initial: T) {
  const key = 'asn.v1.' + name;
  const [v, set] = useState<T>(() => {
    try {
      return JSON.parse(localStorage.getItem(key) ?? 'null') ?? initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(v));
    } catch {
      return;
    }
  }, [key, v]);
  return [v, set] as const;
}
export function toggle<T>(arr: T[], item: T) {
  return arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item];
}
export function Chat({ text, label = 'Send enquiry on WhatsApp' }: { text: string; label?: string }) {
  return (
    <a
      className="gold"
      target="_blank"
      rel="noopener noreferrer"
      href={BUSINESS.whatsappUrl + '?text=' + encodeURIComponent(text)}
    >
      {label} →
    </a>
  );
}
export function iso(d = new Date()) {
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, '0'),
    String(d.getDate()).padStart(2, '0'),
  ].join('-');
}
export function useSwipe(next: (delta: number) => void) {
  const [start, setStart] = useState<number | null>(null);
  return {
    onPointerDown: (e: React.PointerEvent) => {
      e.currentTarget.setPointerCapture(e.pointerId);
      setStart(e.clientX);
    },
    onPointerUp: (e: React.PointerEvent) => {
      if (start !== null && Math.abs(e.clientX - start) > 32) next(Math.sign(start - e.clientX));
      setStart(null);
    },
  };
}

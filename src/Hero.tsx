import { useEffect, useRef } from 'react';

import type { Copy } from './copy';

/** How far the cut may go: each app keeps its own bottom corner. */
const MIN = 24;
const MAX = 76;

const PLATES = ['earth', 'land', 'water', 'sky'] as const;

/**
 * The cut. Both apps' marks are a shape cut in two by one diagonal line, so the first thing on
 * the page is that line: EarthSafe's daylight on one side, Star Slicer's space on the other. It
 * follows the pointer, a finger can drag it, and the arrow keys move it (the range input).
 */
export default function Hero({ t }: { t: Copy['hero'] }) {
  const panel = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let at = 50;
    let to = 50;
    let frame = 0;
    let dragging = false;

    const paint = () => {
      el.style.setProperty('--cut', at.toFixed(2));
      if (input.current) input.current.value = String(Math.round(at));
    };
    const step = () => {
      at += (to - at) * 0.14;
      if (Math.abs(to - at) < 0.05) at = to;
      paint();
      frame = at === to ? 0 : requestAnimationFrame(step);
    };
    const go = (v: number) => {
      to = Math.min(MAX, Math.max(MIN, v));
      // The opening sweep is a CSS animation; the first touch takes over from it.
      if (!el.dataset.held) {
        at = Number(getComputedStyle(el).getPropertyValue('--cut')) || 50;
        el.dataset.held = '1';
      }
      if (calm) {
        at = to;
        paint();
      } else if (!frame) frame = requestAnimationFrame(step);
    };
    /** Where the cut's middle must be for the line to pass under the pointer. */
    const under = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const slant = Number(getComputedStyle(el).getPropertyValue('--slant'));
      const lean = (r.height / 2 - (e.clientY - r.top)) * slant;
      return ((e.clientX - r.left - lean) / r.width) * 100;
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' ? !calm || dragging : dragging) go(under(e));
    };
    const down = (e: PointerEvent) => {
      if ((e.target as Element).closest('a')) return;
      dragging = true;
      if (e.pointerType === 'mouse') go(under(e));
    };
    const up = () => (dragging = false);
    const leave = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && !dragging && !calm) go(50);
    };
    const key = () => input.current && go(Number(input.current.value));

    el.addEventListener('pointermove', move);
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointerleave', leave);
    addEventListener('pointerup', up);
    addEventListener('pointercancel', up);
    const range = input.current;
    range?.addEventListener('input', key);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointerleave', leave);
      removeEventListener('pointerup', up);
      removeEventListener('pointercancel', up);
      range?.removeEventListener('input', key);
    };
  }, []);

  const words = (
    <>
      {t.title[0]}
      <br />
      {t.title[1]}
    </>
  );

  return (
    <section className="hero">
      <div className="panel" ref={panel}>
        <div className="world night">
          <div className="stars" />
          <img className="ship" src="/img/ship.webp" alt="" width={1100} height={1101} />
          <p className="title" aria-hidden="true">
            {words}
          </p>
        </div>
        <div className="world day">
          <div className="plates">
            {PLATES.map((p) => (
              <img key={p} className={p} src={`/img/layer-${p}.webp`} alt="" width={900} height={658} />
            ))}
          </div>
          <h1 className="title">{words}</h1>
        </div>
        <div className="blade" aria-hidden="true" />
        <div className="grip">
          <input ref={input} type="range" min={MIN} max={MAX} defaultValue={50} aria-label={t.cut} />
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
          </svg>
        </div>
        <a className="corner left" href="#earthsafe">
          <img src="/img/icon-earthsafe.webp" alt="" width={40} height={40} />
          <span>
            <strong>EarthSafe</strong>
            <small>{t.day}</small>
          </span>
        </a>
        <a className="corner right" href="#starslicer">
          <img src="/img/icon-starslicer.webp" alt="" width={40} height={40} />
          <span>
            <strong>Star Slicer</strong>
            <small>{t.night}</small>
          </span>
        </a>
      </div>
      <p className="lead">{t.body}</p>
    </section>
  );
}

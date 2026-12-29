'use client';

import { useEffect } from 'react';

/** Eases mouse-wheel scrolling and switches on the scroll-in animations at the first scroll. */
export function SmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const page = () => document.scrollingElement ?? document.documentElement;
    let target = 0;
    let position = 0;
    let frame = 0;
    let last = 0;

    const step = (now: number) => {
      position += (target - position) * (1 - Math.exp(-(now - last) / 110));
      last = now;
      const done = Math.abs(target - position) < 0.6;
      if (done) position = target;
      window.scrollTo({ top: position, behavior: 'instant' });
      frame = done ? 0 : requestAnimationFrame(step);
    };

    const onWheel = (e: WheelEvent) => {
      const max = page().scrollHeight - window.innerHeight;
      if (e.defaultPrevented || e.ctrlKey || e.shiftKey || reduced.matches || max < 4 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      // A long textarea scrolls by itself.
      const area = e.target instanceof Element ? e.target.closest('textarea') : null;
      if (area && area.scrollHeight > area.clientHeight + 1) return;

      const from = frame ? target : page().scrollTop;
      const unit = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? window.innerHeight : 1;
      const next = Math.max(0, Math.min(max, from + e.deltaY * unit));
      if (next === from && !frame) return;
      e.preventDefault();
      target = next;
      if (!frame) {
        position = page().scrollTop;
        last = performance.now();
        frame = requestAnimationFrame(step);
      }
    };

    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const onFirstScroll = () => document.documentElement.setAttribute('data-sc', '1');

    window.addEventListener('scroll', onFirstScroll, { once: true, passive: true });
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('pointerdown', stop);
    window.addEventListener('popstate', stop);
    return () => {
      stop();
      window.removeEventListener('scroll', onFirstScroll);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('pointerdown', stop);
      window.removeEventListener('popstate', stop);
    };
  }, []);

  return null;
}

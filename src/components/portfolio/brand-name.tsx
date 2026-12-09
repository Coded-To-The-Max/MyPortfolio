'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

const NAME = 'max zhou';
const GLYPHS = '·:•●○◌░▒▓01';

// On hover the name breaks into dot-matrix glyphs and resolves back letter by letter,
// like the hands in the hero dissolving and re-forming.
export function BrandName() {
  const [text, setText] = useState(NAME);
  const frame = useRef(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const stop = () => { if (timer.current) clearInterval(timer.current); timer.current = null; };
  useEffect(() => stop, []);

  const scramble = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    stop();
    frame.current = 0;
    timer.current = setInterval(() => {
      frame.current += 1;
      const settled = Math.floor(frame.current / 2);
      setText(NAME.split('').map((ch, i) => (ch === ' ' || i < settled ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join(''));
      if (settled >= NAME.length) { stop(); setText(NAME); }
    }, 40);
  };

  return <Link className="k-brand" href="/" aria-label="max zhou (周), home" onMouseEnter={scramble} onFocus={scramble}>
    <span aria-hidden="true">{text}</span> <span className="k-brand-han" lang="zh" aria-hidden="true">(周)</span>
  </Link>;
}

'use client';

import { useEffect, useRef } from 'react';

const SHEET = 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261030_025250_100df7b8-31fd-4614-aa4a-c1b7d5b6b273.png&w=1600&q=85';
const SRC = { LA: [0, .06, .47, .40], RA: [.53, .06, .47, .40], LB: [0, .55, .47, .40], RB: [.53, .55, .47, .40] } as const;
type Key = keyof typeof SRC;
const LOOP = 20;
const LEVELS = [0, .26, .52, .78, 1];

const fract = (x: number) => x - Math.floor(x);
const hash = (a: number, b: number) => fract(Math.sin(a * 127.1 + b * 311.7) * 43758.5453);
const clamp = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
const smooth = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const mixAt = (t: number, on: number, off: number, dur: number) => smooth(on, on + dur, t) * (1 - smooth(off, off + dur, t));

export function HandsCanvas({ paused = false }: { paused?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    const fA = document.createElement('canvas');
    const fB = document.createElement('canvas');
    const cA = fA.getContext('2d', { willReadFrequently: true })!;
    const cB = fB.getContext('2d', { willReadFrequently: true })!;
    const tiles = {} as Record<Key, HTMLCanvasElement>;
    let loaded = false;
    let W = 0, H = 0, DPR = 1, step = 7, rowStep = 14, cols = 0, rows = 0, R = 3;
    let seeds = new Float32Array(0);

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      W = box.width; H = box.height;
      DPR = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = W * DPR; canvas.height = H * DPR;
      step = Math.max(4, W / 280); rowStep = step * 1.45;
      cols = Math.ceil(W / step); rows = Math.ceil(H / rowStep); R = step * .46;
      fA.width = fB.width = cols; fA.height = fB.height = rows;
      seeds = new Float32Array(cols * rows);
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) seeds[j * cols + i] = .55 * hash(i, j) + .45 * hash(j * 3.1, 7.7);
    };

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      (Object.keys(SRC) as Key[]).forEach(key => {
        const [x, y, w, h] = SRC[key];
        const sw = img.width * w, sh = img.height * h;
        const tile = document.createElement('canvas');
        tile.width = 420; tile.height = Math.round(420 * sh / sw);
        const tc = tile.getContext('2d')!;
        tc.imageSmoothingQuality = 'high';
        tc.drawImage(img, img.width * x, img.height * y, sw, sh, 0, 0, tile.width, tile.height);
        tiles[key] = tile;
      });
      loaded = true;
    };
    img.src = SHEET;

    const drawHand = (c: CanvasRenderingContext2D, tile: HTMLCanvasElement, left: boolean, t: number) => {
      const portrait = H > W;
      const a = 2 * Math.PI * t / LOOP, ph = left ? 0 : Math.PI;
      const hw = W * (portrait ? .66 : .53);
      const hh = hw * (.40 * 1520) / (.47 * 2688);
      const cy = H * (portrait ? .66 : .54);
      const reach = (.035 * Math.sin(a + ph) + .012 * Math.sin(2 * a + 1.3 + ph)) * W;
      const scale = 1 + .07 * Math.sin(a + .9 + ph);
      const rot = (left ? 1 : -1) * .045 * Math.sin(a + 2.1 + ph);
      const x = left ? reach - W * .045 : W - hw + W * .045 - reach;
      const px = left ? 0 : W;
      c.setTransform(cols / W, 0, 0, rows / H, 0, 0);
      c.translate(px, cy); c.rotate(rot); c.scale(scale, scale); c.translate(-px, -cy);
      c.drawImage(tile, x, cy - hh / 2, hw, hh);
    };

    const render = (time: number) => {
      const t = ((time % LOOP) + LOOP) % LOOP;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.clearRect(0, 0, W, H);
      if (!loaded || !cols || !rows) return;
      for (const [c, l, r] of [[cA, 'LA', 'RA'], [cB, 'LB', 'RB']] as const) {
        c.setTransform(1, 0, 0, 1, 0, 0);
        c.fillStyle = '#fff'; c.fillRect(0, 0, cols, rows);
        drawHand(c, tiles[l], true, t);
        drawHand(c, tiles[r], false, t);
      }
      const dA = cA.getImageData(0, 0, cols, rows).data;
      const dB = cB.getImageData(0, 0, cols, rows).data;
      const mL = mixAt(t, 6.2, 14.6, 1.6), mR = mixAt(t, 2.4, 10.4, 1.6);
      const tick = Math.floor(t * 7);
      const portrait = H > W;
      const qW = portrait ? .44 : .2, qY = portrait ? .33 : .385;
      ctx.fillStyle = '#0d0d0d';
      ctx.beginPath();
      for (let j = 0; j < rows; j++) {
        const shift = hash(j, tick) > .965 ? Math.round((hash(tick, j) - .5) * 8) : 0;
        const ey = ((j + .5) * rowStep / H - qY) / .085;
        for (let i = 0; i < cols; i++) {
          const seed = seeds[j * cols + i];
          const m = i < cols / 2 ? mL : mR;
          const si = clamp(i - shift, 0, cols - 1);
          const data = seed < m ? dB : dA;
          const lum = data[(j * cols + si) * 4] / 255;
          let v = clamp((1 - lum - .12) / .55, 0, 1);
          if (v <= 0) continue;
          if (m > .001 && m < .999) {
            const d = Math.abs(seed - m);
            if (d < .12) { v *= d / .12; if (hash(i + tick, j) <= .4) v *= .3; }
          }
          v *= .86 + .14 * Math.sin(t * 3.2 + seed * 40);
          const cx = Math.abs((i + .5) / cols - .5);
          v *= smooth(.035, .11, cx);
          v *= smooth(.85, 1.25, Math.hypot(cx / qW, ey));
          let level = 0;
          for (let k = LEVELS.length - 1; k > 0; k--) if (v >= LEVELS[k] - .13) { level = k; break; }
          if (!level) continue;
          const rad = level === 1 ? R * .38 : R * LEVELS[level];
          const x = (i + .5) * step, y = (j + .5) * rowStep;
          ctx.moveTo(x + rad, y);
          ctx.arc(x, y, rad, 0, Math.PI * 2);
        }
      }
      ctx.fill();
    };

    resize();
    window.addEventListener('resize', resize);
    let raf = 0, last = performance.now(), clock = 0;
    const frame = (now: number) => {
      if (!pausedRef.current) clock += (now - last) / 1000;
      last = now;
      render(clock);
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    (window as unknown as { __render?: (t: number) => void }).__render = render;
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);

  return <canvas ref={ref} className="k-dots" aria-hidden="true" />;
}

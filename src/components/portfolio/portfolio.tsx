'use client';

import { InteractiveHoverLink } from '@/components/ui/interactive-hover-link';
import { useEffect, useState } from 'react';
import { SiAnimedotjs, SiArduino, SiCss, SiGithub, SiHtml5, SiNumpy, SiPandas, SiTailwindcss, SiVite, SiClaude, SiCplusplus, SiCursor, SiGit, SiGooglegemini, SiJavascript, SiPython, SiReact, SiSupabase, SiThreedotjs, SiTypescript, SiVercel } from 'react-icons/si';
import { BiLogoHeroku } from 'react-icons/bi';
import { BsOpenai } from 'react-icons/bs';

// Antigravity's arch, from its official logo, in one colour to match the loop.
const AntigravityIcon = () => <svg viewBox="12 16 88 82" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M89.6992 93.695C94.3659 97.195 101.366 94.8617 94.9492 88.445C75.6992 69.7783 79.7825 18.445 55.8659 18.445C31.9492 18.445 36.0325 69.7783 16.7825 88.445C9.78251 95.445 17.3658 97.195 22.0325 93.695C40.1159 81.445 38.9492 59.8617 55.8659 59.8617C72.7825 59.8617 71.6159 81.445 89.6992 93.695Z"/></svg>;
import LogoLoopJs from '@/components/LogoLoop';
import type { ComponentType } from 'react';

// LogoLoop ships as untyped JS; describe the props this page uses.
const LogoLoop = LogoLoopJs as unknown as ComponentType<Record<string, unknown>>;
import { HandsCanvas } from './hands-canvas';
import { SiteNav } from './site-nav';

const stack = [
  { node: <SiPython />, title: 'python', href: 'https://www.python.org' },
  { node: <SiTypescript />, title: 'typescript', href: 'https://www.typescriptlang.org' },
  { node: <SiJavascript />, title: 'javascript', href: 'https://developer.mozilla.org/docs/Web/JavaScript' },
  { node: <SiReact />, title: 'react', href: 'https://react.dev' },
  { node: <SiThreedotjs />, title: 'three.js', href: 'https://threejs.org' },
  { node: <SiCplusplus />, title: 'c++', href: 'https://isocpp.org' },
  { node: <SiHtml5 />, title: 'html', href: 'https://developer.mozilla.org/docs/Web/HTML' },
  { node: <SiCss />, title: 'css', href: 'https://developer.mozilla.org/docs/Web/CSS' },
  { node: <SiTailwindcss />, title: 'tailwind css', href: 'https://tailwindcss.com' },
  { node: <SiAnimedotjs />, title: 'anime.js', href: 'https://animejs.com' },
  { node: <SiPandas />, title: 'pandas', href: 'https://pandas.pydata.org' },
  { node: <SiNumpy />, title: 'numpy', href: 'https://numpy.org' },
  { node: <SiVite />, title: 'vite', href: 'https://vite.dev' },
  { node: <SiArduino />, title: 'arduino', href: 'https://www.arduino.cc' },
  { node: <SiGit />, title: 'git', href: 'https://git-scm.com' },
  { node: <SiGithub />, title: 'github', href: 'https://github.com' },
  { node: <SiSupabase />, title: 'supabase', href: 'https://supabase.com' },
  { node: <BiLogoHeroku />, title: 'heroku', href: 'https://www.heroku.com' },
  { node: <SiVercel />, title: 'vercel', href: 'https://vercel.com' },
  { node: <BsOpenai />, title: 'codex', href: 'https://openai.com/codex' },
  { node: <SiGooglegemini />, title: 'gemini', href: 'https://gemini.google.com' },
  { node: <SiClaude />, title: 'claude', href: 'https://claude.ai' },
  { node: <SiCursor />, title: 'cursor', href: 'https://cursor.com' },
  { node: <AntigravityIcon />, title: 'antigravity', href: 'https://antigravity.google' },
];

export function Portfolio() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(media.matches);
    const onChange = () => setReduced(media.matches);
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return <div className="k-page">
    <section className="k-hero">
      <HandsCanvas paused={reduced} />
      <SiteNav />
      <div className="k-copy">
        <h1><span>the best way to predict the future</span>is to invent it.</h1>
        <p className="k-sub">cs @ boston university, class of 2030</p>
        <div className="k-cta"><InteractiveHoverLink href="/projects">see my work</InteractiveHoverLink></div>
      </div>
      <div className="k-stack"><LogoLoop logos={stack} speed={40} direction="left" logoHeight={22} gap={56} labels="inline" pauseOnHover scaleOnHover fadeOut ariaLabel="Languages and tools" /></div>
    </section>
  </div>;
}

'use client';

import { InteractiveHoverLink } from '@/components/ui/interactive-hover-link';
import { useEffect, useState } from 'react';
import { SiClaude, SiCplusplus, SiCursor, SiGit, SiGooglegemini, SiJavascript, SiPython, SiReact, SiSupabase, SiThreedotjs, SiTypescript, SiVercel } from 'react-icons/si';
import { BiLogoHeroku } from 'react-icons/bi';
import { BsOpenai } from 'react-icons/bs';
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
  { node: <SiGit />, title: 'git', href: 'https://git-scm.com' },
  { node: <SiSupabase />, title: 'supabase', href: 'https://supabase.com' },
  { node: <BiLogoHeroku />, title: 'heroku', href: 'https://www.heroku.com' },
  { node: <SiVercel />, title: 'vercel', href: 'https://vercel.com' },
  { node: <BsOpenai />, title: 'codex', href: 'https://openai.com/codex' },
  { node: <SiGooglegemini />, title: 'gemini', href: 'https://gemini.google.com' },
  { node: <SiClaude />, title: 'claude', href: 'https://claude.ai' },
  { node: <SiCursor />, title: 'cursor', href: 'https://cursor.com' },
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

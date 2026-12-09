import Link from 'next/link';
import { BrandName } from './brand-name';
import { InteractiveHoverLink } from '@/components/ui/interactive-hover-link';

export const GITHUB = 'https://github.com/Coded-To-The-Max';
export const LINKEDIN = 'https://www.linkedin.com/in/max-zhou-0282b3431';
export const EMAIL = 'mailto:maxliyang.zhou@gmail.com';

export function SiteNav({ current }: { current?: 'projects' | 'blog' }) {
  return <nav className="k-nav" aria-label="Primary navigation">
    <BrandName />
    <Link className={`k-link ${current === 'projects' ? 'is-current' : ''}`} href="/projects" aria-current={current === 'projects' ? 'page' : undefined}>projects</Link>
    <Link className={`k-link ${current === 'blog' ? 'is-current' : ''}`} href="/blog" aria-current={current === 'blog' ? 'page' : undefined}>blog</Link>
    <a className="k-link k-ext" href={GITHUB} target="_blank" rel="noreferrer">github</a>
    <a className="k-link k-ext" href={LINKEDIN} target="_blank" rel="noreferrer">linkedin</a>
    <InteractiveHoverLink className="k-pill" href={EMAIL}>get in touch</InteractiveHoverLink>
  </nav>;
}

export function SiteFooter() {
  return <footer className="k-footer"><span>© {new Date().getFullYear()} max zhou</span><a href={GITHUB} target="_blank" rel="noreferrer">github</a><a href={LINKEDIN} target="_blank" rel="noreferrer">linkedin</a><a href={EMAIL}>email</a></footer>;
}

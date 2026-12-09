import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

// Link version of Magic UI's InteractiveHoverButton: same dot-grows-and-label-slides hover,
// rendered as an anchor so it can navigate (a <button> inside a link is invalid HTML).
export function InteractiveHoverLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  const inner = <>
    <span className="ihl-row"><span className="ihl-dot" aria-hidden="true" /><span className="ihl-label">{children}</span></span>
    <span className="ihl-hover" aria-hidden="true"><span>{children}</span><ArrowRight size={16} /></span>
  </>;
  const cls = cn('ihl', className);
  return href.startsWith('/') ? <Link href={href} className={cls}>{inner}</Link> : <a href={href} className={cls}>{inner}</a>;
}

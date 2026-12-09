import { FlickeringGrid } from '@/components/ui/flickering-grid';
import { TextAnimate } from '@/components/ui/text-animate';

export function PageTitle({ children }: { children: string }) {
  return <><div className="k-title-band">
    <FlickeringGrid className="k-title-grid" squareSize={3} gridGap={6} color="#111111" maxOpacity={0.14} flickerChance={0.08} />
    <TextAnimate as="h1" by="character" animation="blurInUp" duration={0.6} once className="k-title">{children}</TextAnimate>
  </div><div className="k-divider" aria-hidden="true">·</div></>;
}

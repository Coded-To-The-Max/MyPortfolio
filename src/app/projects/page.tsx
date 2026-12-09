import type { Metadata } from 'next';
import { projects } from '@/components/portfolio/projects';
import { SiteFooter, SiteNav } from '@/components/portfolio/site-nav';
import { PageTitle } from '@/components/portfolio/page-title';
import { BlurFade } from '@/components/ui/blur-fade';
import { MagicCard } from '@/components/ui/magic-card';

export const metadata: Metadata = { title: 'projects • max zhou' };

export default function ProjectsPage() {
  return <div className="k-page">
    <SiteNav current="projects" />
    <main className="k-main">
      <PageTitle>projects</PageTitle>
      {projects.map((project, i) => <BlurFade key={project.name} delay={0.08 * i} inView><MagicCard className="k-card" gradientSize={240} gradientColor="#ebebe6" gradientOpacity={0.9} gradientFrom="#111111" gradientTo="#b5b5b0"><article className="k-entry">
        <h2><a href={project.href} target="_blank" rel="noreferrer">{project.name}</a></h2>
        <p className="k-meta">{project.language} · {project.when}</p>
        <p>{project.description}</p>
      </article></MagicCard></BlurFade>)}
    </main>
    <SiteFooter />
  </div>;
}

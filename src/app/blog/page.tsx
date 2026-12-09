import type { Metadata } from 'next';
import { posts } from '@/components/portfolio/posts';
import { SiteFooter, SiteNav } from '@/components/portfolio/site-nav';
import { PageTitle } from '@/components/portfolio/page-title';
import { BlurFade } from '@/components/ui/blur-fade';
import { ScrollProgress } from '@/components/ui/scroll-progress';

export const metadata: Metadata = { title: 'blog • max zhou' };

export default function BlogPage() {
  return <div className="k-page">
    <ScrollProgress className="k-progress" />
    <SiteNav current="blog" />
    <main className="k-main">
      <PageTitle>blog</PageTitle>
      {posts.map((post, i) => <BlurFade key={post.title} delay={0.08 * i} inView><article className="k-entry k-post">
        <h2>{post.title}</h2>
        <p className="k-meta"><time dateTime={post.dateTime}>{post.date}</time></p>
        {post.paragraphs.map(text => <p key={text.slice(0, 24)}>{text}</p>)}
      </article></BlurFade>)}
    </main>
    <SiteFooter />
  </div>;
}

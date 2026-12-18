import Link from 'next/link';
import SiteNav from '@/components/site-nav';
import { projects } from '@/lib/projects';

export default function NotFound() {
  return (
    <div className="project-page">
      <SiteNav active="project" note="404 / OUT OF FRAME" projectCount={projects.length} />
      <main>
        <section className="detail-hero">
          <p className="eyebrow">404 / OUT OF FRAME</p>
          <h1>This page isn&rsquo;t in the cut.</h1>
          <p className="detail-line">Let&rsquo;s get you back to the work.</p>
          <Link href="/work" className="notfound-back">Explore all projects →</Link>
        </section>
      </main>
    </div>
  );
}

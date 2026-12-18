'use client';

import { useEffect, useRef, useState } from 'react';
import { projectArtwork } from '@/lib/brand-artwork';
import { filmStill } from '@/lib/media';
import type { Project } from '@/lib/projects';

function BrandArtwork({ project }: { project: Project }) {
  const art = projectArtwork[project.slug];
  if (!art) {
    return (
      <strong>
        {project.cover.split(' / ').map((word, index) => (
          <span key={index}>{word}</span>
        ))}
      </strong>
    );
  }

  const className = [
    'project-logo-surface',
    art.fullBleed ? 'full-bleed' : '',
    art.fullBleed && project.slug === 'phurr' ? 'phurr-artwork' : '',
    art.dark ? 'logo-dark' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span className={className}>
      <img
        src={`/brands/${art.file}`}
        alt={`${project.name} brand artwork`}
        loading="lazy"
        width="320"
        height="180"
      />
    </span>
  );
}

export default function ProjectArtwork({ project }: { project: Project }) {
  const still = filmStill(project.slug);
  const [failed, setFailed] = useState(false);
  const image = useRef<HTMLImageElement>(null);

  // An image that failed before hydration never fires onError for React.
  useEffect(() => {
    const img = image.current;
    if (img?.complete && img.naturalWidth < 120) setFailed(true);
  }, [still]);

  if (!still || failed) return <BrandArtwork project={project} />;

  return (
    <span className="project-logo-surface full-bleed video-thumbnail">
      <img
        ref={image}
        src={still}
        alt={`Still from the ${project.name} film`}
        loading="lazy"
        width="1280"
        height="720"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        onLoad={(event) => {
          // Drive answers some private files with a tiny placeholder image.
          if (event.currentTarget.naturalWidth < 120) setFailed(true);
        }}
      />
    </span>
  );
}

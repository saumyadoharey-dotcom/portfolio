import { projectProof } from '@/lib/project-proof';

export function driveFileId(url: string) {
  const match = url.match(/\/d\/([\w-]+)/) || url.match(/[?&]id=([\w-]+)/);
  return match?.[1] ?? null;
}

export function youtubeId(url: string) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes('youtu.be')) return parsed.pathname.slice(1) || null;
    if (parsed.hostname.includes('youtube.com')) {
      if (parsed.pathname.startsWith('/shorts/')) return parsed.pathname.split('/')[2] || null;
      return parsed.searchParams.get('v');
    }
  } catch {}
  return null;
}

/**
 * A still frame from a project's film, used as its cover.
 * YouTube serves thumbnails publicly. Drive only serves them for files
 * shared as "Anyone with the link"; callers fall back to brand artwork
 * when the image fails to load.
 */
export function filmStill(slug: string) {
  const film = projectProof[slug]?.items.find(
    (item) => item.type === 'youtube' || item.type === 'drive-video',
  );
  if (!film) return null;
  if (film.type === 'youtube') {
    const id = youtubeId(film.url);
    return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null;
  }
  const id = driveFileId(film.url);
  return id ? `https://drive.google.com/thumbnail?id=${id}&sz=w1280` : null;
}

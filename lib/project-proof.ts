export type ProofItemType = 'youtube' | 'drive-pdf' | 'drive-video' | 'image' | 'figma' | 'website' | 'deck' | 'link';

export type ProofItem = {
  type: ProofItemType;
  title: string;
  description?: string;
  url: string;
  actionLabel?: string;
};

export type ProjectProof = {
  intro: string;
  items: ProofItem[];
};

/**
 * Add only real, approved work samples here.
 * Google Drive files must be set to "Anyone with the link — Viewer".
 * Paste the ordinary share URL; the component converts Drive file links
 * to preview embeds for PDFs and videos.
 *
 * For images, use a path under /public, e.g. /proof/phurr/missing-poster.webp.
 * For YouTube, paste the regular watch or youtu.be URL.
 * 'figma' embeds a Figma prototype; 'website' embeds a live site;
 * 'deck' shows a Canva (or similar) presentation as a link card.
 */
export const projectProof: Record<string, ProjectProof> = {
  hoopr: {
    intro: 'The finished film.',
    items: [{
      type: 'drive-video',
      title: 'Final film',
      description: 'Directed, shot and edited by me.',
      url: 'https://drive.google.com/file/d/1gI1x108-fLx95v5cEfvoKtt73QMkWgXE/view?usp=drive_link',
    }],
  },
  milld: {
    intro: 'The first of my two Mill’d videos.',
    items: [{
      type: 'drive-video',
      title: 'Final film',
      description: 'Written, directed, shot and edited by me.',
      url: 'https://drive.google.com/file/d/1RNoV3rDt0KMaTL9hiuvArIrY5gjVUKGi/view?usp=drive_link',
    }],
  },
  woktok: {
    intro: 'The finished UGC-style ad.',
    items: [{
      type: 'drive-video',
      title: 'Final ad',
      description: 'Performed, shot and edited by me.',
      url: 'https://drive.google.com/file/d/1XXUHLZdBTyMfL621gkkrqR4CBJZX82BN/view?usp=drive_link',
    }],
  },
  'eat-kried': {
    intro: 'The finished film.',
    items: [{
      type: 'drive-video',
      title: 'Final film',
      description: 'Scripted, directed, shot and edited by me.',
      url: 'https://drive.google.com/file/d/1LvpZxV5d-wS1_9Dnr40L0gjCofvbp4Zg/view?usp=drive_link',
    }],
  },
  'green-packaging': {
    intro: 'The full Margins & Meals episode.',
    items: [{
      type: 'youtube',
      title: 'Margins & Meals: Green Packaging',
      description: 'Researched, written, directed, shot and edited by me.',
      url: 'https://youtu.be/_qdZbwa6ktA?si=5bUc0_FOaRYrbkDV',
    }],
  },
  'popcorn-pricing': {
    intro: 'The full Margins & Meals episode.',
    items: [{
      type: 'youtube',
      title: 'Margins & Meals: The Price of Popcorn',
      description: 'Researched, written, directed, shot and edited by me.',
      url: 'https://youtu.be/e5GudnURYBo?si=Cbf2nIVTuBsGx-BB',
    }],
  },
  sportsyard: {
    intro: 'The brand research, as presented.',
    items: [{
      type: 'deck',
      title: 'Brand research deck',
      description: 'My research into the Sportsyard brand.',
      url: 'https://canva.link/c9gfravomc5d9tp',
      actionLabel: 'Open deck ↗',
    }],
  },
  'epicure-robotics': {
    intro: 'Identity explorations and applications.',
    items: [{
      type: 'deck',
      title: 'Identity system deck',
      description: 'The E + R identity, with cup and vending-machine applications.',
      url: 'https://canva.link/sywx1e4f6cqs68l',
      actionLabel: 'Open deck ↗',
    }],
  },
  cotopay: {
    intro: 'The interactive landing-page prototype.',
    items: [{
      type: 'figma',
      title: 'Landing-page prototype',
      description: 'Interactive Figma prototype, including the hero micro-interactions.',
      url: 'https://www.figma.com/proto/YsxC3oy3uTr6E8PrJ0XDAN/cotopay?node-id=78-450&viewport=152%2C59%2C0.07&t=KY3MwTQW2Km0ht3E-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=161%3A395&page-id=0%3A1&show-proto-sidebar=1',
      actionLabel: 'Open in Figma ↗',
    }],
  },
  'framer-hosting': {
    intro: 'The redesign, live and clickable.',
    items: [{
      type: 'website',
      title: 'Live redesign',
      description: 'The hosting-page concept, built and published in Framer.',
      url: 'https://amazing-weather-951289.framer.app',
      actionLabel: 'Visit live site ↗',
    }],
  },
  'krismar-marbles': {
    intro: 'The research and pitch, as presented.',
    items: [{
      type: 'deck',
      title: 'Research & pitch deck',
      description: 'Performance-marketing research and the pitch built on it.',
      url: 'https://canva.link/3rtpdobenzd75qw',
      actionLabel: 'Open deck ↗',
    }],
  },
  bsff: {
    intro: 'Campaign planning, audience thinking and measurement.',
    items: [],
  },
  'house-of-andhra': {
    intro: 'The brand strategy, as presented.',
    items: [{
      type: 'deck',
      title: 'Brand strategy deck',
      description: 'House of Andhra through the 7Ps marketing mix.',
      url: 'https://canva.link/8iiefh7o9chlfjl',
      actionLabel: 'Open deck ↗',
    }],
  },
  'asan-cup': {
    intro: 'Campaign strategy and content routes.',
    items: [{
      type: 'deck',
      title: 'Campaign strategy deck',
      description: 'The Gen Z campaign, including the “girlfriend’s guide” content route.',
      url: 'https://canva.link/tn8b39f3ry4upy3',
      actionLabel: 'Open deck ↗',
    }],
  },
  phurr: {
    intro: 'Creator strategy and launch narrative.',
    items: [{
      type: 'deck',
      title: 'Launch campaign deck',
      description: 'The creator strategy and the “PHURR KUTHE AAHE?” mystery launch.',
      url: 'https://canva.link/210jqjqpywbj9l6',
      actionLabel: 'Open deck ↗',
    }],
  },
};

import type { Lang } from '../i18n/ui';

type Localized = Record<Lang, string>;

export interface Project {
  id: string;
  title: string;
  category: Localized;
  description: Localized;
  technologies: readonly string[];
  /** Live URL. Omit while the project has no public link. */
  url?: string;
  /** Image path under /public, or null to use the CSS preview. */
  image?: string;
  imageAlt?: Localized;
  /** `placeholder` cards show no technologies, claims or links. */
  status: 'live' | 'placeholder';
  /** Future case study slug, used when a dedicated page exists. */
  caseStudy?: string;
}

export const projects: Project[] = [
  {
    id: '01',
    title: 'DUCKMAN',
    category: {
      it: 'Progetto personale · Sito sperimentale',
      en: 'Personal project · Experimental website',
    },
    description: {
      it: 'Un sito sperimentale in italiano con countdown, titoli glitch, effetti scanline e una scena 3D con un’anatra renderizzata in Three.js. Online su Netlify.',
      en: 'An experimental Italian-language site with a countdown, glitch headlines, scanline effects and a 3D duck scene rendered with Three.js. Live on Netlify.',
    },
    technologies: ['Astro', 'Three.js', 'Netlify'],
    url: 'https://duckmanreal.netlify.app/',
    image: '/projects/duckman.jpg',
    imageAlt: {
      it: 'Screenshot della homepage di DUCKMAN con il titolo, il countdown e l’anatra 3D',
      en: 'Screenshot of the DUCKMAN homepage with the title, countdown and 3D duck',
    },
    status: 'live',
  },
  {
    id: '02',
    // TODO: add the technologies and live URL once verified. No repository was found under the GitHub account
    // (github.com/Kevinxvii), so the stack is intentionally left empty.
    title: 'Kitsu Tracker',
    category: {
      it: 'Progetto personale · Anime tracker',
      en: 'Personal project · Anime tracker',
    },
    description: {
      it: 'Un tracker per anime: salva i progressi, cerca titoli e gestisce i preferiti da un unico posto, con registrazione e accesso.',
      en: 'An anime tracker: save your progress, search titles and manage favourites in one place, with sign-up and login.',
    },
    technologies: [],
    image: '/projects/kitsu-tracker.jpg',
    imageAlt: {
      it: 'Screenshot della homepage di Kitsu Tracker con il titolo, i pulsanti di accesso e i titoli popolari',
      en: 'Screenshot of the Kitsu Tracker homepage with the headline, login buttons and popular titles',
    },
    status: 'live',
  },
];

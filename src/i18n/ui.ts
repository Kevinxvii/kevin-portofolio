export const languages = {
  it: { name: 'Italiano', code: 'IT', locale: 'it-IT' },
  en: { name: 'English', code: 'EN', locale: 'en-US' },
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'it';

const it = {
  'meta.title': 'Kevin Kulejmani — Sviluppatore web freelance',
  'meta.description':
    'Sviluppatore web freelance in Italia: siti e interfacce responsive, con attenzione a design, prestazioni e dettagli interattivi.',

  'a11y.skip': 'Vai al contenuto',
  'a11y.home': 'Kevin Kulejmani, torna alla home',
  'a11y.mainNav': 'Navigazione principale',
  'a11y.langSwitch': 'Scegli la lingua',
  'a11y.visitLive': 'Visita il sito live di',
  'a11y.placeholder': 'Progetto in preparazione, dettagli non ancora disponibili',

  'nav.projects': 'Progetti',
  'nav.services': 'Servizi',
  'nav.about': 'Chi sono',
  'nav.cta': 'Contattami',

  'hero.eyebrow': 'Sviluppatore web freelance · Italia',
  'hero.title': 'Creo esperienze digitali. Pensate per lasciare il segno.',
  'hero.copy':
    'Sono Kevin Kulejmani, sviluppatore freelance. Realizzo siti e interfacce web responsive, con attenzione al design, alle prestazioni e ai dettagli interattivi.',
  'hero.ctaProjects': 'Esplora i progetti',
  'hero.ctaContact': 'Contattami',
  'hero.meta1': 'Responsive',
  'hero.meta2': 'Performance',
  'hero.meta3': 'Interazioni',
  'hero.scene': 'Oggetto 3D decorativo',

  'projects.eyebrow': 'Lavori selezionati',
  'projects.title': 'Progetti',
  'projects.intro':
    'Progetti personali e sperimentali. Ogni scheda è pensata per diventare, in futuro, un caso studio completo.',
  'projects.visit': 'Visita il sito',
  'projects.tech': 'Tecnologie',
  'projects.previewLabel': 'Anteprima',
  'projects.comingSoon': 'In preparazione',

  'services.eyebrow': 'Servizi',
  'services.title': 'Come posso aiutarti',
  'services.intro':
    'Lavoro su progetti di dimensioni contenute e medie, con un confronto chiaro su obiettivi, tempi e priorità.',
  'services.1.title': 'Siti web aziendali e landing page',
  'services.1.copy':
    'Siti chiari e veloci per presentare la tua attività e portare richieste di contatto. Struttura, testi leggibili e SEO di base.',
  'services.2.title': 'Interfacce responsive e interazioni web',
  'services.2.copy':
    'Layout che funzionano su telefono, tablet e desktop, con animazioni misurate e accessibili che rendono l’esperienza più chiara, senza appesantire la pagina.',
  'services.3.title': 'Applicazioni web front-end',
  'services.3.copy':
    'Interfacce per applicazioni web: pagine dinamiche, dashboard e flussi interattivi. Integrazioni e backend complessi vengono valutati caso per caso.',

  'about.eyebrow': 'Chi sono',
  'about.title': 'Design e tecnologia, nello stesso progetto.',
  'about.p1':
    'Mi interessa l’intersezione tra design e tecnologia: costruire esperienze digitali utili, che le persone capiscono e usano volentieri.',
  'about.p2':
    'Presto molta attenzione ai dettagli dell’interfaccia e al comportamento su ogni dispositivo. Spaziature, tipografia, responsive e prestazioni fanno parte del lavoro, non di una rifinitura finale.',
  'about.p3':
    'Lavoro in modo pratico e iterativo: partiamo dall’obiettivo, ti mostro versioni concrete presto e aggiustiamo insieme. Comunicazione chiara in ogni fase.',
  'about.approach': 'Metodo',
  'about.step1': 'Ascolto',
  'about.step2': 'Prototipo',
  'about.step3': 'Iterazione',
  'about.step4': 'Rilascio',
  'about.stack': 'Stack',

  'contact.eyebrow': 'Contatti',
  'contact.title': 'Hai un progetto in mente?',
  'contact.copy':
    'Scrivimi cosa vuoi realizzare, con obiettivi, tempi e idee. Ti rispondo con i prossimi passi.',
  'contact.cta': 'Scrivimi via email',
  'contact.email': 'Email',
  'contact.github': 'GitHub',
  'contact.linkedin': 'LinkedIn',
  'contact.fiverr': 'Fiverr',
  'contact.pending': 'Profilo da aggiungere',

  'footer.role': 'Sviluppatore web freelance',
  'footer.top': 'Torna su',
} as const;

export type UIKey = keyof typeof it;

// Every key must exist in both languages; `satisfies` makes a missing translation a type error.
const en = {
  'meta.title': 'Kevin Kulejmani — Freelance web developer',
  'meta.description':
    'Freelance web developer based in Italy: responsive websites and interfaces with a focus on design, performance and interactive detail.',

  'a11y.skip': 'Skip to content',
  'a11y.home': 'Kevin Kulejmani, back to home',
  'a11y.mainNav': 'Main navigation',
  'a11y.langSwitch': 'Choose language',
  'a11y.visitLive': 'Visit the live site of',
  'a11y.placeholder': 'Project in progress, details not yet available',

  'nav.projects': 'Projects',
  'nav.services': 'Services',
  'nav.about': 'About',
  'nav.cta': 'Contact me',

  'hero.eyebrow': 'Freelance web developer · Italy',
  'hero.title': 'I build digital experiences. Designed to stand out.',
  'hero.copy':
    'I’m Kevin Kulejmani, a freelance developer building responsive websites and interfaces with a focus on design, performance and thoughtful interactions.',
  'hero.ctaProjects': 'Explore projects',
  'hero.ctaContact': 'Contact me',
  'hero.meta1': 'Responsive',
  'hero.meta2': 'Performance',
  'hero.meta3': 'Interactions',
  'hero.scene': 'Decorative 3D object',

  'projects.eyebrow': 'Selected work',
  'projects.title': 'Projects',
  'projects.intro':
    'Personal and experimental projects. Each card is built to become a full case study later on.',
  'projects.visit': 'Visit the site',
  'projects.tech': 'Technologies',
  'projects.previewLabel': 'Preview',
  'projects.comingSoon': 'In progress',

  'services.eyebrow': 'Services',
  'services.title': 'How I can help',
  'services.intro':
    'I work on small and medium projects, with a clear conversation about goals, timing and priorities.',
  'services.1.title': 'Business websites and landing pages',
  'services.1.copy':
    'Clear, fast sites that present your business and bring in enquiries. Solid structure, readable copy and basic SEO.',
  'services.2.title': 'Responsive interfaces and interactive web experiences',
  'services.2.copy':
    'Layouts that work on phone, tablet and desktop, with measured, accessible motion that makes the experience clearer without weighing the page down.',
  'services.3.title': 'Front-end web applications',
  'services.3.copy':
    'Interfaces for web applications: dynamic pages, dashboards and interactive flows. Complex integrations and back-end work are scoped case by case.',

  'about.eyebrow': 'About',
  'about.title': 'Design and technology, in the same project.',
  'about.p1':
    'I’m interested in where design and technology meet: building useful digital experiences that people understand and enjoy using.',
  'about.p2':
    'I pay close attention to interface details and how things behave on every device. Spacing, typography, responsiveness and performance are part of the work, not a final polish.',
  'about.p3':
    'I work in a practical, iterative way: we start from the goal, I show you concrete versions early, and we adjust together. Clear communication at every stage.',
  'about.approach': 'Approach',
  'about.step1': 'Listen',
  'about.step2': 'Prototype',
  'about.step3': 'Iterate',
  'about.step4': 'Release',
  'about.stack': 'Stack',

  'contact.eyebrow': 'Contact',
  'contact.title': 'Have a project in mind?',
  'contact.copy':
    'Tell me what you want to build, with goals, timing and ideas. I’ll reply with the next steps.',
  'contact.cta': 'Email me',
  'contact.email': 'Email',
  'contact.github': 'GitHub',
  'contact.linkedin': 'LinkedIn',
  'contact.fiverr': 'Fiverr',
  'contact.pending': 'Profile to be added',

  'footer.role': 'Freelance web developer',
  'footer.top': 'Back to top',
} satisfies Record<UIKey, string>;

export const ui: Record<Lang, Record<UIKey, string>> = { it, en };

/**
 * Traductions de l'interface (le contenu du portfolio est dans config.js).
 * Dans le HTML : data-i18n="clé" (texte), data-i18n-aria="clé" (aria-label).
 */
export const LANGS = ['fr', 'en'];

const UI = {
  fr: {
    'meta.description':
      'Portfolio de Bilal Bakrim, DevSecOps Engineer (infrastructure IT, cybersécurité, data) : parcours, compétences, projets et CV. Un voyage en 3D à travers mes projets.',
    'loader.init': 'Initialisation…',
    'loader.github': 'Connexion à GitHub…',
    'loader.universe': 'Génération de l’univers…',
    'nav.aria': 'Navigation principale',
    'nav.top': 'Retour en haut',
    'nav.about': 'À propos',
    'nav.skills': 'Compétences',
    'nav.journey': 'Parcours',
    'nav.projects': 'Projets',
    'nav.contact': 'Contact',
    'lang.switch': 'Switch to English',
    'hero.explore': 'Explorer mes projets',
    'hero.cv': 'Télécharger mon CV',
    'hero.contact': 'Me contacter',
    'hero.scroll': 'Scroll pour décoller',
    'hero.scrollAria': 'Défiler vers la suite',
    'stats.projects.one': 'projet public',
    'stats.projects.many': 'projets publics',
    'stats.langs.one': 'langage',
    'stats.langs.many': 'langages',
    'stats.live': 'synchro GitHub',
    'stats.offline': 'mode hors-ligne',
    'about.label': '01 · À propos',
    'about.title1': 'Construire vite,',
    'about.title2': 'livrer sûr.',
    'about.langsAria': 'Langues parlées',
    'skills.label': '02 · Compétences',
    'skills.title': 'La boîte à outils',
    'journey.label': '03 · Parcours',
    'journey.title': 'Expérience & formation',
    'journey.experience': 'Expérience',
    'journey.education': 'Formation',
    'journey.current': 'en cours',
    'journey.upcoming': 'à venir',
    'projects.label': '04 · Projets',
    'projects.title': 'Chaque projet est une planète',
    'projects.intro': 'Chargés en direct depuis GitHub. Survole une planète et clique pour ouvrir son code.',
    'projects.code': 'Voir le code',
    'projects.demo': 'Démo',
    'projects.fallbackCategory': 'Projet',
    'projects.fallbackDescription': 'Projet disponible sur GitHub.',
    'projects.tip': 'ouvrir sur GitHub ↗',
    'contact.label': '05 · Contact',
    'contact.title1': 'Fin du voyage.',
    'contact.title2': 'On construit la suite ensemble ?',
    'contact.text':
      "Je recherche un poste d'ingénieur IT / DevSecOps à Genève à partir de septembre 2027. Appelle-moi ou télécharge mon CV.",
    'contact.email': 'Email',
    'contact.cv': 'CV (PDF)',
    'footer.made': 'Fait main avec Three.js',
  },
  en: {
    'meta.description':
      "Bilal Bakrim's portfolio, DevSecOps Engineer (IT infrastructure, cybersecurity, data): experience, skills, projects and résumé. A 3D journey through my projects.",
    'loader.init': 'Initialising…',
    'loader.github': 'Connecting to GitHub…',
    'loader.universe': 'Generating the universe…',
    'nav.aria': 'Main navigation',
    'nav.top': 'Back to top',
    'nav.about': 'About',
    'nav.skills': 'Skills',
    'nav.journey': 'Experience',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',
    'lang.switch': 'Passer en français',
    'hero.explore': 'Explore my projects',
    'hero.cv': 'Download my résumé',
    'hero.contact': 'Get in touch',
    'hero.scroll': 'Scroll to lift off',
    'hero.scrollAria': 'Scroll down',
    'stats.projects.one': 'public project',
    'stats.projects.many': 'public projects',
    'stats.langs.one': 'language',
    'stats.langs.many': 'languages',
    'stats.live': 'GitHub sync',
    'stats.offline': 'offline mode',
    'about.label': '01 · About',
    'about.title1': 'Build fast,',
    'about.title2': 'ship safe.',
    'about.langsAria': 'Spoken languages',
    'skills.label': '02 · Skills',
    'skills.title': 'The toolbox',
    'journey.label': '03 · Experience',
    'journey.title': 'Experience & education',
    'journey.experience': 'Experience',
    'journey.education': 'Education',
    'journey.current': 'current',
    'journey.upcoming': 'upcoming',
    'projects.label': '04 · Projects',
    'projects.title': 'Every project is a planet',
    'projects.intro': 'Loaded live from GitHub. Hover over a planet and click to open its code.',
    'projects.code': 'View code',
    'projects.demo': 'Demo',
    'projects.fallbackCategory': 'Project',
    'projects.fallbackDescription': 'Project available on GitHub.',
    'projects.tip': 'open on GitHub ↗',
    'contact.label': '05 · Contact',
    'contact.title1': 'End of the journey.',
    'contact.title2': "Shall we build what's next together?",
    'contact.text':
      "I'm looking for an IT / DevSecOps engineer position in Geneva from September 2027. Call me or download my résumé.",
    'contact.email': 'Email',
    'contact.cv': 'Résumé (PDF)',
    'footer.made': 'Handmade with Three.js',
  },
};

const STORAGE_KEY = 'lang';

function detect() {
  try {
    const param = new URLSearchParams(window.location.search).get('lang');
    if (LANGS.includes(param)) return param;
    const saved = localStorage.getItem(STORAGE_KEY);
    if (LANGS.includes(saved)) return saved;
  } catch {
    /* stockage désactivé */
  }
  const nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'fr';
  return nav.toLowerCase().startsWith('fr') ? 'fr' : 'en';
}

let lang = detect();

export const getLang = () => lang;

export function setLang(next) {
  if (!LANGS.includes(next)) return;
  lang = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* stockage désactivé */
  }
  // Lien partageable : ?lang=en, sans recharger la page
  const url = new URL(window.location.href);
  url.searchParams.set('lang', next);
  history.replaceState(null, '', url);
}

/** Texte d'interface */
export const t = (key) => UI[lang][key] ?? UI.fr[key] ?? key;

/** Texte de contenu : chaîne simple ou { fr, en } */
export function tr(value) {
  if (value && typeof value === 'object' && !Array.isArray(value) && 'fr' in value) {
    return value[lang] ?? value.fr;
  }
  return value;
}

/** Applique les traductions aux éléments statiques du HTML */
export function applyStatic(root = document) {
  document.documentElement.lang = lang;
  root.querySelectorAll('[data-i18n]').forEach((n) => {
    n.textContent = t(n.dataset.i18n);
  });
  root.querySelectorAll('[data-i18n-aria]').forEach((n) => {
    n.setAttribute('aria-label', t(n.dataset.i18nAria));
  });
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute('content', t('meta.description'));
}

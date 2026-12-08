/**
 * Configuration du portfolio : c'est le SEUL fichier à modifier pour changer le contenu.
 *
 * Les projets sont chargés en direct depuis l'API GitHub (githubUser).
 * La section `projects` ci-dessous permet de les présenter joliment (titre, description, ordre).
 * Un nouveau repo public apparaît automatiquement, même s'il n'est pas listé ici.
 */
export const CONFIG = {
  githubUser: 'Bilbak',
  name: 'Bilal Bakrim',
  title: 'DevSecOps',

  // Phrases qui défilent sous le titre (effet machine à écrire)
  roles: ['DevSecOps', 'Développeur full-stack', 'Sécurité applicative'],

  tagline:
    "Je conçois, je déploie et je sécurise des applications web, du premier commit jusqu'à la production.",

  about: [
    "Formé en BUT Informatique à l'IUT Paris Rives de Seine, je construis des applications complètes : front-end, back-end, base de données et paiement.",
    "J'aborde chaque projet avec un réflexe sécurité : secrets hors du code, contrôle d'accès au niveau de la base, signatures vérifiées et dépôts audités avant publication.",
  ],

  education: 'BUT Informatique · IUT Paris Rives de Seine (Université Paris Cité)',

  // Laisser vide ('') pour masquer un lien
  contacts: {
    github: 'https://github.com/Bilbak',
    linkedin: '',
    email: '',
    cv: '',
  },

  skills: [
    {
      group: 'Sécurité',
      icon: 'shield',
      items: ['Gestion des secrets', 'Row Level Security', 'Signatures de webhooks', 'Audit de dépôts', 'CSP'],
    },
    {
      group: 'Développement',
      icon: 'code',
      items: ['TypeScript', 'React · Next.js', 'PHP', 'Java', 'VB.NET', 'HTML · CSS'],
    },
    {
      group: 'Données & services',
      icon: 'database',
      items: ['PostgreSQL', 'Supabase', 'API Stripe', 'API REST'],
    },
    {
      group: 'Outils & ops',
      icon: 'terminal',
      items: ['Git · GitHub', 'GitHub Pages', 'Linux · WSL', 'JUnit'],
    },
  ],

  // Repos à ne pas afficher
  exclude: ['Bilbak', 'bilbak.github.io'],

  // Présentation des projets (clé = nom exact du repo). `order` : plus petit = affiché en premier.
  projects: {
    BYU: {
      order: 1,
      title: 'BYU',
      category: 'Plateforme full-stack',
      description:
        "Plateforme de commande de projets digitaux : configurateur avec devis recalculé côté serveur, paiement Stripe Checkout, back-office et versements aux développeurs via Stripe Connect. Base protégée par Row Level Security.",
      language: 'TypeScript',
      topics: ['nextjs', 'supabase', 'stripe', 'threejs'],
    },
    'gamup-reparation-consoles': {
      order: 2,
      title: 'Gamup',
      category: 'Site vitrine',
      description:
        "Site d'un atelier de réparation de consoles et de smartphones : catalogue filtrable, fiches générées en PHP avec sorties échappées, formulaire de contact SMTP sans aucun secret dans le code.",
      language: 'PHP',
      topics: ['php', 'bootstrap', 'phpmailer'],
    },
    'sae-graphes-dijkstra-java': {
      order: 3,
      title: 'Graphes & Dijkstra',
      category: 'Algorithmique',
      description:
        "Quatre représentations de graphes derrière une même interface, et une étude de performances de Dijkstra jusqu'à 1 000 000 de sommets.",
      language: 'Java',
      topics: ['dijkstra', 'junit'],
    },
    'projet-jeu-de-go-java': {
      order: 4,
      title: 'Jeu de Go',
      category: 'Jeu · Algorithmique',
      description:
        "Jeu de Go en console avec un protocole inspiré de GTP : captures de groupes, calcul récursif des libertés, interdiction du suicide et IA aléatoire.",
      language: 'Java',
      topics: ['gtp', 'console-game'],
    },
    'sae-mastermind-vbnet': {
      order: 5,
      title: 'Mastermind',
      category: 'Application de bureau',
      description:
        "Mastermind à deux joueurs en WinForms : saisie masquée, minuteur, statistiques persistantes triables et paramètres complets.",
      language: 'Visual Basic .NET',
      topics: ['winforms', 'game'],
    },
    'sae-site-casbt': {
      order: 6,
      title: 'Site CASBT',
      category: 'Site institutionnel',
      description:
        "Refonte du site d'une communauté d'agglomération en Guadeloupe : mode sombre, FAQ avec recherche, présentation interactive de 11 communes.",
      language: 'JavaScript',
      topics: ['html', 'css', 'bootstrap'],
    },
    'service-platform-site': {
      order: 7,
      title: 'Service Platform',
      category: 'Front-end',
      description:
        "Maquette front-end d'une plateforme qui met en relation clients et prestataires : authentification, recherche filtrée, profils avec avis.",
      language: 'HTML',
      topics: ['frontend'],
    },
  },
};

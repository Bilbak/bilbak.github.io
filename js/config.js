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
  title: 'DevSecOps Engineer',

  // Phrases qui défilent sous le titre (effet machine à écrire)
  roles: ['DevSecOps Engineer', 'Infrastructure IT', 'Cybersécurité', 'Data & IA'],

  tagline:
    "Élève ingénieur à l'ISEP en alternance chez STUDIO TF1 : je conçois, déploie et fais tourner des plateformes internes de production (data, cybersécurité, DCIM/IPAM).",

  about: [
    "Élève ingénieur à l'ISEP (diplôme en septembre 2027), en alternance chez STUDIO TF1 depuis octobre 2024. J'y conçois, déploie et exploite des plateformes internes de production (data, cybersécurité, DCIM/IPAM) avec Python, SQL, Docker et AWS.",
    "Rigoureux et attaché à la confidentialité, j'aborde chaque projet avec un réflexe sécurité : SSO et RBAC, protection CSRF, durcissement des serveurs, secrets hors du code.",
    "Je recherche un poste d'ingénieur IT / DevSecOps à temps plein à Genève à partir de septembre 2027.",
  ],

  education: "Diplôme d'ingénieur · ISEP Paris (2024 – 2027)",

  // Langues parlées
  spokenLanguages: ['Français · natif', 'Arabe · bilingue', 'Espagnol · B2', 'Anglais · B2'],

  // Laisser vide ('') pour masquer un lien
  contacts: {
    github: 'https://github.com/Bilbak',
    phone: '+33 7 66 46 56 97',
    linkedin: '',
    email: '',
    cv: 'cv/CV_Bilal_Bakrim_EN.pdf',
  },

  skills: [
    {
      group: 'Sécurité & identité',
      icon: 'shield',
      items: ['Entra ID SSO (MSAL)', 'OAuth2 · OIDC · JWT', 'RBAC', 'CSRF', 'CrowdStrike (EDR)', 'Intune', 'Jamf', 'Microsoft Graph'],
    },
    {
      group: 'DevOps & cloud',
      icon: 'cloud',
      items: ['Docker · Compose', 'AWS (Lightsail, S3)', 'Nginx', "Let's Encrypt", 'Git (Azure DevOps, GitHub)', 'SFTP', 'API REST', 'DCIM/IPAM'],
    },
    {
      group: 'Data & big data',
      icon: 'chart',
      items: ['Apache Spark', 'Parquet', 'Data lake', 'Elasticsearch', 'Kibana', 'DuckDB'],
    },
    {
      group: 'IA',
      icon: 'spark',
      items: ['LLM (Claude, OpenAI, Ollama)', 'RAG', 'Text-to-SQL', 'ChromaDB'],
    },
    {
      group: 'Langages',
      icon: 'code',
      items: ['Python', 'SQL', 'JavaScript', 'TypeScript', 'Java', 'C', 'C++', 'PHP', 'HTML · CSS', 'VB'],
    },
    {
      group: 'Frameworks',
      icon: 'layers',
      items: ['Flask', 'SQLAlchemy', 'React', 'Next.js', 'Three.js', 'Node.js · Fastify', 'Prisma', 'Symfony', 'JavaFX', 'Maven', 'Bootstrap'],
    },
    {
      group: 'Bases de données',
      icon: 'database',
      items: ['MySQL', 'PostgreSQL', 'SQLite', 'DuckDB', 'Oracle SQL', 'ChromaDB', 'Supabase', 'Access'],
    },
    {
      group: 'Systèmes & réseaux',
      icon: 'network',
      items: ['Linux', 'Windows', 'Cisco (Packet Tracer)', 'VirtualBox'],
    },
  ],

  // Parcours professionnel (du plus récent au plus ancien)
  experience: [
    {
      period: 'Juin – juil. 2027',
      role: 'Expérience internationale (à venir)',
      org: 'iZen · Espagne',
      upcoming: true,
    },
    {
      period: 'Oct. 2024 – aujourd’hui',
      role: 'Ingénieur DevSecOps & développeur full-stack (alternance)',
      org: 'STUDIO TF1 · Paris',
      current: true,
      highlights: [
        {
          title: 'Cortex · plateforme data full-stack',
          text: "Conception et développement d'une application web (Python/Flask, SQLAlchemy, MySQL, DuckDB) qui centralise le catalogue vidéo, les droits et les revenus multi-plateformes. Ingestion automatisée via API (YouTube, Meta, OAuth2) et SFTP, assistant IA text-to-SQL avec RAG (LLM, ChromaDB).",
        },
        {
          title: 'Performance & sécurité',
          text: 'Tableaux de bord passés de ~100 s à moins de 10 s (cache, agrégats pré-calculés). Application sécurisée (Entra ID SSO, RBAC, CSRF), déployée et durcie sur AWS Lightsail (Docker), instance protégée par CrowdStrike EDR.',
        },
        {
          title: 'MECREF · tableau de bord IT & cybersécurité',
          text: 'Collecte multi-sources via API REST (Entra ID, Intune, Jamf, CrowdStrike), tableaux de bord de conformité et RBAC.',
        },
        {
          title: 'Atlas · module DCIM/IPAM',
          text: "Modélisation hiérarchique de l'inventaire datacenter (sites, zones, baies) et mise en production de nouvelles fonctionnalités.",
        },
        {
          title: 'Cyber Escape · serious game 3D',
          text: 'Jeu web 3D de sensibilisation à la cybersécurité (React, Three.js, Node.js/Fastify, Prisma) avec Entra ID SSO (OAuth2/OIDC, JWT), déployé sur AWS (Docker, Nginx, HTTPS).',
        },
      ],
      tags: ['Python', 'Flask', 'Docker', 'AWS', 'Entra ID', 'CrowdStrike', 'RAG'],
    },
    {
      period: 'Avr. – août 2024',
      role: 'Chef de projet IT (stage)',
      org: 'G2DEVELOPPEMENT · Paris',
      bullets: [
        'Participation à la conception du projet SPIDDIE pour le ministère des Armées.',
        'Automatisation de la dématérialisation des formulaires de processus QHSE (Python, SQL).',
        "Participation à un projet de migration du système d'information.",
      ],
      tags: ['Python', 'SQL', 'Gestion de projet'],
    },
    {
      period: 'Juil. – août 2023 et 2024',
      role: 'Agent de service client (saisonnier)',
      org: 'Aéroport Paris-Orly',
      bullets: ['Assistance aux passagers, réservations, embarquement et débarquement.'],
    },
  ],

  // Formation (du plus récent au plus ancien)
  education_list: [
    {
      period: '2024 – 2027',
      title: "Diplôme d'ingénieur (alternance)",
      org: 'ISEP · Paris',
      projects: [
        {
          title: 'ORBIS · pipeline big data',
          text: 'Rentabilité de 51 routes aériennes long-courrier : collecte temps réel (API OpenSky, EIA), traitement Spark (Parquet, data lake raw / formatted / usage), scénario +20 % sur le kérosène, indexation Elasticsearch et KPI dans Kibana.',
        },
        {
          title: "Gestion d'emplois du temps",
          text: 'Application Java pour 3 rôles (admin, enseignant, étudiant) avec RBAC, architecture MVC en couches (JavaFX, services, DAO/SQLite), détection de conflits et export PDF.',
        },
      ],
    },
    {
      period: 'Févr. – avr. 2027',
      title: "Semestre d'échange",
      org: 'Transport and Telecommunication Institute (TSI) · Riga, Lettonie',
    },
    {
      period: '2022 – 2024',
      title: "DUT Informatique, développement d'applications",
      org: 'Université Paris Cité (IUT Paris Rives de Seine)',
      projects: [
        {
          title: 'Systèmes, réseaux & développement',
          text: "Administration Linux et Windows, service réseau Cisco (VirtualBox, Packet Tracer), applications en C, C++, Java et VB, optimisation d'un modèle de données (SQL, UML).",
        },
      ],
    },
    {
      period: '2020 – 2022',
      title: 'Baccalauréat scientifique, mention Très bien',
      org: 'Lycée de la Plaine de Neauphle · Trappes',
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

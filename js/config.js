/**
 * Configuration du portfolio : c'est le SEUL fichier à modifier pour changer le contenu.
 *
 * Textes bilingues : un texte peut être une simple chaîne (identique dans les deux langues)
 * ou un objet { fr: '…', en: '…' }. Si la traduction anglaise manque, le français est utilisé.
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
  roles: {
    fr: ['DevSecOps Engineer', 'Infrastructure IT', 'Cybersécurité', 'Data & IA'],
    en: ['DevSecOps Engineer', 'IT Infrastructure', 'Cybersecurity', 'Data & AI'],
  },

  tagline: {
    fr: "Élève ingénieur à l'ISEP en alternance chez STUDIO TF1 : je conçois, déploie et fais tourner des plateformes internes de production (data, cybersécurité, DCIM/IPAM).",
    en: 'ISEP engineering student, work-study at STUDIO TF1: I design, deploy and run internal production platforms (data, cybersecurity, DCIM/IPAM).',
  },

  about: {
    fr: [
      "Élève ingénieur à l'ISEP (diplôme en septembre 2027), en alternance chez STUDIO TF1 depuis octobre 2024. J'y conçois, déploie et exploite des plateformes internes de production (data, cybersécurité, DCIM/IPAM) avec Python, SQL, Docker et AWS.",
      "Rigoureux et attaché à la confidentialité, j'aborde chaque projet avec un réflexe sécurité : SSO et RBAC, protection CSRF, durcissement des serveurs, secrets hors du code.",
      "Je recherche un poste d'ingénieur IT / DevSecOps à temps plein à Genève à partir de septembre 2027.",
    ],
    en: [
      'Engineering student at ISEP (graduating September 2027), in a work-study programme at STUDIO TF1 since October 2024. I design, deploy and operate internal production platforms (data, cybersecurity, DCIM/IPAM) with Python, SQL, Docker and AWS.',
      'Rigorous and committed to confidentiality, I approach every project security-first: SSO and RBAC, CSRF protection, server hardening, secrets kept out of the code.',
      'Looking for a full-time IT / DevSecOps engineer position in Geneva from September 2027.',
    ],
  },

  education: {
    fr: "Diplôme d'ingénieur · ISEP Paris (2024 – 2027)",
    en: 'Engineering degree · ISEP Paris (2024 – 2027)',
  },

  // Langues parlées
  spokenLanguages: {
    fr: ['Français · natif', 'Arabe · bilingue', 'Espagnol · B2', 'Anglais · B2'],
    en: ['French · native', 'Arabic · bilingual', 'Spanish · B2', 'English · B2'],
  },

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
      group: { fr: 'Sécurité & identité', en: 'Security & identity' },
      icon: 'shield',
      items: ['Entra ID SSO (MSAL)', 'OAuth2 · OIDC · JWT', 'RBAC', 'CSRF', 'CrowdStrike (EDR)', 'Intune', 'Jamf', 'Microsoft Graph'],
    },
    {
      group: 'DevOps & cloud',
      icon: 'cloud',
      items: ['Docker · Compose', 'AWS (Lightsail, S3)', 'Nginx', "Let's Encrypt", 'Git (Azure DevOps, GitHub)', 'SFTP', { fr: 'API REST', en: 'REST APIs' }, 'DCIM/IPAM'],
    },
    {
      group: 'Data & big data',
      icon: 'chart',
      items: ['Apache Spark', 'Parquet', 'Data lake', 'Elasticsearch', 'Kibana', 'DuckDB'],
    },
    {
      group: { fr: 'IA', en: 'AI' },
      icon: 'spark',
      items: ['LLM (Claude, OpenAI, Ollama)', 'RAG', 'Text-to-SQL', 'ChromaDB'],
    },
    {
      group: { fr: 'Langages', en: 'Languages' },
      icon: 'code',
      items: ['Python', 'SQL', 'JavaScript', 'TypeScript', 'Java', 'C', 'C++', 'PHP', 'HTML · CSS', 'VB'],
    },
    {
      group: 'Frameworks',
      icon: 'layers',
      items: ['Flask', 'SQLAlchemy', 'React', 'Next.js', 'Three.js', 'Node.js · Fastify', 'Prisma', 'Symfony', 'JavaFX', 'Maven', 'Bootstrap'],
    },
    {
      group: { fr: 'Bases de données', en: 'Databases' },
      icon: 'database',
      items: ['MySQL', 'PostgreSQL', 'SQLite', 'DuckDB', 'Oracle SQL', 'ChromaDB', 'Supabase', 'Access'],
    },
    {
      group: { fr: 'Systèmes & réseaux', en: 'Systems & networks' },
      icon: 'network',
      items: ['Linux', 'Windows', 'Cisco (Packet Tracer)', 'VirtualBox'],
    },
  ],

  // Parcours professionnel (du plus récent au plus ancien)
  experience: [
    {
      period: { fr: 'Juin – juil. 2027', en: 'Jun – Jul 2027' },
      role: { fr: 'Expérience internationale (à venir)', en: 'International experience (upcoming)' },
      org: { fr: 'iZen · Espagne', en: 'iZen · Spain' },
      upcoming: true,
    },
    {
      period: { fr: 'Oct. 2024 – aujourd’hui', en: 'Oct 2024 – present' },
      role: {
        fr: 'Ingénieur DevSecOps & développeur full-stack (alternance)',
        en: 'DevSecOps engineer & full-stack developer (work-study)',
      },
      org: 'STUDIO TF1 · Paris',
      current: true,
      highlights: [
        {
          title: { fr: 'Cortex · plateforme data full-stack', en: 'Cortex · full-stack data platform' },
          text: {
            fr: "Conception et développement d'une application web (Python/Flask, SQLAlchemy, MySQL, DuckDB) qui centralise le catalogue vidéo, les droits et les revenus multi-plateformes. Ingestion automatisée via API (YouTube, Meta, OAuth2) et SFTP, assistant IA text-to-SQL avec RAG (LLM, ChromaDB).",
            en: 'Designed and built a web application (Python/Flask, SQLAlchemy, MySQL, DuckDB) centralising the video catalogue, rights and multi-platform revenue. Automated ingestion via APIs (YouTube, Meta, OAuth2) and SFTP, plus an AI text-to-SQL assistant with RAG (LLM, ChromaDB).',
          },
        },
        {
          title: { fr: 'Performance & sécurité', en: 'Performance & security' },
          text: {
            fr: 'Tableaux de bord passés de ~100 s à moins de 10 s (cache, agrégats pré-calculés). Application sécurisée (Entra ID SSO, RBAC, CSRF), déployée et durcie sur AWS Lightsail (Docker), instance protégée par CrowdStrike EDR.',
            en: 'Cut dashboard load times from ~100 s to under 10 s (caching, pre-computed aggregates). Secured the application (Entra ID SSO, RBAC, CSRF), deployed and hardened it on AWS Lightsail (Docker), with the instance protected by CrowdStrike EDR.',
          },
        },
        {
          title: { fr: 'MECREF · tableau de bord IT & cybersécurité', en: 'MECREF · IT & cybersecurity dashboard' },
          text: {
            fr: 'Collecte multi-sources via API REST (Entra ID, Intune, Jamf, CrowdStrike), tableaux de bord de conformité et RBAC.',
            en: 'Multi-source data collection via REST APIs (Entra ID, Intune, Jamf, CrowdStrike), compliance dashboards and RBAC.',
          },
        },
        {
          title: { fr: 'Atlas · module DCIM/IPAM', en: 'Atlas · DCIM/IPAM module' },
          text: {
            fr: "Modélisation hiérarchique de l'inventaire datacenter (sites, zones, baies) et mise en production de nouvelles fonctionnalités.",
            en: 'Hierarchical modelling of the datacenter inventory (sites, zones, racks) and delivery of new features to production.',
          },
        },
        {
          title: { fr: 'Cyber Escape · serious game 3D', en: 'Cyber Escape · 3D serious game' },
          text: {
            fr: 'Jeu web 3D de sensibilisation à la cybersécurité (React, Three.js, Node.js/Fastify, Prisma) avec Entra ID SSO (OAuth2/OIDC, JWT), déployé sur AWS (Docker, Nginx, HTTPS).',
            en: 'Cybersecurity awareness 3D web game (React, Three.js, Node.js/Fastify, Prisma) with Entra ID SSO (OAuth2/OIDC, JWT), deployed on AWS (Docker, Nginx, HTTPS).',
          },
        },
      ],
      tags: ['Python', 'Flask', 'Docker', 'AWS', 'Entra ID', 'CrowdStrike', 'RAG'],
    },
    {
      period: { fr: 'Avr. – août 2024', en: 'Apr – Aug 2024' },
      role: { fr: 'Chef de projet IT (stage)', en: 'IT project manager (internship)' },
      org: 'G2DEVELOPPEMENT · Paris',
      bullets: [
        {
          fr: 'Participation à la conception du projet SPIDDIE pour le ministère des Armées.',
          en: 'Contributed to the design of the SPIDDIE project for the French Ministry of the Armed Forces.',
        },
        {
          fr: 'Automatisation de la dématérialisation des formulaires de processus QHSE (Python, SQL).',
          en: 'Automated the digitisation of QHSE process forms (Python, SQL).',
        },
        {
          fr: "Participation à un projet de migration du système d'information.",
          en: 'Took part in an information system migration project.',
        },
      ],
      tags: ['Python', 'SQL', { fr: 'Gestion de projet', en: 'Project management' }],
    },
    {
      period: { fr: 'Juil. – août 2023 et 2024', en: 'Jul – Aug 2023 and 2024' },
      role: { fr: 'Agent de service client (saisonnier)', en: 'Customer service agent (seasonal)' },
      org: { fr: 'Aéroport Paris-Orly', en: 'Paris-Orly Airport' },
      bullets: [
        {
          fr: 'Assistance aux passagers, réservations, embarquement et débarquement.',
          en: 'Passenger assistance, bookings, boarding and disembarkation.',
        },
      ],
    },
  ],

  // Formation (du plus récent au plus ancien)
  education_list: [
    {
      period: '2024 – 2027',
      title: { fr: "Diplôme d'ingénieur (alternance)", en: 'Engineering degree (work-study)' },
      org: 'ISEP · Paris',
      projects: [
        {
          title: { fr: 'ORBIS · pipeline big data', en: 'ORBIS · big data pipeline' },
          text: {
            fr: 'Rentabilité de 51 routes aériennes long-courrier : collecte temps réel (API OpenSky, EIA), traitement Spark (Parquet, data lake raw / formatted / usage), scénario +20 % sur le kérosène, indexation Elasticsearch et KPI dans Kibana.',
            en: 'Profitability of 51 long-haul air routes: real-time collection (OpenSky and EIA APIs), Spark processing (Parquet, raw / formatted / usage data lake), +20 % jet fuel scenario, Elasticsearch indexing and KPIs in Kibana.',
          },
        },
        {
          title: { fr: "Gestion d'emplois du temps", en: 'Timetable management' },
          text: {
            fr: 'Application Java pour 3 rôles (admin, enseignant, étudiant) avec RBAC, architecture MVC en couches (JavaFX, services, DAO/SQLite), détection de conflits et export PDF.',
            en: 'Java application for 3 roles (admin, teacher, student) with RBAC, layered MVC architecture (JavaFX, services, DAO/SQLite), conflict detection and PDF export.',
          },
        },
      ],
    },
    {
      period: { fr: 'Févr. – avr. 2027', en: 'Feb – Apr 2027' },
      title: { fr: "Semestre d'échange", en: 'Exchange semester' },
      org: { fr: 'Transport and Telecommunication Institute (TSI) · Riga, Lettonie', en: 'Transport and Telecommunication Institute (TSI) · Riga, Latvia' },
    },
    {
      period: '2022 – 2024',
      title: { fr: "DUT Informatique, développement d'applications", en: 'DUT in Computer Science, application development' },
      org: 'Université Paris Cité (IUT Paris Rives de Seine)',
      projects: [
        {
          title: { fr: 'Systèmes, réseaux & développement', en: 'Systems, networks & development' },
          text: {
            fr: "Administration Linux et Windows, service réseau Cisco (VirtualBox, Packet Tracer), applications en C, C++, Java et VB, optimisation d'un modèle de données (SQL, UML).",
            en: 'Linux and Windows administration, Cisco network services (VirtualBox, Packet Tracer), applications in C, C++, Java and VB, data model optimisation (SQL, UML).',
          },
        },
      ],
    },
    {
      period: '2020 – 2022',
      title: { fr: 'Baccalauréat scientifique, mention Très bien', en: 'Scientific baccalaureate, highest honours' },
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
      category: { fr: 'Plateforme full-stack', en: 'Full-stack platform' },
      description: {
        fr: "Plateforme de commande de projets digitaux : configurateur avec devis recalculé côté serveur, paiement Stripe Checkout, back-office et versements aux développeurs via Stripe Connect. Base protégée par Row Level Security.",
        en: 'Platform for ordering digital projects: configurator with server-side quote calculation, Stripe Checkout payments, back office and developer payouts via Stripe Connect. Database protected by Row Level Security.',
      },
      language: 'TypeScript',
      topics: ['nextjs', 'supabase', 'stripe', 'threejs'],
    },
    'gamup-reparation-consoles': {
      order: 2,
      title: 'Gamup',
      category: { fr: 'Site vitrine', en: 'Business website' },
      description: {
        fr: "Site d'un atelier de réparation de consoles et de smartphones : catalogue filtrable, fiches générées en PHP avec sorties échappées, formulaire de contact SMTP sans aucun secret dans le code.",
        en: 'Website for a console and smartphone repair shop: filterable catalogue, PHP-generated pages with escaped output, SMTP contact form with no secrets in the code.',
      },
      language: 'PHP',
      topics: ['php', 'bootstrap', 'phpmailer'],
    },
    'sae-graphes-dijkstra-java': {
      order: 3,
      title: { fr: 'Graphes & Dijkstra', en: 'Graphs & Dijkstra' },
      category: { fr: 'Algorithmique', en: 'Algorithms' },
      description: {
        fr: "Quatre représentations de graphes derrière une même interface, et une étude de performances de Dijkstra jusqu'à 1 000 000 de sommets.",
        en: 'Four graph representations behind a single interface, and a Dijkstra performance study up to 1,000,000 vertices.',
      },
      language: 'Java',
      topics: ['dijkstra', 'junit'],
    },
    'projet-jeu-de-go-java': {
      order: 4,
      title: { fr: 'Jeu de Go', en: 'Game of Go' },
      category: { fr: 'Jeu · Algorithmique', en: 'Game · Algorithms' },
      description: {
        fr: "Jeu de Go en console avec un protocole inspiré de GTP : captures de groupes, calcul récursif des libertés, interdiction du suicide et IA aléatoire.",
        en: 'Console Game of Go with a GTP-inspired protocol: group captures, recursive liberty counting, suicide rule and a random AI.',
      },
      language: 'Java',
      topics: ['gtp', 'console-game'],
    },
    'sae-mastermind-vbnet': {
      order: 5,
      title: 'Mastermind',
      category: { fr: 'Application de bureau', en: 'Desktop application' },
      description: {
        fr: "Mastermind à deux joueurs en WinForms : saisie masquée, minuteur, statistiques persistantes triables et paramètres complets.",
        en: 'Two-player Mastermind in WinForms: hidden input, timer, sortable persistent statistics and full settings.',
      },
      language: 'Visual Basic .NET',
      topics: ['winforms', 'game'],
    },
    'sae-site-casbt': {
      order: 6,
      title: { fr: 'Site CASBT', en: 'CASBT website' },
      category: { fr: 'Site institutionnel', en: 'Public sector website' },
      description: {
        fr: "Refonte du site d'une communauté d'agglomération en Guadeloupe : mode sombre, FAQ avec recherche, présentation interactive de 11 communes.",
        en: 'Redesign of a Guadeloupe inter-municipal authority website: dark mode, searchable FAQ, interactive presentation of 11 municipalities.',
      },
      language: 'JavaScript',
      topics: ['html', 'css', 'bootstrap'],
    },
    'service-platform-site': {
      order: 7,
      title: 'Service Platform',
      category: 'Front-end',
      description: {
        fr: "Maquette front-end d'une plateforme qui met en relation clients et prestataires : authentification, recherche filtrée, profils avec avis.",
        en: 'Front-end prototype of a platform connecting clients with service providers: authentication, filtered search, profiles with reviews.',
      },
      language: 'HTML',
      topics: ['frontend'],
    },
  },
};

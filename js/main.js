import { CONFIG } from './config.js';
import { t, tr, getLang, setLang, applyStatic } from './i18n.js';

/* Couleurs officielles GitHub des langages (teinte de chaque planète) */
const LANG_COLORS = {
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  PHP: '#4F5D95',
  Java: '#b07219',
  'Visual Basic .NET': '#945db7',
  HTML: '#e34c26',
  CSS: '#663399',
  Python: '#3572A5',
  C: '#555555',
  'C++': '#f34b7d',
  'C#': '#178600',
  Go: '#00ADD8',
  Rust: '#dea584',
  Shell: '#89e051',
  Dockerfile: '#384d54',
};
const DEFAULT_COLOR = '#8b5cf6';

const $ = (sel, root = document) => root.querySelector(sel);
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = window.matchMedia('(max-width: 820px)').matches;

/* ------------------------------------------------------------------ */
/*  DOM sûr : aucun innerHTML avec des données externes                 */
/* ------------------------------------------------------------------ */
function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') node.className = v;
    else if (k === 'text') node.textContent = v;
    else node.setAttribute(k, v === true ? '' : String(v));
  }
  for (const c of [].concat(children)) {
    if (c === null || c === undefined || c === false) continue;
    node.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return node;
}

/** N'autorise que les liens http(s), mailto et tel (pas de javascript:) */
function safeUrl(url) {
  try {
    const u = new URL(url, window.location.href);
    return ['https:', 'http:', 'mailto:', 'tel:'].includes(u.protocol) ? u.href : null;
  } catch {
    return null;
  }
}

const ICONS = {
  shield: 'M12 2 4 5v6c0 5 3.4 9.6 8 11 4.6-1.4 8-6 8-11V5l-8-3Zm-1.2 14.2-3.5-3.5 1.4-1.4 2.1 2.1 4.6-4.6 1.4 1.4-6 6Z',
  code: 'M8.7 16.3 4.4 12l4.3-4.3-1.4-1.4L1.6 12l5.7 5.7 1.4-1.4Zm6.6 0 4.3-4.3-4.3-4.3 1.4-1.4 5.7 5.7-5.7 5.7-1.4-1.4Z',
  database:
    'M12 2C7 2 3 3.8 3 6v12c0 2.2 4 4 9 4s9-1.8 9-4V6c0-2.2-4-4-9-4Zm0 2c4.4 0 7 1.4 7 2s-2.6 2-7 2-7-1.4-7-2 2.6-2 7-2Zm7 14c0 .6-2.6 2-7 2s-7-1.4-7-2v-2.3c1.6.8 4.1 1.3 7 1.3s5.4-.5 7-1.3V18Zm0-5c0 .6-2.6 2-7 2s-7-1.4-7-2v-2.3c1.6.8 4.1 1.3 7 1.3s5.4-.5 7-1.3V13Z',
  terminal: 'M3 4h18v16H3V4Zm2 2v12h14V6H5Zm1.8 2.6L10.2 12l-3.4 3.4 1.4 1.4L13 12 8.2 7.2 6.8 8.6ZM13 15h5v2h-5v-2Z',
  github:
    'M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 3 .8.1-.6.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2Z',
  linkedin:
    'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.54h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1V21h-4v-4.9c0-1.17-.02-2.68-1.63-2.68-1.64 0-1.89 1.28-1.89 2.6V21h-4V9.75Z',
  mail: 'M3 5h18v14H3V5Zm2 2v.5l7 4.4 7-4.4V7H5Zm14 10V9.8l-7 4.4-7-4.4V17h14Z',
  file: 'M6 2h8l6 6v14H6V2Zm7 1.5V9h5.5L13 3.5ZM8 13h8v2H8v-2Zm0 4h8v2H8v-2Z',
  arrow: 'M5 12h11.2l-4.6-4.6L13 6l7 7-7 7-1.4-1.4 4.6-4.6H5v-2Z',
  star: 'm12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7L12 3Z',
  cloud: 'M6.5 19a4.5 4.5 0 0 1-.9-8.9A6 6 0 0 1 17.3 9 4 4 0 0 1 18 19H6.5Zm0-2H18a2 2 0 0 0 .2-4l-1.7-.2-.2-1.7a4 4 0 0 0-7.8-.7l-.4 1.3-1.4.2A2.5 2.5 0 0 0 6.5 17Z',
  chart: 'M4 20V10h3v10H4Zm6.5 0V4h3v16h-3ZM17 20v-7h3v7h-3Z',
  spark: 'M12 2l1.9 5.6L19.5 9.5l-5.6 1.9L12 17l-1.9-5.6L4.5 9.5l5.6-1.9L12 2Zm6.5 11 .9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9.9-2.6Z',
  layers: 'm12 2 10 5.5-10 5.5L2 7.5 12 2Zm0 2.3L6.2 7.5 12 10.7l5.8-3.2L12 4.3ZM4.1 11l7.9 4.4 7.9-4.4 2.1 1.2L12 17.7 2 12.2 4.1 11Zm0 4.6 7.9 4.4 7.9-4.4 2.1 1.2-10 5.5-10-5.5 2.1-1.2Z',
  network: 'M10 2h4v4h-1v3h6v4h1v4h-4v-4h1v-2h-4v2h1v4h-4v-4h1v-2H7v2h1v4H4v-4h1V9h6V6h-1V2Z',
  phone: 'M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z',
  briefcase: 'M9 3h6a2 2 0 0 1 2 2v1h4v13H3V6h4V5a2 2 0 0 1 2-2Zm0 3h6V5H9v1ZM5 8v3h14V8H5Zm0 5v4h14v-4h-6v1h-2v-1H5Z',
  school: 'M12 3 1 9l11 6 9-4.9V17h2V9L12 3Zm-6 9.2V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-3.8l-6 3.3-6-3.3Z',
  download: 'M11 3h2v9.2l3.6-3.6L18 10l-6 6-6-6 1.4-1.4 3.6 3.6V3ZM5 18h14v2H5v-2Z',
};

function icon(name, cls = 'icon') {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('class', cls);
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', ICONS[name] || ICONS.star);
  path.setAttribute('fill', 'currentColor');
  svg.append(path);
  return svg;
}

/* ------------------------------------------------------------------ */
/*  Projets : API GitHub (live) + présentation locale + secours         */
/* ------------------------------------------------------------------ */
const CACHE_KEY = `repos:${CONFIG.githubUser}:v1`;
const CACHE_TTL = 30 * 60 * 1000;

async function fetchRepos() {
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
    if (cached && Date.now() - cached.t < CACHE_TTL) return cached.data;
  } catch {
    /* cache illisible : on l'ignore */
  }
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 5000);
  try {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(CONFIG.githubUser)}/repos?per_page=100&sort=pushed`,
      { headers: { Accept: 'application/vnd.github+json' }, signal: ctrl.signal }
    );
    if (!res.ok) throw new Error(`GitHub API ${res.status}`);
    const data = await res.json();
    if (!Array.isArray(data)) throw new Error('Réponse inattendue');
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), data }));
    } catch {
      /* stockage plein ou désactivé */
    }
    return data;
  } finally {
    clearTimeout(timer);
  }
}

function buildProjects(repos) {
  const meta = CONFIG.projects || {};
  const exclude = new Set((CONFIG.exclude || []).map((s) => s.toLowerCase()));
  let list;
  let live = false;

  if (repos && repos.length) {
    live = true;
    list = repos
      .filter((r) => !r.fork && !r.archived && !r.private && !exclude.has(r.name.toLowerCase()))
      .map((r) => {
        const m = meta[r.name] || {};
        return {
          name: r.name,
          title: m.title || r.name.replace(/[-_]/g, ' '),
          category: m.category || null,
          description: m.description || r.description || null,
          language: r.language || m.language || null,
          topics: (r.topics && r.topics.length ? r.topics : m.topics || []).slice(0, 5),
          url: r.html_url,
          homepage: r.homepage || null,
          stars: r.stargazers_count || 0,
          pushedAt: r.pushed_at,
          order: m.order ?? 999,
        };
      });
  } else {
    list = Object.entries(meta).map(([name, m]) => ({
      name,
      title: m.title || name,
      category: m.category || null,
      description: m.description || null,
      language: m.language || null,
      topics: (m.topics || []).slice(0, 5),
      url: `https://github.com/${CONFIG.githubUser}/${name}`,
      homepage: null,
      stars: 0,
      pushedAt: null,
      order: m.order ?? 999,
    }));
  }

  list.sort((a, b) => a.order - b.order || String(b.pushedAt).localeCompare(String(a.pushedAt)));
  list.forEach((p) => {
    p.color = LANG_COLORS[p.language] || DEFAULT_COLOR;
  });
  return { list, live };
}

/* ------------------------------------------------------------------ */
/*  Rendu des sections                                                 */
/* ------------------------------------------------------------------ */
function renderStatic(projects, live) {
  document.title = `${CONFIG.name} · ${CONFIG.title}`;
  $('#hero-name').textContent = CONFIG.name;
  $('#hero-tagline').textContent = tr(CONFIG.tagline);
  $('#brand-initials').textContent = CONFIG.name
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const langs = new Set(projects.map((p) => p.language).filter(Boolean));
  const stats = $('#hero-stats');
  stats.replaceChildren(
    statItem(projects.length, t(projects.length > 1 ? 'stats.projects.many' : 'stats.projects.one')),
    statItem(langs.size, t(langs.size > 1 ? 'stats.langs.many' : 'stats.langs.one')),
    statItem(live ? 'LIVE' : 'API', t(live ? 'stats.live' : 'stats.offline'))
  );

  // À propos
  const about = $('#about-text');
  about.replaceChildren(...tr(CONFIG.about).map((txt) => el('p', { text: txt })));
  $('#about-education').textContent = tr(CONFIG.education);

  // Compétences
  const grid = $('#skills-grid');
  grid.replaceChildren(
    ...CONFIG.skills.map((g, i) =>
      el('article', { class: 'skill-card reveal', 'data-delay': String(i) }, [
        el('div', { class: 'skill-head' }, [icon(g.icon, 'icon skill-icon'), el('h3', { text: tr(g.group) })]),
        el(
          'ul',
          { class: 'chips' },
          g.items.map((s) => el('li', { class: 'chip', text: tr(s) }))
        ),
      ])
    )
  );

  // Contacts
  const links = $('#contact-links');
  const c = CONFIG.contacts || {};
  const entries = [
    ['phone', c.phone ? `tel:${c.phone.replace(/[^\d+]/g, '')}` : '', c.phone],
    ['github', c.github, 'GitHub'],
    ['linkedin', c.linkedin, 'LinkedIn'],
    ['mail', c.email ? `mailto:${c.email}` : '', t('contact.email')],
    ['download', c.cv, t('contact.cv')],
  ];
  links.replaceChildren(
    ...entries
      .map(([ic, href, label]) => [ic, href && safeUrl(href), label])
      .filter(([, href]) => href)
      .map(([ic, href, label], i) =>
        el(
          'a',
          {
            class: i === 0 ? 'btn btn-primary' : 'btn',
            href,
            target: /^(mailto|tel):/.test(href) ? null : '_blank',
            download: ic === 'download' ? '' : null,
            rel: 'noopener noreferrer',
          },
          [icon(ic), label]
        )
      )
  );
  const cvUrl = c.cv ? safeUrl(c.cv) : null;
  document.querySelectorAll('[data-cv-link]').forEach((a) => {
    if (cvUrl) a.setAttribute('href', cvUrl);
    else a.remove();
  });

  const langsBox = $('#about-languages');
  if (langsBox) {
    langsBox.replaceChildren(...(tr(CONFIG.spokenLanguages) || []).map((l) => el('li', { class: 'chip', text: l })));
  }

  const gh = safeUrl(c.github || `https://github.com/${CONFIG.githubUser}`);
  document.querySelectorAll('[data-github-link]').forEach((a) => a.setAttribute('href', gh));
  $('#footer-text').textContent = `© ${new Date().getFullYear()} ${CONFIG.name} · ${t('footer.made')}`;
}

function statItem(value, label) {
  return el('div', { class: 'stat' }, [el('strong', { text: String(value) }), el('span', { text: label })]);
}

function renderJourney() {
  const exp = $('#journey-experience');
  const edu = $('#journey-education');
  if (!exp || !edu) return;

  const highlightList = (items) =>
    items && items.length
      ? el(
          'ul',
          { class: 'tl-highlights' },
          items.map((h) => el('li', {}, [el('strong', { text: tr(h.title) }), el('span', { text: tr(h.text) })]))
        )
      : null;
  const bulletList = (items) =>
    items && items.length ? el('ul', { class: 'tl-bullets' }, items.map((b) => el('li', { text: tr(b) }))) : null;
  const tagList = (items) =>
    items && items.length ? el('ul', { class: 'chips tl-tags' }, items.map((tg) => el('li', { class: 'chip', text: tr(tg) }))) : null;

  exp.replaceChildren(
    ...(CONFIG.experience || []).map((x) =>
      el('li', { class: `tl-item reveal${x.current ? ' tl-current' : ''}${x.upcoming ? ' tl-upcoming' : ''}` }, [
        el('span', { class: 'tl-dot', 'aria-hidden': 'true' }),
        el('p', { class: 'tl-period' }, [
          tr(x.period),
          x.current ? el('span', { class: 'tl-badge', text: t('journey.current') }) : null,
          x.upcoming ? el('span', { class: 'tl-badge tl-badge-soft', text: t('journey.upcoming') }) : null,
        ]),
        el('h3', { class: 'tl-role', text: tr(x.role) }),
        el('p', { class: 'tl-org', text: tr(x.org) }),
        highlightList(x.highlights),
        bulletList(x.bullets),
        tagList(x.tags),
      ])
    )
  );

  edu.replaceChildren(
    ...(CONFIG.education_list || []).map((x) =>
      el('li', { class: 'edu-item reveal' }, [
        el('p', { class: 'tl-period', text: tr(x.period) }),
        el('h3', { class: 'edu-title', text: tr(x.title) }),
        el('p', { class: 'tl-org', text: tr(x.org) }),
        highlightList(x.projects),
      ])
    )
  );
}

function projectCategory(p) {
  const cat = tr(p.category);
  if (cat) return cat;
  const base = t('projects.fallbackCategory');
  return p.language ? `${base} ${p.language}` : base;
}

function renderProjects(projects) {
  const wrap = $('#projects-list');
  wrap.replaceChildren(
    ...projects.map((p, i) => {
      const side = i % 2 === 0 ? 'left' : 'right';
      const url = safeUrl(p.url);
      const home = p.homepage ? safeUrl(p.homepage) : null;
      const card = el('article', { class: 'project-card reveal' }, [
        el('div', { class: 'project-top' }, [
          el('span', { class: 'project-index', text: String(i + 1).padStart(2, '0') }),
          el('span', { class: 'project-category', text: projectCategory(p) }),
        ]),
        el('h3', { class: 'project-title', text: tr(p.title) }),
        el('p', { class: 'project-desc', text: tr(p.description) || t('projects.fallbackDescription') }),
        el('ul', { class: 'chips' }, [
          p.language ? el('li', { class: 'chip chip-lang', 'data-lang': p.language }, [el('span', { class: 'dot' }), p.language]) : null,
          ...p.topics.filter((t) => t.toLowerCase() !== String(p.language).toLowerCase()).map((t) => el('li', { class: 'chip', text: t })),
        ]),
        el('div', { class: 'project-actions' }, [
          url ? el('a', { class: 'btn btn-primary', href: url, target: '_blank', rel: 'noopener noreferrer' }, [icon('github'), t('projects.code')]) : null,
          home ? el('a', { class: 'btn', href: home, target: '_blank', rel: 'noopener noreferrer' }, [icon('arrow'), t('projects.demo')]) : null,
          p.stars ? el('span', { class: 'project-stars' }, [icon('star'), String(p.stars)]) : null,
        ]),
      ]);
      // La couleur du langage passe par une variable CSS (CSSOM : compatible avec la CSP)
      card.style.setProperty('--accent-planet', p.color);
      return el('section', { class: `project-section side-${side}`, id: `project-${i}`, 'data-stop': `project-${i}` }, [card]);
    })
  );
}

/* ------------------------------------------------------------------ */
/*  Effets d'interface                                                 */
/* ------------------------------------------------------------------ */
function typeRoles() {
  const target = $('#hero-role');
  const getRoles = () => {
    const roles = tr(CONFIG.roles);
    return roles && roles.length ? roles : [CONFIG.title];
  };
  if (reducedMotion) {
    target.textContent = getRoles()[0];
    return;
  }
  let r = 0;
  let i = 0;
  let deleting = false;
  const tick = () => {
    const roles = getRoles();
    r %= roles.length;
    const word = roles[r];
    i = Math.min(i, word.length);
    i += deleting ? -1 : 1;
    target.textContent = word.slice(0, i);
    let delay = deleting ? 45 : 85;
    if (!deleting && i === word.length) {
      deleting = true;
      delay = 1800;
    } else if (deleting && i === 0) {
      deleting = false;
      r = (r + 1) % roles.length;
      delay = 350;
    }
    setTimeout(tick, delay);
  };
  tick();
}

function setupReveal() {
  const items = document.querySelectorAll('.reveal');
  if (reducedMotion || !('IntersectionObserver' in window)) {
    items.forEach((n) => n.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.18 }
  );
  items.forEach((n) => io.observe(n));
}

function setupNav() {
  const links = [...document.querySelectorAll('.nav-links a')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  const bar = $('#progress');
  const nav = $('.nav');
  return () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.setProperty('--progress', String(max > 0 ? y / max : 0));
    nav.classList.toggle('nav-scrolled', y > 40);
    let current = null;
    sections.forEach((s) => {
      if (s.getBoundingClientRect().top < window.innerHeight * 0.45) current = s;
    });
    links.forEach((a) => a.classList.toggle('active', current && a.getAttribute('href') === `#${current.id}`));
  };
}

/* ------------------------------------------------------------------ */
/*  Démarrage                                                          */
/* ------------------------------------------------------------------ */
async function init() {
  const loaderText = $('#loader-text');
  applyStatic();
  setupLangToggle();

  loaderText.textContent = t('loader.github');
  let repos = null;
  try {
    repos = await fetchRepos();
  } catch (err) {
    console.warn('[portfolio] API GitHub indisponible, données locales utilisées :', err.message);
  }
  const { list: projects, live } = buildProjects(repos);

  renderStatic(projects, live);
  renderProjects(projects);
  renderJourney();
  typeRoles();
  setupReveal();
  const updateNav = setupNav();

  loaderText.textContent = t('loader.universe');
  let universe = null;
  try {
    const { createUniverse } = await import('./scene.js');
    universe = createUniverse($('#universe'), { projects, reducedMotion, isMobile });
  } catch (err) {
    console.warn('[portfolio] WebGL indisponible, fond statique :', err);
    document.documentElement.classList.add('no-webgl');
  }

  // Ancrages : position de scroll où la caméra atteint chaque arrêt
  const computeAnchors = () => {
    if (!universe) return;
    const list = [...document.querySelectorAll('[data-stop]')].map((node) => {
      const rect = node.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      const y = node.dataset.stop === 'hero' ? 0 : top + rect.height / 2 - window.innerHeight / 2;
      return { key: node.dataset.stop, y: Math.max(0, y) };
    });
    universe.setAnchors(list);
    universe.setScroll(window.scrollY);
  };

  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      updateNav();
      if (universe) universe.setScroll(window.scrollY);
    });
  };

  // Lien direct vers une section créée dynamiquement (ex. /#project-2)
  if (window.location.hash.length > 1) {
    const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (target) target.scrollIntoView({ behavior: 'instant', block: 'center' });
  }

  // Changement de langue : on réécrit les textes sans recharger ni perdre la position
  onLangChange = () => {
    applyStatic();
    renderStatic(projects, live);
    renderProjects(projects);
    renderJourney();
    if (reducedMotion) $('#hero-role').textContent = (tr(CONFIG.roles) || [CONFIG.title])[0];
    document.querySelectorAll('.reveal').forEach((n) => n.classList.add('is-visible'));
    computeAnchors();
    updateNav();
  };

  computeAnchors();
  if (universe) universe.snap();
  updateNav();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => {
    computeAnchors();
    updateNav();
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(computeAnchors);

  // Survol / clic sur une planète → ouvre le repo
  if (universe) {
    const tip = $('#planet-tip');
    universe.onHover((i) => {
      const p = projects[i];
      document.body.classList.toggle('planet-hover', i >= 0);
      if (p) {
        tip.textContent = `${tr(p.title)} · ${t('projects.tip')}`;
        tip.classList.add('visible');
      } else {
        tip.classList.remove('visible');
      }
    });
    window.addEventListener(
      'pointermove',
      (e) => {
        tip.style.setProperty('--x', `${e.clientX}px`);
        tip.style.setProperty('--y', `${e.clientY}px`);
      },
      { passive: true }
    );
    window.addEventListener('click', (e) => {
      if (e.target.closest('a, button, .project-card, .skill-card, .nav, .about-card')) return;
      const url = universe.getPlanetUrl(universe.getHovered());
      if (url) window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

}

/* ------------------------------------------------------------------ */
/*  Bouton FR / EN                                                     */
/* ------------------------------------------------------------------ */
let onLangChange = applyStatic;

function setupLangToggle() {
  const btn = $('#lang-toggle');
  if (!btn) return;
  btn.addEventListener('click', () => {
    setLang(getLang() === 'fr' ? 'en' : 'fr');
    onLangChange();
  });
}

/** Retire l'écran de chargement, même si une étape a échoué */
function finishLoading() {
  const loader = $('#loader');
  requestAnimationFrame(() => {
    document.body.classList.add('ready');
    if (!loader) return;
    loader.classList.add('loader-done');
    setTimeout(() => loader.remove(), 900);
  });
}

init()
  .catch((err) => console.error('[portfolio]', err))
  .finally(finishLoading);

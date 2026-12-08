# Portfolio · Bilal Bakrim · DevSecOps

> Un voyage en 3D à travers mes projets : chaque repo GitHub devient une planète.

**En ligne : https://bilbak.github.io**

![Three.js](https://img.shields.io/badge/Three.js-r170-000000?logo=threedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=black)
![GLSL](https://img.shields.io/badge/Shaders-GLSL-5586A4)
![CSP](https://img.shields.io/badge/CSP-strict-2ea44f)

## Le concept

On défile pour piloter une caméra à travers un univers généré en temps réel :

1. **Le soleil** (accueil), entouré d'un anneau de particules
2. Un champ d'étoiles et des nébuleuses (à propos, compétences)
3. **Une planète par projet**, dont la couleur suit le langage principal du repo
4. **Une galaxie spirale** pour finir (contact)

Survoler une planète la met en surbrillance, et un clic ouvre son code sur GitHub.

## Points techniques

- **Projets en direct** : les repos publics sont lus avec l'API GitHub. Un nouveau repo apparaît automatiquement sous forme de planète, avec un cache de 30 min et des données locales de secours si l'API est indisponible.
- **Planètes procédurales en GLSL** : bruit simplex 3D, fBm et domain warping donnent des bandes de géante gazeuse ou un relief rocheux, avec atmosphère en fresnel, anneaux et lunes. Chaque planète est déterministe : elle est générée à partir du hash du nom du repo.
- **Caméra pilotée par le scroll** : interpolation entre des points d'arrêt calés sur les sections du DOM, avec inertie et parallaxe à la souris.
- **Performance** : un seul `ShaderMaterial` pour toutes les étoiles, une géométrie partagée par toutes les planètes, une densité réduite sur mobile et une pause du rendu quand l'onglet est caché.
- **Accessibilité** : `prefers-reduced-motion` est respecté, la navigation au clavier fonctionne, et un fond statique s'affiche si WebGL est indisponible.

## Sécurité (DevSecOps)

- **Content-Security-Policy stricte** : `script-src 'self'`, aucun script inline, aucun `eval`.
- **Aucune dépendance sur un CDN pour le code** : Three.js est hébergé dans le repo (`vendor/`, licence MIT).
- **Aucun `innerHTML` avec des données externes** : les données de l'API GitHub sont insérées via `textContent`, et les URL sont filtrées (`http(s)` et `mailto` uniquement).
- Liens externes en `rel="noopener noreferrer"` et `form-action 'none'`.
- Zéro secret : le site est 100 % statique et n'utilise que l'API publique de GitHub.

## Personnaliser

Tout le contenu se trouve dans [`js/config.js`](js/config.js) : nom, titre, phrases d'accroche, compétences, liens de contact (LinkedIn, email, CV) et présentation des projets.

Le site est **bilingue français / anglais** (bouton FR/EN dans la barre de navigation, lien direct avec `?lang=en`). Dans `config.js`, un texte peut être une chaîne simple ou un objet `{ fr: '…', en: '…' }` ; les textes de l'interface sont dans [`js/i18n.js`](js/i18n.js).

## Lancer en local

```bash
python3 -m http.server 8000
# puis http://localhost:8000
```

Il n'y a aucune étape de build : GitHub Pages sert directement les fichiers de la branche `main`.

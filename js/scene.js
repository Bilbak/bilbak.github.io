import * as THREE from '../vendor/three.module.min.js';

/* ------------------------------------------------------------------ */
/*  GLSL : bruit simplex 3D (Ashima Arts / Stefan Gustavson, MIT)      */
/* ------------------------------------------------------------------ */
const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
float fbm(vec3 p){
  float f=0.0;float a=0.5;
  for(int i=0;i<5;i++){f+=a*snoise(p);p*=2.03;a*=0.5;}
  return f;
}`;

/* ------------------------------------------------------------------ */
/*  Utilitaires                                                        */
/* ------------------------------------------------------------------ */

/** Hash déterministe d'une chaîne → [0, 1) (même repo = même planète à chaque visite) */
export function hash01(str, salt = 0) {
  let h = 2166136261 ^ salt;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 100000) / 100000;
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => t * t * (3 - 2 * t);

/** Palette (3 couleurs) dérivée de la couleur du langage du repo */
function paletteFrom(hex, seed) {
  const base = new THREE.Color(hex);
  const hsl = {};
  base.getHSL(hsl);
  const shift = (seed - 0.5) * 0.08;
  const a = new THREE.Color().setHSL((hsl.h + shift + 1) % 1, Math.min(0.85, hsl.s * 0.9 + 0.1), 0.22);
  const b = new THREE.Color().setHSL((hsl.h + 1) % 1, Math.min(0.9, hsl.s + 0.1), 0.52);
  const c = new THREE.Color().setHSL((hsl.h + 0.08 + shift + 1) % 1, 0.55, 0.78);
  return [a, b, c];
}

/** Texture ronde et douce (nébuleuses, halos) */
function glowTexture(inner = 'rgba(255,255,255,1)', size = 256) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grd.addColorStop(0, inner);
  grd.addColorStop(0.25, 'rgba(255,255,255,0.45)');
  grd.addColorStop(0.6, 'rgba(255,255,255,0.08)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ------------------------------------------------------------------ */
/*  Univers                                                            */
/* ------------------------------------------------------------------ */

/**
 * @param {HTMLCanvasElement} canvas
 * @param {{ projects: Array<{name:string,url:string,color:string}>, reducedMotion:boolean, isMobile:boolean }} opts
 */
export function createUniverse(canvas, { projects, reducedMotion, isMobile }) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !isMobile,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.setClearColor(0x04050a, 1);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x04050a, 0.0042);

  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 2500);
  camera.position.set(0, 0, 30);

  const uniformsTime = { value: 0 };
  const lightDir = new THREE.Vector3(0.9, 0.45, 0.75).normalize();
  const disposables = [];

  /* ---------- Disposition le long du trajet ---------- */
  const GAP = isMobile ? 70 : 62;
  const FIRST_Z = -130;
  const layout = projects.map((p, i) => {
    const side = i % 2 === 0 ? 1 : -1;
    const z = FIRST_Z - i * GAP;
    const x = isMobile ? side * 1.6 : side * 7.5;
    const y = (hash01(p.name, 7) - 0.5) * 3;
    return { side, pos: new THREE.Vector3(x, y, z) };
  });
  const lastZ = layout.length ? layout[layout.length - 1].pos.z : FIRST_Z;
  const GALAXY_Z = lastZ - 150;
  const depth = -GALAXY_Z + 260;

  /* ---------- Étoiles (3 couches, scintillement en shader) ---------- */
  const starMat = new THREE.ShaderMaterial({
    uniforms: { uTime: uniformsTime, uPixelRatio: { value: renderer.getPixelRatio() } },
    vertexShader: /* glsl */ `
      attribute float aSize; attribute float aPhase; attribute vec3 aColor;
      uniform float uTime; uniform float uPixelRatio;
      varying float vAlpha; varying vec3 vColor;
      void main(){
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        vAlpha = 0.55 + 0.45 * sin(uTime * (0.8 + aPhase * 0.3) + aPhase * 6.2831);
        vColor = aColor;
        gl_PointSize = min(aSize * uPixelRatio * (260.0 / -mv.z), 48.0);
      }`,
    fragmentShader: /* glsl */ `
      varying float vAlpha; varying vec3 vColor;
      void main(){
        float d = length(gl_PointCoord - 0.5);
        float a = pow(smoothstep(0.5, 0.0, d), 1.8);
        gl_FragColor = vec4(vColor, a * vAlpha);
      }`,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  disposables.push(starMat);

  const starPalette = [new THREE.Color('#ffffff'), new THREE.Color('#bfe9ff'), new THREE.Color('#ffd9b3'), new THREE.Color('#c9b8ff')];
  function addStars(count, rMin, rMax, sizeMin, sizeMax, seed) {
    const rnd = mulberry32(seed);
    const pos = new Float32Array(count * 3);
    const size = new Float32Array(count);
    const phase = new Float32Array(count);
    const col = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const ang = rnd() * Math.PI * 2;
      const r = rMin + Math.pow(rnd(), 0.7) * (rMax - rMin);
      pos[i * 3] = Math.cos(ang) * r;
      pos[i * 3 + 1] = Math.sin(ang) * r * 0.7;
      pos[i * 3 + 2] = 80 - rnd() * (depth + 80);
      size[i] = sizeMin + rnd() * (sizeMax - sizeMin);
      phase[i] = rnd();
      const c = starPalette[Math.floor(rnd() * starPalette.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phase, 1));
    geo.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
    const pts = new THREE.Points(geo, starMat);
    pts.frustumCulled = false;
    scene.add(pts);
    disposables.push(geo);
    return pts;
  }
  const density = isMobile ? 0.45 : 1;
  addStars(Math.round(7000 * density), 6, 120, 0.6, 1.6, 11);
  addStars(Math.round(2500 * density), 20, 220, 1.4, 3.2, 23);
  addStars(Math.round(400 * density), 10, 90, 3.0, 5.5, 37);

  /* ---------- Nébuleuses ---------- */
  const nebulaTex = glowTexture();
  disposables.push(nebulaTex);
  const nebulaColors = ['#7c3aed', '#22d3ee', '#db2777', '#4f46e5', '#14b8a6'];
  const rndNeb = mulberry32(99);
  const nebulaCount = Math.ceil(depth / 70);
  for (let i = 0; i < nebulaCount; i++) {
    const mat = new THREE.SpriteMaterial({
      map: nebulaTex,
      color: nebulaColors[i % nebulaColors.length],
      transparent: true,
      opacity: 0.16 + rndNeb() * 0.14,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: false,
    });
    disposables.push(mat);
    const s = new THREE.Sprite(mat);
    const side = rndNeb() > 0.5 ? 1 : -1;
    s.position.set(side * (45 + rndNeb() * 70), (rndNeb() - 0.5) * 60, 20 - i * 70 - rndNeb() * 30);
    const sc = 110 + rndNeb() * 140;
    s.scale.set(sc, sc * (0.6 + rndNeb() * 0.5), 1);
    scene.add(s);
  }

  /* ---------- Soleil (hero) ---------- */
  const sunPos = isMobile ? new THREE.Vector3(3, -13, -14) : new THREE.Vector3(10, 1.5, -8);
  const sunMat = new THREE.ShaderMaterial({
    uniforms: { uTime: uniformsTime },
    vertexShader: /* glsl */ `
      varying vec3 vPos; varying vec3 vN; varying vec3 vView;
      void main(){
        vPos = position;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vN = normalize(mat3(modelMatrix) * normal);
        vView = normalize(cameraPosition - wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uTime; varying vec3 vPos; varying vec3 vN; varying vec3 vView;
      ${NOISE}
      void main(){
        vec3 p = normalize(vPos);
        float n = fbm(p * 3.0 + vec3(0.0, uTime * 0.06, uTime * 0.04));
        float n2 = fbm(p * 9.0 - vec3(uTime * 0.05));
        vec3 hot = vec3(1.0, 0.97, 0.88);
        vec3 warm = vec3(1.0, 0.62, 0.22);
        vec3 deep = vec3(0.85, 0.28, 0.12);
        vec3 col = mix(deep, warm, smoothstep(-0.6, 0.4, n));
        col = mix(col, hot, smoothstep(0.15, 0.75, n + n2 * 0.4));
        float fres = pow(1.0 - max(dot(vN, vView), 0.0), 2.0);
        col += vec3(1.0, 0.55, 0.25) * fres * 0.8;
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  disposables.push(sunMat);
  const sunGeo = new THREE.SphereGeometry(3.2, 64, 64);
  disposables.push(sunGeo);
  const sun = new THREE.Mesh(sunGeo, sunMat);
  sun.position.copy(sunPos);
  scene.add(sun);

  const sunGlowTex = glowTexture('rgba(255,236,200,1)');
  disposables.push(sunGlowTex);
  const sunGlowMat = new THREE.SpriteMaterial({
    map: sunGlowTex,
    color: '#ffb36b',
    transparent: true,
    opacity: 0.9,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    fog: false,
  });
  disposables.push(sunGlowMat);
  const sunGlow = new THREE.Sprite(sunGlowMat);
  sunGlow.scale.set(26, 26, 1);
  sunGlow.position.copy(sunPos);
  scene.add(sunGlow);

  // Anneau de particules en orbite (le « bouclier »)
  const orbitCount = isMobile ? 500 : 1200;
  const rndOrb = mulberry32(5);
  const orbPos = new Float32Array(orbitCount * 3);
  const orbSize = new Float32Array(orbitCount);
  const orbPhase = new Float32Array(orbitCount);
  const orbCol = new Float32Array(orbitCount * 3);
  const cyan = new THREE.Color('#5ef2d6');
  const violet = new THREE.Color('#a78bfa');
  for (let i = 0; i < orbitCount; i++) {
    const a = rndOrb() * Math.PI * 2;
    const r = 5.2 + (rndOrb() - 0.5) * 1.6 + (rndOrb() > 0.7 ? 1.6 : 0);
    orbPos[i * 3] = Math.cos(a) * r;
    orbPos[i * 3 + 1] = (rndOrb() - 0.5) * 0.25;
    orbPos[i * 3 + 2] = Math.sin(a) * r;
    orbSize[i] = 0.5 + rndOrb() * 1.2;
    orbPhase[i] = rndOrb();
    const c = rndOrb() > 0.5 ? cyan : violet;
    orbCol[i * 3] = c.r;
    orbCol[i * 3 + 1] = c.g;
    orbCol[i * 3 + 2] = c.b;
  }
  const orbGeo = new THREE.BufferGeometry();
  orbGeo.setAttribute('position', new THREE.BufferAttribute(orbPos, 3));
  orbGeo.setAttribute('aSize', new THREE.BufferAttribute(orbSize, 1));
  orbGeo.setAttribute('aPhase', new THREE.BufferAttribute(orbPhase, 1));
  orbGeo.setAttribute('aColor', new THREE.BufferAttribute(orbCol, 3));
  disposables.push(orbGeo);
  const orbit = new THREE.Points(orbGeo, starMat);
  orbit.position.copy(sunPos);
  orbit.rotation.set(0.35, 0, -0.3);
  scene.add(orbit);

  /* ---------- Planètes (une par projet) ---------- */
  const planetVert = /* glsl */ `
    varying vec3 vPosObj; varying vec3 vNormalW; varying vec3 vViewDir; varying float vFade;
    void main(){
      vPosObj = position;
      vec4 wp = modelMatrix * vec4(position, 1.0);
      vFade = smoothstep(175.0, 95.0, distance(cameraPosition, wp.xyz));
      vNormalW = normalize(mat3(modelMatrix) * normal);
      vViewDir = normalize(cameraPosition - wp.xyz);
      gl_Position = projectionMatrix * viewMatrix * wp;
    }`;
  const planetFrag = /* glsl */ `
    uniform vec3 uColorA; uniform vec3 uColorB; uniform vec3 uColorC;
    uniform float uTime; uniform float uSeed; uniform float uBands; uniform float uHover; uniform float uRocky;
    uniform vec3 uLightDir;
    varying vec3 vPosObj; varying vec3 vNormalW; varying vec3 vViewDir; varying float vFade;
    ${NOISE}
    void main(){
      vec3 p = normalize(vPosObj);
      float t = uTime * 0.025;
      float warp = fbm(p * 1.8 + vec3(uSeed, t, -t));
      float bands = sin((p.y + warp * 0.32) * uBands + uSeed * 6.0);
      float detail = fbm(p * 6.0 + warp * 1.5 + uSeed);
      float rock = fbm(p * 3.2 + uSeed * 3.0);
      float pattern = mix(bands, rock * 2.0, uRocky);
      vec3 col = mix(uColorA, uColorB, smoothstep(-1.0, 1.0, pattern));
      col = mix(col, uColorC, smoothstep(0.15, 0.75, detail) * 0.75);
      vec3 N = normalize(vNormalW);
      float diff = max(dot(N, normalize(uLightDir)), 0.0);
      float light = 0.12 + diff * 1.1;
      float fres = pow(1.0 - max(dot(N, normalize(vViewDir)), 0.0), 3.0);
      vec3 rim = mix(uColorB, vec3(1.0), 0.35) * fres * (0.55 + uHover * 1.2);
      gl_FragColor = vec4(col * light + rim, vFade);
      #include <colorspace_fragment>
    }`;
  const atmoVert = /* glsl */ `
    varying vec3 vN; varying float vFade;
    void main(){
      vN = normalize(normalMatrix * normal);
      vFade = smoothstep(175.0, 95.0, distance(cameraPosition, (modelMatrix * vec4(position, 1.0)).xyz));
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`;
  const atmoFrag = /* glsl */ `
    uniform vec3 uColor; uniform float uHover; varying vec3 vN; varying float vFade;
    void main(){
      float i = pow(clamp(-vN.z * 2.1, 0.0, 1.0), 2.2);
      gl_FragColor = vec4(uColor, i * (0.75 + uHover * 0.6) * vFade);
      #include <colorspace_fragment>
    }`;
  const ringVert = /* glsl */ `
    varying float vR; varying float vFade;
    void main(){
      vR = length(position.xy);
      vFade = smoothstep(175.0, 95.0, distance(cameraPosition, (modelMatrix * vec4(position, 1.0)).xyz));
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`;
  const ringFrag = /* glsl */ `
    uniform vec3 uColor; uniform float uInner; uniform float uOuter; uniform float uSeed;
    varying float vR; varying float vFade;
    void main(){
      float r = (vR - uInner) / (uOuter - uInner);
      float bands = 0.5 + 0.5 * sin(r * 55.0 + uSeed * 10.0) * sin(r * 13.0 + uSeed * 3.0);
      float edge = smoothstep(0.0, 0.08, r) * smoothstep(1.0, 0.82, r);
      gl_FragColor = vec4(uColor, edge * (0.18 + 0.5 * bands) * vFade);
      #include <colorspace_fragment>
    }`;

  const planetGeo = new THREE.SphereGeometry(1, isMobile ? 48 : 96, isMobile ? 48 : 96);
  disposables.push(planetGeo);

  const planets = projects.map((p, i) => {
    const seed = hash01(p.name);
    const [ca, cb, cc] = paletteFrom(p.color || '#8b5cf6', seed);
    const radius = 3.2 + hash01(p.name, 3) * 1.8;
    const group = new THREE.Group();
    group.position.copy(layout[i].pos);

    const uniforms = {
      uColorA: { value: ca },
      uColorB: { value: cb },
      uColorC: { value: cc },
      uTime: uniformsTime,
      uSeed: { value: seed * 10 },
      uBands: { value: 6 + hash01(p.name, 5) * 14 },
      uHover: { value: 0 },
      uRocky: { value: hash01(p.name, 9) > 0.65 ? 1 : 0 },
      uLightDir: { value: lightDir },
    };
    const mat = new THREE.ShaderMaterial({ uniforms, vertexShader: planetVert, fragmentShader: planetFrag, transparent: true });
    disposables.push(mat);
    const mesh = new THREE.Mesh(planetGeo, mat);
    mesh.scale.setScalar(radius);
    mesh.rotation.z = (hash01(p.name, 11) - 0.5) * 0.6;
    mesh.userData.index = i;
    group.add(mesh);

    const atmoMat = new THREE.ShaderMaterial({
      uniforms: { uColor: { value: cb.clone().lerp(new THREE.Color('#ffffff'), 0.25) }, uHover: uniforms.uHover },
      vertexShader: atmoVert,
      fragmentShader: atmoFrag,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    disposables.push(atmoMat);
    const atmo = new THREE.Mesh(planetGeo, atmoMat);
    atmo.scale.setScalar(radius * 1.16);
    group.add(atmo);

    if (hash01(p.name, 13) > 0.45) {
      const inner = radius * 1.45;
      const outer = radius * 2.3;
      const ringGeo = new THREE.RingGeometry(inner, outer, 128, 1);
      disposables.push(ringGeo);
      const ringMat = new THREE.ShaderMaterial({
        uniforms: {
          uColor: { value: cc.clone().lerp(cb, 0.4) },
          uInner: { value: inner },
          uOuter: { value: outer },
          uSeed: { value: seed },
        },
        vertexShader: ringVert,
        fragmentShader: ringFrag,
        side: THREE.DoubleSide,
        transparent: true,
        depthWrite: false,
      });
      disposables.push(ringMat);
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = Math.PI / 2 - 0.35 - hash01(p.name, 17) * 0.3;
      ring.rotation.y = (hash01(p.name, 19) - 0.5) * 0.5;
      group.add(ring);
    }

    // Petite lune
    if (hash01(p.name, 23) > 0.5) {
      const moonMat = new THREE.ShaderMaterial({
        uniforms: {
          ...uniforms,
          uColorA: { value: new THREE.Color('#3b3f4a') },
          uColorB: { value: new THREE.Color('#8a8f9c') },
          uColorC: { value: new THREE.Color('#c9ccd6') },
          uRocky: { value: 1 },
          uHover: { value: 0 },
        },
        vertexShader: planetVert,
        fragmentShader: planetFrag,
        transparent: true,
      });
      disposables.push(moonMat);
      const moon = new THREE.Mesh(planetGeo, moonMat);
      moon.scale.setScalar(radius * 0.18);
      group.add(moon);
      group.userData.moon = { mesh: moon, dist: radius * 2.6, speed: 0.25 + hash01(p.name, 29) * 0.3, phase: seed * 6.28 };
    }

    scene.add(group);
    return { group, mesh, uniforms, url: p.url, hover: 0, spin: 0.04 + hash01(p.name, 31) * 0.06 };
  });

  /* ---------- Galaxie finale (contact) ---------- */
  const galCount = isMobile ? 6000 : 16000;
  const rndGal = mulberry32(77);
  const galPos = new Float32Array(galCount * 3);
  const galSize = new Float32Array(galCount);
  const galPhase = new Float32Array(galCount);
  const galCol = new Float32Array(galCount * 3);
  const inside = new THREE.Color('#ffe2b8');
  const middle = new THREE.Color('#f472b6');
  const outside = new THREE.Color('#7c8cff');
  const ARMS = 4;
  for (let i = 0; i < galCount; i++) {
    const r = Math.pow(rndGal(), 1.6) * 38;
    const arm = ((i % ARMS) / ARMS) * Math.PI * 2;
    const spin = r * 0.18;
    const spread = 0.35 + r * 0.04;
    const rx = (rndGal() - 0.5) * spread * 4;
    const ry = (rndGal() - 0.5) * spread * 1.2;
    const rz = (rndGal() - 0.5) * spread * 4;
    galPos[i * 3] = Math.cos(arm + spin) * r + rx;
    galPos[i * 3 + 1] = ry;
    galPos[i * 3 + 2] = Math.sin(arm + spin) * r + rz;
    galSize[i] = 1.0 + rndGal() * 2.2;
    galPhase[i] = rndGal();
    const k = Math.min(1, r / 32);
    const c = k < 0.45 ? inside.clone().lerp(middle, k / 0.45) : middle.clone().lerp(outside, (k - 0.45) / 0.55);
    galCol[i * 3] = c.r;
    galCol[i * 3 + 1] = c.g;
    galCol[i * 3 + 2] = c.b;
  }
  const galGeo = new THREE.BufferGeometry();
  galGeo.setAttribute('position', new THREE.BufferAttribute(galPos, 3));
  galGeo.setAttribute('aSize', new THREE.BufferAttribute(galSize, 1));
  galGeo.setAttribute('aPhase', new THREE.BufferAttribute(galPhase, 1));
  galGeo.setAttribute('aColor', new THREE.BufferAttribute(galCol, 3));
  disposables.push(galGeo);
  const galaxy = new THREE.Points(galGeo, starMat);
  galaxy.position.set(0, -4, GALAXY_Z);
  galaxy.rotation.x = 0.75;
  galaxy.frustumCulled = false;
  scene.add(galaxy);

  const coreMat = new THREE.SpriteMaterial({
    map: sunGlowTex,
    color: '#ffd7a8',
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    fog: false,
  });
  disposables.push(coreMat);
  const core = new THREE.Sprite(coreMat);
  core.scale.set(30, 30, 1);
  core.position.copy(galaxy.position);
  scene.add(core);

  /* ---------- Points d'arrêt de la caméra ---------- */
  const v = (x, y, z) => new THREE.Vector3(x, y, z);
  const stopsByKey = {
    hero: { pos: v(0, 0, 30), look: v(isMobile ? 0 : 3, isMobile ? 2 : 0, 0) },
    about: { pos: v(isMobile ? 0 : -3, 1, -12), look: v(isMobile ? 0 : 6, 0, -70) },
    skills: { pos: v(isMobile ? 0 : 3, -1, -45), look: v(isMobile ? 0 : -6, 0, -110) },
    journey: { pos: v(isMobile ? 0 : -2, 5, -78), look: v(isMobile ? 0 : 9, 13, -170) },
    contact: {
      pos: v(0, isMobile ? 16 : 13, GALAXY_Z + (isMobile ? 85 : 66)),
      look: galaxy.position.clone().add(v(0, isMobile ? 14 : 11, 0)),
    },
  };
  layout.forEach((l, i) => {
    stopsByKey[`project-${i}`] = isMobile
      ? { pos: v(0, l.pos.y + 1, l.pos.z + 30), look: v(l.pos.x * 0.5, l.pos.y - 8, l.pos.z) }
      : { pos: v(-l.side * 1.2, l.pos.y + 0.6, l.pos.z + 19), look: v(l.side * 3.4, l.pos.y, l.pos.z) };
  });

  let anchors = []; // [{ y, pos, look }] triés par y

  /** @param {Array<{key:string, y:number}>} list  position de scroll où chaque arrêt est atteint */
  function setAnchors(list) {
    anchors = list
      .filter((a) => stopsByKey[a.key])
      .map((a) => ({ y: a.y, pos: stopsByKey[a.key].pos, look: stopsByKey[a.key].look }))
      .sort((a, b) => a.y - b.y);
  }

  const targetPos = camera.position.clone();
  const targetLook = new THREE.Vector3(0, 0, 0);
  const curPos = camera.position.clone();
  const curLook = targetLook.clone();

  function setScroll(scrollY) {
    if (!anchors.length) return;
    if (scrollY <= anchors[0].y) {
      targetPos.copy(anchors[0].pos);
      targetLook.copy(anchors[0].look);
      return;
    }
    const last = anchors[anchors.length - 1];
    if (scrollY >= last.y) {
      targetPos.copy(last.pos);
      targetLook.copy(last.look);
      return;
    }
    for (let i = 0; i < anchors.length - 1; i++) {
      const a = anchors[i];
      const b = anchors[i + 1];
      if (scrollY >= a.y && scrollY < b.y) {
        const t = smooth((scrollY - a.y) / Math.max(1, b.y - a.y));
        targetPos.lerpVectors(a.pos, b.pos, t);
        targetLook.lerpVectors(a.look, b.look, t);
        // léger arc vertical pendant le trajet → sensation de vol
        targetPos.y += Math.sin(t * Math.PI) * 2.2;
        return;
      }
    }
  }

  /* ---------- Souris : parallaxe + survol des planètes ---------- */
  const mouse = new THREE.Vector2(0, 0);
  const mouseSmooth = new THREE.Vector2(0, 0);
  const ndc = new THREE.Vector2(-10, -10);
  const raycaster = new THREE.Raycaster();
  let hovered = -1;
  const planetMeshes = planets.map((p) => p.mesh);

  function onPointerMove(e) {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    ndc.copy(mouse);
  }
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  /* ---------- Boucle ---------- */
  const clock = new THREE.Clock();
  let running = true;
  let rafId = 0;
  let onHoverChange = null;

  function frame() {
    if (!running) return;
    rafId = requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.05);
    if (!reducedMotion) uniformsTime.value += dt;

    const k = reducedMotion ? 1 : 1 - Math.exp(-dt * 2.6);
    curPos.lerp(targetPos, k);
    curLook.lerp(targetLook, k);
    mouseSmooth.lerp(mouse, reducedMotion ? 1 : 1 - Math.exp(-dt * 3));

    const par = reducedMotion ? 0 : 1;
    camera.position.set(curPos.x + mouseSmooth.x * 1.4 * par, curPos.y + mouseSmooth.y * 0.9 * par, curPos.z);
    camera.lookAt(curLook);

    const rot = reducedMotion ? 0 : dt;
    sun.rotation.y += rot * 0.05;
    orbit.rotation.y += rot * 0.12;
    galaxy.rotation.y += rot * 0.03;
    // La galaxie n'apparaît qu'en approche (sinon elle passe derrière le texte de l'accueil)
    const nearGalaxy = camera.position.distanceTo(galaxy.position) < 380;
    galaxy.visible = nearGalaxy;
    core.visible = nearGalaxy;

    planets.forEach((p) => {
      p.group.visible = p.group.position.distanceTo(camera.position) < 185;
      if (!p.group.visible) return;
      p.mesh.rotation.y += rot * p.spin;
      const m = p.group.userData.moon;
      if (m) {
        const a = uniformsTime.value * m.speed + m.phase;
        m.mesh.position.set(Math.cos(a) * m.dist, Math.sin(a * 0.7) * m.dist * 0.25, Math.sin(a) * m.dist);
      }
      const target = planets.indexOf(p) === hovered ? 1 : 0;
      p.hover += (target - p.hover) * (1 - Math.exp(-dt * 8));
      p.uniforms.uHover.value = p.hover;
      p.group.scale.setScalar(1 + p.hover * 0.06);
    });

    // Survol (raycast) : uniquement sur les planètes proches
    raycaster.setFromCamera(ndc, camera);
    const hit = raycaster.intersectObjects(planetMeshes, false)[0];
    const idx = hit && hit.distance < 60 ? hit.object.userData.index : -1;
    if (idx !== hovered) {
      hovered = idx;
      if (onHoverChange) onHoverChange(hovered);
    }

    renderer.render(scene, camera);
  }

  function onResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener('resize', onResize);

  // Pause quand l'onglet est caché (économie batterie / GPU)
  function onVisibility() {
    if (document.hidden) {
      running = false;
      cancelAnimationFrame(rafId);
    } else if (!running) {
      running = true;
      clock.getDelta();
      frame();
    }
  }
  document.addEventListener('visibilitychange', onVisibility);

  // Premier rendu immédiat
  curPos.copy(targetPos);
  curLook.copy(targetLook);
  frame();

  return {
    setAnchors,
    setScroll,
    /** Index de la planète survolée (-1 si aucune) */
    getHovered: () => hovered,
    getPlanetUrl: (i) => (planets[i] ? planets[i].url : null),
    onHover(cb) {
      onHoverChange = cb;
    },
    /** Saute directement à la position cible (après un resize ou un chargement à mi-page) */
    snap() {
      curPos.copy(targetPos);
      curLook.copy(targetLook);
    },
    dispose() {
      running = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    },
  };
}

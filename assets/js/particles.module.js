/* <InteractiveParticles /> — vanilla-JS port of Vengeance UI's interactive-particles.tsx
   (MIT, github.com/Ashutoshx7/VengeanceUI, src/components/ui/interactive-particles.tsx; itself a port of Bruno Imbrizi's Codrops "Interactive Particles").
   Shaders, TouchTexture, particle sampling, uniforms, intro GSAP tweens, 30 fps loop and viewport/visibility gating are the source's, unchanged.
   Port-only changes: React → plain function; upload control omitted (allowUpload=false); the image is generated from the name
   (window.makeNameCanvas) and rebuilt when the container is resized; reduced-motion renders one still frame; WebGL failure → static fallback. */
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js";
import gsap from "https://cdn.jsdelivr.net/npm/gsap@3.12.5/+esm";

const SIMPLEX_2D = `
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }
float snoise(vec2 v) {
  const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod289(i);
  vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m; m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}
`;
const VERT = `
precision highp float;

attribute float pindex;
attribute vec3 position;
attribute vec3 offset;
attribute vec2 uv;
attribute float angle;

uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;

uniform float uTime;
uniform float uRandom;
uniform float uDepth;
uniform float uSize;
uniform vec2 uTextureSize;
uniform sampler2D uTexture;
uniform sampler2D uTouch;

varying vec2 vPUv;
varying vec2 vUv;

${SIMPLEX_2D}

float random(float n) {
  return fract(sin(n) * 43758.5453123);
}

void main() {
  vUv = uv;

  vec2 puv = offset.xy / uTextureSize;
  vPUv = puv;

  vec4 colA = texture2D(uTexture, puv);
  float grey = colA.r * 0.21 + colA.g * 0.71 + colA.b * 0.07;

  vec3 displaced = offset;
  displaced.xy += vec2(random(pindex) - 0.5, random(offset.x + pindex) - 0.5) * uRandom;
  float rndz = (random(pindex) + snoise(vec2(pindex * 0.1, uTime * 0.1)));
  displaced.z += rndz * (random(pindex) * 2.0 * uDepth);
  displaced.xy -= uTextureSize * 0.5;

  float t = texture2D(uTouch, puv).r;
  displaced.z += t * 20.0 * rndz;
  displaced.x += cos(angle) * t * 20.0 * rndz;
  displaced.y += sin(angle) * t * 20.0 * rndz;

  float psize = (snoise(vec2(uTime, pindex) * 0.5) + 2.0);
  psize *= max(grey, 0.2);
  psize *= uSize;

  vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
  mvPosition.xyz += position * psize;
  vec4 finalPosition = projectionMatrix * mvPosition;

  gl_Position = finalPosition;
}
`;
const FRAG = `
precision highp float;

uniform sampler2D uTexture;
uniform vec3 uColor;

varying vec2 vPUv;
varying vec2 vUv;

void main() {
  vec2 uv = vUv;
  vec2 puv = vPUv;

  vec4 colA = texture2D(uTexture, puv);
  float grey = colA.r * 0.21 + colA.g * 0.71 + colA.b * 0.07;

  // Soft, feathered dot instead of a hard-edged circle.
  float radius = 0.5;
  float border = 0.45;
  float dist = radius - distance(uv, vec2(0.5));
  float t = smoothstep(0.0, border, dist);

  // Tint the greyscale value and let dimmer particles fade so tonal images
  // read as an airy field rather than a solid mass.
  vec3 rgb = vec3(grey) * uColor;
  float alpha = t * (0.35 + 0.65 * grey);

  gl_FragColor = vec4(rgb, alpha);
}
`;

class TouchTexture {
  constructor(radius) {
    this.size = 64; this.maxAge = 120; this.radius = radius; this.trail = [];
    this.canvas = document.createElement("canvas");
    this.canvas.width = this.canvas.height = this.size;
    this.ctx = this.canvas.getContext("2d");
    this.ctx.fillStyle = "black"; this.ctx.fillRect(0, 0, this.size, this.size);
    this.texture = new THREE.Texture(this.canvas);
  }
  easeOutSine(t, b, c, d) { return c * Math.sin((t / d) * (Math.PI / 2)) + b; }
  addTouch(x, y) {
    let force = 0; const last = this.trail[this.trail.length - 1];
    if (last) { const dx = last.x - x, dy = last.y - y; force = Math.min((dx * dx + dy * dy) * 10000, 1); }
    this.trail.push({ x, y, age: 0, force });
  }
  update() {
    this.ctx.fillStyle = "black"; this.ctx.fillRect(0, 0, this.size, this.size);
    for (let i = this.trail.length - 1; i >= 0; i--) { this.trail[i].age++; if (this.trail[i].age > this.maxAge) this.trail.splice(i, 1); }
    for (const point of this.trail) this.drawTouch(point);
    this.texture.needsUpdate = true;
  }
  drawTouch(point) {
    const pos = { x: point.x * this.size, y: (1 - point.y) * this.size };
    let intensity;
    if (point.age < this.maxAge * 0.3) intensity = this.easeOutSine(point.age / (this.maxAge * 0.3), 0, 1, 1);
    else intensity = this.easeOutSine(1 - (point.age - this.maxAge * 0.3) / (this.maxAge * 0.7), 0, 1, 1);
    intensity *= point.force;
    const radius = this.size * this.radius * intensity;
    const grd = this.ctx.createRadialGradient(pos.x, pos.y, radius * 0.25, pos.x, pos.y, radius);
    grd.addColorStop(0, "rgba(255, 255, 255, 0.2)"); grd.addColorStop(1, "rgba(0, 0, 0, 0.0)");
    this.ctx.beginPath(); this.ctx.fillStyle = grd; this.ctx.arc(pos.x, pos.y, radius, 0, Math.PI * 2); this.ctx.fill();
  }
}

/* One build of the effect for a given container size — the body of the source's useEffect. */
function build(container, canvas, renderer, effectiveSrc, o, reduced) {
  const { maxDimension, color, size, randomness, depth, touchRadius, threshold } = o;
  let disposed = false;
  const getSize = () => ({ width: container.clientWidth || 1, height: container.clientHeight || 1 });
  let view = getSize();
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, view.width / view.height, 1, 10000);
  camera.position.z = 300;
  /* the renderer (and its single WebGL context) is created once by mount() and reused across rebuilds */
  renderer.setPixelRatio(1); renderer.setSize(view.width, view.height, false); renderer.setClearColor(0x000000, 0);
  let fovHeight = 2 * Math.tan((camera.fov * Math.PI) / 180 / 2) * camera.position.z;
  const clock = new THREE.Clock(true);
  const container3D = new THREE.Object3D(); scene.add(container3D);
  const raycaster = new THREE.Raycaster(); const mouseNDC = new THREE.Vector2();
  let rect = canvas.getBoundingClientRect();
  const sweepTimers = []; let sweepIv = 0;
  let object3D = null, hitArea = null, touch = null, uniforms = null, imgWidth = 0, imgHeight = 0;

  const onPointerMove = (e) => {
    if (!hitArea || !touch) return;
    mouseNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouseNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(mouseNDC, camera);
    const hits = raycaster.intersectObject(hitArea);
    if (hits.length > 0 && hits[0].uv) touch.addTouch(hits[0].uv.x, hits[0].uv.y);
  };
  if (!reduced) canvas.addEventListener("pointermove", onPointerMove);

  const applyScale = () => {
    if (!object3D || !hitArea || !imgHeight) return;
    const scale = fovHeight / imgHeight;
    object3D.scale.set(scale, scale, 1); hitArea.scale.set(scale, scale, 1);
  };

  const loader = new THREE.TextureLoader(); loader.setCrossOrigin("anonymous");
  loader.load(effectiveSrc, (texture) => {
    if (disposed) { texture.dispose(); return; }
    texture.minFilter = THREE.LinearFilter; texture.magFilter = THREE.LinearFilter;
    const image = texture.image;
    const longest = Math.max(image.width, image.height);
    const scaleDown = longest > maxDimension ? maxDimension / longest : 1;
    imgWidth = Math.max(1, Math.round(image.width * scaleDown));
    imgHeight = Math.max(1, Math.round(image.height * scaleDown));
    const numPoints = imgWidth * imgHeight;
    const readCanvas = document.createElement("canvas"); readCanvas.width = imgWidth; readCanvas.height = imgHeight;
    const rctx = readCanvas.getContext("2d"); rctx.scale(1, -1); rctx.drawImage(image, 0, 0, imgWidth, imgHeight * -1);
    const colors = Float32Array.from(rctx.getImageData(0, 0, imgWidth, imgHeight).data);
    let numVisible = 0;
    for (let i = 0; i < numPoints; i++) if (colors[i * 4] > threshold) numVisible++;
    uniforms = {
      uTime: { value: 0 }, uRandom: { value: 1.0 }, uDepth: { value: 2.0 }, uSize: { value: 0.0 },
      uTextureSize: { value: new THREE.Vector2(imgWidth, imgHeight) }, uTexture: { value: texture },
      uTouch: { value: null }, uColor: { value: new THREE.Color(color) },
    };
    const material = new THREE.RawShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader: FRAG, depthTest: false, transparent: true });
    const geometry = new THREE.InstancedBufferGeometry();
    const positions = new THREE.BufferAttribute(new Float32Array(4 * 3), 3);
    positions.setXYZ(0, -0.5, 0.5, 0.0); positions.setXYZ(1, 0.5, 0.5, 0.0); positions.setXYZ(2, -0.5, -0.5, 0.0); positions.setXYZ(3, 0.5, -0.5, 0.0);
    geometry.setAttribute("position", positions);
    const uvs = new THREE.BufferAttribute(new Float32Array(4 * 2), 2);
    uvs.setXY(0, 0.0, 0.0); uvs.setXY(1, 1.0, 0.0); uvs.setXY(2, 0.0, 1.0); uvs.setXY(3, 1.0, 1.0);
    geometry.setAttribute("uv", uvs);
    geometry.setIndex(new THREE.BufferAttribute(new Uint16Array([0, 2, 1, 2, 3, 1]), 1));
    const indices = new Uint16Array(numVisible), offsets = new Float32Array(numVisible * 3), angles = new Float32Array(numVisible);
    for (let i = 0, j = 0; i < numPoints; i++) {
      if (colors[i * 4] <= threshold) continue;
      offsets[j * 3 + 0] = i % imgWidth; offsets[j * 3 + 1] = Math.floor(i / imgWidth);
      indices[j] = i; angles[j] = Math.random() * Math.PI; j++;
    }
    geometry.setAttribute("pindex", new THREE.InstancedBufferAttribute(indices, 1, false));
    geometry.setAttribute("offset", new THREE.InstancedBufferAttribute(offsets, 3, false));
    geometry.setAttribute("angle", new THREE.InstancedBufferAttribute(angles, 1, false));
    object3D = new THREE.Mesh(geometry, material); container3D.add(object3D);
    const hitGeo = new THREE.PlaneGeometry(imgWidth, imgHeight, 1, 1);
    const hitMat = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true, depthTest: false }); hitMat.visible = false;
    hitArea = new THREE.Mesh(hitGeo, hitMat); container3D.add(hitArea);
    touch = new TouchTexture(touchRadius); uniforms.uTouch.value = touch.texture;
    applyScale();
    if (reduced) { /* port-only: settled still frame, no motion */
      uniforms.uSize.value = size; uniforms.uRandom.value = randomness; uniforms.uDepth.value = depth;
      renderer.render(scene, camera);
    } else {
      gsap.fromTo(uniforms.uSize, { value: 0.5 }, { value: size, duration: 1.0 });
      gsap.to(uniforms.uRandom, { value: randomness, duration: 1.0 });
      gsap.fromTo(uniforms.uDepth, { value: 40.0 }, { value: depth, duration: 1.5 });
    }
    o.onReady && o.onReady();
    if (!reduced && o.idleSweep) { /* port-only: periodic synthetic cursor pass so the name keeps moving without a pointer (also on touch) */
      const sweep = () => { if (disposed || !touch) return; for (let k = 0; k <= 36; k++) sweepTimers.push(setTimeout(() => { if (!disposed && touch) { const u = 0.06 + 0.88 * (k / 36); touch.addTouch(u, 0.5 + 0.22 * Math.sin(k / 36 * Math.PI * 2)); } }, k * 32)); };
      sweepTimers.push(setTimeout(sweep, 1800)); sweepIv = setInterval(sweep, 7000);
    }
  });

  let isInViewport = true, lastRender = 0; const frameInterval = 1000 / 30;
  const renderFrame = (timestamp) => {
    if (timestamp - lastRender < frameInterval) return; lastRender = timestamp;
    const delta = Math.min(clock.getDelta(), 0.05);
    if (touch) touch.update(); if (uniforms) uniforms.uTime.value += delta;
    renderer.render(scene, camera);
  };
  const updateAnimationLoop = () => { renderer.setAnimationLoop(!reduced && !disposed && isInViewport && !document.hidden ? renderFrame : null); };
  const visibilityObserver = new IntersectionObserver(([entry]) => { isInViewport = entry.isIntersecting; updateAnimationLoop(); }, { rootMargin: "160px" });
  const onVisibilityChange = () => updateAnimationLoop();
  visibilityObserver.observe(container); document.addEventListener("visibilitychange", onVisibilityChange); updateAnimationLoop();

  return () => {
    disposed = true; clearInterval(sweepIv); sweepTimers.forEach(clearTimeout); renderer.setAnimationLoop(null); visibilityObserver.disconnect();
    document.removeEventListener("visibilitychange", onVisibilityChange); canvas.removeEventListener("pointermove", onPointerMove);
    if (uniforms) gsap.killTweensOf([uniforms.uSize, uniforms.uRandom, uniforms.uDepth]);
    if (object3D) { object3D.geometry.dispose(); object3D.material.dispose(); }
    if (hitArea) { hitArea.geometry.dispose(); hitArea.material.dispose(); }
    if (touch) touch.texture.dispose();
    renderer.setAnimationLoop(null); renderer.renderLists.dispose(); /* renderer + context are released by mount().destroy() */
  };
}

/* Probe once per page (cached) so a browser without WebGL never makes Three.js log a creation error on every mount. */
let glProbe = null;
function glSupported() {
  if (glProbe !== null) return glProbe;
  try {
    const c = document.createElement("canvas");
    const gl = c.getContext("webgl2") || c.getContext("webgl");
    glProbe = !!gl;
    if (gl) { const e = gl.getExtension("WEBGL_lose_context"); e && e.loseContext(); }
  } catch (_) { glProbe = false; }
  return glProbe;
}

window.InteractiveParticles = {
  mount(container, opts) {
    const o = Object.assign({ maxDimension: 640, color: "#ffffff", size: 1.2, randomness: 1.8, depth: 3.0, touchRadius: 0.15, threshold: 34, background: "#000000" }, opts || {});
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    container.style.background = o.background;
    if (!glSupported()) { setTimeout(() => o.onFail && o.onFail(new Error("WebGL unavailable")), 0); return { destroy() {} }; }
    let canvas = null, renderer = null, cleanup = null, timer = 0, lastW = 0, lastH = 0, dead = false, failed = false, lost = false;
    const fail = (e) => { if (failed) return; failed = true; teardown(); o.onFail && o.onFail(e); };
    const teardown = () => { if (cleanup) { try { cleanup(); } catch (_) {} cleanup = null; } };
    const release = () => { teardown(); if (renderer) { try { renderer.dispose(); renderer.forceContextLoss(); } catch (_) {} renderer = null; } if (canvas) { canvas.removeEventListener("webglcontextlost", onLost); canvas.removeEventListener("webglcontextrestored", onRestored); canvas.remove(); canvas = null; } };
    const onLost = (e) => { e.preventDefault(); lost = true; teardown(); };           /* stop drawing; wait for the browser to hand the context back */
    const onRestored = () => { lost = false; start(true); };                          /* rebuild scene on the same canvas/renderer */
    const ensureRenderer = () => {
      if (renderer) return true;
      canvas = document.createElement("canvas"); canvas.className = "ip-canvas"; canvas.setAttribute("aria-hidden", "true"); container.appendChild(canvas);
      canvas.addEventListener("webglcontextlost", onLost); canvas.addEventListener("webglcontextrestored", onRestored);
      try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, failIfMajorPerformanceCaveat: false }); return true; }
      catch (e) { release(); fail(e); return false; }
    };
    const start = (force) => {
      if (dead || failed || lost) return;
      const w = container.clientWidth, h = container.clientHeight; if (!w || !h) return;
      if (!force && Math.abs(w - lastW) <= 2 && Math.abs(h - lastH) <= 2 && cleanup) return;
      lastW = w; lastH = h;
      teardown();
      if (!ensureRenderer()) return;
      if (renderer.getContext().isContextLost()) { lost = true; return; }
      try { cleanup = build(container, canvas, renderer, window.makeNameCanvas(w, h).toDataURL("image/png"), o, reduced); }
      catch (e) { release(); fail(e); }
    };
    start(true);
    const ro = new ResizeObserver(() => { clearTimeout(timer); timer = setTimeout(() => start(false), 250); });
    ro.observe(container);
    return { destroy() { dead = true; ro.disconnect(); clearTimeout(timer); release(); } };
  },
};
window.dispatchEvent(new Event("ip-ready"));


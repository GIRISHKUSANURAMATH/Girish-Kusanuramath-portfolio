import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree, type RootState } from '@react-three/fiber';
import * as THREE from 'three';
import { CAMERA, LAYER_SIZES, buildNetwork } from '../../lib/network';

/**
 * Hero scene — "the engineer in front of the model".
 *
 * Three real depth planes in ONE perspective camera:
 *   z = 0       portrait (the real photo, colours untouched; only a faint rim light on its silhouette)
 *   z = -1.6    "GIRISH", lit, receiving a soft shadow cast by the portrait
 *   z = -3.6…-7 a layered neural network (lit instanced nodes + weighted connections)
 *
 * The pointer moves the camera around a pivot behind the portrait, so the planes shift
 * against each other by true perspective, and it moves the key light, which moves the
 * shadow on the letters and the rim on the silhouette.
 *
 * Budget: 5 draw calls (backdrop, lines, nodes, name, portrait), ~40 nodes, ~170 line segments, 2 small textures, no post-processing.
 * Renders only while the hero is on screen; one static frame under reduced motion.
 */

const PORTRAIT_SRC = '/images/girish-portrait-crop.webp';
const PORTRAIT_ASPECT = 736 / 994;
const TEXT_Z = -1.6;
const TAN = Math.tan(((CAMERA.fov / 2) * Math.PI) / 180);
const visH = (z: number) => 2 * (CAMERA.z - z) * TAN;

type Pointer = React.MutableRefObject<{ x: number; y: number }>;

/* ----------------------------------------------------------------------------------------- */
/* Textures                                                                                  */
/* ----------------------------------------------------------------------------------------- */

async function makeNameTexture(text: string) {
  const family = '"Bricolage Grotesque Variable"';
  const fs = 520;
  try {
    await document.fonts.load(`700 ${fs}px ${family}`);
  } catch {
    /* fall through to the fallback stack */
  }
  const font = `700 ${fs}px ${family}, "Inter Variable", system-ui, sans-serif`;
  const probe = document.createElement('canvas').getContext('2d')!;
  probe.font = font;
  if ('letterSpacing' in probe) (probe as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${-0.055 * fs}px`;
  const m = probe.measureText(text);
  const pad = Math.round(fs * 0.04);
  const w = Math.ceil(m.actualBoundingBoxLeft + m.actualBoundingBoxRight) + pad * 2;
  const h = Math.ceil(m.actualBoundingBoxAscent + m.actualBoundingBoxDescent) + pad * 2;

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;
  ctx.font = font;
  if ('letterSpacing' in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${-0.055 * fs}px`;
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#f3f5fa');
  g.addColorStop(0.45, '#c5cbe0');
  g.addColorStop(1, 'rgba(120,130,160,0.28)');
  ctx.fillStyle = g;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(text, pad + m.actualBoundingBoxLeft, pad + m.actualBoundingBoxAscent);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.NoColorSpace; // raw sRGB in → raw sRGB out (shader does no conversion)
  tex.premultiplyAlpha = true; // clean, fringe-free edges when filtered
  tex.anisotropy = 4;
  return { tex, aspect: w / h };
}

/** Soft, blurred silhouette of the portrait, used as the shadow it casts on the letters. */
function makeShadowTexture(img: HTMLImageElement) {
  const w = 256;
  const h = Math.round(w / PORTRAIT_ASPECT);
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  ctx.filter = 'blur(7px)';
  ctx.drawImage(img, 0, 0, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.NoColorSpace;
  return tex;
}

function useHeroTextures(name: string) {
  const [state, setState] = useState<null | {
    portrait: THREE.Texture;
    shadow: THREE.Texture;
    name: THREE.Texture;
    nameAspect: number;
  }>(null);

  useEffect(() => {
    let alive = true;
    const loader = new THREE.TextureLoader();
    Promise.all([loader.loadAsync(PORTRAIT_SRC), makeNameTexture(name)]).then(([portrait, n]) => {
      if (!alive) return;
      portrait.colorSpace = THREE.NoColorSpace;
      portrait.premultiplyAlpha = true;
      portrait.anisotropy = 4;
      portrait.generateMipmaps = true;
      portrait.minFilter = THREE.LinearMipmapLinearFilter;
      setState({ portrait, shadow: makeShadowTexture(portrait.image as HTMLImageElement), name: n.tex, nameAspect: n.aspect });
    });
    return () => {
      alive = false;
    };
  }, [name]);

  useEffect(
    () => () => {
      state?.portrait.dispose();
      state?.shadow.dispose();
      state?.name.dispose();
    },
    [state],
  );
  return state;
}

/* ----------------------------------------------------------------------------------------- */
/* Shaders                                                                                   */
/* ----------------------------------------------------------------------------------------- */

const planeVert = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorld;
  void main() {
    vUv = uv;
    vec4 w = modelMatrix * vec4(position, 1.0);
    vWorld = w.xyz;
    gl_Position = projectionMatrix * viewMatrix * w;
  }
`;

const portraitFrag = /* glsl */ `
  uniform sampler2D map;
  uniform vec2 uLight;
  uniform float uOpacity;
  varying vec2 vUv;
  void main() {
    vec4 c = texture2D(map, vUv); // premultiplied
    // Rim light: only the outermost ~2px of the silhouette that faces the key light.
    // Colours inside the silhouette are untouched.
    float aOff = texture2D(map, vUv + uLight * 0.0028).a;
    float rim = c.a * clamp(1.0 - aOff, 0.0, 1.0);
    vec3 col = c.rgb + vec3(0.55, 0.86, 0.95) * rim * 0.22;
    // Fade only the bottom 2.5% (the margin below the hands) into the page.
    float f = smoothstep(0.0, 0.025, vUv.y) * uOpacity;
    gl_FragColor = vec4(col * f, c.a * f);
  }
`;

const nameFrag = /* glsl */ `
  uniform sampler2D map;
  uniform sampler2D shadowMap;
  uniform vec4 uShadow;   // xy = shadow centre (world), zw = size (world)
  uniform float uSheen;   // x position of the soft specular band, in uv
  uniform float uOpacity;
  varying vec2 vUv;
  varying vec3 vWorld;
  void main() {
    vec4 t = texture2D(map, vUv);
    vec2 suv = (vWorld.xy - uShadow.xy) / uShadow.zw + 0.5;
    float inside = step(0.0, suv.x) * step(suv.x, 1.0) * step(0.0, suv.y) * step(suv.y, 1.0);
    float sh = texture2D(shadowMap, clamp(suv, 0.0, 1.0)).a * inside;
    float sheen = exp(-pow((vUv.x - uSheen) * 3.0, 2.0)) * 0.12 * (0.4 + 0.6 * vUv.y);
    vec3 col = t.rgb * (1.0 - 0.68 * sh) + vec3(0.78, 0.88, 1.0) * sheen * t.a; // premultiplied
    gl_FragColor = vec4(col * uOpacity, t.a * uOpacity);
  }
`;

/** Full-screen backdrop drawn in clip space: the page's ink gradient plus a soft light pool. */
const bgVert = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.9999, 1.0);
  }
`;

const bgFrag = /* glsl */ `
  uniform vec2 uGlow;     // light-pool centre in uv
  uniform float uAspect;
  varying vec2 vUv;
  void main() {
    // Matches the CSS: radial-gradient(120% 80% at 50% 0%, #121829 0%, #06070a 62%)
    vec2 q = (vUv - vec2(0.5, 1.0)) / vec2(1.2, 0.8);
    float r = clamp(length(q) / 0.62, 0.0, 1.0);
    vec3 col = mix(vec3(0.071, 0.094, 0.161), vec3(0.024, 0.027, 0.039), r);
    vec2 p = vUv - uGlow;
    p.x *= uAspect;
    float g = exp(-dot(p, p) * 7.0);
    col += vec3(0.30, 0.42, 0.95) * g * 0.16;
    gl_FragColor = vec4(col, 1.0);
  }
`;

const lineVert = /* glsl */ `
  attribute float aT;
  attribute float aW;
  varying float vT;
  varying float vW;
  varying float vDepth;
  void main() {
    vT = aT;
    vW = aW;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

const lineFrag = /* glsl */ `
  uniform float uHead;
  uniform float uOpacity;
  varying float vT;
  varying float vW;
  varying float vDepth;
  void main() {
    float g = exp(-pow((vT - uHead) * 9.0, 2.0));
    float fog = smoothstep(20.0, 11.0, vDepth);
    vec3 col = mix(vec3(0.42, 0.55, 0.86), vec3(0.50, 0.89, 0.95), g);
    float a = (0.05 + 0.11 * vW) + g * vW * 0.5;
    gl_FragColor = vec4(col, a * fog * uOpacity);
  }
`;

/* ----------------------------------------------------------------------------------------- */
/* Scene                                                                                     */
/* ----------------------------------------------------------------------------------------- */

const PULSE_PERIOD = 7; // seconds — one quiet "forward pass" at a time
const easeOut = (t: number) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3);
const pulseHead = (time: number) => (time % PULSE_PERIOD) / PULSE_PERIOD * 1.7 - 0.35;

/* ----------------------------------------------------------------------------------------- */
/* Per-frame update (plain function: all mutation of three.js objects happens here)          */
/* ----------------------------------------------------------------------------------------- */

type Materials = {
  portrait: THREE.ShaderMaterial;
  name: THREE.ShaderMaterial;
  bg: THREE.ShaderMaterial;
  lines: THREE.ShaderMaterial;
};

function bindTextures(mats: Materials, t: { portrait: THREE.Texture; name: THREE.Texture; shadow: THREE.Texture }) {
  mats.portrait.uniforms.map.value = t.portrait;
  mats.name.uniforms.map.value = t.name;
  mats.name.uniforms.shadowMap.value = t.shadow;
}

function animate(f: {
  state: RootState;
  delta: number;
  reduced: boolean;
  pointer: Pointer;
  mats: Materials;
  layout: { pW: number; pH: number; pY: number };
  net: ReturnType<typeof buildNetwork>;
  L: number;
  mesh: THREE.InstancedMesh | null;
  keyLight: THREE.DirectionalLight | null;
  cam: { x: number; y: number };
  clock: { start: number | null };
  colors: { tmp: THREE.Color; base: THREE.Color; hot: THREE.Color };
}) {
  const { state, delta, reduced, pointer, mats, layout, net, L, mesh, keyLight, cam, clock, colors } = f;
  const now = state.clock.elapsedTime;
  if (clock.start === null) clock.start = now;
  const t = now - clock.start;
  const intro = reduced ? 1 : easeOut(t / 1.8);

  // Camera: slow dolly-in on load, then a damped orbit around a pivot behind the portrait.
  const px = reduced ? 0 : pointer.current.x;
  const py = reduced ? 0 : pointer.current.y;
  const k = reduced ? 1 : 1 - Math.exp(-Math.min(delta, 0.05) * 3);
  cam.x += (px * 0.4 - cam.x) * k;
  cam.y += (-py * 0.2 - cam.y) * k;
  state.camera.position.set(cam.x, cam.y, CAMERA.z + (1 - intro) * 1.4);
  state.camera.lookAt(0, 0, CAMERA.pivotZ);

  // Key light follows the pointer (upper-left by default).
  const sx = cam.x / 0.4; // smoothed pointer, -1..1
  const sy = -cam.y / 0.2;
  const lx = -0.55 + sx * 0.75;
  const ly = 0.7 - sy * 0.3;
  keyLight?.position.set(lx * 7, ly * 7 + 1, 6);
  const len = Math.hypot(lx, ly) || 1;
  mats.portrait.uniforms.uLight.value.set(lx / len, ly / len);

  // The portrait's shadow on the letters, cast away from the light.
  const gap = -TEXT_Z;
  mats.name.uniforms.uShadow.value.set(-lx * 0.34 * gap, layout.pY - ly * 0.18 * gap, layout.pW * (1 + gap * 0.05), layout.pH * (1 + gap * 0.05));
  mats.name.uniforms.uSheen.value = 0.5 + lx * 0.4;

  // Staggered fade-in: network, then name, then portrait.
  const netIn = reduced ? 1 : easeOut(t / 1.2);
  mats.lines.uniforms.uOpacity.value = netIn;
  mats.bg.uniforms.uGlow.value.set(0.5 + sx * 0.04, 0.58 - sy * 0.03);
  mats.bg.uniforms.uAspect.value = state.size.width / Math.max(state.size.height, 1);
  mats.name.uniforms.uOpacity.value = reduced ? 1 : easeOut((t - 0.15) / 1.0);
  mats.portrait.uniforms.uOpacity.value = reduced ? 1 : easeOut((t - 0.1) / 0.8);

  // One signal at a time travels through the network (frozen mid-way under reduced motion).
  const head = reduced ? 0.55 : pulseHead(t);
  mats.lines.uniforms.uHead.value = head;
  if (mesh?.instanceColor) {
    net.nodes.forEach((n, i) => {
      const g = Math.exp(-Math.pow((n.layer / (L - 1) - head) * 6, 2));
      mesh.setColorAt(i, colors.tmp.copy(colors.base).lerp(colors.hot, g * 0.85));
    });
    mesh.instanceColor.needsUpdate = true;
  }
}

function Scene({ pointer, reduced, onReady }: { pointer: Pointer; reduced: boolean; onReady: () => void }) {
  const textures = useHeroTextures('GIRISH');
  const size = useThree((s) => s.size);
  const invalidate = useThree((s) => s.invalidate);
  const aspect = size.width / Math.max(size.height, 1);

  /* ---- layout (world units), derived from the base camera so it fits any desktop aspect ---- */
  const layout = useMemo(() => {
    const vh0 = visH(0);
    const vw0 = vh0 * aspect;
    const pH = Math.min(0.8 * vh0, (0.32 * vw0) / PORTRAIT_ASPECT); // ≤32% of width: never under the copy
    const pW = pH * PORTRAIT_ASPECT;
    const pY = -vh0 / 2 + pH / 2 - 0.08;

    const vht = visH(TEXT_Z);
    const vwt = vht * aspect;
    const nameAspect = textures?.nameAspect ?? 4.5;
    let tW = 0.88 * vwt;
    let tH = tW / nameAspect;
    if (tH > 0.34 * vht) {
      tH = 0.34 * vht;
      tW = tH * nameAspect;
    }
    const tY = vht / 2 - 0.12 * vht - tH / 2;

    const vwNet = visH(-5) * aspect;
    return { pW, pH, pY, tW, tH, tY, netHalf: Math.min(0.42 * vwNet, 7.5) };
  }, [aspect, textures?.nameAspect]);

  /* ---- network geometry ---- */
  const net = useMemo(() => buildNetwork(layout.netHalf, 1.3), [layout.netHalf]);
  const L = LAYER_SIZES.length;

  const lineGeo = useMemo(() => {
    const pos = new Float32Array(net.edges.length * 6);
    const t = new Float32Array(net.edges.length * 2);
    const w = new Float32Array(net.edges.length * 2);
    net.edges.forEach((e, i) => {
      const a = net.nodes[e.a];
      const b = net.nodes[e.b];
      pos.set([a.x, a.y, a.z, b.x, b.y, b.z], i * 6);
      t.set([a.layer / (L - 1), b.layer / (L - 1)], i * 2);
      w.set([e.w, e.w], i * 2);
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aT', new THREE.BufferAttribute(t, 1));
    g.setAttribute('aW', new THREE.BufferAttribute(w, 1));
    return g;
  }, [net, L]);

  const nodeGeo = useMemo(() => new THREE.IcosahedronGeometry(1, 2), []);
  // Lighter, less metallic nodes so the key light reads as real sphere shading rather than dark specks.
  const nodeMat = useMemo(() => new THREE.MeshStandardMaterial({ roughness: 0.42, metalness: 0.12 }), []);
  const nodesRef = useRef<THREE.InstancedMesh>(null);

  useEffect(() => {
    const mesh = nodesRef.current;
    if (!mesh) return;
    const m = new THREE.Matrix4();
    net.nodes.forEach((n, i) => {
      const r = n.r * 0.72; // smaller nodes: structure first, not dots
      m.makeScale(r, r, r).setPosition(n.x, n.y, n.z);
      mesh.setMatrixAt(i, m);
      mesh.setColorAt(i, new THREE.Color('#5a6fa8'));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
    invalidate();
  }, [net, invalidate, textures]); // the mesh only mounts once textures are ready

  /* ---- materials ---- */
  const mats = useMemo(
    () => ({
      portrait: new THREE.ShaderMaterial({
        vertexShader: planeVert,
        fragmentShader: portraitFrag,
        uniforms: { map: { value: null }, uLight: { value: new THREE.Vector2(-0.6, 0.8) }, uOpacity: { value: 0 } },
        transparent: true,
        premultipliedAlpha: true,
        depthWrite: false,
      }),
      name: new THREE.ShaderMaterial({
        vertexShader: planeVert,
        fragmentShader: nameFrag,
        uniforms: {
          map: { value: null },
          shadowMap: { value: null },
          uShadow: { value: new THREE.Vector4() },
          uSheen: { value: 0.35 },
          uOpacity: { value: 0 },
        },
        transparent: true,
        premultipliedAlpha: true,
        depthWrite: false,
      }),
      bg: new THREE.ShaderMaterial({
        vertexShader: bgVert,
        fragmentShader: bgFrag,
        uniforms: { uGlow: { value: new THREE.Vector2(0.5, 0.55) }, uAspect: { value: 1.6 } },
        depthTest: false,
        depthWrite: false,
      }),
      lines: new THREE.ShaderMaterial({
        vertexShader: lineVert,
        fragmentShader: lineFrag,
        uniforms: { uHead: { value: -1 }, uOpacity: { value: 0 } },
        transparent: true,
        depthWrite: false,
      }),
    }),
    [],
  );

  useEffect(() => {
    if (!textures) return;
    bindTextures(mats, textures);
    invalidate();
  }, [textures, mats, invalidate]);

  useEffect(
    () => () => {
      Object.values(mats).forEach((m) => m.dispose());
      lineGeo.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
    },
    [mats, lineGeo, nodeGeo, nodeMat],
  );

  /* ---- animation ---- */
  const keyLight = useRef<THREE.DirectionalLight>(null);
  const cam = useRef({ x: 0, y: 0 });
  const clockRef = useRef<{ start: number | null }>({ start: null });
  const readySent = useRef(false);
  const colors = useMemo(() => ({ tmp: new THREE.Color(), base: new THREE.Color('#5a6fa8'), hot: new THREE.Color('#8fe9f5') }), []);

  useFrame((state, delta) => {
    if (!textures) return;
    animate({ state, delta, reduced, pointer, mats, layout, net, L, mesh: nodesRef.current, keyLight: keyLight.current, cam: cam.current, clock: clockRef.current, colors });
    if (!readySent.current) {
      readySent.current = true;
      onReady();
    }
  });

  if (!textures) return null;

  return (
    <>
      <fog attach="fog" args={['#07090f', 10, 21]} />
      <ambientLight intensity={0.35} />
      <directionalLight ref={keyLight} intensity={2.4} color="#e3ebff" />
      <pointLight position={[0, 2, -12]} intensity={40} distance={22} decay={2} color="#7fe3f2" />

      {/* Backdrop (clip-space quad, drawn first) */}
      <mesh material={mats.bg} renderOrder={-1} frustumCulled={false}>
        <planeGeometry args={[2, 2]} />
      </mesh>

      {/* Background: the network */}
      <lineSegments geometry={lineGeo} material={mats.lines} renderOrder={0} />
      <instancedMesh ref={nodesRef} args={[nodeGeo, nodeMat, net.nodes.length]} />


      {/* Middle: the name */}
      <mesh position={[0, layout.tY, TEXT_Z]} material={mats.name} renderOrder={2}>
        <planeGeometry args={[layout.tW, layout.tH]} />
      </mesh>

      {/* Foreground: the portrait */}
      <mesh position={[0, layout.pY, 0]} material={mats.portrait} renderOrder={3}>
        <planeGeometry args={[layout.pW, layout.pH]} />
      </mesh>
    </>
  );
}

export default function HeroScene({
  pointer,
  active,
  reduced,
  onReady,
}: {
  pointer: Pointer;
  active: boolean;
  reduced: boolean;
  onReady: () => void;
}) {
  return (
    <Canvas
      aria-hidden
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, CAMERA.z + 1.4], fov: CAMERA.fov, near: 0.5, far: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'default' }}
      frameloop={active && !reduced ? 'always' : 'demand'}
      style={{ position: 'absolute', inset: 0 }}
    >
      <Scene pointer={pointer} reduced={reduced} onReady={onReady} />
    </Canvas>
  );
}

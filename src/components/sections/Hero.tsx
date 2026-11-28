import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, FileText } from 'lucide-react';
import { site } from '../../content/site';
import { verifiedProjects } from '../../content/projects';
import { detectWebGL, useIsDesktop, usePrefersReducedMotion } from '../../hooks/useEnvironment';
import { LAYER_SIZES, buildNetwork, project } from '../../lib/network';
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons';

const HeroScene = lazy(() => import('../three/HeroScene'));

const NAME = site.firstName.split('');
/** Intrinsic size of the processed portrait asset (public/images/girish-portrait-crop.*). */
const PORTRAIT_W = 736;
const PORTRAIT_H = 994;
/** React 18 doesn't know the camelCase prop yet; pass the HTML attribute directly. */
const highPriority = { fetchpriority: 'high' } as Record<string, string>;

function Portrait({ className = '' }: { className?: string }) {
  return (
    <picture>
      <source
        type="image/webp"
        srcSet="/images/girish-portrait-crop-sm.webp 368w, /images/girish-portrait-crop.webp 736w"
        sizes="(min-width: 1024px) 40vw, 80vw"
      />
      <img
        src="/images/girish-portrait-crop.png"
        width={PORTRAIT_W}
        height={PORTRAIT_H}
        alt="Portrait of Girish Kusanuramath in a white shirt and blue lanyard, arms crossed"
        className={className}
        {...highPriority}
        decoding="async"
        draggable={false}
      />
    </picture>
  );
}

/**
 * Static fallback for the network: the same seeded layout as the WebGL scene,
 * projected through the same camera, drawn once as SVG. Used on phones/tablets,
 * without WebGL, and until the 3D scene is ready.
 */
function NetworkSketch() {
  const { nodes, edges } = useMemo(() => buildNetwork(5.7, 1.3), []);
  const VIEW_H = 900;
  const pts = nodes.map((n) => ({ ...project(n.x, n.y, n.z, VIEW_H), n }));
  const depthAlpha = (z: number) => Math.max(0.25, Math.min(1, (z + 9) / 6));
  const L = LAYER_SIZES.length;
  return (
    <svg className="absolute inset-0 h-full w-full" viewBox="-800 -450 1600 900" preserveAspectRatio="xMidYMid slice">
      <g>
        {edges.map((e, i) => {
          const a = pts[e.a];
          const b = pts[e.b];
          // A single, static highlighted "signal" between the middle layers.
          const lit = a.n.layer === 2 && e.w > 0.7;
          return (
            <line
              key={i}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={lit ? '#7fe3f2' : '#6b84c9'}
              strokeOpacity={(lit ? 0.45 : 0.06 + 0.12 * e.w) * depthAlpha(Math.min(a.n.z, b.n.z))}
              strokeWidth={1}
            />
          );
        })}
      </g>
      <defs>
        {/* Same shading idea as the 3D nodes: lit from the upper left, so they read as spheres, not flat discs. */}
        <radialGradient id="node-shade" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#a9b9e6" />
          <stop offset="55%" stopColor="#5a6fa8" />
          <stop offset="100%" stopColor="#26314f" />
        </radialGradient>
      </defs>
      <g fill="url(#node-shade)">
        {pts.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={p.n.r * 0.72 * p.scale}
            fillOpacity={0.3 + 0.5 * depthAlpha(p.n.z) * (1 - p.n.layer / (L * 3))}
          />
        ))}
      </g>
    </svg>
  );
}

export default function Hero() {
  const reduced = usePrefersReducedMotion();
  const desktop = useIsDesktop();
  const [webgl] = useState(detectWebGL);
  const sectionRef = useRef<HTMLElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [inView, setInView] = useState(true);
  const [sceneReady, setSceneReady] = useState(false);

  // Reduced motion gets the static composition and never downloads three.js.
  const show3D = webgl && desktop && !reduced;
  const live3D = show3D && sceneReady;

  useEffect(() => {
    if (reduced || !show3D) return;
    const onMove = (e: PointerEvent) => {
      pointer.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      };
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reduced, show3D]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.02 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const letter = {
    hidden: { y: reduced ? 0 : '0.5em', opacity: reduced ? 1 : 0 },
    show: (i: number) => ({
      y: 0,
      opacity: 1,
      transition: { delay: reduced ? 0 : 0.08 + i * 0.05, duration: reduced ? 0 : 0.9, ease: [0.16, 1, 0.3, 1] as const },
    }),
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-labelledby="hero-title"
      className="grain relative isolate overflow-hidden bg-ink-950 lg:h-[100svh] lg:min-h-[720px]"
    >
      {/* ---------- Atmosphere (static) ---------- */}
      <div aria-hidden className="absolute inset-0 -z-20">
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,#121829_0%,#06070a_62%)]" />
        <div className="absolute left-1/2 top-[38%] h-[70vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(107,147,255,0.30)_0%,rgba(154,140,255,0.08)_45%,transparent_70%)] blur-[40px]" />
      </div>

      {/* ---------- 3D scene (desktop + WebGL), crossfades in once ready ---------- */}
      {show3D && (
        <Suspense fallback={null}>
          <div
            aria-hidden
            data-testid="hero-webgl"
            className={`absolute inset-0 -z-10 transition-opacity duration-700 ${live3D ? 'opacity-100' : 'opacity-0'}`}
          >
            <HeroScene pointer={pointer} active={inView} reduced={reduced} onReady={() => setSceneReady(true)} />
          </div>
        </Suspense>
      )}

      {/* Readability scrims for the copy and the summary panel (desktop) */}
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-[44vw] bg-[radial-gradient(90%_60%_at_0%_85%,rgba(6,7,10,0.85),transparent_70%)] lg:block" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-[34vw] bg-[radial-gradient(90%_55%_at_100%_88%,rgba(6,7,10,0.8),transparent_70%)] lg:block" />

      {/* ---------- Static composition (mobile, no-WebGL, and while 3D loads) ---------- */}
      <div
        className={`relative mx-auto flex h-full max-w-[1600px] flex-col pt-24 transition-opacity duration-500 lg:block lg:pt-0 ${live3D ? 'lg:opacity-0' : ''}`}
      >
        {!show3D && (
          <div aria-hidden data-testid="hero-fallback" className="absolute inset-0 -z-10 opacity-90">
            <NetworkSketch />
          </div>
        )}
        {show3D && !live3D && (
          <div aria-hidden className="absolute inset-0 -z-10 opacity-90">
            <NetworkSketch />
          </div>
        )}

        {/* Name, behind the portrait */}
        <div
          aria-hidden
          className="pointer-events-none relative z-0 select-none font-display font-bold leading-[0.8] tracking-[-0.055em] text-[clamp(5.5rem,25vw,23rem)] lg:absolute lg:inset-x-0 lg:top-[12vh] lg:text-[clamp(8rem,min(24vw,36svh),22rem)]"
        >
          <span className="name-fill flex justify-center">
            {NAME.map((ch, i) => (
              <motion.span key={i} custom={i} variants={letter} initial="hidden" animate="show" className="inline-block">
                {ch}
              </motion.span>
            ))}
          </span>
        </div>

        {/* Portrait, in front of the name */}
        <div className="relative z-10 -mt-[10vw] flex justify-center lg:absolute lg:bottom-[-1svh] lg:left-1/2 lg:mt-0 lg:-translate-x-1/2">
          <div className="relative">
            <div aria-hidden className="absolute inset-x-[10%] bottom-0 top-[4%] -z-10 rounded-t-full bg-[radial-gradient(60%_50%_at_50%_30%,rgba(127,227,242,0.16),transparent_70%)]" />
            <Portrait className="h-auto w-[min(84vw,440px)] [mask-image:linear-gradient(to_bottom,black_97%,transparent_100%)] lg:h-[min(80svh,calc(32vw/0.7404))] lg:w-auto" />
          </div>
        </div>
      </div>

      {/* ---------- Copy & summary (always DOM, always readable) ---------- */}
      <div className="relative mx-auto max-w-[1600px] lg:absolute lg:inset-0 lg:max-w-none">
        {/* Copy */}
        <div
          className="relative z-30 px-5 pb-14 pt-8 sm:px-8 lg:absolute lg:bottom-[8vh] lg:left-10 lg:w-[min(27vw,440px)] lg:p-0 xl:left-16"
        >
          <p className="eyebrow mb-4 flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent-2 shadow-[0_0_12px_var(--color-accent-2)]" />
            {site.role}
          </p>
          <h1 id="hero-title" tabIndex={-1} className="font-display text-[clamp(1.75rem,2.5vw,2.6rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
            <span className="sr-only">{site.name} — </span>
            {site.headline[0]}
            <br />
            <span className="text-muted">{site.headline[1]}</span>
          </h1>
          <p className="mt-5 max-w-md text-[0.98rem] leading-relaxed text-muted">{site.intro}</p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            <a href="#work" className="btn btn-primary">
              Explore my work <ArrowDownRight aria-hidden size={16} />
            </a>
            <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <GitHubIcon size={16} /> GitHub
            </a>
            <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <LinkedInIcon size={16} /> LinkedIn
            </a>
            {site.resumeUrl && (
              <a href={site.resumeUrl} download type="application/pdf" className="btn btn-ghost">
                <FileText aria-hidden size={16} /> Download resume
              </a>
            )}
          </div>
        </div>

        {/* Meta panel (desktop) */}
        <aside
          aria-label="Profile summary"
          className="absolute bottom-[9vh] right-10 z-30 hidden w-[min(22vw,290px)] xl:right-16 lg:block"
        >
          <dl className="glass space-y-4 rounded-2xl p-5 text-sm">
            <div>
              <dt className="eyebrow mb-1">Studying</dt>
              <dd className="text-fg">
                <span className="block">{site.education.degree}</span>
                <span className="block text-muted">{site.education.university}</span>
                <span className="block text-muted">{site.education.years}</span>
              </dd>
            </div>
            <div>
              <dt className="eyebrow mb-1">Based in</dt>
              <dd className="text-fg">{site.location}</dd>
            </div>
            <div>
              <dt className="eyebrow mb-1">Working on</dt>
              <dd className="text-fg">RAG · LLM evaluation · Privacy-preserving ML</dd>
            </div>
            <div>
              <dt className="eyebrow mb-1">Public projects</dt>
              <dd className="text-fg">{verifiedProjects.length} original repositories</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}

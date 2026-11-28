# Girish Kusanuramath — Portfolio

Personal portfolio of **Girish Kusanuramath**, a Computer Science & Engineering undergraduate in Karnataka, India, working toward AI/ML engineering, with a secondary focus on software development.

The site presents real, public, original GitHub projects. Every project claim, test number and statistic is traceable to [`docs/RESEARCH_INVENTORY.md`](docs/RESEARCH_INVENTORY.md).

![Desktop hero](docs/screenshots/desktop-hero.webp)

## Design concept

A dark, editorial, cinematic layout. Near-black ink surfaces with restrained blue, cyan and violet accents. On capable desktops the hero is a real 3D scene, *the engineer in front of the model*: three depth planes in one perspective camera.

| Depth | Layer | What it does |
|---|---|---|
| Foreground (z = 0) | The real, background-removed portrait | Colours untouched; a faint rim light follows the key light |
| Middle (z = −1.6) | "GIRISH" as a lit plane | Receives a soft shadow cast by the portrait; a slow specular sheen tracks the light |
| Background (z = −3.6 … −7) | A layered neural network (6 layers, ~40 lit nodes, weighted connections) | One quiet "forward pass" signal travels through it every 7 s |

Moving the pointer orbits the camera around a pivot behind the portrait, so the layers shift against each other by true perspective, and it moves the key light, which moves the shadow and rim. There is a one-time 1.8 s dolly-in on load, no spinning, no particle field and no post-processing.

Phones, tablets, browsers without WebGL and `prefers-reduced-motion` users get the same composition drawn once as static SVG and HTML, and never download three.js.

## Features

- **Hero:** real portrait (hair to just below the crossed arms, background removed, metadata stripped) in a three-plane 3D scene with pointer-driven camera and lighting; CTAs to work, GitHub, LinkedIn and **Download resume** (public PDF)
- **About:** evidence-based introduction and working principles
- **Featured work:** 6 verified projects in an editorial layout with problem, what was built, engineering notes, stack, test evidence and limitations
- **Project Explorer:** search, category and technology filters, sorting, and an accessible detail dialog for all 12 eligible repositories
- **Skills:** grouped skills, each backed by projects that use it (no percentage bars)
- **Engineering journey:** timeline built from repository dates, with no invented events
- **GitHub:** statistics computed only from the 13 included repositories, plus a link to the profile (no fake heatmap)
- **Learning & certifications:** learning focus areas plus a curated **Selected certifications** list (3 Generative AI credentials from LinkedIn, honestly labelled as workshop or course completion)
- **Connect:** LinkedIn and GitHub as primary professional cards; **Download resume (PDF)** plus an editable Word version; Instagram as a secondary personal link; email only if configured
- **In progress:** the AI-Driven Threat Detection System as a clearly labelled card below Featured Work: IN PROGRESS label, "Code not yet published" notice, a "Repository (in progress)" link, no metrics, not counted in any statistic
- **Footer:** GitHub, LinkedIn and Instagram, back-to-top, dynamic copyright year

![Connect section](docs/screenshots/connect-desktop.webp)

![Selected certifications](docs/screenshots/certifications.webp)

## Technology stack

| Area | Choice |
|---|---|
| Framework | React 18 + TypeScript + Vite |
| Styling | Tailwind CSS v4 (design tokens in `src/styles/index.css`) |
| Motion | Framer Motion |
| 3D | Three.js + React Three Fiber, lazy-loaded, desktop + WebGL only |
| Icons | Lucide; GitHub, LinkedIn and Instagram glyphs in `src/components/ui/BrandIcons.tsx`, because Lucide no longer ships brand logos |
| Fonts | Self-hosted via Fontsource (Bricolage Grotesque, Inter, JetBrains Mono) |
| Tests | Vitest + Testing Library (jsdom) |
| Quality | ESLint (typescript-eslint, react-hooks), `tsc` strict |

There is no backend and no external service is needed to run the site.

## Project structure

```
portfolio/
├─ index.html                 # metadata, Open Graph, favicon
├─ public/
│  ├─ images/girish-portrait-crop.{png,webp} + -sm.webp   # processed portrait (no EXIF/GPS)
│  ├─ images/projects/*.webp  # previews taken from each repository's own screenshots
│  ├─ resume/Girish_Kusanuramath_Resume.{pdf,docx}   # PUBLIC resume (no phone number)
│  ├─ og-image.png, favicon.svg, apple-touch-icon.png, robots.txt
├─ src/
│  ├─ content/                # ALL site content lives here
│  │  ├─ site.ts              # name, links, email/resume toggles, certifications, learning
│  │  ├─ projects.ts          # typed project data (verified + upcoming)
│  │  ├─ skills.ts, journey.ts, types.ts
│  ├─ components/
│  │  ├─ layout/              # Nav, Footer
│  │  ├─ sections/            # Hero, About, FeaturedProjects, ProjectExplorer, Skills,
│  │  │                       # Journey, GitHubActivity, Learning, Contact (Connect)
│  │  ├─ three/HeroScene.tsx  # 3D hero: portrait, name plane, neural network
│  ├─ lib/network.ts         # seeded network layout shared by the 3D scene and the SVG fallback
│  │  └─ ui/                  # Reveal, ProjectDetail dialog, Certifications, BrandIcons
│  ├─ hooks/useEnvironment.ts # reduced motion, desktop, WebGL detection
│  ├─ lib/explorer.ts         # pure search/filter/sort logic (unit-tested)
│  └─ test/                   # app, content-integrity, explorer, certifications tests
├─ tools/portrait/make_portrait.py  # reproducible portrait crop + cutout (needs rembg; source photo not in repo)
└─ docs/                      # RESEARCH_INVENTORY, QA_REPORT, DEPLOYMENT, RESUME_CONTENT, screenshots
```

## Running locally on Windows

Requirements: Node.js 20.19+ (or 22.12+) and npm. No GPU or CUDA is needed.

PowerShell or Git Bash, from the project folder:

```powershell
npm install
npm run dev
```

Open the URL Vite prints (normally http://localhost:5173).

### All scripts (from `package.json`)

| Command | What it does |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run typecheck` | `tsc -b --noEmit` |
| `npm run lint` | ESLint |
| `npm run test` | Vitest, single run |
| `npm run test:watch` | Vitest, watch mode |
| `npm run build` | Type-check, then production build to `dist/` |
| `npm run preview` | Serve the built `dist/` locally (http://localhost:4173) |
| `npm run check` | typecheck + lint + test + build: run before every push |

### Production build

```powershell
npm run build
npm run preview
```

For canonical URLs, absolute Open Graph URLs and `sitemap.xml`, set `SITE_URL` when building:

```powershell
$env:SITE_URL = "https://your-domain.example"; npm run build
```

```bash
SITE_URL=https://your-domain.example npm run build   # Git Bash
```

Deployment guidance: [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md).

## Portrait asset

`public/images/girish-portrait-crop.{png,webp}` and `-sm.webp` are produced by `tools/portrait/make_portrait.py` from the original photo, which is **not** in the repository because its GPS overlay shows a location:

- crop in source pixels: x 809–1177, y 1355–1852, from just above the hair to 22 px below the lowest point of the crossed arms
- background removed with rembg `isnet-general-use` (no alpha matting; it produced a halo)
- 2× Lanczos upscale; no face restoration or generated detail
- re-encoded from raw pixels, so no EXIF or GPS metadata (the retouched files carry a C2PA Content Credentials record noting they were edited with Claude; see `docs/QA_REPORT.md`)
- **light skin retouch (approved by Girish, 25 Nov 2026):** classical image processing, no AI. Only small dark or red spots on the upper face (forehead, between the brows, cheeks) are blended into the surrounding skin, and blotchy tone is partly evened. Fine texture is kept; eyes, brows, glasses, nose, lips, beard, hair and face shape are unchanged; maximum change 13/255 per channel. Originals are backed up outside the project. `public/og-image.png` was regenerated from the retouched portrait so link previews match.

```powershell
pip install rembg onnxruntime pillow numpy
python tools/portrait/make_portrait.py "path\to\original.jpg" public/images/girish-portrait-crop.png
```

## Customizing content

Edit files in `src/content/`. No component changes are needed.

- **Links, name, intro:** `src/content/site.ts` (`site.links.github`, `.linkedin`, `.instagram`)
- **Email:** set `site.email` to your real address to show an Email card in Connect. While it is `null`, no email appears anywhere.
- **Resume:** the public files are `public/resume/Girish_Kusanuramath_Resume.pdf` and `.docx` (no phone number). `site.resumeUrl` / `site.resumeDocxUrl` point to them; set either to `null` to hide its button. A test fails the build if either path points to a missing file, or if any file in `public/` has "private" in its name. The private versions (with phone number) are kept outside the project; see `docs/RESUME_CONTENT.md`.
- **Skills / journey:** `skills.ts`, `journey.ts`. Every skill must reference at least one verified project slug, or the content test fails.

### Adding certifications

The **Selected certifications** list lives in `src/content/site.ts` → `certifications`. It currently holds three Generative AI records taken from the public LinkedIn profile (25 Nov 2026). The list is hidden automatically if it is ever empty.

Rules (also enforced by tests):

- Pick only your **3–5 strongest**, most AI/ML-relevant credentials. `MAX_CERTIFICATIONS = 5` caps the display.
- Copy title, issuer and date **exactly** from the certificate.
- Set `kind` honestly: `'Professional certification'`, `'Course completion'`, `'Specialization'`, `'Workshop'` or `'Participation'`.
- Add `credentialId` and `credentialUrl` only if the certificate provides them. Without a URL, the card says "No public verification link" instead of showing a button.
- `issuerLogo` is optional: only use an authentic logo file in `public/images/issuers/`. Otherwise the card shows the issuer's initial.

```ts
export const certifications: Certification[] = [
  {
    name: 'Exact Certificate Title',
    issuer: 'Issuing Organization',
    kind: 'Course completion',
    issued: 'Mar 2026',
    credentialId: 'ABC123',                          // optional
    credentialUrl: 'https://…official verify link…', // optional
  },
];
```

Order = display order, strongest first. Run `npm run check` afterwards.

## Adding a new project

1. Confirm the repository is **public** and **not a fork** (`fork: false` on `https://api.github.com/repos/GIRISHKUSANURAMATH/<repo>`).
2. Add an entry to `src/content/projects.ts` with `status: 'verified'`, the exact `repo` name, `category`, `tagline`, `problem`, `built`, `engineering`, `stack`, `firstCommit`, `lastPushed`.
3. Only set `testing.executedDuringAudit: true` if you actually ran the suite and the numbers come from that run.
4. Optional preview image: save a `.webp` (≈1200 px wide) in `public/images/projects/` and set `image`.
5. To feature it, give it a unique `featuredRank` (keep 4–7 featured projects).
6. Record it in `docs/RESEARCH_INVENTORY.md`, then run `npm run check`.

## AI-Driven Threat Detection System (published 27 Nov 2026)

The repository was published on 27 Nov 2026 and audited the same day, so the project is now `status: 'verified'` and featured first. Its card and details dialog show:

* the workflow (dataset → preprocessing → training → evaluation → API → detection → dashboard → history);
* six metrics, each reproduced during the audit from the trained model and the UNSW-NB15 test partition, with their source and the warning that they are lab results;
* real screenshots from the repository's `docs/screenshots` (usernames already redacted there), converted to WebP in `public/images/projects/threat/`;
* the limitations: a provisional model with a 27.83% false-positive rate, CSV input only, one machine, no TLS.

If a later release retrains the model, update `metrics` only from a new evaluation you have reproduced, and keep `metricsSource` accurate. `inProgressRepoUrl` and the in-progress card remain for any future unpublished project.

## Publishing to GitHub (you do this)

This folder is intentionally **not** a git repository and has no commits. Suggested repository name: `girish-portfolio`.

```powershell
cd "path\to\portfolio"
git init
git config user.name "Girish Kusanuramath"
git config user.email "your-email@example.com"   # your own GitHub email
git add .
git commit -m "Initial portfolio"
git branch -M main
# create an empty repo named girish-portfolio on github.com first, then:
git remote add origin https://github.com/GIRISHKUSANURAMATH/girish-portfolio.git
git push -u origin main
```

`node_modules/` and `dist/` are already in `.gitignore`.

## Performance notes

- The three.js chunk (~228 kB gzip) plus the scene (~4 kB gzip) is **lazy-loaded only on desktop (≥1024 px) with WebGL and without reduced motion**. The scene uses 5 draw calls (backdrop, connections, instanced nodes, name, portrait), ~40 nodes, two small canvas textures plus the portrait, and no post-processing. Pixel ratio is capped at 1.5. Tablets, phones, reduced-motion users and no-WebGL browsers get a static CSS background and never download it.
- The 3D scene animates only while the hero is visible: an IntersectionObserver switches the render loop to on-demand (paused) when it scrolls off-screen.
- The portrait is served as responsive WebP (368 px and 736 px widths) with a PNG fallback.
- Lighthouse (production build, 25 Nov 2026): desktop **99 / 100 / 100 / 100**; mobile performance **83–87** (simulated slow 4G), accessibility, best practices and SEO **100**. Details in `docs/QA_REPORT.md`.

## Known limitations

- **Certifications have no verification links.** The three selected records come from the public LinkedIn profile, which shows title, issuer and month but no credential IDs or URLs. Add `credentialUrl` per entry if you have them.
- **Education is shown only in the desktop hero panel** (≥1024 px); phones and tablets don't show it (layout unchanged this round).
- **No live deployment yet;** the resume therefore has no portfolio URL.
- **3D not yet tested on real Intel Iris Xe hardware:** only in headless Chrome with software WebGL.
- **Portrait resolution:** the subject occupies ~368×497 px of the original photo, upscaled 2× (Lanczos, no AI) to 736×994. Fine at hero size; a dedicated close-up photo would be sharper on large and high-DPI screens.
- **No contact form.** A form that doesn't actually send would be misleading, and a working one needs a third-party service; Connect uses direct profile links instead.
- Mobile Lighthouse performance (77–87) is limited mainly by the size of the motion library and font loading under simulated slow 4G.
- No live deployment exists yet.

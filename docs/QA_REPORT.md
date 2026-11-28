# QA Report

## Round 3c: retouched portrait and link-preview image (25 Nov 2026)

| Check | Result |
|---|---|
| Portrait files | `girish-portrait-crop.png`, `.webp` (736×994) and `-sm.webp` (368×497): same names, sizes and alpha outline as before; no EXIF/XMP/ICC metadata |
| Changed area | Only pixels inside the upper-face box (x 246–433, y 139–266); maximum change 13/255 |
| `og-image.png` | Regenerated at 1200×630 from the retouched portrait; portrait resized and repositioned so the full crossed-arms pose fits (the old preview used the earlier, taller crop) |
| Backups | Original portrait files, `og-image.png` and the previous public resume files backed up outside the project before replacement |
| Content Credentials | When written to disk, the four images received a C2PA Content Credentials manifest (`caBX` chunk in PNG, `C2PA` chunk in WebP, ~5.8 KB) added by the Claude desktop app. It records that Claude provided or modified the file; it contains no location, contact or other personal data. Pixels are identical to the approved versions. EXIF/GPS: none |

## Round 3b: PUC added to the resume (25 Nov 2026)

| Check | Result |
|---|---|
| Page count | All four files 1 page (A4). The first build spilled one line (the last certification) onto page 2; fixed by slightly reducing paragraph spacing only. Font stays 11 pt, margins unchanged, no content removed |
| Content change | Word-level diff old vs new public PDF: only the PUC lines were added |
| Phone in public PDF/DOCX | 0 matches in text, PDF metadata, all PDF streams and all 17 DOCX parts |
| Public vs private | Only difference: the phone number on the contact line (PDF and DOCX) |
| Selectable text | `pdftotext` extracts all text; fonts embedded |

## Round 3: resume, in-progress card, education (25 Nov 2026)

**Environment:** Linux container, Node v22, headless Chrome via Playwright (software WebGL), LibreOffice 24.2 for DOCX→PDF. Not run on Girish's Windows laptop.

### `npm run check`

| Step | Result |
|---|---|
| typecheck (`tsc -b --noEmit`) | ✅ no errors |
| lint (`eslint .`) | ✅ no errors or warnings |
| tests (`vitest run`) | ✅ **4 files, 34 tests passed**, 0 failed |
| build (`vite build`) | ✅ built; `dist/resume/` contains only the two public files |

The first run of the new tests had 2 failures, both mistakes in the new tests rather than the site: a "Private" selector also matched the `Build-your-own-private-search-engine` repo link, and duplicated "Code not yet published" text. Both fixed, then re-run: all pass.

New tests: exactly two PDF download links (hero + Connect) and the DOCX link in Connect; every `download` link points to a public `/resume/` file; no link to any `_Private` file; no file in `public/` named "private"; no phone digits in public text files; education shows VTU and 2024–2028 with no CGPA or college name; the in-progress card shows IN PROGRESS, "Code not yet published" and UNSW-NB15, with exactly one repository link (new tab, safe `rel`) and no other link to that repository anywhere on the page; repository links have clean accessible names.

### Resume files

| Check | Result |
|---|---|
| Page count | 1 page each (A4), body 11 pt; checked at 10.5 pt first, which left room, so raised to 11 |
| Visual inspection | Public and private PDFs rendered and inspected: no clipping, consistent spacing |
| Selectable text | `pdftotext` extracts all text in reading order; fonts embedded (Carlito subset) |
| Phone in public PDF | 0 matches for the full number, each 5-digit half of it, `+91` and `tel:` in visible text, XMP/info metadata and all 8 decompressed streams |
| Phone in public DOCX | 0 matches in all 17 XML parts; author/title metadata contain only the name |
| Private = public + phone | `diff` of extracted text (PDF and DOCX): the contact line is the only difference |
| Downloads (desktop 1440 and mobile 390) | Hero PDF, Connect PDF and Connect DOCX each downloaded; SHA-256 identical to the files in `public/resume/` |
| Private files over HTTP | `/resume/*_Private.*` return the site's HTML fallback page (`text/html`), not a file; no private file in `dist/` |

### Portfolio

| Check | Result |
|---|---|
| Education (desktop hero panel) | B.E. Computer Science and Engineering / Visvesvaraya Technological University (VTU) / 2024–2028 (Expected) |
| Location | Bengaluru, Karnataka, India (matches the resume) |
| In-progress card, desktop and mobile | Renders as designed; IN PROGRESS + "Code not yet published"; one "Repository (in progress)" link (new tab, `noopener noreferrer`), the only link to that repository on the page; no metrics |
| Horizontal overflow | 0 px at 1440 and 390 |
| Console errors | none |

### Link status (not marked as resolved)

All `href` values were extracted from the rendered page and checked: correct URLs, `target="_blank"` and `rel="noopener noreferrer"` on every external link, and every in-page anchor resolves. Real clicks opened new tabs. All 12 repository URLs return HTTP 200 from Girish's own browser, and Instagram and GitHub load there. **The broken-link behaviour Girish saw earlier has not been reproduced; it stays open until he describes how he opened the site and what happened.**

---

## Round 2 (24–25 Nov 2026)

**Latest round:** 25 Nov 2026 (portrait re-crop, 3D hero, certifications, resume integration)
**Build under test:** production build (`npm run build`) served by `vite preview`; dev server for the React-warning check
**Environment:** Linux container, Node v22.23.5, headless Google Chrome via Playwright (software WebGL / SwiftShader), Lighthouse 12
**Not tested:** Girish's Windows laptop (Intel Iris Xe), real phones, Safari, Firefox

## 1. Automated checks

| Command | Result |
|---|---|
| `npm install` | ✅ (`package-lock.json` included) |
| `npm run typecheck` | ✅ no errors |
| `npm run lint` | ✅ no errors or warnings |
| `npm run test` | ✅ **4 files, 31 tests passed**, 0 failed |
| `npm run build` | ✅ main entry 78.7 kB (25.6 kB gzip); `HeroScene` 10 kB (4.2 kB gzip) + three.js 870 kB (228 kB gzip), both lazy, desktop only |
| `npm run check` | ✅ all four steps pass |

New or changed tests this round:

- **Certifications:** exactly three rendered; none labelled "Professional certification"; no Verify links (no credential URLs exist); a "Listed on LinkedIn" source link with the right URL.
- **Resume:** no download link or `/resume/` href anywhere while `site.resumeUrl` is `null`; a content test fails the build if `resumeUrl` or `resumeDocxUrl` points to a file missing from `public/`.

## 2. React `fetchPriority` warning

React 18 warns about the camelCase `fetchPriority` prop. The portrait now passes the lowercase HTML attribute `fetchpriority="high"` instead.

- `vitest run`: no `fetchPriority` / `Warning:` output.
- Dev server (`npm run dev`) in Chrome: no React warnings in the console; the rendered `<img>` has `fetchpriority="high"`.

## 3. Portrait

| Check | Result |
|---|---|
| Source photo | Unchanged (read-only upload, 1932×2576) |
| Crop (source px) | x 809–1177, y 1355–1852 |
| Top boundary | 22 px above the highest hair; hair fully intact |
| Bottom boundary | 22 px below the lowest point of the crossed arms (y≈1830, measured on a zoomed view with pixel guides) |
| Hands / arms | Both crossed forearms and both cuffs complete. The visible hand's fingers are intact; the other hand is tucked under the arm, as in the photo, and was not reconstructed |
| Previous crop | Ran ~20% further down (lower shirt to the waist), now removed |
| Cutout | rembg `isnet-general-use`, no alpha matting (it produced a light halo, rejected after inspection) |
| Scaling | 368×497 native → 736×994 (2× Lanczos); `-sm.webp` 368×497; no AI restoration |
| GPS overlay | Excluded (crop ends ~200 px above it) |
| Metadata | PNG and both WebPs: no EXIF, GPS, XMP or ICC |
| Display size | 461×622 px at 1440×900, 614×830 at 1920×1080, 328×442 at 390 px (small WebP chosen) |

## 4. Hero (3D)

Previous version: 2,400 additive points on rotating rings behind an HTML layout. The portrait and name were DOM layers outside the 3D camera, so pointer movement only tilted the dots; there was no lighting, no shared perspective and constant spin. **Removed.**

New version, checked in screenshots:

- **1440×900, pointer left vs right:** the network shifts most, the name slightly, the portrait least (true perspective). The portrait's shadow on the letters and the rim light move with the key light.
- **Occlusion:** nodes seen "on" the letters were checked at 2× zoom; they sit in the letter counters (behind the name), which is correct.
- **Refined after the first screenshots:** nodes were dull navy balls reading as specks. They are now smaller (−28%) and lighter with less metalness, so they read as lit spheres. Fallback SVG nodes were flat discs; they are now smaller with sphere-style radial shading.
- **Copy readability:** headline, intro and summary panel sit on scrims and never overlap the portrait at 1280, 1440 or 1920.

| Mode | Result |
|---|---|
| Desktop + WebGL (1280 / 1440 / 1920) | 3D scene live; no overflow; no console errors |
| `?nowebgl` (1440) | Static SVG and HTML composition, same layout |
| `prefers-reduced-motion` (1440) | Static composition; three.js **not** loaded (changed this round; it previously rendered a still 3D frame) |
| Tablet 768 / mobile 390 / mobile 360 | Static composition; portrait overlaps the name; no overflow |

Console warnings on desktop: `THREE.Clock … deprecated` comes from inside React Three Fiber, and "GPU stall due to ReadPixels" from headless software rendering. Neither is visible to users.

## 5. Full-page sweep (production build)

| Check | 1920 | 1440 | 1280 | 768 | 390 |
|---|---|---|---|---|---|
| Horizontal overflow | 0 | 0 | 0 | 0 | 0 |
| Broken images | none | none | none | none | none |
| Failed requests / HTTP ≥ 400 | none | none | none | none | none |
| Console errors | none | none | none | none | none |
| `h1` count | 1 | 1 | 1 | 1 | 1 |

Certifications section inspected at 1440 and 390: three compact rows (kind · title · issuer · date) plus the source line. Long titles wrap cleanly on mobile.

## 6. Lighthouse (production build, 25 Nov 2026)

| Profile | Perf | A11y | Best pr. | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| Desktop | 99 | 100 | 100 | 100 | 0.7 s | 70 ms | 0 |
| Mobile, run 1 | 87 | 100 | 100 | 100 | 3.0 s | 220 ms | 0 |
| Mobile, run 2 | 83 | 100 | 100 | 100 | 3.2 s | 290 ms | 0 |

## 7. Links

| Link | Result |
|---|---|
| 12 repository links | Names match the GitHub API public listing; all `fork: false` |
| GitHub profile | Opens in browser |
| Instagram | Opens; profile @girish__kusanuramath |
| LinkedIn profile | Public page reachable (title "GIRISH KUSANURAMATH - Greater Bengaluru Area"); full profile needs sign-in |
| "Listed on LinkedIn" (certifications details page) | Requires LinkedIn sign-in to view; logged-out visitors land on the sign-in page |

## 8. Content verification

- Forks: 15 per API; 0 on the site (test-enforced). No private repositories.
- Test counts re-run: LLMOps 129/2 skipped, PyDB 156, PySearch 542, PyRedis 399, EvoAgent 96, MCP 60, Neural Network 77. EVALS: 157 run, 3 failing (not claimed as passing anywhere).
- MNIST 94.22% re-measured on 25 Nov 2026 (9,422/10,000).
- Certifications: three records match the public LinkedIn section exactly (title, issuer, month).
- Resume: draft only (`docs/RESUME_CONTENT.md`); no file published, no download link rendered.

## 9. Known limitations / remaining issues

1. **3D hero not tested on Intel Iris Xe.** Budget is small (5 draw calls, pixel ratio ≤ 1.5, pauses off-screen), but it needs a real check on the Dell Latitude.
2. **Resume pending** personal details (email, college, graduation year, etc.).
3. **Certification types** (workshop vs course) inferred; confirm. No credential URLs available.
4. The screen recording mentioned in the brief was not among the uploaded files; review was based on the current build.
5. **Portrait resolution** is limited by the source (subject ≈ 368×497 px). A close-up photo would be sharper on large and high-DPI screens.
6. Not tested on Safari, Firefox or physical phones.
7. EVALS has 3 failing tests in its own repository.

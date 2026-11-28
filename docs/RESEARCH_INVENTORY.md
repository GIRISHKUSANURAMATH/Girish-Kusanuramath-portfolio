# Research Inventory — GitHub repository audit

**Account:** https://github.com/GIRISHKUSANURAMATH
**Audit date:** 24 Nov 2026
**Source of truth for visibility and fork status:** `GET https://api.github.com/users/GIRISHKUSANURAMATH/repos?per_page=100&type=owner`

The API returned **29 public repositories** in one response. 29 is under the 100-per-page limit, so there is no second page. Unauthenticated user listings never include private repositories, so **no private repository was seen, listed or used** anywhere in the portfolio.

| Outcome | Count |
|---|---|
| Public repositories returned | 29 |
| `fork: true`, excluded with no exceptions | 15 |
| `fork: false`, original | 14 |
| Originals excluded for documented reasons | 2 |
| Originals shown on the site (Explorer) | 12 |
| Of those, featured | 6 |

All portfolio statistics are computed from the 13 included repositories only (12 until 27 Nov 2026, when AI-Driven-Threat-Detection-System was published and audited). Forks and private repositories are never counted.

---

## 1. Forks — excluded

The API reported `fork: true` for every repository below. Each is excluded completely, whatever its content or activity. `src/test/content.test.ts` contains this exact list and fails the build if any of them ever appears in the project data.

agent-skills · ai-engineering-from-scratch · AI-Machine-learning-Deep-learning-Computer-vision-NLP-Projects-with-code · AI-Project-Gallery · algorithm-visualizer · APIS · build-your-own-x · coding-interview-university · developer-portfolios · hello-algo · hoppscotch · leetcode-company-wise-problems · OpenBB · public-api-list · Several-Coding-Patterns-for-Solving-Data-Structures-and-Algorithms-Problems-during-Interviews

## 2. Research hints that are not public repositories

| Hint | Finding | Decision |
|---|---|---|
| Bus-pass-and-route-management-system | Not in the public repository list | Excluded: cannot be verified |
| AI-Driven-Threat-Detection-System | **Historical snapshot (25 Nov 2026; superseded by Section 8):** the public GitHub repository was then empty. | At that time, shown as an **IN PROGRESS** card with a "Code not yet published" notice and a **"Repository (in progress)" link** (added at Girish's request, 25 Nov 2026); no metrics were shown. The project was subsequently published and audited, as documented in Section 8. |

## 3. Original repositories (`fork: false`, public)

"Tests (re-run)" means the suite was installed and executed in a clean virtual environment during this audit. Repositories marked "present, not executed" contain tests that were not run here, typically because of heavy ML or GPU dependencies. The site never shows pass counts for those.

### Included and featured

| # | Repository | Language | Tests | Decision and reason |
|---|---|---|---|---|
| 1 | [Privora](https://github.com/GIRISHKUSANURAMATH/Privora) | Python | pytest + Vitest present, not executed (PyTorch/Opacus) | **Featured.** Differential privacy, federated learning and privacy attacks with a FastAPI + React UI. The deepest ML project. *Limitation:* research-oriented local platform, not an audited privacy system. |
| 2 | [HybridRAG-Hybrid-Retrieval-Augmented-Generation](https://github.com/GIRISHKUSANURAMATH/HybridRAG-Hybrid-Retrieval-Augmented-Generation) | Python | pytest, ruff, mypy present, not executed | **Featured.** Hybrid BM25 + dense retrieval with verified citations. Strong GenAI relevance. |
| 3 | [LLMops-semantic-cache](https://github.com/GIRISHKUSANURAMATH/LLMops-semantic-cache) | Python | **129 passed, 2 skipped** (re-run) + GitHub Actions CI | **Featured.** FastAPI semantic cache for LLM APIs. Best-tested GenAI project. |
| 4 | [EVALS](https://github.com/GIRISHKUSANURAMATH/EVALS) | Python | **157 run, 154 passed, 3 failed** (re-run), incl. `tests/security/test_nesting_limits.py` | **Featured.** Turns production LLM logs into reviewed eval datasets. *Note:* the site does not claim a passing suite for EVALS. The 3 failures should be fixed in the repository. |
| 5 | [PyDB-Database-From-Scratch](https://github.com/GIRISHKUSANURAMATH/PyDB-Database-From-Scratch) | Python | **156 passed** (re-run) | **Featured.** B+ trees, WAL, SQL parsing and transactions. Strongest systems-engineering evidence. *Limitation:* educational engine. |
| 6 | [FineTune-SQL](https://github.com/GIRISHKUSANURAMATH/FineTune-SQL) | Python | Unit + smoke tests present, not executed (GPU/model download) | **Featured.** LoRA/QLoRA text-to-SQL pipeline. *Limitation:* the README states full base-vs-fine-tuned results are not yet published, and the site says the same. |

### Included in the Project Explorer (not featured)

| Repository | Language | Tests | Reason |
|---|---|---|---|
| [neural-network-from-scratch](https://github.com/GIRISHKUSANURAMATH/neural-network-from-scratch) | Jupyter Notebook / Python | **77 passed** (re-run) | Solid fundamentals project. The site previously said "72 passed, 5 skipped"; corrected to the measured 77. |
| [NOVA-NLG-Platform](https://github.com/GIRISHKUSANURAMATH/NOVA-NLG-Platform) | Python | pytest, Vitest, Playwright present, not executed | Relevant NLG/eval work, overlapping in theme with EVALS and HybridRAG. |
| [Evo-Agent](https://github.com/GIRISHKUSANURAMATH/Evo-Agent) | Python | **96 passed** (re-run, backend) | Agentic AI project, included in the Explorer. |
| [Build-your-own-private-search-engine](https://github.com/GIRISHKUSANURAMATH/Build-your-own-private-search-engine) (PySearch) | Python | **542 passed** (re-run, backend) | Systems from scratch: crawler, index, BM25. |
| [Build-your-own-redis-in-python](https://github.com/GIRISHKUSANURAMATH/Build-your-own-redis-in-python) (PyRedis) | Python | **399 passed** (re-run) | Systems from scratch. |
| [mcp-weather-server](https://github.com/GIRISHKUSANURAMATH/mcp-weather-server) | TypeScript | **60 passed** (re-run, Vitest) | Developer tooling (MCP). |

### Original but excluded

| Repository | Reason |
|---|---|
| [AI-Virtual-Assistant](https://github.com/GIRISHKUSANURAMATH/AI-Virtual-Assistant) | Original JavaScript (Express + Gemini) code exists, but the README is empty and there are no tests, so functionality and status could not be verified from the repository. Weaker than the 12 included projects. Re-include once a README documents it. |
| [GIRISHKUSANURAMATH](https://github.com/GIRISHKUSANURAMATH/GIRISHKUSANURAMATH) | Profile README repository, not a project. |

## 4. What was not verified

- **Stars, commit counts, contribution graphs and language percentages** are not shown on the site. The GitHub section links to the profile instead.
- **Performance and accuracy numbers** inside individual READMEs (latency, hit rates, model metrics) were not re-measured. The site does not present them as facts.
- Suites marked "present, not executed" were not run. Their existence was confirmed from the repository tree only.

## 5. Certifications (LinkedIn)

### Attempts

| What | Result |
|---|---|
| WebFetch of profile (24 Nov) | Refused: LinkedIn robots policy |
| Link 1 — `/overlay/Certifications/1963423383/treasury/…` (built-in browser) | Redirected to `/authwall`; not signed in |
| Link 2 — `/details/certifications/edit/forms/1963201800/` | Redirected to `/authwall` |
| Link 3 — `/details/certifications/edit/forms/1962685161/` | Redirected to the public profile `/in/girish-kusanuramath` |
| Link 4 — `/details/certifications/edit/forms/1960114526/` | Redirected to the public profile `/in/girish-kusanuramath` |
| Claude in Chrome (his signed-in Chrome) | Extension not connected |
| **Public profile page (logged-out view), 25 Nov 2026** | ✅ "Licenses & Certifications" section readable |

No individual certificate record (edit form or credential overlay) could be opened. Nothing on LinkedIn was edited.

### Records visible on the public profile

| Title (exact) | Issuer | Issued | Credential ID / URL | Decision |
|---|---|---|---|---|
| Build Your Own Generative Ai Model | NxtWave | May 2025 | not shown | ✅ Selected: hands-on generative AI build |
| Generative AI Mastermind | Outskill | Aug 2025 | not shown | ✅ Selected: generative AI |
| Introduction to Generative Ai | Simplilearn | Sep 2025 | not shown | ✅ Selected: generative AI fundamentals |
| Gemini For Google Workspace | Simplilearn | Sep 2025 | not shown | ❌ Productivity-tool usage, not ML engineering |
| Mastering Excel From Basic To Advance | Younity.in | Jun 2025 | not shown | ❌ Off-target for AI/ML |
| Appreciation certificate | Younity.in | Mar 2025 | not shown | ❌ Not a learning credential |

**Labels:** none of the three is a professional, exam-based certification. NxtWave and Outskill are labelled *Workshop*, Simplilearn *Course completion*. LinkedIn doesn't state the type, so Girish should confirm. No verify buttons are shown because LinkedIn exposes no credential URLs.

**Honest assessment:** all three are short introductory programmes. They support the GenAI direction, but the projects carry far more weight with recruiters, so the section is deliberately compact and sits below the projects.

## 6. Resume research

- LinkedIn education, experience, projects and contact details are behind sign-in and were **not** read.
- Resume research used the verified repositories, re-measured project results and certification records above. Personal details requiring confirmation were not assumed.
- The MNIST figure was re-measured on 25 Nov 2026: the committed `mnist_784_10_10.npz` model scores **94.22%** (9,422 / 10,000) on the test set.

## 7. Re-check and reconciliation (25 Nov 2026)

The GitHub API lists **30** public repositories: the 29 above plus the new, empty `AI-Driven-Threat-Detection-System`. Forks: 15, unchanged. All 14 cloned originals match their latest GitHub commit, and all 12 portfolio repository URLs return HTTP 200 from Girish's own browser.

| Project | Commit | Command | Result | Notes |
|---|---|---|---|---|
| LLMOps Semantic Cache | `9e125a694cc4fc890e1a9de7058db9664c21ec0b` | `python -m pytest -q` | 129 passed, 2 skipped | "90 checks / 86 passing" is the `verify_windows.ps1` environment report (Windows, Git, Docker, lint, audit…), where pytest is one check. Different measure. |
| EVALS | `c10226a53ca4a8e9cedb67554de55224d604927e` | `cd backend && python -m pytest -q` | Python 3.11.18: 157 passed. Python 3.13.18: 154 passed, 3 failed | Failures: `tests/security/test_nesting_limits.py` (3 tests; the expected nesting error is not raised on 3.13). Windows docs: 156 passed + 1 POSIX-only skip. |
| PyRedis | `73078181164834469573b9d0be6db14d12c09f82` | `python -m pytest -q` | 399 passed | — |
| PyDB | `6d4084c8d364b4425c9b3a3f88f83fb976b2fe99` | `python -m pytest -q` | 156 passed | — |
| Neural Network | `3393328560eb6bea3ae968db43c06ef3dd20d9de` | `python scripts/evaluate.py --model models/mnist_784_10_10.npz`; retrain: `python scripts/train.py --no-plots --quiet --output models/retrain.npz` then evaluate | 94.22% (9,422/10,000) both times; retrained weights equal the committed weights within 3×10⁻¹⁵ | Retraining ran in a throwaway copy. README: 93.88% mean over seeds 1–5. |

**Skills audit:** source-code imports (not dependency files) were searched in all 12 repositories. The audit was based on source-code imports rather than dependency declarations.
## 8. AI-Driven Threat Detection System, published and audited (27 Nov 2026)

GitHub: public, not a fork, 2 commits (`c472b7c` "Initial public release", `548793f` "Add application screenshots to README"), both by Girish Kusanuramath. The local project workspace is at the same commit, and the release manifest matches 235 of 235 files. No dataset, model, database or `.env` file is committed.

| Check (workspace, Python 3.11.18, SQLite 3.45.1, Node 22) | Result |
|---|---|
| `ml`: `python -m pytest -q` | 113 passed |
| `backend`: `python -m pytest -q -rs` | 1,925 passed, 17 skipped (10 need PowerShell, 7 Windows-only), 0 failed |
| Ruff (ml, backend), mypy (`threat_ml`; `threat_api` and `tests`) | clean |
| `frontend`: `npm ci`, lint, typecheck, `npm test`, `npm run build` | clean; 41 passed |
| `pip-audit` (pinned requirements), `npm audit --omit=dev` | no known vulnerabilities |
| Bandit (`threat_api`, `threat_ml`) | 0 High; 8 Medium (the documented SQL-string findings) |
| Model metrics: active model `20261112-095831-xgboost` on `UNSW_NB15_testing-set.csv` (82,332 rows; SHA-256 matches the model metadata), scored with the project's own inference engine, metrics computed separately | recall 98.06%, FPR 27.83%, F1 88.83%, ROC-AUC 0.9817; classifier top class: 10-class macro-F1 52.62%, accuracy 71.88% — all equal to the README |
| Live server, scratch database, real model: 22-step API workflow (login, 401s, readiness, 5,000-row upload, scoring, export, alerts, acknowledge, 409 on a stale version, note, resolve, reopen, history, summary, audit log, malformed-CSV 422, CSP header) | all passed; server log has no tokens or passwords |

Shown as a **featured, verified** project with these metrics and its documented limitations. Screenshots are the repository's own `docs/screenshots` (usernames redacted there).

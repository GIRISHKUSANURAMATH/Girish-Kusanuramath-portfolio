import type { Project } from './types';

/**
 * Every `verified` project below is a PUBLIC, ORIGINAL repository (GitHub `fork === false`)
 * owned by GIRISHKUSANURAMATH, inspected during the audit documented in
 * docs/RESEARCH_INVENTORY.md. Forks and private repositories are never listed here.
 *
 * Test numbers marked `executedDuringAudit: true` come from actually running the suite
 * (24 Nov 2026). Nothing here is a benchmark claim unless it was re-measured.
 */
/** Snapshot date of the repository audit (see docs/RESEARCH_INVENTORY.md). */
export const AUDIT_DATE = '24–27 Nov 2026';

export const projects: Project[] = [
  {
    slug: 'privora',
    name: 'Privora',
    repo: 'Privora',
    status: 'verified',
    featuredRank: 2,
    category: 'Machine Learning',
    tagline: 'Privacy-preserving ML framework: train with differential privacy and federated learning, then attack the models to measure what still leaks.',
    problem:
      'Models memorise training data. Masking columns or “keeping data on device” does not, by itself, stop membership or attribute inference. Privora puts defences and attacks side by side so their effect is measured rather than assumed.',
    built: [
      'DP-SGD training via Opacus with RDP / PRV privacy accounting, target-ε or fixed-σ modes and budget sweeps',
      'Federated learning simulation (FedAvg, IID and Dirichlet non-IID clients) with client-level DP options',
      'Attack laboratory: loss/entropy-threshold and shadow-model membership inference, attribute inference, ROC and TPR at low FPR',
      'PII detection and protection tooling (masking, HMAC pseudonymisation, generalisation, k-anonymity checks)',
      'FastAPI + SQLite backend with an experiment runner, and a React + TypeScript interface',
    ],
    engineering: [
      'Explicitly separates formal guarantees, empirical evidence and illustrations in the UI and docs',
      'Model artifacts reloaded with `weights_only=True`; host allow-list, upload limits and security headers',
      'Runs on an ordinary Windows laptop — CPU is enough, no paid APIs or cloud services',
    ],
    stack: ['Python', 'PyTorch', 'Opacus', 'scikit-learn', 'FastAPI', 'SQLite', 'React', 'TypeScript', 'Tailwind CSS'],
    testing: { summary: 'pytest and Vitest suites, plus Ruff, mypy and Bandit configuration in the repository.', executedDuringAudit: false },
    limitations: 'A local, research-oriented platform; it is not an audited production privacy system.',
    image: { src: '/images/projects/privora.webp', alt: 'Privora overview screen showing privacy-versus-accuracy results and recent experiments' },
    firstCommit: '2026-11-08',
    lastPushed: '2026-11-11',
  },
  {
    slug: 'hybridrag',
    name: 'HybridRAG',
    repo: 'HybridRAG-Hybrid-Retrieval-Augmented-Generation',
    status: 'verified',
    featuredRank: 3,
    category: 'Generative AI & LLMs',
    tagline: 'Question answering over your own documents with hybrid retrieval and citations that are checked, not trusted.',
    problem:
      'Vector search misses exact identifiers, keyword search misses paraphrases, and LLMs cite passages they were never shown. HybridRAG addresses each failure mode and measures the result.',
    built: [
      'BM25 implemented from scratch, fused with dense retrieval (Chroma) through Reciprocal Rank Fusion',
      'Local MiniLM embeddings run on CPU with onnxruntime — no PyTorch, no API cost; OpenAI embeddings optional',
      'Evidence gate that answers “not found” when the documents do not support an answer',
      'Citation verification: fabricated [S#] citations are stripped and the answer is marked unverified',
      'Page/section-aware ingestion for PDF, DOCX, Markdown and TXT; REST API and web UI',
    ],
    engineering: [
      'SQLite is the single source of truth; the BM25 index is rebuilt from it on startup',
      'Retrieval and answer evaluation with a held-out split instead of hand-picked examples',
      'Chose pypdf over PyMuPDF to keep the MIT licence clean — trade-off documented in the README',
    ],
    stack: ['Python', 'FastAPI', 'ChromaDB', 'onnxruntime', 'BM25', 'SQLite', 'Docker'],
    testing: { summary: 'pytest suite with ruff and mypy; Docker setup included.', executedDuringAudit: false },
    image: { src: '/images/projects/hybridrag.webp', alt: 'HybridRAG web interface answering a question with verified source citations' },
    firstCommit: '2026-11-05',
    lastPushed: '2026-11-05',
  },
  {
    slug: 'llmops-semantic-cache',
    name: 'LLMOps Semantic Cache',
    repo: 'LLMops-semantic-cache',
    status: 'verified',
    featuredRank: 4,
    category: 'Generative AI & LLMs',
    tagline: 'A FastAPI caching layer that serves reworded LLM prompts from cache — without serving the wrong answer.',
    problem:
      'LLM calls are slow and billed per token, and real traffic repeats itself. But a similarity cache is only useful if it never returns an answer generated for a different model, system prompt or question.',
    built: [
      'Embedding-based cache with cosine top-k search, similarity threshold and TTL expiry',
      'Context keys over provider, model, system prompt and generation settings so only compatible entries can match',
      'Request coalescing: concurrent identical requests share one upstream LLM call',
      'Offline-first defaults (mock LLM, lexical embedder) with optional neural embeddings and OpenAI-compatible providers',
      'Prometheus metrics, structured logs, cost/latency accounting, Docker and an evaluation benchmark',
    ],
    engineering: [
      'README is candid about where savings come from — most hits in its own benchmark were exact repeats',
      'CI matrix across Python 3.11–3.13 on GitHub Actions',
    ],
    pipeline: ['Prompt', 'Normalise', 'Context key', 'Embed', 'Top-k cosine', 'Threshold + TTL', 'HIT / MISS → LLM'],
    stack: ['Python', 'FastAPI', 'NumPy', 'Pydantic', 'httpx', 'Prometheus', 'Docker', 'GitHub Actions'],
    testing: { summary: '129 tests passed, 2 skipped when re-run during the audit. GitHub Actions CI workflow included.', executedDuringAudit: true },
    firstCommit: '2026-10-31',
    lastPushed: '2026-11-20',
  },
  {
    slug: 'evals',
    name: 'EVALS',
    repo: 'EVALS',
    status: 'verified',
    featuredRank: 5,
    category: 'Generative AI & LLMs',
    tagline: 'Turns raw production LLM logs into versioned, human-reviewed evaluation datasets.',
    problem:
      'Teams collect thousands of production interactions, but turning them into eval datasets is slow and manual, PII leaks into fixtures, and nobody can say where an “expected answer” came from.',
    built: [
      'Ingestion for JSONL, JSON, CSV, OpenAI-style chat logs and key=value logs into one normalised schema',
      'PII and secret redaction before anything is stored',
      'Failure detectors that label every signal as observed or heuristic',
      'Exact, normalised and TF-IDF similarity deduplication; TF-IDF + K-means / DBSCAN clustering',
      'Human review workflow with annotation history and validated JSONL / CSV / JSON export',
    ],
    engineering: [
      'Never invents ground truth: expected outputs move from none → candidate → human_approved with provenance',
      'Runs fully locally — no paid LLM API, no GPU',
    ],
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'scikit-learn', 'React', 'TypeScript', 'Docker', 'GitHub Actions'],
    testing: { summary: 'pytest suite and a GitHub Actions CI workflow in the repository.', executedDuringAudit: false },
    image: { src: '/images/projects/evals.webp', alt: 'EVALS dashboard with failure signals by type and trace outcomes' },
    firstCommit: '2026-11-06',
    lastPushed: '2026-11-06',
  },
  {
    slug: 'pydb',
    name: 'PyDB',
    repo: 'PyDB-Database-From-Scratch',
    status: 'verified',
    featuredRank: 6,
    category: 'Systems from Scratch',
    tagline: 'A relational database engine in pure Python — storage, indexes, SQL, transactions and crash recovery.',
    problem:
      'Using a database teaches SQL; building one shows what has to happen underneath for queries to be fast and data to survive a crash.',
    built: [
      'Page-based storage engine with an LRU buffer pool',
      'Disk-based B+ tree indexes',
      'SQL lexer and parser, rule-based query planner with EXPLAIN, and an iterator-model executor',
      'Transactions with strict two-phase locking, a write-ahead log and ARIES-style crash recovery',
    ],
    engineering: [
      'Standard library only — no third-party runtime dependencies',
      'Documented as educational, with an explicit list of known limitations',
    ],
    pipeline: ['SQL', 'Lexer + parser', 'Planner', 'Executor', 'Buffer pool', 'B+ tree pages', 'WAL + recovery'],
    stack: ['Python', 'B+ trees', 'WAL', 'SQL parsing'],
    testing: { summary: '156 tests passed when re-run during the audit.', executedDuringAudit: true },
    limitations: 'Educational engine — not production-ready and not a replacement for SQLite or PostgreSQL.',
    firstCommit: '2026-10-31',
    lastPushed: '2026-10-31',
  },
  {
    slug: 'finetune-sql',
    name: 'FineTune-SQL',
    repo: 'FineTune-SQL',
    status: 'verified',
    featuredRank: 7,
    category: 'Generative AI & LLMs',
    tagline: 'A reproducible LoRA / QLoRA pipeline that fine-tunes Qwen2.5-0.5B-Instruct for text-to-SQL and checks whether it helped.',
    problem:
      'Fine-tuning tutorials stop at “the loss went down”. This pipeline is built around the next questions: did it get better at the task, compared to what, and can someone reproduce it?',
    built: [
      'Dataset validation that executes both schema and gold SQL in SQLite before training',
      'Deterministic, seeded splits with test/validation carved first so they never change',
      'LoRA adapters on attention and MLP projections via PEFT; TRL SFTTrainer with loss on SQL tokens only',
      'Base-vs-fine-tuned evaluation: exact match, executable rate and completion loss',
      'CLI for prepare, train, evaluate and compare, plus adapter merging for deployment',
    ],
    engineering: [
      'Text-to-SQL chosen because outputs are objectively checkable',
      'Runs on CPU (fp32) with QLoRA reserved for CUDA GPUs',
    ],
    pipeline: ['sql-create-context', 'Validate in SQLite', 'Seeded split', 'LoRA SFT', 'Evaluate', 'Base vs fine-tuned'],
    stack: ['Python', 'PyTorch', 'Transformers', 'PEFT', 'TRL', 'Datasets', 'SQLite'],
    testing: { summary: 'Unit tests and an offline smoke test with a tiny model are included in the repository.', executedDuringAudit: false },
    limitations: 'Full base-vs-fine-tuned results have not been published yet — the README states this explicitly.',
    firstCommit: '2026-11-01',
    lastPushed: '2026-11-01',
  },
  {
    slug: 'neural-network-from-scratch',
    name: 'Neural Network From Scratch',
    repo: 'neural-network-from-scratch',
    status: 'verified',
    category: 'Machine Learning',
    tagline: 'A handwritten-digit classifier built with only NumPy — forward pass, softmax, cross-entropy and backprop written by hand.',
    problem: 'Frameworks hide the mathematics. This project implements it end to end on MNIST to understand every gradient.',
    built: [
      'Forward propagation, ReLU, softmax and cross-entropy in NumPy',
      'Backpropagation and mini-batch gradient descent with a numerical gradient check',
      'Evaluation with confusion matrix and per-class precision/recall, plus training visualisations',
    ],
    engineering: [
      'The committed 784→10→10 model scored 94.22% test accuracy on the 10,000-image MNIST test set when re-evaluated during the audit',
    ],
    stack: ['Python', 'NumPy', 'Matplotlib', 'pytest'],
    testing: { summary: '77 tests passed when re-run during the audit.', executedDuringAudit: true },
    image: { src: '/images/projects/neural-network.webp', alt: 'Training loss and accuracy curves for the NumPy neural network' },
    firstCommit: '2026-11-08',
    lastPushed: '2026-11-08',
  },
  {
    slug: 'nova',
    name: 'NOVA',
    repo: 'NOVA-NLG-Platform',
    status: 'verified',
    category: 'Generative AI & LLMs',
    tagline: 'A natural-language generation and evaluation platform with provenance on every output.',
    problem: 'Calling an LLM API is easy; the engineering around generation — evaluation, comparison, provenance — is what most demos skip.',
    built: [
      'Generation, summarisation (map-reduce for long documents) and a writing studio',
      'Own implementations of tokenisation, BPE, TextRank, ROUGE and BLEU, checked against reference libraries',
      'Provider abstraction for hosted APIs, local transformers and an offline mode',
      'Model comparison, history and usage analytics from a local database',
    ],
    engineering: ['Every result is tagged by source (API, local model, local algorithm or demo); unmeasured values show as n/a'],
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'React', 'TypeScript', 'Tailwind CSS'],
    testing: { summary: 'pytest, Vitest + Testing Library and Playwright E2E tests in the repository.', executedDuringAudit: false },
    image: { src: '/images/projects/nova.webp', alt: 'NOVA dashboard with generation activity and evaluation averages' },
    firstCommit: '2026-11-08',
    lastPushed: '2026-11-08',
  },
  {
    slug: 'evo-agent',
    name: 'EvoAgent',
    repo: 'Evo-Agent',
    status: 'verified',
    category: 'Generative AI & LLMs',
    tagline: 'An AI agent that improves from experience through memory, evaluation, feedback and strategy scoring.',
    problem: 'Most agent demos are user → LLM → response: they forget everything and repeat the same mistakes.',
    built: [
      'Planning, tool-use, evaluation and learning loop around an LLM provider abstraction (Gemini or offline)',
      'Feedback stored as lessons and scored strategies, retrieved from FAISS vector memory',
      'FastAPI backend with SQLite persistence and a React dashboard',
    ],
    engineering: ['Clear about scope: “self-learning” means experience-based learning, not retraining the model'],
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'FAISS', 'React', 'GitHub Actions'],
    testing: { summary: '96 backend tests passed when re-run during the audit. CI workflow for Ubuntu and Windows included.', executedDuringAudit: true },
    image: { src: '/images/projects/evo-agent.webp', alt: 'EvoAgent chat timeline showing planning, tool use and evaluation steps' },
    firstCommit: '2026-10-31',
    lastPushed: '2026-10-31',
  },
  {
    slug: 'pysearch',
    name: 'PySearch',
    repo: 'Build-your-own-private-search-engine',
    status: 'verified',
    category: 'Systems from Scratch',
    tagline: 'A private search engine with its own crawler, inverted index, Porter stemmer and BM25 / TF-IDF ranking.',
    problem: 'Understand search by building every component — no Elasticsearch, Whoosh, NLTK or external APIs.',
    built: [
      'Crawler with robots.txt handling and an SSRF guard re-checked on redirects',
      'Tokenizer, hand-written Porter stemmer, inverted index and Boolean / phrase / fuzzy retrieval',
      'TF-IDF and BM25 ranking with a per-term “explain” view, plus a React interface',
    ],
    engineering: ['SQLite is the source of truth; the index is updated incrementally as documents change'],
    stack: ['Python', 'FastAPI', 'SQLite', 'React'],
    testing: { summary: '542 tests passed when re-run during the audit.', executedDuringAudit: true },
    image: { src: '/images/projects/pysearch.webp', alt: 'PySearch results page with highlighted matches and score breakdown' },
    firstCommit: '2026-10-30',
    lastPushed: '2026-10-30',
  },
  {
    slug: 'pyredis',
    name: 'PyRedis',
    repo: 'Build-your-own-redis-in-python',
    status: 'verified',
    category: 'Systems from Scratch',
    tagline: 'A Redis-like in-memory key-value store with a TCP server, RESP replies, TTLs, persistence and a live dashboard.',
    problem: 'Learn how an in-memory database handles concurrency, expiry and persistence by building one.',
    built: [
      'Command parser and RESP reply encoding over a multi-client TCP server, plus a CLI client',
      'Key expiry (TTL), persistence and statistics',
      'Flask REST API and live web dashboard sharing one database with the TCP server',
    ],
    engineering: ['Educational implementation, documented as not production-ready'],
    pipeline: ['Client', 'TCP + RESP', 'Command parser', 'Store + TTL', 'Persistence', 'Dashboard'],
    stack: ['Python', 'Flask', 'TCP sockets', 'RESP'],
    testing: { summary: '399 tests passed when re-run during the audit.', executedDuringAudit: true },
    firstCommit: '2026-10-29',
    lastPushed: '2026-10-29',
  },
  {
    slug: 'mcp-weather-server',
    name: 'MCP Weather Server',
    repo: 'mcp-weather-server',
    status: 'verified',
    category: 'Developer Tooling',
    tagline: 'A Model Context Protocol server that gives Claude live US weather alerts and forecasts from the NWS API.',
    problem: 'Explore how LLM tools are built and packaged using the Model Context Protocol.',
    built: [
      '`get_alerts` and `get_forecast` tools with Zod input validation',
      'stdio transport, request timeouts and graceful shutdown',
      'Packaged as a one-click Claude Desktop extension (MCPB)',
    ],
    engineering: ['TypeScript strict mode, bundled with esbuild'],
    pipeline: ['Claude', 'stdio (MCP)', 'Zod validation', 'NWS API', 'Formatted result'],
    stack: ['TypeScript', 'Node.js', 'MCP SDK', 'Zod', 'Vitest'],
    testing: { summary: '60 Vitest tests passed when re-run during the audit.', executedDuringAudit: true },
    firstCommit: '2026-11-07',
    lastPushed: '2026-11-07',
  },

  /* ------------------------------------------------------------------------------------
   * AI-Driven Threat Detection System — published 27 Nov 2026 (Release 1.0.8). Audited that
   * day: every test suite, lint and type check and the production build re-run; the metrics
   * reproduced exactly from the trained model and the UNSW-NB15 test partition; a 22-step
   * API workflow run with the real model. The model is provisional, and the card says so.
   * ---------------------------------------------------------------------------------- */
  {
    slug: 'ai-threat-detection',
    name: 'AI-Driven Threat Detection System',
    repo: 'AI-Driven-Threat-Detection-System',
    status: 'verified',
    featuredRank: 1,
    release: 'Release 1.0.8',
    category: 'Machine Learning',
    tagline:
      'A local security-operations console: upload network-flow CSVs, score them with an XGBoost model trained on UNSW-NB15, and triage the resulting alerts with a full audit trail.',
    problem:
      'Intrusion-detection models are usually presented as a single notebook accuracy. This project asks what it takes to put one behind a real workflow — validated uploads, alerts an analyst can triage, access control — and to report the model’s weaknesses as plainly as its strengths.',
    built: [
      'ML pipeline on UNSW-NB15: cleaning, leakage-aware validation splits, and Logistic Regression, Random Forest and XGBoost compared on validation macro-F1, plus an Isolation Forest anomaly detector',
      'FastAPI backend: streamed CSV validation (25 MB and 100,000-row limits), background scoring, run history with paging, and CSV export',
      'Alert policy and triage: acknowledge, assign, note, resolve and reopen, with optimistic versioning (409 on a stale edit) and an append-only audit log',
      'Authentication with Argon2 password hashing, 15-minute access tokens and rotating refresh cookies; viewer, analyst and admin roles enforced on every route',
      'React + TypeScript dashboard with Recharts: overview, alerts, detection runs, model evaluation, system status and audit log, under a strict Content Security Policy',
      'SQLite with Alembic migrations, storage admission control, verified backups, and PowerShell scripts to start, stop and verify a release',
    ],
    engineering: [
      'Validation splits keep feature-identical rows on one side, so duplicates cannot leak between training and validation; the test partition is never used for tuning',
      'A model changes only through a documented promotion gate, and integrity checks run when it loads',
      'The dashboard states on every page that the model is provisional and alerts are leads, not confirmed incidents',
    ],
    pipeline: ['UNSW-NB15 dataset', 'Preprocessing', 'Training', 'Evaluation', 'FastAPI service', 'Detection', 'Dashboard', 'History & audit'],
    stack: ['Python', 'scikit-learn', 'XGBoost', 'FastAPI', 'SQLAlchemy', 'SQLite', 'React', 'TypeScript', 'Recharts'],
    testing: {
      summary:
        'Re-run during the audit (27 Nov 2026): backend 1,925 passed and 17 skipped (PowerShell- and Windows-only), ML 113 passed, frontend 41 passed; Ruff, mypy, ESLint, TypeScript and the production build clean; a 22-step API workflow with the real model passed.',
      executedDuringAudit: true,
    },
    metrics: [
      { label: 'Attack recall', value: '98.06%', note: 'attacks detected' },
      { label: 'False-positive rate', value: '27.83%', note: 'normal flows flagged' },
      { label: 'Binary F1', value: '88.83%' },
      { label: 'ROC-AUC', value: '0.9817' },
      { label: '10-class macro-F1', value: '52.62%' },
      { label: '10-class accuracy', value: '71.88%' },
    ],
    metricsSource:
      'Offline results on the published UNSW-NB15 test partition (82,332 flows), reproduced during the audit from the trained model and dataset. Lab traffic from 2015: these figures say nothing about performance on another network.',
    details: [
      {
        title: 'Architecture',
        points: [
          'One local server on 127.0.0.1 serves both the REST API (/api/v1) and the built dashboard',
          'Scoring runs in the background after an upload; each run keeps its own results file and its alerts',
          'SQLite in WAL mode with Alembic migrations; security writes use full synchronous mode',
        ],
      },
      {
        title: 'Design decisions',
        points: [
          'Alert severity comes from the score band only; weak categories (Analysis, Backdoor) are marked low-reliability and never raise it',
          'Runs, alerts and audit entries cannot be deleted, by design',
          'No dataset rows or trained models are in the repository: the UNSW-NB15 terms do not grant redistribution',
        ],
      },
    ],
    gallery: [
      { src: '/images/projects/threat/dashboard.webp', alt: 'Overview page with alert, flow and verdict counts, an alert-severity chart and 14-day activity', caption: 'Overview' },
      { src: '/images/projects/threat/alerts.webp', alt: 'Alert list with status, severity-band and assignee filters', caption: 'Alerts' },
      { src: '/images/projects/threat/alert-detail.webp', alt: 'Alert detail with member flows, triage actions and its event history', caption: 'Alert detail and triage' },
      { src: '/images/projects/threat/detection-runs.webp', alt: 'Detection runs page with CSV upload and run history', caption: 'Detection runs' },
      { src: '/images/projects/threat/model-evaluation.webp', alt: 'Model and evaluation page showing the active model and its test metrics', caption: 'Model and evaluation' },
      { src: '/images/projects/threat/audit-log.webp', alt: 'Audit log with filters and security-relevant actions', caption: 'Audit log' },
    ],
    limitations:
      'A provisional research model, not production-validated: about 28% of normal test flows are flagged, so alerts are leads for an analyst. CSV input only (no live capture), one machine on 127.0.0.1 with no TLS, and no external security review.',
    image: { src: '/images/projects/threat-detection.webp', alt: 'Threat Detection dashboard overview with alert and verdict counts and activity charts' },
    firstCommit: '2026-11-27',
    lastPushed: '2026-11-27',
  },
];

export const verifiedProjects = projects.filter((p) => p.status === 'verified');
export const upcomingProjects = projects.filter((p) => p.status === 'upcoming');
export const featuredProjects = verifiedProjects
  .filter((p) => p.featuredRank !== undefined)
  .sort((a, b) => (a.featuredRank ?? 0) - (b.featuredRank ?? 0));

export const repoUrl = (p: Project): string | null =>
  p.status === 'verified' && p.repo ? `https://github.com/GIRISHKUSANURAMATH/${p.repo}` : null;

/**
 * Repository link for an IN PROGRESS project, shown only on its in-progress card (at Girish's
 * request, 25 Nov 2026). Deliberately separate from `repoUrl`, so the project still never
 * enters the Project Explorer, featured work or any statistic. Because it is a plain link to
 * the repository, it starts showing the code automatically once Girish pushes it.
 */
export const inProgressRepoUrl = (p: Project): string | null =>
  p.status === 'upcoming' && p.repo ? `https://github.com/GIRISHKUSANURAMATH/${p.repo}` : null;

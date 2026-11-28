import type { SkillGroup } from './types';

/**
 * Skills are listed only where a public, original repository provides evidence.
 * `evidence` holds project slugs from projects.ts; the UI turns them into links.
 * No proficiency percentages — the projects are the evidence.
 */
export const skillGroups: SkillGroup[] = [
  {
    title: 'AI & Machine Learning',
    description: 'Fundamentals implemented by hand, then applied with standard tooling.',
    skills: [
      { name: 'Neural networks & backpropagation (NumPy)', evidence: ['neural-network-from-scratch'] },
      { name: 'PyTorch', evidence: ['privora', 'finetune-sql'] },
      { name: 'Differential privacy (DP-SGD, Opacus)', evidence: ['privora'] },
      { name: 'Federated learning (FedAvg)', evidence: ['privora'] },
      { name: 'Membership & attribute inference attacks', evidence: ['privora'] },
      { name: 'scikit-learn (clustering, TF-IDF)', evidence: ['evals', 'privora'] },
    ],
  },
  {
    title: 'Generative AI & LLMs',
    description: 'Retrieval, evaluation, caching, fine-tuning and agents.',
    skills: [
      { name: 'Retrieval-Augmented Generation', evidence: ['hybridrag'] },
      { name: 'Hybrid retrieval (BM25 + dense, RRF)', evidence: ['hybridrag', 'pysearch'] },
      { name: 'Embeddings & vector stores (Chroma, FAISS)', evidence: ['hybridrag', 'evo-agent', 'llmops-semantic-cache'] },
      { name: 'LLM evaluation (ROUGE, BLEU, eval datasets)', evidence: ['nova', 'evals'] },
      { name: 'LoRA / QLoRA fine-tuning (PEFT, TRL)', evidence: ['finetune-sql'] },
      { name: 'Agent loops & tool use', evidence: ['evo-agent', 'mcp-weather-server'] },
      { name: 'Model Context Protocol', evidence: ['mcp-weather-server'] },
    ],
  },
  {
    title: 'Python & Programming',
    description: 'Python as the primary language; TypeScript for tools and interfaces.',
    skills: [
      { name: 'Python', evidence: ['pydb', 'hybridrag', 'privora', 'pyredis'] },
      { name: 'TypeScript', evidence: ['mcp-weather-server', 'privora', 'evals'] },
      { name: 'Data structures & algorithms in practice (B+ trees, inverted indexes)', evidence: ['pydb', 'pysearch'] },
      { name: 'Automated testing (pytest, Vitest)', evidence: ['pysearch', 'pyredis', 'llmops-semantic-cache'] },
    ],
  },
  {
    title: 'Backend & Software Development',
    description: 'APIs and services with validation, observability and security in mind.',
    skills: [
      { name: 'FastAPI & Pydantic', evidence: ['llmops-semantic-cache', 'hybridrag', 'evals'] },
      { name: 'Flask', evidence: ['pyredis'] },
      { name: 'TCP servers & wire protocols (RESP)', evidence: ['pyredis'] },
      { name: 'Observability (Prometheus metrics, structured logs)', evidence: ['llmops-semantic-cache'] },
      { name: 'React frontends for ML tools', evidence: ['privora', 'nova', 'evals'] },
    ],
  },
  {
    title: 'Databases & Data Engineering',
    description: 'From storage-engine internals to data pipelines.',
    skills: [
      { name: 'SQLite & SQLAlchemy', evidence: ['nova', 'evals', 'evo-agent'] },
      { name: 'Storage engines, WAL & crash recovery', evidence: ['pydb'] },
      { name: 'Data validation & PII redaction pipelines', evidence: ['evals', 'privora'] },
      { name: 'Deduplication & clustering of text data', evidence: ['evals'] },
    ],
  },
  {
    title: 'Developer Tools',
    description: 'The tooling that keeps projects reproducible.',
    skills: [
      { name: 'Git & GitHub', evidence: ['llmops-semantic-cache'] },
      { name: 'Docker & Docker Compose', evidence: ['hybridrag', 'llmops-semantic-cache', 'evals'] },
      { name: 'GitHub Actions CI', evidence: ['llmops-semantic-cache', 'evals', 'evo-agent'] },
      { name: 'Ruff & mypy', evidence: ['hybridrag', 'privora'] },
    ],
  },
];

import type { JourneyEntry } from './types';

/**
 * Periods are taken from the first-commit dates of the public repositories.
 * They mark when work was published to GitHub, not when learning started.
 */
export const journey: JourneyEntry[] = [
  {
    period: 'Ongoing',
    title: 'B.E. in Computer Science & Engineering',
    body: 'Third-year undergraduate in Karnataka. Coursework in core CS alongside self-directed work in AI/ML and DSA practice.',
  },
  {
    period: 'Oct 2026',
    title: 'Systems from first principles',
    body: 'Built the internals that most applications take for granted: an in-memory key-value server, a search engine and a relational database engine — each with a large automated test suite.',
    projects: ['pyredis', 'pysearch', 'pydb'],
  },
  {
    period: 'Oct – Nov 2026',
    title: 'LLM engineering',
    body: 'Moved those habits into LLM systems: an experience-driven agent, a semantic cache, hybrid RAG with verified citations, an eval-dataset generator, a LoRA fine-tuning pipeline, an NLG platform and an MCP server.',
    projects: ['evo-agent', 'llmops-semantic-cache', 'finetune-sql', 'hybridrag', 'evals', 'mcp-weather-server', 'nova'],
  },
  {
    period: 'Nov 2026',
    title: 'ML foundations & trustworthy ML',
    body: 'Wrote a neural network from scratch in NumPy, then explored differential privacy, federated learning and privacy attacks in Privora.',
    projects: ['neural-network-from-scratch', 'privora'],
  },
  {
    period: 'Nov 2026',
    title: 'Applied ML for security',
    body: 'Took a network-intrusion model on UNSW-NB15 all the way to a working tool: authenticated API, alert triage, audit log and a dashboard — with its false-positive rate reported, not hidden.',
    projects: ['ai-threat-detection'],
  },
];

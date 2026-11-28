/**
 * Content types for the portfolio.
 *
 * All portfolio content lives in `src/content/*` and is rendered by components in
 * `src/components/*`. Edit the content files to update the site — no UI code changes needed.
 */

export type ProjectCategory =
  | 'Generative AI & LLMs'
  | 'Machine Learning'
  | 'Systems from Scratch'
  | 'Developer Tooling';

/**
 * Publication status of a project.
 * - `verified`: public, original (`fork === false`) repository that was inspected.
 * - `upcoming`: announced but NOT yet publicly verifiable. Never linked, never counted.
 */
export type ProjectStatus = 'verified' | 'upcoming';

export interface TestEvidence {
  /** Plain-language summary of the testing evidence. Must be factual. */
  summary: string;
  /** True only if the suite was actually executed during the audit and the numbers are from that run. */
  executedDuringAudit: boolean;
}

export interface Project {
  /** URL-safe identifier. */
  slug: string;
  name: string;
  /** Exact GitHub repository name under the owner account. */
  repo?: string;
  status: ProjectStatus;
  /** Featured projects get the large editorial treatment. Order = display order. */
  featuredRank?: number;
  category: ProjectCategory;
  tagline: string;
  problem: string;
  /** What Girish actually built (verified against the repository). */
  built: string[];
  /** Notable engineering decisions worth an interviewer's attention. */
  engineering: string[];
  stack: string[];
  testing?: TestEvidence;
  limitations?: string;
  /** Path to an optimized preview image taken from the repository's own screenshots. */
  image?: { src: string; alt: string };
  /** Optional ordered pipeline stages, drawn as a schematic when there is no screenshot. */
  pipeline?: string[];
  /** ISO date (YYYY-MM-DD) of the first commit in the public repository. */
  firstCommit?: string;
  /** ISO date of the most recent push observed during the audit. */
  lastPushed?: string;
  /** Only set when a genuine, working deployment exists. */
  demoUrl?: string;
  /** Short release label shown on the card, e.g. 'Release 1.0.8'. */
  release?: string;
  /** Measured results. Only numbers that were reproduced during the audit. */
  metrics?: { label: string; value: string; note?: string }[];
  /** Where the metrics come from and how to read them. Required when `metrics` is set. */
  metricsSource?: string;
  /** Extra sections for the details dialog (architecture, decisions, ...). */
  details?: { title: string; points: string[] }[];
  /** Real screenshots from the repository, shown in the details dialog. */
  gallery?: { src: string; alt: string; caption: string }[];
}

export interface SkillGroup {
  title: string;
  description: string;
  skills: { name: string; evidence: string[] }[];
}

export interface JourneyEntry {
  period: string;
  title: string;
  body: string;
  projects?: string[];
  upcoming?: boolean;
}

/**
 * Kind of credential. Label honestly — a course completion is not a professional certification.
 */
export type CredentialKind =
  | 'Professional certification'
  | 'Course completion'
  | 'Specialization'
  | 'Workshop'
  | 'Participation';

/**
 * A credential shown in "Selected Certifications".
 * Only add items you have actually completed. Every field except the optional ones
 * must be copied from the certificate itself — never estimated.
 */
export interface Certification {
  /** Exact title as printed on the certificate. */
  name: string;
  /** Issuing organization, e.g. 'DeepLearning.AI', 'Google', 'IBM'. */
  issuer: string;
  kind: CredentialKind;
  /** Completion/issue date as shown on the certificate, e.g. 'Mar 2026'. */
  issued: string;
  /** Credential ID, only if the certificate shows one. */
  credentialId?: string;
  /** Official verification URL from the issuer/platform. If absent, no verify link is shown. */
  credentialUrl?: string;
  /** Optional authentic issuer logo placed in `public/images/issuers/`. Omit rather than approximate. */
  issuerLogo?: string;
}

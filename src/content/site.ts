import type { Certification } from './types';

export const GITHUB_USER = 'GIRISHKUSANURAMATH';

export const site = {
  name: 'Girish Kusanuramath',
  firstName: 'GIRISH',
  role: 'Aspiring AI/ML Engineer',
  secondary: 'Software Development',
  /** University only — the college name is deliberately not shown. CGPA stays off the website. */
  education: {
    degree: 'B.E. Computer Science and Engineering',
    university: 'Visvesvaraya Technological University (VTU)',
    years: '2024–2028 (Expected)',
  },
  location: 'Bengaluru, Karnataka, India',
  headline: ['I build AI systems', 'that show their work.'],
  intro:
    'Computer Science undergraduate building retrieval, evaluation and privacy-preserving ML systems from first principles — with tests, measurements and honest limits.',
  links: {
    github: `https://github.com/${GITHUB_USER}`,
    linkedin: 'https://www.linkedin.com/in/girish-kusanuramath/',
    instagram: 'https://www.instagram.com/girish__kusanuramath/',
  },
  /**
   * Optional. Leave `null` to hide every email affordance.
   * Set to your address (e.g. 'you@example.com') only if you want it public.
   */
  email: null as string | null,
  /**
   * Optional. Put your PDF in `public/` (e.g. public/Girish-Kusanuramath-Resume.pdf)
   * and set the path here. While `null`, no resume button is rendered.
   */
  resumeUrl: '/resume/Girish_Kusanuramath_Resume.pdf' as string | null,
  /**
   * Optional editable copy, offered in Connect only (e.g. '/resume/Girish_Kusanuramath_Resume.docx').
   * Keep `null` until the final, reviewed resume exists in `public/resume/`.
   */
  resumeDocxUrl: '/resume/Girish_Kusanuramath_Resume.docx' as string | null,
} as const;

export const about = {
  paragraphs: [
    'I’m a third-year Computer Science and Engineering student in Karnataka, working toward a career as an AI/ML engineer. Most of what I know, I learned by building it: a neural network with nothing but NumPy, a relational database with its own B+ trees and write-ahead log, a search engine with a hand-written Porter stemmer.',
    'Those systems projects shaped how I approach AI work. In my LLM projects — hybrid RAG, semantic caching, evaluation-dataset generation, differential privacy — I care less about the demo and more about the parts that make it trustworthy: citations that are verified, results that are measured rather than asserted, and limitations that are written down.',
    'Alongside AI/ML I enjoy backend and software engineering: APIs, storage engines, test suites and the tooling that keeps a codebase honest. I’m still early in my career, and I’m looking for opportunities to learn from engineers building real ML systems.',
  ],
  principles: [
    { title: 'Measure, don’t assert', body: 'Numbers come from real runs. Unmeasured results are labelled as such.' },
    { title: 'Build the internals', body: 'BM25, backprop, B+ trees, RRF — implemented by hand to understand them.' },
    { title: 'Tests are part of the feature', body: 'Every featured project ships with an automated test suite.' },
  ],
};

/** Maximum number of credentials shown. Curate — this is a highlight reel, not a transcript. */
export const MAX_CERTIFICATIONS = 5;

/**
 * Selected certifications — curated from the six records publicly listed under
 * "Licenses & Certifications" on LinkedIn (read 25 Nov 2026, logged-out public view).
 *
 * Title, issuer and issue month are copied exactly from LinkedIn. LinkedIn shows no
 * credential IDs or verification URLs for these, so none are displayed.
 * Kinds are honest labels — none of these is a professional (exam-based) certification.
 *
 * Not selected: "Gemini For Google Workspace" (Simplilearn, Sep 2025 — productivity tool,
 * not ML), "Mastering Excel From Basic To Advance" (Younity.in, Jun 2025 — off-target),
 * "Appreciation certificate" (Younity.in, Mar 2025 — not a learning credential).
 * See docs/RESEARCH_INVENTORY.md §5 and README → "Adding certifications".
 */
export const certifications: Certification[] = [
  { name: 'Build Your Own Generative Ai Model', issuer: 'NxtWave', kind: 'Workshop', issued: 'May 2025' },
  { name: 'Generative AI Mastermind', issuer: 'Outskill', kind: 'Workshop', issued: 'Aug 2025' },
  { name: 'Introduction to Generative Ai', issuer: 'Simplilearn', kind: 'Course completion', issued: 'Sep 2025' },
];

/** Where the certification records can be checked. */
export const certificationsSource = {
  label: 'Listed on LinkedIn',
  url: 'https://www.linkedin.com/in/girish-kusanuramath/details/certifications/',
};

export const learningFocus = [
  {
    title: 'Data Structures & Algorithms',
    body: 'Regular problem-solving practice to strengthen fundamentals for technical interviews.',
  },
  {
    title: 'LLM evaluation & reliability',
    body: 'How to measure retrieval quality, grounding and regressions in LLM systems — the thread running through HybridRAG, EVALS and NOVA.',
  },
  {
    title: 'Applied ML for security',
    body: 'Network intrusion detection with classical ML — built into the AI-Driven Threat Detection System; next, reducing its false-positive rate.',
  },
  {
    title: 'Privacy-preserving ML',
    body: 'Differential privacy, federated learning and privacy attacks, explored hands-on in Privora.',
  },
];

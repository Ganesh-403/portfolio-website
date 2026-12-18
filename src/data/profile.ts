// Single source of truth for everything the site says.
// Edit this file to update the portfolio; components only render it.
// GitHub numbers (stars, PR counts) come from ./github.json — refresh with `npm run sync:github`.

import github from './github.json';

export const person = {
  name: 'Ganesh Kambli',
  role: 'Platform Engineer',
  company: 'Flid AI',
  companyUrl: 'https://flid.ai/',
  // Flid AI ApS is based in Odense, Denmark; I work remotely.
  location: 'Mumbai, India',
  timezone: 'IST, UTC+5:30',
  email: 'gkambli70@gmail.com',
  photo: 'ganesh',
  languages: ['English', 'Hindi', 'Marathi', 'Konkani'],
  links: {
    github: 'https://github.com/Ganesh-403',
    linkedin: 'https://www.linkedin.com/in/ganeshkambli/',
    sponsors: 'https://github.com/sponsors/Ganesh-403',
  },
  // Shown in <title>, meta description and the Open Graph image.
  headline: 'Platform engineer at Flid AI, working on Alloy Catalog',
  description:
    'Ganesh Kambli is a platform engineer at Flid AI, based in Mumbai, working on Alloy Catalog, a searchable catalog of a company’s CAD and engineering data. He also builds software for clients end to end, from first design to deployment.',
};

export const hero = {
  lede: 'I build software end to end, from the first sketch to a product running in production.',
};

export type PullRequest = { repo: string; number: number; title: string };
// Alloy Catalog is described only from what alloycatalog.com says in public.
export const alloy = {
  name: 'Alloy Catalog',
  url: 'https://alloycatalog.com/',
  tagline: 'Engineering master data, ready for AI.',
  summary:
    'One page for every part number, built from a company’s CAD files and ERP. It reads CAD, PDM and ERP data and shows models, drawings, bills of materials, where-used and stock together, with the source system beside each value.',
  // What I do there, in one line.
  focus: 'I’m an engineer at Flid AI, on the team that builds it.',
  joined: 'August 2026',
  areas: [
    {
      title: 'One page per part',
      body: 'Models, drawings, bills of materials, where-used information and stock come together on one page per part number. Each value shows which system it came from, and gaps are shown openly.',
    },
    {
      title: 'Search',
      body: 'Find parts by type, material, size, weight or where they are used, in English or Danish. Similar parts and variants are shown for each part, which helps reduce duplicates.',
    },
    {
      title: 'Ask the agent',
      body: 'An AI agent answers questions and links every part and document it mentions. An API and an MCP server let assistants such as Copilot, ChatGPT and Claude use the same data, with each user’s own access rights.',
    },
    {
      title: 'Data quality',
      body: 'Parts are sorted into classes by rule, and data quality is measured for each company: completeness, consistency, uniqueness and agreement with the ERP.',
    },
    {
      title: 'Read-only by design',
      body: 'It never writes to CAD files, the vault or the ERP. Original CAD files stay on the customer’s network; only extracted data and preview images leave it. Hosting is in the EU, and data can be exported as CSV or JSON at any time.',
    },
  ],
  // Systems it reads, as listed on the public site.
  reads: ['Autodesk Inventor and Vault', 'Siemens Solid Edge', 'SolidWorks', 'PTC Creo', 'Siemens NX', 'STEP and DWF files'],
};

export type Project = {
  name: string;
  summary: string;
  body: string;
  stack: string[];
  repo: string;
  stars?: number;
  links?: { label: string; url: string }[];
};

const stars = (full: string) => (github.stars as Record<string, number>)[full] ?? 0;

export const projects: Project[] = [
  {
    name: 'RepoSage',
    summary: 'Ask questions about any codebase, fully offline.',
    body: 'Splits code into functions and classes, maps which function calls which into a graph, and answers questions with a local model through LangGraph. Every answer cites the exact file and line. Retrieval combines ChromaDB vectors with BM25 keyword search.',
    stack: ['Python', 'LangGraph', 'Ollama', 'ChromaDB', 'FastAPI', 'React'],
    repo: 'https://github.com/Ganesh-403/Repo-Sage',
    stars: stars('Ganesh-403/Repo-Sage'),
  },
  {
    name: 'Semantic Plagiarism Detector',
    summary: 'Finds paraphrased and cross-language copying in student work.',
    body: 'Embeds assignments with a multilingual sentence model, searches them with FAISS, and shows which sections match and how closely, down to a paragraph-level heatmap. I ran it as an open-source project for ECSoC’26.',
    stack: ['Python', 'Sentence Transformers', 'FAISS', 'Streamlit'],
    repo: 'https://github.com/Ganesh-403/semantic-plagiarism-detector',
    stars: stars('Ganesh-403/semantic-plagiarism-detector'),
    links: [{ label: 'Live demo', url: 'https://semantic-plagiarism-detector.streamlit.app/' }],
  },
  {
    name: 'GPU Huffman',
    summary: 'Huffman frequency counting on CPU, OpenMP and CUDA.',
    body: 'Benchmarks the same character-frequency count across a single CPU thread, OpenMP, and three CUDA kernels: global atomics, shared-memory histograms and warp-level aggregation, with throughput reports per run.',
    stack: ['C++17', 'CUDA', 'OpenMP'],
    repo: 'https://github.com/Ganesh-403/GPU-huffman',
    stars: stars('Ganesh-403/GPU-huffman'),
  },
  {
    name: 'AWS URL shortener',
    summary: 'A serverless URL shortener on AWS.',
    body: 'A static frontend on S3 behind CloudFront calls API Gateway, which runs Lambda functions that create and look up short links in DynamoDB.',
    stack: ['AWS Lambda', 'API Gateway', 'DynamoDB', 'S3', 'CloudFront'],
    repo: 'https://github.com/Ganesh-403/aws-url-shortener',
    stars: stars('Ganesh-403/aws-url-shortener'),
  },
  {
    name: 'SVF',
    summary: 'A virtual file system on a real disk image.',
    body: 'Formats a binary image into a superblock, block bitmaps and 4 KB data blocks, then serves files through inodes guarded by reader-writer locks, with POSIX permissions and Argon2id-hashed user accounts.',
    stack: ['C++17', 'CMake', 'Argon2id'],
    repo: 'https://github.com/Ganesh-403/SVF',
    stars: stars('Ganesh-403/SVF'),
  },
  {
    name: 'HoneyCloud',
    summary: 'Decoy servers that record, score and profile attackers.',
    body: 'Fake SSH, FTP, HTTP, Telnet, SMTP and RDP services capture attack traffic, score it with machine learning, map it to MITRE ATT&CK and stream it to a live dashboard. Rewritten in Rust; the research behind it became two papers.',
    stack: ['Rust', 'Axum', 'Tokio', 'PostgreSQL', 'WebSockets'],
    repo: 'https://github.com/Ganesh-403/honeycloud',
    stars: stars('Ganesh-403/honeycloud'),
  },
  {
    name: 'envtether',
    summary: 'A static analyzer for application configuration.',
    body: 'Finds every environment variable a Python project reads, flags drift between .env files, Docker Compose and CI, and catches hardcoded secrets using patterns plus entropy checks. Reports in SARIF for GitHub code scanning.',
    stack: ['Python', 'AST analysis', 'SARIF'],
    repo: 'https://github.com/Ganesh-403/envtether',
    stars: stars('Ganesh-403/envtether'),
    links: [{ label: 'PyPI', url: 'https://pypi.org/project/envtether/' }],
  },
];

export const moreProjects: { name: string; body: string; url: string; demo?: string }[] = [
  {
    name: 'Student feedback form',
    body: 'A Flask feedback portal with role-based sign-in, an admin dashboard, SQLite and automated tests.',
    url: 'https://github.com/Ganesh-403/student-feedback-form-stqa',
  },
  {
    name: 'Aura Wellness',
    body: 'An Android app in Kotlin that steps in before a doomscroll, with Gemini-written check-ins.',
    url: 'https://github.com/Ganesh-403/Aura-Wellness',
  },
  {
    name: 'Image colorization',
    body: 'Colorizes black-and-white photos with a pretrained CNN, guided-filter upsampling and tiled high-resolution inference.',
    url: 'https://github.com/Ganesh-403/image-colorization-project',
  },
];

// Merged upstream PRs worth showing. Anything else in github.json.upstream is left out on purpose.
const UPSTREAM_REPOS = ['riscv/riscv-unified-db', 'Apicurio/apicurio-registry'];
export const upstream = github.upstream.filter((pr) => UPSTREAM_REPOS.includes(pr.repo));

export const community: { title: string; period: string; body?: string }[] = [
  {
    title: 'Project admin, Elite Coders Summer of Code',
    period: 'Jul – Sep 2026',
    body: 'Ran the Semantic Plagiarism Detector as a program project: reviewed contributor pull requests, triaged issues, wrote contributor docs and issue templates, and set up branch protection.',
  },
  {
    title: 'Contributor, GirlScript Summer of Code',
    period: 'May – Aug 2026',
  },
];

export type Role = {
  title: string;
  org: string;
  kind: 'Full-time' | 'Internship' | 'Education';
  start: string;
  end: string;
  place?: string;
  // One line shown with the role; points are tucked behind a disclosure.
  note?: string;
  points?: string[];
};

// Newest first. Dates follow LinkedIn.
export const experience: Role[] = [
  {
    title: 'Platform Engineer',
    org: 'Flid AI',
    kind: 'Full-time',
    start: 'Aug 2026',
    end: 'now',
    place: 'remote from Mumbai',
    note: 'Alloy Catalog, Flid AI’s searchable catalog of engineering data.',
  },
  {
    title: 'Java Developer, Backend and Microservices',
    org: 'ShadowFox',
    kind: 'Internship',
    start: 'Feb 2025',
    end: 'Mar 2025',
    place: 'Pune',
    points: [
      'Built a microservices e-commerce backend with REST APIs and service boundaries that deploy independently.',
      'Delivered five Java applications, including bank and student management systems, test-first with JUnit.',
    ],
  },
  {
    title: 'Python Developer, Automation and Data Systems',
    org: 'AI Adventures',
    kind: 'Internship',
    start: 'Jan 2025',
    end: 'Feb 2025',
    place: 'Pune',
    points: [
      'Built an absence detection system on the Google Sheets API that made attendance tracking over 30% more efficient.',
      'Automated data-change alerts with GitHub Actions, cutting manual follow-up by 90%.',
    ],
  },
  {
    title: 'B.E. Computer Engineering',
    org: 'Genba Sopanrao Moze College of Engineering, Savitribai Phule Pune University',
    kind: 'Education',
    start: '2022',
    end: '2026',
    note: 'CGPA 7.95',
  },
];

// The first author is shown in bold; list authors in the paper's order.
export const papers: { title: string; authors?: string[]; venue?: string; year: number; url?: string }[] = [
  {
    title:
      'A Survey on AI-Driven Honeypot Systems and Real-Time Intrusion Detection: Techniques, Challenges, and Future Directions',
    authors: ['Ganesh Kambli', 'Akash Guldagad', 'Anand Bora', 'Aarya Konde Deshmukh', 'Rahul Korke'],
    venue: 'International Journal of Progressive Research in Engineering, Management and Science (IJPREMS)',
    year: 2026,
    url: 'https://www.ijprems.com/research-paper/a-survey-on-aidriven-honeypot-systems-and--realtime-intrusion-detection-techniques--challenges-and-future-directions',
  },
  {
    title:
      'HoneyCloud: A Smart Scalable Honeypot Platform with ML-Based Threat Classification and Real-Time Attacker Profiling',
    authors: undefined,
    venue: undefined,
    year: 2026,
    url: undefined,
  },
];

export const awards = [
  { title: 'Winner, Site Craft web development challenge', by: 'VAMINT Club', year: 2025 },
  { title: 'Runner-up, Prep-A-Thon coding competition', by: 'Technobash', year: 2025 },
];

export const certifications = [
  { title: 'Python for Machine Learning', by: 'IIT Bombay (EduPyramids, SINE)', year: 2026 },
  { title: 'Google AI Essentials', by: 'Google', year: 2025 },
  { title: 'Gemini Certified University Student', by: 'Google' },
  { title: 'Introduction to Cybersecurity' },
  { title: 'Learn Generative AI' },
];

// Freelance offers, described by outcome rather than by technology. Each one points at work that proves it.
export type Offer = { title: string; body: string; proof: PullRequest[]; projects?: string[] };

export const offers: Offer[] = [
  {
    title: 'A new product, from idea to launch',
    body: 'You bring the problem. I handle the rest: product decisions, interface, backend, data and hosting, and hand over something you can run.',
    proof: [],
    projects: ['RepoSage', 'Semantic Plagiarism Detector'],
  },
  {
    title: 'An existing system, taken further',
    body: 'New features, faster queries, AI connected to your own data, or fixes for the parts that keep breaking, without starting over.',
    proof: [
      { repo: 'riscv/riscv-unified-db', number: 2481, title: 'Add missing Smctr CSR models and CTR depth parameter' },
      { repo: 'riscv/riscv-unified-db', number: 2461, title: 'Populate long_name for LRSC, MISA, and trap parameters' },
    ],
  },
  {
    title: 'Ready for real users',
    body: 'Releases you can repeat, upgrades that don’t lose data, access control and monitoring, so it keeps working after launch.',
    proof: [{ repo: 'Apicurio/apicurio-registry', number: 9467, title: 'Replace custom HSTSFilter with Quarkus-managed security headers' }],
    projects: ['AWS URL shortener'],
  },
];

export const contact = {
  formEndpoint: 'https://formspree.io/f/mdawpzbb',
};

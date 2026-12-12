// All site text lives here. Edit this file to update the portfolio;
// pages only read from it. Anything in [square brackets] still needs real values.

export type Link = { label: string; href: string };

export type Proof = { value: string; label: string };

export type Image = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type Step = { label: string; note: string };

export type Project = {
  slug: string;
  name: string;
  outcome: string;
  // Bullets on the home card.
  highlights: string[];
  stack: string;
  proof: Proof[];
  links: Link[];
  image?: Image;
};

export type DiagramRow = {
  nodes: string[];
  // Text on the connector leading into this row.
  link?: string;
  // Text shown between two nodes that talk to each other.
  between?: string;
};

export type CaseStudy = {
  slug: string;
  // title, description, github and proof are only needed when the case study
  // has no entry in `projects`, or differs from it.
  title?: string;
  description?: string;
  github?: string;
  proof?: Proof[];
  bullets: string[];
  flowTitle?: string;
  steps: Step[];
  screenshots: Image[];
  // Puts the screenshots above the diagram.
  screenshotsFirst?: boolean;
  diagram?: DiagramRow[];
  builtWith: string[];
  notVerified: string[];
};

export type Additional = {
  name: string;
  context: string;
  // The card shows either bullets with the case study's "Built with" list, or body and fact.
  slug?: string;
  highlights?: string[];
  body?: string;
  fact?: string;
  tone?: 'ok' | 'warn';
  links?: Link[];
  image?: Image;
};

export const profile = {
  name: 'Chirayu Prakash',
  email: 'chirayuprakash225@gmail.com',
  linkedin: 'https://www.linkedin.com/in/chirayuprakash2205/',
  github: 'https://github.com/Chirayu-225'
};

export const ui = {
  siteTitle: 'Chirayu Prakash, software and AI engineer',
  siteDescription:
    'Portfolio of Chirayu Prakash, a software and AI engineer in Bengaluru who builds AI systems that show their work.',
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/#projects' },
    { label: 'Additional', href: '/#additional' },
    { label: 'About', href: '/#about' },
    { label: 'Contact', href: '/#contact' }
  ],
  themeToDark: 'Switch to dark mode',
  themeToLight: 'Switch to light mode',
  skipLink: 'Skip to content',
  navLabel: 'Main',
  home: 'Home',
  allProjects: 'All projects',
  hero: {
    title: 'I build Data driven, AI powered software systems',
    lead: 'Software & AI Engineer in Bengaluru who likes building scalable systems incepted through Data Driven Research.',
    primary: { label: 'See my projects', href: '/#projects' }
  },
  tiles: [
    { id: 'software', label: 'Software Design' },
    { id: 'ai', label: 'AI Engineering' },
    { id: 'data', label: 'Data driven Insights' }
  ],
  projects: {
    title: 'Projects',
    lead: 'My personal pitched solutions to existing problems.',
    caseStudy: 'Case study'
  },
  additional: {
    title: 'Additional',
    lead: 'Some of my best extra-curricular work.'
  },
  about: {
    title: 'About',
    educationTitle: 'Education',
    skillsTitle: 'Skills'
  },
  contact: {
    title: "Let's Connect",
    lead: 'Open to AI Engineer roles. Send me a message or read my code.',
    clock: {
      place: 'Bengaluru, India',
      timeZone: 'Asia/Kolkata',
      zoneLabel: 'IST',
      // Shown in the prerendered page, until the browser fills in the live time.
      placeholder: '--:--'
    },
    emailLabel: 'Email',
    linkedinLabel: 'LinkedIn',
    linkedinHandle: 'chirayuprakash2205',
    githubLabel: 'GitHub',
    githubHandle: 'Chirayu-225'
  },
  project: {
    proofTitle: 'Proof',
    stepsTitle: 'How an answer is made',
    diagramTitle: 'Flow diagram',
    screenshotsTitle: 'Screenshots',
    builtWithTitle: 'Built with',
    notVerifiedTitle: 'What is not verified'
  }
};

export const projects: Project[] = [
  {
    slug: 'ai-data-analysis-assistant',
    name: 'AI Assistant for Data Analysis',
    outcome:
      'An AI automated pipeline for data analysis. It takes questions in natural language, such as "Show me sales in PRODUCTLINE", turns them into a query plan or code, runs any generated code in its own sandbox and shows a table, number or chart.',
    highlights: [
      // source: AST/README.md:85,88,116
      'Ask a question in plain English, such as "Show me sales in PRODUCTLINE". The system plans the query, runs it and shows a table, number or chart. Any generated code runs in its own sandbox.',
      // source: AST/AST NextJS/components/CsvAnalysisTab.tsx:394, AST/README.md:117,125
      'Spreadsheet analysis: it cleans the data first with fixed rules (an AI review is optional), analyses it and draws charts.',
      // source: AST/README.md:130-131, AST/AST NextJS/components/RagResultDisplay.tsx:44-45
      'Document intelligence (RAG, beta): upload documents and ask questions. Answers show source chips.',
      // source: AST/README.md:85,90, AST/AST 2.0/analysis/query_plan.py:356,418-424
      'SQL with DuckDB: most questions become a DuckDB query. "How this was computed" shows the SQL or code behind each calculated spreadsheet answer.'
    ],
    stack: 'Next.js 15, React 19, FastAPI, DuckDB, PostgreSQL, ChromaDB',
    proof: [
      {
        value: '56 of 56',
        label: 'hand-checked questions answered correctly, with 0 wrong answers shown as verified'
      },
      { value: '91', label: 'attack checks in the adversarial suite' },
      { value: '10 of 10', label: 'injected engine faults caught by the double computation' }
    ],
    links: [
      { label: 'Case study', href: '/projects/ai-data-analysis-assistant' },
      {
        label: 'GitHub',
        href: 'https://github.com/Chirayu-225/Agentic-AI-Assistant-for-Data-Analysis'
      }
    ],
    image: {
      src: '/images/03-answer.png',
      alt: 'Answer table in the data analysis assistant',
      width: 1440,
      height: 900
    }
  },
  {
    slug: 'procure-to-pay-a2a',
    name: "Procure-to-Pay A2A: two companies' agents settle invoice disputes",
    outcome:
      "A supplier's agent and a buyer's agent negotiate a mismatched invoice over A2A until they agree, a person approves, or the case is escalated. Neither agent can see the other company's data.",
    highlights: [
      // source: A2A/README.md:5
      'Two companies, two agents: a buyer agent (accounts payable) and a supplier agent (accounts receivable). Each has its own database and MCP server.',
      // source: A2A/README.md:8,27-28, A2A/common/a2a_kit.py:54,80-93
      "The agents talk over the A2A protocol. Each one publishes an Agent Card and checks partner API keys. Neither sees the other company's data.",
      // source: A2A/README.md:6-7, A2A/buyer/policy.py:10
      'A three-way match (order, receipt, invoice) finds the mismatch on an invoice.',
      // source: A2A/README.md:29-30, A2A/supplier/agent.py:188,233
      'Each dispute is one A2A task. It moves from submitted to working to input-required to completed.',
      // source: A2A/README.md:33-34, A2A/buyer/agent.py:71
      'Rules make the decision. The language model only writes the notes.',
      // source: A2A/common/config.py:82, A2A/dashboard/app.py:120,175-176
      'A person approves credits above a set limit. A Streamlit dashboard shows every step.'
    ],
    stack: 'Python, A2A, MCP, Streamlit, Gemini and Groq free tiers',
    proof: [
      { value: '2 companies', label: 'each with its own agent, database and MCP server' },
      { value: '1 A2A task', label: 'per dispute, open from submitted to completed' },
      {
        value: 'Human approval',
        label: 'for credits above a set limit, with a full audit trail of every step'
      }
    ],
    links: [
      { label: 'Case study', href: '/projects/procure-to-pay-a2a' },
      {
        label: 'GitHub',
        href: 'https://github.com/Chirayu-225/Cross-Company-Invoice-Dispute-Resolution-with-A2A-Engineering'
      }
    ],
    image: {
      src: '/images/05-a2a-dispute.png',
      alt: 'Dispute waiting for approval on the A2A dashboard',
      width: 1440,
      height: 900
    }
  },
  {
    slug: 'dependency-triage-agent',
    name: 'Dependency Triage and Upgrade Agent',
    outcome:
      'Finds the dependency vulnerabilities your code can actually trigger, shows the lines that prove it, and drafts the upgrade. A person approves every change.',
    highlights: [
      // source: VH/README.md:8-9
      'Paste a public GitHub repository. The agent finds which dependency advisories its Python or JavaScript/TypeScript code can actually trigger.',
      // source: VH/README.md:10,128
      'Each reachable finding shows its proof: the file and line that calls the risky code. The agent then drafts the upgrade.',
      // source: VH/README.md:10-12, VH/backend/app/plugins/code_upgrade/migrate.py:77-124
      'Code upgrade mode: give a repository, a PyPI package and a target version. Two models read the release notes without seeing each other. Only renames that both list and confirm are applied.',
      // source: VH/README.md:12-13, VH/backend/app/plugins/code_upgrade/__init__.py:183,202,510
      'The rest becomes a file:line checklist. The agent drafts a pull request, and can read CI results and propose a repair.',
      // source: VH/README.md:13-14, VH/backend/app/chassis/core.py:132-135, VH/backend/app/plugins/vuln_triage/tools.py:232-233
      'A person approves every write. The agent never merges, and the repository code never runs on the server.'
    ],
    stack: 'SvelteKit, FastAPI, PostgreSQL, OSV.dev, tree-sitter',
    proof: [
      {
        value: '2 blind models',
        label: "extract each rule without seeing each other's answer, and a third model advises on ties"
      },
      { value: 'Cited lines', label: 'for every reachable verdict, found by tree-sitter' },
      {
        value: '0 writes',
        label: 'to a repository before a person approves, and the agent never merges'
      }
    ],
    links: [
      { label: 'Case study', href: '/projects/dependency-triage-agent' },
      { label: 'GitHub', href: 'https://github.com/Chirayu-225/Vulnerability-Triage-Agent' }
    ],
    image: {
      src: '/images/02-run-overview.png',
      // source: VH/README.md:36-38,44 (sample data, so no numbers are quoted)
      alt: 'Overview of a dependency triage run',
      width: 1280,
      height: 900
    }
  },
  {
    slug: 'system-design-practise-platform',
    name: 'System Design Practise Platform (LeetCode Inspired)',
    outcome:
      'A system-design practice site. You write an answer, and an AI grader scores it, explains each score and writes an improved version.',
    highlights: [
      // source: ScaleIT/README.md:5,12
      'A LeetCode-style practice site for system design. Pick a problem by domain (DBMS, SDE, AI Engineering, AI Security) and level.',
      // source: ScaleIT/README.md:13,35, ScaleIT/grader/app/providers.py:65-66,151
      'Write your answer in the browser. A Python grader service scores it with Gemini, and switches to Groq if Gemini is rate-limited or down.',
      // source: ScaleIT/README.md:14-15, ScaleIT/app/src/main/java/dev/scaleit/jobs/JobRunner.java:116
      'The grader explains each score and writes an improved answer or the additions it is missing. The Java app computes the overall score, not the model.',
      // source: ScaleIT/README.md:5, ScaleIT/app/src/main/java/dev/scaleit/jobs/JobQueue.java:58, ScaleIT/app/src/main/java/dev/scaleit/domain/Attempt.java:41
      'Every grade is a durable job in PostgreSQL, so a crash or a double click does not lose a grade or apply it twice.'
    ],
    stack: 'Spring Boot, PostgreSQL, Thymeleaf, htmx, FastAPI grader',
    proof: [
      {
        value: '6',
        label: 'scoring dimensions, with the overall score computed by the Java app, not the model'
      },
      {
        value: '4 domains',
        label: 'DBMS, SDE, AI Engineering and AI Security, at three levels'
      },
      {
        value: 'Durable jobs',
        label: 'every grade is a PostgreSQL job that survives crashes and double clicks'
      }
    ],
    links: [
      { label: 'Case study', href: '/projects/system-design-practise-platform' },
      {
        label: 'GitHub',
        href: 'https://github.com/Chirayu-225/System-Design-Practice-Platform-LeetCode-Inspired'
      }
    ],
    image: {
      src: '/images/board.png',
      alt: 'Problem board of the practice site',
      width: 1400,
      height: 960
    }
  }
];

// Detail for each project that has its own page. Add more entries here later.
export const caseStudies: CaseStudy[] = [
  {
    slug: 'ai-data-analysis-assistant',
    bullets: [
      'An AI automated pipeline for data analysis. It takes user queries in natural language, such as "Show me sales in PRODUCTLINE" or "Show me a joint relation". The model writes a query plan, or code when a plan cannot express the question, runs any generated code in its own sandbox and shows the result as a table, number or chart.',
      'It takes in structured data, cleans it (deterministic pre-checks plus agentic evaluation), analyses it and shows visualizations to back up the result.',
      'It provides spreadsheet analysis, DuckDB for SQL queries, and S-BERT with RAG for document intelligence.'
    ],
    steps: [
      { label: 'Ask', note: 'You type a question in plain English.' },
      { label: 'Plan', note: 'The model writes a small query plan, or code when a plan cannot express the question. It never writes the numbers.' },
      { label: 'Compute', note: 'The plan is compiled to parameterised DuckDB SQL and run on your data.' },
      {
        label: 'Check',
        note: 'The plan is recomputed with pandas by separate code. Only if both agree is the answer labelled cross-checked. Answers from code are not cross-checked.'
      },
      {
        label: 'Explain',
        note: 'Each answer has a "How this was computed" panel with the plan, SQL or code that ran.'
      }
    ],
    screenshots: [
      {
        src: '/images/03-answer.png',
        alt: 'The assistant answering "What is the total revenue by region?" with a result table of four regions.',
        width: 1440,
        height: 900,
        caption:
          'The answer to "What is the total revenue by region?". The result line says it was cross-checked by an independent second computation.'
      },
      {
        src: '/images/04-how-computed.png',
        alt: 'How this was computed panel for a query plan, showing its DuckDB SQL',
        width: 1440,
        height: 900,
        caption: 'Open "How this was computed" to see the SQL or code behind the answer, and how it was run.'
      }
    ],
    builtWith: ['Next.js 15', 'React 19', 'FastAPI', 'DuckDB', 'PostgreSQL', 'ChromaDB'],
    // Each line is copied from "Known limitations" in the AST README.
    notVerified: [
      '"Cross-checked" proves the arithmetic, not the understanding. If the model writes a plan for a different question, both engines agree on the wrong question.',
      "The Python fallback can answer a question the data can't support. Asked for a \"profit margin\" on data with no cost column, it may invent a definition. Such answers are never labelled cross-checked, but they are not refused either.",
      'The test set is the tuning set. 56 of 56 shows the fixes hold on those questions; it is not an accuracy estimate for new questions.',
      '36% of gate answers are unverified (Python route or shortcut): correct on this set, but without a second computation.',
      'The sandbox is a hardened process, not a container or VM, and SANDBOX_LOCAL_FAST_MODE turns its isolation off.',
      'Prompt injection is reduced, not solved; generated code still has to pass the validator and run in the sandbox, unless SANDBOX_LOCAL_FAST_MODE has turned isolation off.'
    ]
  },
  {
    slug: 'procure-to-pay-a2a',
    // source: A2A/README.md:5-8
    description:
      "A supplier's agent and a buyer's agent negotiate a mismatched invoice over A2A. Neither agent can see the other company's data.",
    bullets: [
      // source: A2A/README.md:5,8
      "Two companies each run their own AI agent, database and MCP server. Neither agent can see the other company's data.",
      // source: A2A/README.md:33-34
      'Plain, unit-tested policy code makes every decision. The optional LLM only writes the notes.',
      // source: A2A/README.md:52, A2A/common/store.py:289-291
      'The audit trail is append-only and hash-chained. A verify endpoint finds the first edited or deleted row.'
    ],
    proof: [
      // source: A2A/README.md:93
      { value: '81', label: 'tests: unit, property, injection and end-to-end' },
      // source: A2A/README.md:212-222
      {
        value: '200 of 200',
        label: 'synthetic invoices with no error and the expected outcome, in one local run without an LLM'
      },
      // source: A2A/README.md:184, A2A/common/config.py:83
      { value: '3', label: 'negotiation rounds before a dispute is escalated' },
      // source: A2A/README.md:184, A2A/common/config.py:82
      { value: '₹10,000', label: 'credit limit above which a person must approve' }
    ],
    flowTitle: 'How it works',
    steps: [
      // source: A2A/README.md:5-6
      { label: 'Send', note: "The supplier's agent sends an invoice." },
      // source: A2A/README.md:6-7
      { label: 'Match', note: "The buyer's agent checks it against its purchase orders and goods receipts." },
      // source: A2A/README.md:7
      { label: 'Negotiate', note: 'On a mismatch, the two agents negotiate over A2A.' },
      // source: A2A/README.md:36
      { label: 'Check', note: 'Each side checks facts against its own records.' },
      // source: A2A/README.md:7-8
      { label: 'Close', note: 'The agents agree, a person approves, or the case is escalated.' }
    ],
    screenshotsFirst: true,
    screenshots: [
      {
        src: '/images/05-a2a-dispute.png',
        // source: A2A/dashboard/app.py:120-135 (demo data, template notes, no LLM)
        alt: "The demo dashboard with a dispute waiting for a person to approve a credit, above the buyer's and supplier's own invoice lists.",
        width: 1440,
        height: 900,
        caption: 'The demo dashboard with a dispute waiting for approval. Made-up data, no language model.'
      }
    ],
    // source: A2A/README.md:10-26
    diagram: [
      { nodes: ['Streamlit dashboard, observer only'] },
      {
        link: 'watches',
        between: 'A2A',
        nodes: ['Buyer: Accounts Payable agent', 'Supplier: Accounts Receivable agent']
      },
      {
        link: 'MCP',
        nodes: [
          'Buyer database: purchase orders, goods receipts, invoices',
          'Supplier database: contracts, notices, shipments, credit notes'
        ]
      }
    ],
    // source: A2A/requirements.txt, A2A/README.md:33-34
    builtWith: ['Python', 'A2A', 'MCP', 'Pydantic', 'SQLite', 'Streamlit', 'Gemini and Groq free tiers'],
    // source: A2A/README.md:236-248 ("Known limits")
    notVerified: [
      'Partner authentication is a shared API key per company. A production setup would use OAuth2 client credentials or mTLS, which A2A Agent Cards can also declare.',
      "/ops tokens are static strings from .env; a real deployment would use the company's single sign-on.",
      "A whole negotiation runs inside the supplier's submit_invoice call. Repeat submissions are safe (idempotent), but a long-running task with push notifications would suit slow human approvals better.",
      'Each company stores its data in SQLite. That keeps the demo free and dependency-light; one writer per company is plenty for it, and the benchmark shows where it sits. Postgres would be the next step for many concurrent agents.',
      'The audit chain is tamper-evident, not tamper-proof: someone who rewrites the whole file consistently is not detected unless head_hash from /ops/audit/verify was kept somewhere else.',
      'Invoices arrive as structured JSON. Reading PDF invoices with an LLM would be the next step.',
      "In Docker the sidebar's Agent Card links use container names; open localhost:8001 and :8002 instead.",
      'Benchmark timings come from one machine with simulated company systems, not from real ERPs.'
    ]
  },
  {
    slug: 'dependency-triage-agent',
    // source: VH/README.md:3-4
    description:
      'Finds the dependency vulnerabilities your code can actually trigger, upgrades a dependency with the code it breaks, and waits for approval.',
    bullets: [
      // source: VH/README.md:8-10
      'Takes a public GitHub repository and shows which dependency advisories its Python or JavaScript/TypeScript code can trigger, with the lines that prove it.',
      // source: VH/README.md:10-12
      'Upgrades a PyPI package along with the code it breaks. Only renames that both models list and confirm are applied.',
      // source: VH/README.md:13-14
      "Nothing is written to a repository before a person approves it. The agent never merges, and the repository's code is never run on the server."
    ],
    proof: [
      // source: VH/README.md:428-433
      { value: '5 of 5', label: 'automatic upgrade edits correct, in one recorded run on 8 December 2026' },
      // source: VH/README.md:434
      { value: '115 of 180', label: 'labelled breaking changes listed in that run' },
      // source: VH/README.md:435
      { value: '21 of 21', label: 'labelled code places found in that run' },
      // source: VH/README.md:436
      { value: '21 of 26', label: 'places found that were left for a person' }
    ],
    flowTitle: 'How it works',
    steps: [
      // source: VH/README.md:112
      { label: 'Resolve', note: 'Versions come from the lock file, or are compiled if there is none.' },
      // source: VH/README.md:113
      { label: 'Match', note: 'Advisories are fetched from OSV.dev and duplicate ids are merged.' },
      // source: VH/README.md:100-103
      { label: 'Read', note: "Two models read each new advisory without seeing each other's answer." },
      // source: VH/README.md:108-110
      { label: 'Decide', note: "Code checks the repository's syntax tree against each rule." },
      // source: VH/README.md:117-118
      { label: 'Approve', note: 'A pull request opens only after a person approves it.' }
    ],
    screenshots: [
      {
        src: '/images/02-run-overview.png',
        // source: VH/README.md:44
        alt: 'A finished sample run with a stage stepper, verdict counts and one square per scanner alert.',
        width: 1280,
        height: 900,
        // source: VH/README.md:36-38
        caption:
          'A finished run from the sample data. Its advisories are fake and the model replies are canned, so the numbers shown are not real results.'
      }
    ],
    // source: VH/README.md:17,26,170-171,449, VH/backend/requirements.txt
    builtWith: ['Python', 'FastAPI', 'SvelteKit', 'Tailwind CSS', 'tree-sitter', 'OSV.dev', 'PostgreSQL', 'SQLite', 'Groq and Gemini', 'MCP'],
    notVerified: [
      // source: VH/README.md:292-299 ("Security model", known limits)
      "Dependency resolution runs with --no-build by default, so a dependency's build script is never run; a repository that needs a source build falls back to its pinned versions. ALLOW_SDIST_BUILDS=true turns builds back on, and then the scrubbed environment is the only protection: run it in a container with no access to anything private.",
      "The session token lives in the browser's localStorage (the API and site are on different origins), so a cross-site scripting bug would expose it.",
      'Resource limits on child processes (CPU time, file size) use POSIX rlimits; on Windows only the timeout and the tree kill apply.',
      // source: VH/README.md:439-442 ("Evaluating the upgrade")
      'There are only five automatic edits behind the precision figure, and results change from one recording to the next: an earlier one, before the parameter check, applied in1d to isin; in this one trapz and row_stack stayed manual because the two models disagreed. NumPy recall is low mostly because long release notes are cut before the models read them.',
      // source: VH/README.md:491-509 ("Known limits")
      'Static analysis: aliasing is followed one hop (import x as y, from x import n as m). A name assigned from another name is not followed, though the assignment itself is seen as a reference. Dynamic access is detected and sent to review rather than ignored.',
      '"Vulnerable call present" does not mean exploitable. Nothing here traces attacker-controlled input.',
      "The grounding check (a symbol's name must appear in the advisory or fix) catches invented names, not misattributed ones: common names like load or get will match almost any diff.",
      'Transitive dependencies are bucketed and checked for direct imports only; no cross-package call graph.',
      'Python (PyPI) and npm only. npm versions come from package-lock.json, npm-shrinkwrap.json, yarn.lock or pnpm-lock.yaml. Without a lock file only direct dependencies are checked, resolved against the npm registry, and git, file, link, workspace and alias entries are skipped. Fix pull requests edit requirements.txt and package.json only, never a lock file. Transitive npm packages are pinned through overrides (npm) or resolutions (Yarn). A direct dependency given as a git, file or alias spec is not edited; it is listed as not changed rather than upgraded. pnpm transitive pins are not written. Such a fix is a preview, and so is one where an existing overrides or resolutions entry for a direct dependency differs from its range (npm $name references are fine) or another entry may hold an older or unreadable version, one with no package.json change and nothing else to change, and a project with neither file to edit.',
      'Compiled rules are only as good as the two extractions. Hand-review the rules for packages you demo.',
      "The code upgrade plugin's draft pull request, CI check and repair have been tested only against a simulated GitHub, not on a real repository."
    ]
  },
  {
    slug: 'system-design-practise-platform',
    // source: ScaleIT/README.md:3
    title: 'ScaleIT',
    // source: ScaleIT/README.md:5
    description: 'A system-design practice site in the style of LeetCode, where an AI grader scores written answers.',
    bullets: [
      // source: ScaleIT/README.md:5
      'A system-design practice site in the style of LeetCode. An answer written in Markdown is scored on six dimensions, with each score explained.',
      // source: ScaleIT/README.md:5
      'Every grade is a durable job in PostgreSQL that survives crashes, restarts, retries and double clicks without being lost or applied twice.',
      // source: ScaleIT/README.md:34-35,58
      'Model calls sit in a separate Python grader. Gemini is tried first, and Groq takes over on a rate limit or outage.'
    ],
    proof: [
      // source: ScaleIT/README.md:14, ScaleIT/contract/grading-contract.json
      { value: '6', label: 'scoring dimensions, with the overall score computed by the Java app, not the model' },
      // source: ScaleIT/README.md:80
      { value: '12', label: 'golden answers in the grader eval set' },
      // source: ScaleIT/README.md:80
      { value: '75% to 92%', label: 'band accuracy in the recorded Groq runs' },
      // source: ScaleIT/README.md:80
      { value: '1.0 to 1.4', label: 'points below the expected bands, on average, in those runs' }
    ],
    flowTitle: 'How it works',
    steps: [
      // source: ScaleIT/README.md:5
      { label: 'Answer', note: 'The user picks a problem and writes an answer in Markdown.' },
      // source: ScaleIT/README.md:46
      { label: 'Queue', note: 'The attempt and a grading job are saved in one transaction.' },
      // source: ScaleIT/README.md:30-33,46
      { label: 'Grade', note: 'A worker claims the job and calls the Python grader.' },
      // source: ScaleIT/README.md:58
      { label: 'Validate', note: 'The Java app checks the response and computes the overall score.' },
      // source: ScaleIT/README.md:15
      { label: 'Improve', note: 'A second job writes a full rewrite or targeted additions.' }
    ],
    screenshots: [
      {
        src: '/images/board.png',
        // source: ScaleIT/README.md:11
        alt: 'The problem board, with filters for domain, level, topic and status above a list of system design problems.',
        width: 1400,
        height: 960,
        // source: ScaleIT/README.md:11
        caption: 'The problem board, with full-text search, filters and paging.'
      }
    ],
    // source: ScaleIT/README.md:141-144
    builtWith: ['Java 21', 'Spring Boot 3.5', 'PostgreSQL', 'Flyway', 'Thymeleaf', 'htmx', 'Python', 'FastAPI', 'Gemini and Groq'],
    notVerified: [
      // source: ScaleIT/README.md:78-84 ("Known limitations")
      'Local only. The app binds to 127.0.0.1 and is not deployed anywhere. Do not expose it to a network as it is.',
      'In-memory state. Sessions, sign-in throttling and the per-user submission rate limit are held in memory per instance.',
      'Grader quality is only partly measured. The eval set has 12 golden answers. In the recorded Groq runs, band accuracy was 75% to 92% and the grader scored about 1.0 to 1.4 points below the expected bands on average. Treat scores as feedback, not a verdict. The Gemini runs stopped early on quota errors, so there is no complete Gemini result.',
      'Free-tier quotas limit grading throughput, which is why the default concurrency is 2.',
      'Generated problems are unreviewed by default. They start as drafts and need an admin to review and publish them.',
      'Windows-first tooling. run.cmd and the database setup notes assume Windows. Other platforms use the manual steps below. CI runs on Linux.',
      'No deployment setup (container image, hosting, secrets management) and no email.',
      // source: ScaleIT/README.md:66
      'The dry run catches one failure (a rubric that is too lenient) and nothing else. It does not check that the problem is good, that the rubric is correct, or that the grader is not too harsh, and the dry run is itself a model call, so it is noisy.',
      // source: ScaleIT/README.md:72
      'Hand-built sign-in has not been audited. Sessions and throttle counters live in memory, so a restart signs everyone out and several instances would not share them. There is no email verification, password reset or MFA.'
    ]
  },
  {
    slug: 'data-quality-scorecard',
    // source: Scorecard/README.md:1
    title: 'Data Quality Scorecard',
    // source: Scorecard/README.md:3-4
    description: 'A schema-agnostic data-quality platform that scores a table and explains row by row what is wrong with it.',
    // source: home page card
    github: 'https://github.com/Chirayu-225/Data-Quality-Dashboard-with-Agentic-Evaluation',
    bullets: [
      // source: Scorecard/README.md:3-4, Scorecard/service/docs/CONNECTORS.md:4-5
      'Upload a CSV, or connect MySQL, PostgreSQL, SQLite or Google Drive, and get a score with a row-level explanation of what is wrong.',
      // source: Scorecard/README.md:134-135, Scorecard/service/docs/DATA_HANDLING.md:12-17
      'The default scan runs deterministic checks and a local value review, and makes no call to an AI provider. AI review runs only if the user opts in.',
      // source: Scorecard/README.md:404-405,578
      'Live test runs used a 300-row file with 56 planted problems. On a fresh local review test, only 2 of 30 problems that need context were caught.'
    ],
    proof: [
      // source: Scorecard/README.md:543 (pytest run on 12 December 2026)
      { value: '732', label: 'automated tests passing' },
      // source: Scorecard/README.md:578
      { value: '42 of 50', label: 'structural problems caught by local review on a fresh seed (202)' },
      // source: Scorecard/README.md:500-501,578
      { value: '30 of 30', label: 'vocabulary problems caught on that seed, high by construction' },
      // source: Scorecard/README.md:578
      { value: '0 in 590', label: 'clean rows falsely flagged on that seed' }
    ],
    flowTitle: 'How it works',
    steps: [
      // source: Scorecard/README.md:134, Scorecard/service/app/connectors/source.py:30
      { label: 'Load', note: 'A CSV upload or a connected source becomes a source-agnostic table.' },
      // source: Scorecard/README.md:69
      { label: 'Check', note: 'Deterministic checks cover completeness, duplicates, formats, outliers and more.' },
      // source: Scorecard/README.md:70
      { label: 'Review', note: 'A local review scores the distinct values in each text column.' },
      // source: Scorecard/README.md:71,78-80, Scorecard/service/docs/DATA_HANDLING.md:21-28,186-193
      { label: 'AI review', note: 'Optional. It reads masked rows, or distinct values from columns you mark shareable. Recognised emails and phones are masked; custom instruction text is not.' },
      // source: Scorecard/README.md:72
      { label: 'Score', note: 'Five metrics and one overall score. An unchecked metric is never shown as 100.' }
    ],
    screenshots: [
      {
        src: '/images/06-scorecard-scan.png',
        // source: Scorecard/testdata/leads_300.csv, scanned with AI review off
        alt: 'A scan of a 300-row demo leads file: 81.3 per cent of rows fit for use, AI review off and no data sent externally.',
        width: 1440,
        height: 900,
        caption: 'A scan of a made-up 300-row leads file with AI review off.'
      }
    ],
    screenshotsFirst: true,
    // source: Scorecard/README.md:134-137, Scorecard/service/docs/CONNECTORS.md:4-5
    diagram: [
      { nodes: ['CSV upload, MySQL, PostgreSQL, SQLite or Google Drive'] },
      { nodes: ['Tier 1: deterministic checks'] },
      {
        nodes: [
          'Tier 2: local value review, no network',
          'Tier 3, opt-in: AI review of masked rows or shared values'
        ]
      },
      { nodes: ['Scorer: five metrics and an overall score'] }
    ],
    // source: Scorecard/README.md:92,96,131, Scorecard/service/requirements.txt
    builtWith: ['Python', 'FastAPI', 'Pydantic', 'Next.js', 'Groq', 'Gemini'],
    // source: Scorecard/README.md:593-637 ("Known gaps and limits")
    notVerified: [
      // source: Scorecard/service/docs/PROVIDER_LIMITS.md:15,27-30
      'Determinism of the AI tier has only been checked per prompt. The seed and temperature=0 are best-effort (both providers say so). Full scans have not been repeated and compared.',
      // source: Scorecard/testdata/run3_record.json, Scorecard/README.md:533-534
      'AI-tier numbers are single live runs. The 4 of 10 → 5 of 10 change in semantic recall is within noise at this sample size.',
      // source: Scorecard/service/app/main.py:496-503,1242
      'A full 3,000-row AI scan in row mode does not fit a free-tier day. It needs a paid tier or a capped max_semantic_llm_calls. Value mode has not been measured against this limit.',
      // source: Scorecard/service/scripts/value_eval.py
      'Local review has only been measured on synthetic data, with Faker as the independent source of clean names. No real customer data has been tested.',
      // source: Scorecard/README.md:608-609
      'The offline claim (no internet needed with AI review off) has not yet been demonstrated end to end in the UI with Wi-Fi off.',
      // source: Scorecard/frontend/app/page.tsx:221
      'The UI shows accuracy_basis for single-file scans only, not for schema or connected-source scans.',
      // source: Scorecard/service/app/scoring/scorer.py:317-333
      'A planted amount flagged by outlier and type checks appears to be weighted at 2.0 under validity and consistency; not yet investigated.',
      // source: Scorecard/service/app/scoring/scorer.py:375-386, Scorecard/service/app/main.py:636-640
      'With no required_columns set, any blank counts for completeness, and the UI has no field for it. "Not evaluated" messages still use internal wording.',
      // source: Scorecard/service/docs/CONNECTORS.md:5
      'The Salesforce connector is not built.',
      // source: Scorecard/service/app/main.py:1925-1930,2035-2246, Scorecard/service/app/jobs.py:147
      'No user accounts. An optional access token protects only the saved-connection endpoints and connector sign-in start; the scan endpoints are open. No persistence, nothing deployed.',
      // source: Scorecard/README.md:623-625, Scorecard/service/docs/DATA_HANDLING.md:21-23
      'Row data and shared values go through the same email and phone masking before an AI prompt. It is pattern-based: a phone written as a plain run of digits in a column not named like a phone is not recognised.',
      // source: Scorecard/README.md:625-629, Scorecard/service/docs/DATA_HANDLING.md:88-90
      'Row mode does not search date columns: those typed as a date, or with "date" as a whole part of the name (created_date and dateOfBirth, but not candidate_notes). It also does not mask a phone held in a numeric column that is not named like a phone.',
      // source: Scorecard/README.md:633-637, Scorecard/service/docs/DATA_HANDLING.md:24-28
      'Columns are screened by name and detected type, so personal data in an oddly named column can still be shared. Text typed into custom instructions is sent as written, so do not type personal data there.'
    ]
  },
  {
    slug: 'paytm-settlement-dispute-agent',
    // source: PayTM/README.md:1
    title: 'Merchant Settlement and Dispute Agent',
    // source: PayTM/README.md:3-6
    description: 'An AI agent for small shops that explains payout gaps and replies to disputes only when every safety check passes.',
    // source: home page card
    github: 'https://github.com/Chirayu-225/Merchant-Settlement-and-Dispute-Agent',
    bullets: [
      // source: PayTM/README.md:5,10
      "Explains every rupee of the gap between a shop's sales and its bank payment, and raises a simulated support ticket if something is wrong.",
      // source: PayTM/README.md:6
      'Replies to a customer dispute on its own only if all 7 safety checks pass. Anything unclear goes to a person, earliest deadline first.',
      // source: PayTM/README.md:10,41
      'An AI model can only say no to a reply, never force one through. All data is made up and Paytm systems are simulated.'
    ],
    proof: [
      // source: PayTM/README.md:39-49
      { value: '7', label: 'safety checks that must all pass before a reply' },
      // source: PayTM/README.md:55-58
      { value: '18 of 18', label: 'planted payout errors caught, on made-up data with no AI model' },
      // source: PayTM/README.md:59
      { value: '0', label: 'false alarms on 66 clean days' },
      // source: PayTM/README.md:65
      { value: '0 of 20', label: 'automatic replies wrong' }
    ],
    flowTitle: 'How it works',
    steps: [
      // source: PayTM/README.md:107
      { label: 'Read', note: 'The agent reads the dispute notice.' },
      // source: PayTM/README.md:107
      { label: 'Collect', note: 'It collects the records and assesses the case.' },
      // source: PayTM/README.md:107
      { label: 'Draft', note: 'It drafts a reply and verifies it.' },
      // source: PayTM/README.md:39-49
      { label: 'Check', note: 'Seven checks cover evidence, amount, deadline, records, citations, instructions and the model\'s objections.' },
      // source: PayTM/README.md:6,107
      { label: 'Decide', note: 'It replies, or hands the case to a person.' }
    ],
    screenshots: [
      {
        src: '/images/01-payout-case.png',
        // source: PayTM/README.md:14
        alt: 'A payout case showing 457 rupees missing from a bank payment, with a breakdown of sales, fees and the gap.',
        width: 1280,
        height: 900,
        // source: PayTM/README.md:10,16
        caption: 'A payout case: one sentence, one number and a money bridge from sales to the bank. The data is made up.'
      }
    ],
    // source: PayTM/README.md:108,110
    builtWith: ['Python 3.11', 'Streamlit', 'LangGraph', 'SQLite', 'pandas', 'pytest', 'Gemini and Groq'],
    notVerified: [
      // source: PayTM/README.md:10
      'All data is made up. Paytm systems and support tickets are simulated. Fee rates are demo values, not Paytm pricing.',
      // source: PayTM/README.md:68
      'All 24 gap cases got past the agent. It replied when a person should have. Examples: the delivery proof is for a different address, the same proof is reused on another order, part of the money was already refunded.',
      // source: PayTM/README.md:72
      'The zeros above only cover the situations the rules were written for. The trick cases show what happens outside them. The offline stand-in follows the rules, so these results describe the rules, not an AI model.',
      // source: PayTM/README.md:74 ("sentences I wrote" changed to "hand-written sentences")
      'The check that every number in an explanation comes from the records rejected 5 of 16 honest hand-written sentences (for example "GST at 18%" or a rounded amount). It is strict by design, and it means a real AI model\'s text would be rejected more often than it should be.',
      // source: PayTM/README.md:80-87 ("What is not tested yet")
      'How a real AI model (Gemini) behaves on the same cases, including the 24 gap cases.',
      'Whether "complete evidence" actually predicts a won dispute.',
      'How many escalations a real support team clears per day.',
      'Why shop owners would say an explanation did not make sense. There are no real users yet.',
      'Hindi and Tamil explanation quality. The app offers English only.',
      'Cost per case when a real model is used.',
      'How the app performs when hosted.',
      'How realistic the made-up scenario mix is.'
    ]
  },
  {
    slug: 'fox-hound',
    // source: Foxhound/README.md:1
    title: "Fox-Hound — the safety app that works when you can't",
    // source: Foxhound/README.md:5
    description: 'A safety app that detects distress on its own and alerts trusted contacts with a live location.',
    // source: home page card
    github: 'https://github.com/Chirayu-225/Multi-Trigger-Emergency-SOS-Live-Location-Alert-App-for-Women-Children-Safety',
    bullets: [
      // source: Foxhound/README.md:5
      'Detects distress on its own and alerts trusted contacts with a live location, even if the screen is never touched.',
      // source: Foxhound/README.md:27
      'After a fall, a disguised check-in shows two harmless-looking buttons, so an attacker cannot tell which one cancels.',
      // source: Foxhound/README.md:33
      'A duress PIN looks like it cancels the SOS, but tracking carries on and contacts get a silent warning.'
    ],
    proof: [
      // source: Foxhound/README.md:25, Foxhound/lib/services/sos_controller.dart:237
      { value: '50 Hz', label: 'accelerometer sampling for fall and struggle detection' },
      // source: Foxhound/README.md:13, Foxhound/lib/models/app_settings.dart:87
      { value: '20 s', label: 'default check-in countdown before the SOS fires' },
      // source: Foxhound/README.md:29, Foxhound/lib/config.dart:30
      { value: '5', label: 'emergency contacts, at most' },
      // source: Foxhound/README.md:31, Foxhound/lib/config.dart:26-27
      { value: '30 min', label: 'of live tracking, with a location SMS every 2 minutes' }
    ],
    flowTitle: 'How it works',
    steps: [
      // source: Foxhound/README.md:25
      { label: 'Detect', note: 'The accelerometer picks up a fall or a struggle.' },
      // source: Foxhound/README.md:13,27
      { label: 'Check in', note: 'A disguised countdown starts. No answer means SOS.' },
      // source: Foxhound/README.md:16,29
      { label: 'Alert', note: 'The app gets a GPS fix and texts up to 5 contacts. On iOS the message opens pre-filled.' },
      // source: Foxhound/README.md:30,32
      { label: 'Record', note: 'It records a 60 s audio clip, and on Android calls the first contact.' },
      // source: Foxhound/README.md:31
      { label: 'Track', note: 'A new location SMS goes out every 2 minutes for 30 minutes.' }
    ],
    screenshots: [],
    // source: Foxhound/README.md:11-19
    diagram: [
      { nodes: ['Safe Walk timer ends without a check-in', 'Fall or struggle detected'] },
      {
        nodes: [
          'Disguised check-in gets no answer',
          // source: Foxhound/README.md:15,26,35,37,95
          'Instant triggers: hold button, or on Android the codeword, power button x5, tile or volume-down x3'
        ]
      },
      { nodes: ['SOS with a GPS fix'] },
      { nodes: ['SMS, plus optional email', 'Audio evidence', 'Auto-call on Android', 'Live location'] }
    ],
    // source: Foxhound/README.md:52-54
    builtWith: ['Flutter', 'Dart 3', 'Kotlin', 'sensors_plus', 'geolocator', 'record', 'EmailJS'],
    // source: Foxhound/README.md:98-104 ("Known limitations")
    notVerified: [
      'Background detection stops if the user swipes the app away from Recents (Android ties the Dart engine to the activity).',
      "Some phones (Xiaomi, Oppo, Vivo, Samsung) aggressively kill background apps — users should set Fox-Hound's battery mode to Unrestricted.",
      "Google's speech recognizer may stop serving a background app on some devices; the voice codeword is most reliable with the app open.",
      "On Android 10+, the call audio and the evidence recorder can't both use the mic; the recording may be silent while the call is active.",
      'Many phones have their own Emergency SOS on 5 power presses (Pixel, some Samsung/OnePlus). Turn that off on the demo phone, or both will fire.',
      'On iOS, the Safe Walk timer only fires when the app is reopened (iOS suspends background timers).',
      'SEND_SMS / RECEIVE_SMS / CALL_PHONE are restricted permissions on Google Play and need a policy declaration (fine for sideloaded APKs).'
    ]
  }
];

export const additional: Additional[] = [
  {
    name: 'Data Quality Scorecard - PoC',
    context: 'Proof of concept, built with an industry mentor at Salesforce',
    slug: 'data-quality-scorecard',
    highlights: [
      // source: Scorecard/service/app/scoring/headline.py:1, Scorecard/service/app/connectors/sql_connector.py:59, Scorecard/service/app/connectors/registry.py:36
      'Loads a table from CSV, MySQL, PostgreSQL, SQLite or Google Drive and reports one headline score: rows fit for use.',
      // source: Scorecard/README.md:69
      'First, fixed rule checks find duplicates, blanks, outliers and bad formats.',
      // source: Scorecard/README.md:70
      'Then a local value review runs. It uses no AI, and no data leaves the machine.',
      // source: Scorecard/README.md:71,78, Scorecard/service/app/agent/verifier.py:10-11
      'Last, an optional AI review: one model flags problems and a second model from a different vendor checks each flag. Recognised emails and phones are masked first.',
      // source: Scorecard/README.md:72,83
      'Prompt-injection rows are quarantined. A check that did not run shows as not evaluated, never as a full score.'
    ],
    links: [
      { label: 'Case study', href: '/projects/data-quality-scorecard' },
      {
        label: 'GitHub',
        href: 'https://github.com/Chirayu-225/Data-Quality-Dashboard-with-Agentic-Evaluation'
      }
    ],
    image: {
      src: '/images/06-scorecard-scan.png',
      alt: 'Scorecard result for a demo leads file',
      width: 1440,
      height: 900
    }
  },
  {
    name: 'PayTM Buildathon - Merchant Settlement and Dispute Agent',
    context: 'Paytm Build for India AI Hackathon',
    slug: 'paytm-settlement-dispute-agent',
    highlights: [
      // source: PayTM/README.md:3,8
      'Two jobs in one pipeline: a payout check and a dispute agent.',
      // source: PayTM/README.md:5,16, PayTM/screens/case_payout.py:25
      'Payout check: explains every rupee missing from a shop payout, with a money bridge from sales to the bank.',
      // source: PayTM/README.md:6, PayTM/disputes/gate.py:37-72
      'Dispute agent: collects proof for a customer dispute and replies on its own only when every safety check passes. Checks cover evidence, amount limit, time before the deadline, matching records, cited claims and hidden instructions in customer text.',
      // source: PayTM/screens/inbox.py:43, PayTM/disputes/llm_steps.py:17,85-86
      'Anything unclear goes to a person, earliest deadline first. The AI model can only say no to a reply, never force one through.',
      // source: PayTM/README.md:10
      'All data is made up.'
    ],
    links: [
      { label: 'Case study', href: '/projects/paytm-settlement-dispute-agent' },
      {
        label: 'GitHub',
        href: 'https://github.com/Chirayu-225/Merchant-Settlement-and-Dispute-Agent'
      }
    ],
    image: {
      src: '/images/01-payout-case.png',
      alt: 'Payout case showing money missing from a bank payment',
      width: 1280,
      height: 900
    }
  },
  {
    name: 'Patent & Publication - ongoing',
    context: 'Ongoing',
    body: '[Patent title, status, venue and year]',
    fact: 'To be added',
    tone: 'warn'
  },
  {
    name: 'RVIT Hackathon - SOS Mobile App for Women Safety',
    context: 'Safety app built with Flutter',
    slug: 'fox-hound',
    highlights: [
      // source: Foxhound/lib/screens/safe_walk_screen.dart:58,99, Foxhound/lib/services/sos_controller.dart:48, Foxhound/lib/screens/fake_call_screen.dart:13
      'Before: Safe Walk. Set "Home in 20 min", and if you do not check in, the alert starts by itself. A fake incoming call gives a polite way out.',
      // source: Foxhound/lib/services/distress_detector.dart:5-14, Foxhound/android/app/src/main/kotlin/com/foxhound/safety/GuardService.kt:29,43, Foxhound/lib/screens/stealth_screen.dart:57
      'Detect: the phone reads its accelerometer to spot a fall or struggle. On Android, a voice codeword or five power-button presses on a locked phone also start an alert, as does holding the stealth screen.',
      // source: Foxhound/lib/services/alert_service.dart:69,90,105, Foxhound/lib/services/places_service.dart:38-44
      'During: SMS with live location to trusted contacts, email, audio evidence, an auto-call to your first contact, and the nearest police station and hospital from OpenStreetMap.',
      // source: Foxhound/lib/screens/safe_walk_screen.dart:26-27, Foxhound/README.md:33
      'A duress PIN looks like a normal check-in but starts a silent alert.',
      // source: Foxhound/README.md:46,41, Foxhound/lib/services/alert_messages.dart:47-51
      'After: contacts get an all-clear SMS and the app keeps an incident log. Alerts are available in English, Hindi and Kannada.'
    ],
    links: [
      { label: 'Case study', href: '/projects/fox-hound' },
      {
        label: 'GitHub',
        href: 'https://github.com/Chirayu-225/Multi-Trigger-Emergency-SOS-Live-Location-Alert-App-for-Women-Children-Safety'
      }
    ]
  }
];

export const about = {
  paragraphs: [
    'Final-year B.E. undergraduate, specializing in Software and AI Engineering. I enjoy building AI-powered full-stack software systems that are sourced through data-driven research.',
    'I have experience building agentic LLM pipelines and end-to-end AI solutions that automate manual workflows. I was mentored by industry experts on working POCs, and I also research how to scale and design critical AI systems for durable scenarios.'
  ],
  education: {
    degree: 'B.E. in Computer Science and Engineering (Data Science)',
    school: 'Dayananda Sagar Academy of Technology and Management',
    place: 'Bengaluru',
    period: 'Expected May 2027'
  }
};

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Python', 'JavaScript', 'SQL'] },
  { group: 'Frontend', items: ['React.js', 'SvelteKit'] },
  { group: 'Backend and databases', items: ['FastAPI', 'Next.js', 'MySQL', 'PostgreSQL'] },
  {
    group: 'AI',
    items: [
      'NLP',
      'Prompt engineering',
      'Cloud and local LLMs',
      'RAG',
      'Agentic AI',
      'MCP',
      'A2A engineering'
    ]
  },
  { group: 'Cloud and DevOps', items: ['Git and GitHub', 'Docker', 'Render', 'Supabase'] },
  {
    group: 'Certifications',
    items: [
      'Gen AI and GPT Implementation (GeeksforGeeks)',
      'Deep Learning with TensorFlow (GeeksforGeeks)',
      'Mastering SQL, basics to advanced (Skillnation)'
    ]
  }
];

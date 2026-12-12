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
  stack: string;
  proof: Proof[];
  links: Link[];
  image?: Image;
};

export type CaseStudy = {
  slug: string;
  summary: string;
  steps: Step[];
  screenshots: Image[];
  builtWith: string[];
  notVerified: string[];
};

export type Additional = {
  name: string;
  context: string;
  body: string;
  fact: string;
  tone: 'ok' | 'warn';
  link?: Link;
  image?: Image;
};

export const profile = {
  name: 'Chirayu Prakash',
  email: 'chirayuprakash225@gmail.com',
  linkedin: 'https://www.linkedin.com/in/chirayuprakash2205/',
  github: 'https://github.com/Chirayu-225',
  // Put your resume at static/resume.pdf and this link will work.
  resume: '/resume.pdf'
};

export const ui = {
  siteTitle: 'Chirayu Prakash, software and AI engineer',
  siteDescription:
    'Portfolio of Chirayu Prakash, a software and AI engineer in Bengaluru who builds AI systems that show their work.',
  nav: [
    { label: 'Projects', href: '/#projects' },
    { label: 'Additional', href: '/#additional' },
    { label: 'About', href: '/#about' },
    { label: 'Contact', href: '/#contact' }
  ],
  themeToDark: 'Dark mode',
  themeToLight: 'Light mode',
  skipLink: 'Skip to content',
  navLabel: 'Main',
  home: 'Home',
  allProjects: 'All projects',
  hero: {
    title: 'I build Data driven, AI powered software systems',
    lead: 'I am a software and AI engineer in Bengaluru. In my projects the model decides and plain code checks, so a wrong number is never shown as verified.',
    primary: { label: 'See my projects', href: '/#projects' },
    secondary: { label: 'Download resume', href: '/resume.pdf' }
  },
  chart: {
    title: 'Revenue by region',
    tag: 'Sample data',
    bars: [
      { label: 'West', value: 100 },
      { label: 'North', value: 78 },
      { label: 'South', value: 61 },
      { label: 'East', value: 44 }
    ],
    notice: 'Checked. A second, independent computation gives the same numbers.'
  },
  projects: {
    title: 'Projects',
    lead: 'Four systems, each built around one rule: say what was checked, and what was not.',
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
    title: 'Looking for AI Engineer roles.',
    emailLabel: 'Email',
    linkedinLabel: 'LinkedIn',
    githubLabel: 'GitHub'
  },
  project: {
    proofTitle: 'Proof',
    stepsTitle: 'How an answer is made',
    screenshotsTitle: 'Screenshots',
    builtWithTitle: 'Built with',
    notVerifiedTitle: 'What is not verified'
  },
  footer: 'Built with SvelteKit. Hosted as a static site.'
};

export const projects: Project[] = [
  {
    slug: 'ai-data-analysis-assistant',
    name: 'AI Assistant for Data Analysis',
    outcome:
      'Ask plain-English questions about a spreadsheet and get numbers you can check. Each answer says how it was produced, and a wrong number is never shown as verified.',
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
      alt: 'The assistant answering "What is the total revenue by region?" with a result table of four regions.',
      width: 1440,
      height: 900
    }
  },
  {
    slug: 'procure-to-pay-a2a',
    name: "Procure-to-Pay A2A: two companies' agents settle invoice disputes",
    outcome:
      "A supplier's agent and a buyer's agent negotiate a mismatched invoice over A2A until they agree, a person approves, or the case is escalated. Neither agent can see the other company's data.",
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
      {
        label: 'GitHub',
        href: 'https://github.com/Chirayu-225/Cross-Company-Invoice-Dispute-Resolution-with-A2A-Engineering'
      }
    ]
  },
  {
    slug: 'dependency-triage-agent',
    name: 'Dependency Triage and Upgrade Agent',
    outcome:
      'Finds the dependency vulnerabilities your code can actually trigger, shows the lines that prove it, and drafts the upgrade. A person approves every change.',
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
      { label: 'GitHub', href: 'https://github.com/Chirayu-225/Vulnerability-Triage-Agent' }
    ],
    image: {
      src: '/images/02-run-overview.png',
      alt: 'A finished triage run: 18 scanner alerts, 1 reachable, 16 needing review and 1 not reachable.',
      width: 1280,
      height: 900
    }
  },
  {
    slug: 'system-design-practise-platform',
    name: 'System Design Practise Platform (LeetCode Inspired)',
    outcome:
      'A system-design practice site. You write an answer, and an AI grader scores it, explains each score and writes an improved version.',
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
      {
        label: 'GitHub',
        href: 'https://github.com/Chirayu-225/System-Design-Practice-Platform-LeetCode-Inspired'
      }
    ],
    image: {
      src: '/images/board.png',
      alt: 'The problem board, with filters for domain, level, topic and status above a list of system design problems.',
      width: 1400,
      height: 960
    }
  }
];

// Detail for each project that has its own page. Add more entries here later.
export const caseStudies: CaseStudy[] = [
  {
    slug: 'ai-data-analysis-assistant',
    summary:
      'Ask plain-English questions about a spreadsheet and get numbers you can check. Each answer says how it was produced, and a wrong number is never shown as verified.',
    steps: [
      { label: 'Ask', note: 'You type a question in plain English.' },
      { label: 'Plan', note: 'The model writes a small query plan, not code and not numbers.' },
      { label: 'Compute', note: 'The plan is compiled to parameterised DuckDB SQL and run on your data.' },
      {
        label: 'Check',
        note: 'The plan is recomputed with pandas by separate code. Only if both agree is the answer labelled cross-checked.'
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
        alt: 'The same answer with the "How this was computed" panel open, showing the SQL that ran in the sandbox.',
        width: 1440,
        height: 900,
        caption: 'The "How this was computed" panel shows the exact query that ran in the sandbox.'
      }
    ],
    builtWith: ['Next.js 15', 'React 19', 'FastAPI', 'DuckDB', 'PostgreSQL', 'ChromaDB'],
    // Each line is copied from "Known limitations" in the AST README.
    notVerified: [
      '"Cross-checked" proves the arithmetic, not the understanding. If the model writes a plan for a different question, both engines agree on the wrong question.',
      "The Python fallback can answer a question the data can't support. Asked for a \"profit margin\" on data with no cost column, it may invent a definition. Such answers are never labelled cross-checked, but they are not refused either.",
      'The test set is the tuning set. 56 of 56 shows the fixes hold on those questions; it is not an accuracy estimate for new questions.',
      '36% of gate answers are unverified (Python route or shortcut): correct on this set, but without a second computation.',
      'The sandbox is a hardened process, not a container or VM.',
      'Prompt injection is reduced, not solved; a model that obeys injected text still cannot get past the validator or the sandbox.'
    ]
  }
];

export const additional: Additional[] = [
  {
    name: 'Data Quality Scorecard - PoC',
    context: 'Proof of concept, built with an industry mentor at Salesforce',
    body: 'Reads spreadsheets, MySQL, PostgreSQL and Google Drive, and reports "rows fit for use" as the headline score. A local review tier sends no data out, and the AI review is opt-in.',
    fact: 'Score gap cut from 11.6 to 3.2 points',
    tone: 'ok',
    link: {
      label: 'GitHub',
      href: 'https://github.com/Chirayu-225/Data-Quality-Dashboard-with-Agentic-Evaluation'
    }
  },
  {
    name: 'PayTM Buildathon - Merchant Settlement and Dispute Agent',
    context: 'Paytm Build for India AI Hackathon',
    body: "Explains every rupee missing from a shop's payout and answers customer disputes on its own, but only when every safety check passes.",
    fact: '7 safety checks must all pass',
    tone: 'ok',
    link: {
      label: 'GitHub',
      href: 'https://github.com/Chirayu-225/Merchant-Settlement-and-Dispute-Agent'
    },
    image: {
      src: '/images/01-payout-case.png',
      alt: 'A payout case showing 457 rupees missing from a bank payment, with a breakdown of sales, fees and the gap.',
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
    body: 'Detects a fall or struggle on its own and alerts trusted contacts with live location, even if the phone is never touched.',
    fact: 'Duress PIN looks like it cancels the alert',
    tone: 'ok',
    link: {
      label: 'GitHub',
      href: 'https://github.com/Chirayu-225/Multi-Trigger-Emergency-SOS-Live-Location-Alert-App-for-Women-Children-Safety'
    }
  }
];

export const about = {
  paragraphs: [
    'I am a final-year computer science student (Data Science) and an aspiring full-stack AI developer. I build agentic applications with FastAPI, React, PostgreSQL and Docker, with guardrails, human approval and prompt-injection defense built in.',
    'The model decides and plain code enforces. Numbers are computed in sandboxes and verified, risky actions wait for a person to approve them, and every accuracy claim comes from an evaluation I can run again.'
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

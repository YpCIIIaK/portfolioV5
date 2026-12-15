export const enProjects = [
  {
    "title": "Hephaestus  ·  Visual editor for AI workflows",
    "tech": "React, TypeScript, Next.js, Zustand",
    "repo": "Hephaestus",
    "points": [
      "Built a node editor for comparing model outputs and composing multi-agent workflows. Each workflow is a directed acyclic graph. Before execution, the editor identifies cycles and shows which nodes are involved.",
      "Implemented conditional routing, branching and merging. Nodes reference the original input and earlier outputs by name. A template node combines branch results without another model call.",
      "For example, a router can select a branch by keyword or model decision. A retrieval node supplies context, an agent drafts the answer, and a validation node can request another pass.",
      "Integrated OpenRouter and local models through Ollama. Each agent has its own prompt, tools, JSON output settings, retry policy and fallback models.",
      "Added BM25 document retrieval and a run timeline showing per-node latency, token usage and cost. Users can inspect intermediate outputs to trace where a workflow went wrong."
    ]
  },
  {
    "title": "API Map  ·  Browser network inspector",
    "tech": "Chrome DevTools, JavaScript, IndexedDB",
    "repo": "all-repo/tree/claude/stoic-feynman-ok4tq4/apimap-ext",
    "points": [
      "Built a Chrome and Edge extension that correlates user actions with HTTP requests, GraphQL operations, WebSocket messages and server-sent events on a single timeline.",
      "The extension reads existing DevTools network entries and subscribes to new events. I added local storage in IndexedDB, HAR import and traffic search, grouping requests by method and normalized route.",
      "Built an editor for modifying and replaying requests, a response comparison view and a matrix showing how the same endpoint responds across user sessions.",
      "Tracked response schemas across JSON, NDJSON, CBOR and MessagePack to highlight added fields, removed fields and type changes."
    ]
  },
  {
    "title": "Repo Janitor  ·  Repository health checks",
    "tech": "TypeScript, Next.js, Vitest, GitHub Actions",
    "repo": "repo-janitor",
    "points": [
      "Built a dashboard that prioritizes maintenance issues such as unused code, outdated dependencies and disabled tests. The web app, CLI and GitHub Action share one analysis engine.",
      "Published pull request reports and exported findings as SARIF for GitHub Code Scanning. Added a configurable CI threshold and regression tests for false positives.",
      "The dashboard ranks findings by severity and links each issue to the evidence behind it."
    ]
  },
  {
    "title": "Figma to Code  ·  Component exporter",
    "tech": "React, TypeScript, Figma Plugin API",
    "repo": "figma-to-code",
    "points": [
      "Developed a Figma plugin that exports selected frames, layers and SVG assets. Converted Auto Layout constraints to Flexbox and mapped Figma variables to styles.",
      "Built a live preview and code editor with React output using Tailwind or CSS Modules, plus Vue 3 and HTML export."
    ]
  }
];
export const enJobs = [
  {
    "id": "0",
    "title": "Factum  ·  Frontend / WordPress Developer",
    "period": "2026 – Present",
    "points": [
      "Build and maintain corporate websites, online stores and landing pages. Translate Figma designs into responsive layouts and extend existing WordPress themes and plugins.",
      "Create PHP templates, custom post types and ACF fields so editors can update pages without changing code. Configured Factum Sync to share case studies across regional sites in WordPress Multisite.",
      "Connect Contact Form 7 and WooCommerce to Bitrix24 through webhooks. Route new inquiries to Telegram and track form events in Google Tag Manager.",
      "Migrate databases and media libraries between servers and configure multilingual sites in Polylang."
    ]
  },
  {
    "id": "1",
    "title": "HR Tech  ·  Full-Stack Engineering Intern",
    "period": "React, Redux Toolkit, NestJS, OpenSearch",
    "points": [
      "Built search filters for a database of over 15 million candidate profiles. Stored filter state in the URL so users could share searches and validated query parameters with Zod.",
      "Merged overlapping employment dates to avoid double-counting experience. Configured OpenSearch field mappings and edge n-grams for autocomplete.",
      "Optimized SQL queries with PostgreSQL indexes and built an idempotent backfill for more than 30 million documents. Rerunning the import did not create duplicates.",
      "Built an hourly PostgreSQL-to-OpenSearch sync service using keyset pagination on (syncAt, id) and a Redis checkpoint. Normalized skills, locations and languages from JSONB before indexing."
    ]
  },
  {
    "id": "2",
    "title": "Vortan  ·  Frontend / Full-Stack Developer",
    "period": "4+ months",
    "points": [
      "Built interfaces for configuring trading strategies, backtesting them against historical data and managing trading bots.",
      "Integrated Binance REST and WebSocket feeds. Implemented automatic reconnection with exponential backoff in RxJS."
    ]
  },
  {
    "id": "3",
    "title": "YourTar  ·  Telegram Bot Developer",
    "period": "About 6 months",
    "points": [
      "Developed Telegram bots for retail reporting, an online school and membership tracking. Implemented role-based admin commands and notifications in PHP and Python.",
      "Automated scheduled email processing and Excel report generation using IMAP and PhpSpreadsheet."
    ]
  },
  {
    "id": "4",
    "title": "Paraweb  ·  Web Development Intern",
    "period": "1 month",
    "points": [
      "Implemented frontend features and fixed bugs in an existing production application. Worked with Git Flow and participated in code reviews."
    ]
  }
];
export const enSummary = "Frontend engineer with 2+ years of experience building websites and Telegram bots. I work with React and TypeScript and build developer tools, including a visual editor for AI workflows and a browser network inspector.";
export const enEducation = "TUSUR — Software Engineering. Astana IT University and Tomsk State University — IT scholarship programs. Studies not completed.";

export type ProjectCategory = "all" | "ai" | "go-cli" | "audited";

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  badge: string;
  category: "ai" | "go-cli";
  auditedBonus?: boolean;
  featured?: boolean;
  tagline: string;
  description: string;
  architectureSummary: string;
  highlights: string[];
  stack: string[];
  githubUrl: string;
  repoSlug: string;
  cliPreview: string[];
}

export const PROFILE = {
  name: "Ghanshyam Jha",
  handle: "GhanshyamJha05",
  roleTagline:
    "Backend Developer | Go (Golang) & Python | REST APIs, Microservices, AI Agents",
  location: "New Delhi, India",
  email: "ghanshyam05.tech@gmail.com",
  resumePath: "/Ghanshyam_Jha_Resume.pdf",
  summary:
    "B.Tech CSE student (graduating 2027) building backend services in Go and Python. Cut API response times by over 20% at MyUnione by fixing slow database queries and adding caching. Built three Go command-line tools and a Python multi-agent platform, has 6 merged open-source pull requests, and built five local-AI projects for the Hacktoberfest 2026 challenges on DEV.",
  links: {
    github: "https://github.com/GhanshyamJha05",
    linkedin: "https://www.linkedin.com/in/ghanshyam-jha-b967732a2",
    dev: "https://dev.to/ghanshyam_jha",
  },
} as const;

export const CAPABILITY_TICKER = [
  "Go (Golang)",
  "Python",
  "FastAPI",
  "REST APIs",
  "Microservices",
  "LangGraph",
  "LangChain",
  "PostgreSQL",
  "Redis",
  "Bubble Tea",
  "Ollama · Gemma 3 12B",
  "Docker",
  "GitHub Actions",
  "Linux",
];

export const SKILL_GROUPS = [
  {
    id: "languages",
    index: "01",
    label: "Languages",
    command: "cat ./skills/languages",
    items: ["Go (Golang)", "Python", "C++", "SQL", "JavaScript", "TypeScript"],
  },
  {
    id: "backend-db",
    index: "02",
    label: "Backend & Databases",
    command: "cat ./skills/backend",
    items: [
      "REST APIs",
      "Microservices",
      "FastAPI",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Database Schema Design",
      "Data Structures & Algorithms",
    ],
  },
  {
    id: "ai-agents",
    index: "03",
    label: "AI & Agents",
    command: "cat ./skills/agents",
    items: [
      "LangGraph",
      "LangChain",
      "Google ADK",
      "OpenAI API",
      "Gemini API",
      "Multi-Agent Systems",
      "Prompt Engineering",
      "Ollama",
      "Gemma (Local Open-Weight Models)",
    ],
  },
  {
    id: "tools",
    index: "04",
    label: "Tools & DevOps",
    command: "cat ./skills/devops",
    items: [
      "Docker",
      "Git",
      "GitHub",
      "Linux",
      "Postman",
      "CI/CD (GitHub Actions basics)",
      "Unit Testing",
      "Integration Testing",
    ],
  },
] as const;

export interface ProjectNodeInfo {
  id: string;
  label: string;
  sublabel: string;
  detail: string;
}

export const PROJECT_NODES: Record<string, ProjectNodeInfo[]> = {
  "nexus-ai": [
    {
      id: "client",
      label: "Next.js UI",
      sublabel: "Real-time stream",
      detail:
        "Dispatches the scenario payload over HTTP and renders live agent evaluations and the final consensus report as updates arrive.",
    },
    {
      id: "fastapi",
      label: "FastAPI",
      sublabel: "Async Orchestrator",
      detail:
        "Asynchronous Python API layer coordinating graph execution without blocking request handlers, backed by Redis and PostgreSQL.",
    },
    {
      id: "agents",
      label: "Domain Agents",
      sublabel: "LangGraph + Gemini",
      detail:
        "Multiple independent LangGraph/LangChain agents powered by Gemini assess the same scenario strictly from their own domain lens.",
    },
    {
      id: "consensus",
      label: "Consensus Merge",
      sublabel: "Synthesis Node",
      detail:
        "Final LangGraph reduction step reconciles domain assessments into one unified, structured consensus report.",
    },
    {
      id: "storage",
      label: "PostgreSQL + Redis",
      sublabel: "Persistence & Cache",
      detail:
        "Stores durable scenario records and report artifacts in PostgreSQL while Redis manages fast state caching.",
    },
  ],
  sentinel: [
    {
      id: "walker",
      label: "Repo Walker",
      sublabel: "Source & Lockfiles",
      detail:
        "Walks the target repository respecting ignore rules to gather source files and dependency manifests (go.mod, package.json, requirements.txt).",
    },
    {
      id: "secrets",
      label: "Regex + Entropy",
      sublabel: "Secret Detector",
      detail:
        "Pairs curated secret patterns with Shannon entropy scoring to flag leaked keys and tokens without noisy false positives.",
    },
    {
      id: "osv",
      label: "OSV.dev API",
      sublabel: "Dependency Audit",
      detail:
        "Queries OSV.dev vulnerability records for parsed project dependencies to catch known CVEs.",
    },
    {
      id: "reporter",
      label: "Table / JSON",
      sublabel: "Output Formatter",
      detail:
        "Renders human-readable terminal tables for developers or structured JSON for downstream CI automation.",
    },
    {
      id: "gate",
      label: "CI PR Gate",
      sublabel: "Severity Exit Code",
      detail:
        "Exits non-zero whenever findings meet or exceed the configured severity threshold so CI blocks unsafe pull requests.",
    },
  ],
  munim: [
    {
      id: "bill",
      label: "Supplier Bill",
      sublabel: "Invoice Input",
      detail:
        "Ingests raw supplier bills for small shop owners on the local machine without sending shop records to external cloud APIs.",
    },
    {
      id: "ollama",
      label: "Go + Gemma 3 12B",
      sublabel: "Local Ollama",
      detail:
        "Go backend calls Gemma 3 12B locally via Ollama to extract supplier line items, quantities, and prices.",
    },
    {
      id: "review",
      label: "Review Screen",
      sublabel: "Human Verification",
      detail:
        "Stages extracted invoice fields on a review screen so the shop owner verifies or corrects entries before saving to the ledger.",
    },
    {
      id: "alerts",
      label: "Dues & Alerts",
      sublabel: "Price Delta Engine",
      detail:
        "Tracks outstanding supplier dues on a dashboard and triggers alerts whenever a supplier changes the price of an item.",
    },
    {
      id: "mobile",
      label: "QR + Hindi UI",
      sublabel: "Shop-Owner UX",
      detail:
        "Exposes local-network mobile access via QR code alongside an instant English / Hindi language toggle.",
    },
  ],
  "music-cli": [
    {
      id: "tui",
      label: "Bubble Tea TUI",
      sublabel: "Keyboard UI",
      detail:
        "Interactive Go terminal interface supporting library navigation, playlists, search, volume control, and recommendations across 12+ genres.",
    },
    {
      id: "local",
      label: "Local Library",
      sublabel: "MP3 / WAV / FLAC",
      detail:
        "Indexes and plays local MP3, WAV, and FLAC audio files cleanly with playlist and genre organization.",
    },
    {
      id: "ytdlp",
      label: "yt-dlp + ffmpeg",
      sublabel: "YouTube Streaming",
      detail:
        "Resolves and streams YouTube audio through yt-dlp and ffmpeg directly into the player.",
    },
    {
      id: "retry",
      label: "Timeouts & Retries",
      sublabel: "60s / 3m · 3x Backoff",
      detail:
        "Enforces 60-second search timeouts and 3-minute download timeouts, retrying each up to 3 times with exponential backoff.",
    },
    {
      id: "cache",
      label: "7-Day Cache GC",
      sublabel: "Disk Hygiene",
      detail:
        "Automatically deletes cached downloads older than 7 days to keep local storage bounded.",
    },
  ],
  "devtool-cli": [
    {
      id: "entry",
      label: "CLI Entrypoint",
      sublabel: "Go Binary",
      detail:
        "Single compiled Go binary routing subcommands cleanly across developer utility domains.",
    },
    {
      id: "files",
      label: "File Handling",
      sublabel: "Filesystem Ops",
      detail:
        "Provides predictable command-line file handling utilities backed by unit tests.",
    },
    {
      id: "data",
      label: "Data Processing",
      sublabel: "JSON & HTTP Helpers",
      detail:
        "Processes and formats structured payloads with tested internal file, HTTP, and JSON helpers.",
    },
    {
      id: "sys",
      label: "System Utilities",
      sublabel: "Logging & Errors",
      detail:
        "Surfaces system utilities with explicit error handling, structured logging, and GoReleaser packaging.",
    },
  ],
  gitlite: [
    {
      id: "cli",
      label: "gitlite CLI",
      sublabel: "94 Go Files",
      detail:
        "Command-line entrypoint mirroring core Git workflows in pure Go.",
    },
    {
      id: "index",
      label: "Index & Ignore",
      sublabel: "Staging Area",
      detail:
        "Tracks staged file states and ignore patterns with dedicated unit test coverage.",
    },
    {
      id: "diff",
      label: "Diff & Merge",
      sublabel: "Conflict Engine",
      detail:
        "Implements line-level diffing and branch merge resolution tested across internal/diff and internal/merge.",
    },
    {
      id: "store",
      label: "Object Store & LFS",
      sublabel: "Commits + Journal",
      detail:
        "Persists commits, blobs, journal entries, and LFS objects cleanly.",
    },
    {
      id: "tests",
      label: "30 Test Suites",
      sublabel: "CI + Golangci-lint",
      detail:
        "Verified across 30 Go test files with .golangci.yml linting and GitHub Actions CI.",
    },
  ],
  wraith: [
    {
      id: "hook",
      label: "Shell Exit Hook",
      sublabel: "Terminal Listener",
      detail:
        "Captures command context and exit codes from shell sessions cleanly.",
    },
    {
      id: "redact",
      label: "Sanitizer & Redactor",
      sublabel: "Secret Hygiene",
      detail:
        "Strips secrets and sensitive tokens prior to prompt assembly (tested in redact_test.go & leak_test.go).",
    },
    {
      id: "budget",
      label: "Daemon Budget",
      sublabel: "Rate & Cost Guard",
      detail:
        "Controls invocation frequency and resource budgets via internal/daemon.",
    },
    {
      id: "ollama",
      label: "Local Ollama",
      sublabel: "Eerie Commentary",
      detail:
        "Generates fast, themed commentary locally on-device with zero external API dependencies.",
    },
  ],
  aalsi: [
    {
      id: "parser",
      label: "Chat Parser",
      sublabel: "WhatsApp Exports",
      detail:
        "Parses exported WhatsApp group chat logs into structured message timelines.",
    },
    {
      id: "prefilter",
      label: "Prefilter",
      sublabel: "Signal Extraction",
      detail:
        "Filters casual chatter before model inference to cut noise and latency.",
    },
    {
      id: "extractor",
      label: "Deadline Extractor",
      sublabel: "Date Resolver",
      detail:
        "Identifies tasks and resolves relative dates into concrete deadlines, evaluated via eval/harness_test.go.",
    },
    {
      id: "ics",
      label: "Digest + .ics",
      sublabel: "Calendar Export",
      detail:
        "Outputs a readable deadline digest alongside an importable .ics calendar file.",
    },
  ],
};

export const NEXUS_NODE_DETAILS = PROJECT_NODES["nexus-ai"];

export const MUNIM_DEMO_LANG = {
  en: {
    toggle: "English",
    header: "REVIEW SCREEN · INVOICE #408 (LOCAL GEMMA 3 12B)",
    rows: [
      { item: "Refined Oil (15L Tin)", qty: "4 units", rate: "₹2,140", alert: "+₹90 price alert vs last bill" },
      { item: "Basmati Rice (25kg)", qty: "6 bags", rate: "₹1,850", alert: "Unchanged" },
    ],
    dues: "Outstanding Supplier Dues: ₹19,660 · QR Phone Sync: Active",
  },
  hi: {
    toggle: "हिंदी",
    header: "समीक्षा स्क्रीन · बिल #408 (लोकल Gemma 3 12B)",
    rows: [
      { item: "रिफाइंड तेल (15L टिन)", qty: "4 नग", rate: "₹2,140", alert: "पिछले बिल से +₹90 मूल्य अलर्ट" },
      { item: "बासमती चावल (25kg)", qty: "6 बोरी", rate: "₹1,850", alert: "समान दर" },
    ],
    dues: "बकाया सप्लायर राशि: ₹19,660 · QR फ़ोन एक्सेस: सक्रिय",
  },
} as const;

export const PROJECTS: ProjectItem[] = [
  {
    id: "nexus-ai",
    index: "01",
    name: "Nexus AI",
    badge: "Flagship · Multi-Agent Platform",
    category: "ai",
    featured: true,
    tagline:
      "Capstone multi-agent decision platform where domain-specialized agents evaluate a scenario independently and merge into one consensus report.",
    description:
      "Capstone project built with an asynchronous Python and FastAPI backend, LangGraph, LangChain, and Gemini. Multiple AI agents each evaluate a scenario from their own domain perspective, persist state in PostgreSQL and Redis, and converge at a final synthesis node that merges their views into one consensus report while the Next.js frontend updates in real time.",
    architectureSummary:
      "Next.js real-time client -> FastAPI async backend -> Parallel LangGraph domain agents (LangChain + Gemini) -> Consensus merge step -> PostgreSQL + Redis.",
    highlights: [
      "Parallel LangGraph nodes allow domain agents to evaluate a shared scenario independently",
      "Final synthesis step merges divergent agent outputs into a single structured consensus report",
      "Asynchronous FastAPI service backed by PostgreSQL persistence and Redis caching",
      "Next.js frontend streams live orchestration state and results in real time",
    ],
    stack: [
      "Python",
      "FastAPI",
      "LangGraph",
      "LangChain",
      "Gemini",
      "PostgreSQL",
      "Redis",
      "Next.js",
    ],
    githubUrl: "https://github.com/GhanshyamJha05/Nexus_AI-Capstone-",
    repoSlug: "GhanshyamJha05/Nexus_AI-Capstone-",
    cliPreview: [
      "$ uvicorn app.main:app --host 0.0.0.0 --port 8000",
      "[graph]  initializing LangGraph scenario pipeline",
      "[agent]  dispatching domain evaluators (async FastAPI)",
      "[cache]  redis state checkpoint stored | postgres row committed",
      "[merge]  consensus report synthesized -> streaming to Next.js UI",
    ],
  },
  {
    id: "sentinel",
    index: "02",
    name: "Sentinel",
    badge: "Go CLI · Security Scanner & CI Gate",
    category: "go-cli",
    tagline:
      "Go CLI scanner detecting leaked secrets via regex + Shannon entropy and vulnerable dependencies via OSV.dev, with PR-blocking CI gates.",
    description:
      "Go command-line tool that scans a codebase for leaked secrets (regex and Shannon entropy) and vulnerable dependencies using the OSV.dev API. Prints tables or JSON, includes 10 Go test files plus Dockerfile and GitHub Actions CI, and can block a pull request in CI when findings pass a configured severity.",
    architectureSummary:
      "Repository Tree -> Secret Engine (Regex + Shannon Entropy) & Dependency Scanner (OSV.dev API) -> Table/JSON Reporter -> Severity Exit Gate.",
    highlights: [
      "Combines pattern-based regex matching with Shannon entropy scoring to catch leaked secrets",
      "Queries the OSV.dev API for known dependency vulnerabilities across manifests",
      "Outputs human-readable tables or JSON and exits non-zero to block PRs past set severity",
      "Includes Dockerfile, .golangci.yml, goreleaser config, and 10 Go test files",
    ],
    stack: [
      "Go",
      "OSV.dev API",
      "Shannon Entropy",
      "Regex",
      "Docker",
      "GitHub Actions",
    ],
    githubUrl: "https://github.com/GhanshyamJha05/Sentinel",
    repoSlug: "GhanshyamJha05/Sentinel",
    cliPreview: [
      "$ sentinel scan . --format table --fail-on high",
      "FINDING      TARGET                  DETECTOR           SEVERITY",
      "secret       deploy/.env.sample:12   shannon-entropy    HIGH",
      "osv-vuln     go.mod (dep@v1.4.2)     osv.dev-api        HIGH",
      "exit status 1 :: CI gate blocked PR (severity >= high)",
    ],
  },
  {
    id: "munim",
    index: "03",
    name: "Munim",
    badge: "Go + Local AI · Gemma 3 12B",
    category: "ai",
    tagline:
      "Local-first supplier bill ledger and price-alert app for shop owners powered by Go and Gemma 3 12B via Ollama.",
    description:
      "Go application using a local Gemma 3 12B model (through Ollama) to parse supplier bills into a ledger, featuring a mandatory human review screen before data is saved, an outstanding dues dashboard, supplier price-change alerts, phone access via QR code, and a Hindi language toggle.",
    architectureSummary:
      "Supplier Bill -> Go Backend -> Local Ollama (Gemma 3 12B) -> Review Gate -> Ledger + Dues Dashboard & Price Alerts -> QR Phone Access (EN/HI).",
    highlights: [
      "Runs Gemma 3 12B locally via Ollama so shop data stays offline",
      "Review screen lets the shop owner verify parsed fields before saving to the ledger",
      "Dashboard tracks outstanding dues and triggers alerts when suppliers change item prices",
      "Includes QR code mobile access on local network and a Hindi language toggle",
    ],
    stack: [
      "Go",
      "Gemma 3 12B",
      "Ollama",
      "Local AI",
      "QR Access",
      "Hindi Toggle",
    ],
    githubUrl: "https://github.com/GhanshyamJha05/Munim",
    repoSlug: "GhanshyamJha05/Munim",
    cliPreview: [
      "$ munim serve --model gemma3:12b",
      "[ollama] connected to local gemma3:12b runtime",
      "[bill]   parsed supplier invoice -> awaiting review screen approval",
      "[alert]  price delta detected on supplier item -> flagged on dashboard",
      "[ui]     QR phone session active | language toggle: EN / HI",
    ],
  },
  {
    id: "music-cli",
    index: "04",
    name: "Music-Cli",
    badge: "Go TUI · Bubble Tea",
    category: "go-cli",
    tagline:
      "Terminal music player in Go with Bubble Tea supporting local MP3/WAV/FLAC libraries, 12+ genre recommendations, and YouTube streaming.",
    description:
      "Terminal music player in Go built with Bubble Tea. Plays local MP3, WAV, and FLAC files with a library browser, playlists, search, volume control, and recommendations across 12+ genres. Searches and streams YouTube audio via yt-dlp and ffmpeg with 60s search timeouts, 3-minute download timeouts, up to 3 retries with exponential backoff, and automatic cache cleanup after 7 days.",
    architectureSummary:
      "Bubble Tea TUI -> Local Library (MP3/WAV/FLAC) & 12+ Genre Engine -> yt-dlp + ffmpeg (60s/3m Timeouts, 3x Exp. Backoff) -> 7-Day Cache GC.",
    highlights: [
      "Plays local MP3, WAV, and FLAC tracks with playlists, search, and volume control",
      "Recommends tracks across 12+ genres inside a keyboard-driven Bubble Tea TUI",
      "Enforces 60s search and 3m download timeouts with 3x exponential-backoff retries",
      "Deletes cached yt-dlp downloads automatically after 7 days; includes CI & release workflows",
    ],
    stack: [
      "Go",
      "Bubble Tea",
      "yt-dlp",
      "ffmpeg",
      "Exponential Backoff",
      "GitHub Actions",
    ],
    githubUrl: "https://github.com/GhanshyamJha05/music-Cli",
    repoSlug: "GhanshyamJha05/music-Cli",
    cliPreview: [
      "$ music-cli",
      "[lib]    indexed MP3/WAV/FLAC library + 12+ genre buckets",
      "[yt-dlp] search timeout=60s | download timeout=3m | max_retries=3 (exp backoff)",
      "[ffmpeg] streaming audio pipe active",
      "[gc]     cache retention policy: purge files older than 7 days",
    ],
  },
  {
    id: "devtool-cli",
    index: "05",
    name: "DevTool CLI",
    badge: "Go CLI · Developer Utilities",
    category: "go-cli",
    tagline:
      "Go command-line toolkit for file handling, data processing, and system utilities with structured error handling and logging.",
    description:
      "Go command-line toolkit consolidating file handling, data processing, and system utilities behind a modular subcommand architecture with consistent error handling, structured logging, unit tests, and GoReleaser automation.",
    architectureSummary:
      "CLI Entrypoint -> Modular Subcommands (File Handling, Data Processing, System Utilities) -> Error Handling & Logging -> Stdout.",
    highlights: [
      "Modular Go subcommands covering file handling, data processing, and system checks",
      "Consistent error propagation and structured logging across utilities",
      "Includes unit tests across file/HTTP/JSON helpers and GoReleaser workflow",
    ],
    stack: ["Go", "CLI Architecture", "Logging", "Error Handling", "GoReleaser"],
    githubUrl: "https://github.com/GhanshyamJha05/devtool-cli",
    repoSlug: "GhanshyamJha05/devtool-cli",
    cliPreview: [
      "$ devtool --help",
      "Usage: devtool [command]",
      "  file   File handling & batch utilities",
      "  data   Structured data processing",
      "  sys    System diagnostics & logging",
    ],
  },
  {
    id: "gitlite",
    index: "06",
    name: "GitLite",
    badge: "Go Systems · Audited Repo (30 Test Suites)",
    category: "go-cli",
    auditedBonus: true,
    tagline:
      "Custom Git implementation in Go featuring object store, diff algorithm, index staging, merge engine, LFS, and 30 unit/integration test files.",
    description:
      "Systems-level Go repository discovered during the workspace audit: implements core Git internals across 94 Go files with 30 test suites covering diff algorithms, commit/object storage, ignore rules, merge resolution, journaling, and LFS.",
    architectureSummary:
      "CLI Commands -> Index & Ignore Engine -> Object Store & Commit Graph -> Diff / Merge & LFS -> Journal.",
    highlights: [
      "94 Go source files with 30 test files covering diff, merge, commit, store, index, and LFS",
      "Configured with .golangci.yml and GitHub Actions CI workflow",
      "Includes detailed architecture documentation in README and DEVELOPMENT.md",
    ],
    stack: ["Go", "Systems Internals", "Diff/Merge", "Object Store", "GitHub Actions"],
    githubUrl: "https://github.com/GhanshyamJha05/GitLite",
    repoSlug: "GhanshyamJha05/GitLite",
    cliPreview: [
      "$ go test ./...",
      "ok  internal/diff",
      "ok  internal/object",
      "ok  internal/merge",
      "ok  internal/index",
    ],
  },
  {
    id: "wraith",
    index: "07",
    name: "Wraith",
    badge: "Go + Local AI · Audited Repo (12 Test Suites)",
    category: "ai",
    auditedBonus: true,
    tagline:
      "Terminal companion built for Hacktoberfest 2026 running local models via Ollama with secret redaction, input sanitization, and budget guards.",
    description:
      "Go terminal tool from the Hacktoberfest 2026 DEV challenges that hooks into shell exit codes and adds eerie commentary to shell commands using local models, backed by 12 Go test suites covering secret redaction, leak checks, sanitization, and daemon budget control.",
    architectureSummary:
      "Shell Exit Hook -> Sanitizer & Secret Redactor -> Budget Guard -> Local Ollama Runtime -> Styled Terminal Commentary.",
    highlights: [
      "34 Go files and 12 test suites including redact_test.go, leak_test.go, and budget_test.go",
      "Includes GitHub Actions CI + release workflows and SECURITY.md policy",
      "Prevents sensitive shell values from reaching local inference prompts via redaction",
    ],
    stack: ["Go", "Ollama", "Secret Redaction", "Shell Hooks", "GitHub Actions"],
    githubUrl: "https://github.com/GhanshyamJha05/Wraith",
    repoSlug: "GhanshyamJha05/Wraith",
    cliPreview: [
      "$ wraith status",
      "[hook]   shell exit-code listener active",
      "[redact] secret & token sanitization enabled",
      "[ollama] local commentary ready",
    ],
  },
  {
    id: "aalsi",
    index: "08",
    name: "Aalsi",
    badge: "Go + Local AI · Audited Repo (15 Test Suites)",
    category: "ai",
    auditedBonus: true,
    tagline:
      "Turns exported WhatsApp group chats into a structured deadline digest and .ics calendar file using prefiltering and local models.",
    description:
      "Go application built for Hacktoberfest 2026 on DEV that parses exported WhatsApp group chats, filters noise, extracts deadlines, resolves dates, and generates a digest plus importable .ics calendar file—verified across 15 Go test files including an eval harness.",
    architectureSummary:
      "WhatsApp Chat Export -> Parser & Prefilter -> Extractor & Date Resolver -> Digest + .ics Calendar Generator.",
    highlights: [
      "32 Go files and 15 test suites covering parser, prefilter, extractor, resolver, and ICS generation",
      "Includes eval/harness_test.go for repeatable extraction evaluation",
      "Generates standard .ics calendar files directly from unstructured group chat exports",
    ],
    stack: ["Go", "Local AI", "Chat Parsing", ".ics Calendar", "Eval Harness"],
    githubUrl: "https://github.com/GhanshyamJha05/Aalsi",
    repoSlug: "GhanshyamJha05/Aalsi",
    cliPreview: [
      "$ aalsi digest --input chat_export.txt --ics deadlines.ics",
      "[parse]   loaded exported WhatsApp messages",
      "[extract] resolved upcoming deadlines",
      "[ics]     wrote deadlines.ics calendar artifact",
    ],
  },
];

export const SENTINEL_DEMO_MODES = {
  table: {
    command: "$ sentinel scan ./sample-service --format table --fail-on high",
    lines: [
      "Sentinel · Scanning repository files & dependency manifests...",
      "",
      "ENGINE         LOCATION                FINDING                        SEVERITY",
      "regex+entropy  config/settings.go:18   High-entropy API key (H=4.71)  CRITICAL",
      "osv.dev-api    go.mod:9                Vulnerable dep via OSV.dev     HIGH",
      "regex          .env.example:4          Pattern match (placeholder)    LOW",
      "",
      "Result: 1 critical, 1 high, 1 low | Threshold: HIGH -> exit 1 (PR blocked)",
    ],
  },
  json: {
    command: "$ sentinel scan ./sample-service --format json --fail-on high",
    lines: [
      "{",
      '  "tool": "sentinel",',
      '  "fail_on": "high",',
      '  "blocked": true,',
      '  "findings": [',
      '    { "detector": "entropy", "file": "config/settings.go", "line": 18, "entropy": 4.71, "severity": "CRITICAL" },',
      '    { "detector": "osv.dev", "manifest": "go.mod", "line": 9, "severity": "HIGH" }',
      "  ]",
      "}",
    ],
  },
  ci: {
    command: "$ gh workflow view ci.yml --job sentinel-gate",
    lines: [
      "Step 1/3  Checkout pull request .................. ok",
      "Step 2/3  sentinel scan --fail-on high ........... exit 1",
      "Gate      Blocked PR merge: findings exceed configured severity.",
    ],
  },
} as const;

export const EXPERIENCE = [
  {
    role: "Backend Developer and QA Tester",
    company: "MyUnione",
    mode: "Remote",
    period: "Jan 2026 – Mar 2026",
    impact: "20%+",
    impactLabel: "API Response Time Reduction",
    bullets: [
      "Built and maintained backend APIs and microservices on a production platform, and wrote unit and integration tests for them.",
      "Cut API response times by over 20% by fixing slow database queries, refactoring code, and adding caching.",
      "Ran end-to-end, unit, and integration tests, logged defects, and worked with developers to fix the critical ones.",
      "Reviewed teammates' code and helped simplify the deployment process.",
    ],
  },
] as const;

export const OPEN_SOURCE_AND_HACKATHONS = [
  {
    index: "01",
    title: "Hacktoberfest 2026 (DEV Challenges)",
    period: "Oct 2026",
    category: "Local Open-Weight AI",
    highlight: "All 6 Hacktoberfest 2026 badges earned · 5 weekly challenges",
    details:
      "Built one project for each of the five weekly challenges running local open-weight models (Gemma): an event FAQ bot in Go with Telegram; Touch Grass Quest (daily outdoor photo task checked by a vision model); Munim (bill and price-alert tool); Aalsi (exported WhatsApp group chats into a deadline digest and calendar file); and Wraith (terminal tool adding eerie commentary to shell commands).",
    tags: ["Go", "Gemma / Ollama", "Telegram", "Vision Model", "DEV"],
  },
  {
    index: "02",
    title: "Hacktoberfest 2025 & GitHub Milestones",
    period: "2025",
    category: "Open Source",
    highlight: "6 merged PRs · 56 public repos · 82 stars",
    details:
      "6 merged pull requests in other people's repositories covering bug fixes, documentation, and small features. GitHub profile shows Pull Shark (x2), YOLO, and Quickdraw badges across 56 public repositories and 82 stars in total.",
    tags: ["6 Merged PRs", "Pull Shark x2", "YOLO", "Quickdraw"],
  },
  {
    index: "03",
    title: "Ideathon 1.0, LIET — MindMate",
    period: "Dec 2025",
    category: "Hackathon",
    highlight: "Backend & API Endpoints",
    details:
      "Built the backend and API endpoints for MindMate, a mental wellness app (user sessions and personalized content), within the competition time limit.",
    tags: ["Backend APIs", "User Sessions", "MindMate"],
  },
  {
    index: "04",
    title: "CMR Hackathon 2.0 — Smart-School Wallet",
    period: "Jan 2025 – Feb 2025",
    category: "Hackathon",
    highlight: "FastAPI Services & Schema Design",
    details:
      "Designed the FastAPI services and database schema for Smart-School Wallet, a payment and health-monitoring app, and agreed the API contracts with the frontend team.",
    tags: ["FastAPI", "Database Schema", "API Contracts"],
  },
  {
    index: "05",
    title: "AI Agent Challenges (Murf AI & Kaggle)",
    period: "2025",
    category: "Agent Engineering",
    highlight: "Murf AI 10-Day & Kaggle 5-Day · Google ADK",
    details:
      "Finished the Murf AI 10-Day and Kaggle 5-Day challenges, building agents with Google ADK.",
    tags: ["Google ADK", "Voice Agents", "Kaggle"],
  },
] as const;

export const EDUCATION = {
  degree: "B.Tech, Computer Science and Engineering",
  institution: "Kanpur Institute of Technology, Kanpur, UP",
  period: "2023 – 2027",
  cgpa: "8.15 (till 6th semester)",
  coursework: [
    "Data Structures and Algorithms",
    "Backend Development",
    "AI/ML Fundamentals",
    "Server Architecture",
  ],
  languages: [
    { name: "English", level: "Professional" },
    { name: "Hindi", level: "Native" },
  ],
} as const;

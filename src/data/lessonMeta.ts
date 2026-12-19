export type AppLayer = 'screen' | 'server' | 'file' | 'api' | 'shell';

export type StepAction = 'create' | 'edit' | 'run' | 'example';

export interface LessonVisualMeta {
  layers: AppLayer[];
  statusLabel:
    | 'Already in app'
    | 'Edit existing'
    | 'Add new file'
    | 'Install & use'
    | 'Prerequisite'
    | 'Full app'
    | 'Launch guide';
  shortRole: string;
  startPoint: string;
  flow: [string, string, string];
  stepActions: StepAction[];
}

export interface QuickFinderItem {
  need: string;
  detail: string;
  lessonIds: string[];
}

export const LAYER_DEFS: Array<{ id: AppLayer; label: string; sub: string }> = [
  { id: 'screen', label: 'Screen', sub: 'src/' },
  { id: 'server', label: 'Server', sub: 'server/' },
  { id: 'file', label: 'File', sub: 'data/' },
  { id: 'api', label: 'API', sub: 'Internet' },
  { id: 'shell', label: 'Shell', sub: 'src-tauri/' },
];

export const DOCS_QUICK_FINDER: QuickFinderItem[] = [
  {
    need: 'Brand new to HTML, CSS, JavaScript, or the terminal',
    detail: 'Learn the exact basics assumed by the chapters before diving into the stack.',
    lessonIds: ['prereq-html', 'prereq-css', 'prereq-js', 'prereq-terminal'],
  },
  {
    need: 'Understand async code, HTTP, SQL, or reading files',
    detail: 'Short refreshers used by Browser APIs, Express 5, SQLite, and .env.',
    lessonIds: ['prereq-async', 'prereq-http', 'prereq-sql', 'prereq-node-fs'],
  },
  {
    need: 'Build screens, buttons, and forms',
    detail: 'How the visual interface is structured and updates when data changes.',
    lessonIds: ['react-19', 'typescript-6'],
  },
  {
    need: 'Style the layout, icons, and fonts',
    detail: 'Dark minimal layout utilities, crisp SVG icons, and clean typography.',
    lessonIds: ['tailwind-v4', 'lucide-react', 'google-fonts'],
  },
  {
    need: 'Save settings, copy text, or export files',
    detail: 'Free features built into every browser—no extra packages needed.',
    lessonIds: ['browser-apis'],
  },
  {
    need: 'Run a backend API and hide secret keys',
    detail: 'Keep tokens off the browser and serve clean /api routes with live reload.',
    lessonIds: ['express-5', 'tsx', 'custom-env-loader'],
  },
  {
    need: 'Store saved data or secure logins locally',
    detail: 'A single-file database on disk plus safe IDs and password hashing.',
    lessonIds: ['node-sqlite', 'node-crypto'],
  },
  {
    need: 'Pull live movie details and poster images',
    detail: 'Proxy TMDB search through Express and load right-sized poster artwork.',
    lessonIds: ['tmdb-api', 'tmdb-image-cdn'],
  },
  {
    need: 'Package the app for macOS, Windows, or Linux',
    detail: 'Manage packages fast, open a native window, and call safe Rust code.',
    lessonIds: ['bun', 'tauri-v2', 'rust-2024'],
  },
  {
    need: 'Wire everything into one working app',
    detail: 'Complete copy-paste server/index.ts, App.tsx, end-to-end tests, and Tauri CSP.',
    lessonIds: ['build-backend', 'build-frontend', 'build-verify', 'build-desktop'],
  },
  {
    need: 'Fix an error, save with Git, or ship publicly',
    detail: 'Decode crashes, protect .env in Git, and deploy web or desktop builds.',
    lessonIds: ['ship-debugging', 'ship-git', 'ship-production'],
  },
];

export const LESSON_META: Record<string, LessonVisualMeta> = {
  'prereq-html': {
    layers: ['screen'],
    statusLabel: 'Prerequisite',
    shortRole: 'Teaches the basic page shell (<head> & <body>) and core tags like div, button, input, and form.',
    startPoint:
      'No files to create yet—just read through these three examples so index.html and React JSX feel familiar.',
    flow: ['Set up <head> metadata', 'Put visible tags in <body>', 'Connect labels & inputs'],
    stepActions: ['example', 'example', 'example'],
  },
  'prereq-css': {
    layers: ['screen'],
    statusLabel: 'Prerequisite',
    shortRole: 'Covers padding, margin, flexbox, and grid—the rules Tailwind CSS v4 turns into short classes.',
    startPoint:
      'No files to create yet—learn the four layout rules below and Chapter 04 (Tailwind CSS v4) will read like plain English.',
    flow: ['Space with padding/margin', 'Align rows with flexbox', 'Build columns with grid'],
    stepActions: ['example', 'example', 'example'],
  },
  'prereq-js': {
    layers: ['screen', 'server'],
    statusLabel: 'Prerequisite',
    shortRole: 'Teaches const, arrow functions, .map()/.filter(), spread copies, and destructuring used everywhere.',
    startPoint:
      'No files to create yet—these three JS patterns make up almost every component in React and route in Express.',
    flow: ['Write const & arrow functions', 'Transform arrays immutably', 'Unpack fields with destructuring'],
    stepActions: ['example', 'example', 'example'],
  },
  'prereq-async': {
    layers: ['screen', 'server', 'api'],
    statusLabel: 'Prerequisite',
    shortRole: 'Explains Promises, async/await, try/catch, and checking response.ok before reading JSON.',
    startPoint:
      'No files to create yet—read this before Chapter 07 (Browser APIs), Chapter 08 (Express 5), or Chapter 13 (TMDB API).',
    flow: ['Start an async request', 'await finishes without freezing', 'Check res.ok & catch errors'],
    stepActions: ['example', 'example'],
  },
  'prereq-terminal': {
    layers: ['shell'],
    statusLabel: 'Prerequisite',
    shortRole: 'Shows how to move between folders, stop servers with Ctrl+C, and verify Node.js v22.5+, Bun, and Rust.',
    startPoint:
      'Open Terminal (macOS/Linux) or PowerShell (Windows) and practice Steps 1–2 so you can run every command in the guide.',
    flow: ['cd into your app/ folder', 'Verify tool versions', 'Ctrl+C stops a server'],
    stepActions: ['run', 'run', 'run'],
  },
  'prereq-http': {
    layers: ['screen', 'server', 'api'],
    statusLabel: 'Prerequisite',
    shortRole: 'Explains GET, POST, and DELETE requests plus what status codes 200, 201, 400, 401, 404, and 500 mean.',
    startPoint:
      'No files to create yet—read this quick cheat sheet before writing Express routes in Chapter 08.',
    flow: ['Browser sends method + URL', 'Server validates & acts', 'Returns status code + JSON'],
    stepActions: ['example', 'example'],
  },
  'prereq-sql': {
    layers: ['file'],
    statusLabel: 'Prerequisite',
    shortRole: 'Covers CREATE TABLE, INSERT, SELECT, UPDATE, DELETE, and safe ? placeholders for SQLite.',
    startPoint:
      'No files to create yet—read this before creating server/db.ts in Chapter 10 (SQLite with node:sqlite).',
    flow: ['Create table schema once', 'Insert or query with ?', 'Always add WHERE to edits'],
    stepActions: ['example', 'example'],
  },
  'prereq-node-fs': {
    layers: ['server', 'file'],
    statusLabel: 'Prerequisite',
    shortRole: 'Shows how Node.js builds cross-platform paths, creates folders, and reads text files safely.',
    startPoint:
      'No files to create yet—these built-in node:fs and node:path helpers power both SQLite (Chapter 10) and .env loading (Chapter 12).',
    flow: ['Build path with node:path', 'Check existsSync before reading', 'Read text using "utf8"'],
    stepActions: ['example', 'example'],
  },
  'react-19': {
    layers: ['screen'],
    statusLabel: 'Already in app',
    shortRole: 'Builds the interactive screen out of reusable pieces that auto-update when data changes.',
    startPoint:
      'Open src/App.tsx to see React already running. The 3 snippets below are learning examples—not files you must create. (Tailwind classes start working in Chapter 04.)',
    flow: ['Data (state) changes', 'Component function re-runs', 'Only changed UI updates'],
    stepActions: ['example', 'example', 'example'],
  },
  'typescript-6': {
    layers: ['screen', 'server'],
    statusLabel: 'Edit existing',
    shortRole: 'Adds labels (types) to your data so your editor catches typos before the app ever runs.',
    startPoint:
      'Your app already has tsconfig.json from Start Here. Create src/types.ts when you want shared data shapes, and compare your tsconfig against Step 2.',
    flow: ['Define data shape', 'Editor checks typos live', 'Catches bugs before running'],
    stepActions: ['create', 'edit', 'example'],
  },
  'vite-8': {
    layers: ['screen'],
    statusLabel: 'Edit existing',
    shortRole: 'Translates your code for browsers, refreshes instantly while coding, and forwards /api calls.',
    startPoint:
      'Already generated by Start Here. You already added the /api proxy to vite.config.ts—skim this page to understand how Vite connects to Express and builds dist/.',
    flow: ['Browser loads :1420', '/api forwards to :3001', 'Build outputs dist/'],
    stepActions: ['edit', 'example', 'edit'],
  },
  'tailwind-v4': {
    layers: ['screen'],
    statusLabel: 'Edit existing',
    shortRole: 'Styles your UI with short utility classes right inside your code—no separate config file.',
    startPoint:
      'Packages are already installed from Start Here. First add tailwindcss() to plugins in vite.config.ts, then put @import "tailwindcss"; in src/App.css (or create src/index.css and import it in src/main.tsx).',
    flow: ['Add @import "tailwindcss"', 'Write utility classes in JSX', 'Vite compiles only used CSS'],
    stepActions: ['edit', 'example', 'example'],
  },
  'lucide-react': {
    layers: ['screen'],
    statusLabel: 'Install & use',
    shortRole: 'Provides crisp, lightweight SVG icons (search, copy, check, close) imported as components.',
    startPoint:
      'lucide-react is already installed from Start Here. Import any icon directly into src/App.tsx or your own components—no extra config file needed.',
    flow: ['Import icon by name', 'Render as JSX component', 'Bundle keeps only used icons'],
    stepActions: ['example', 'example'],
  },
  'google-fonts': {
    layers: ['screen'],
    statusLabel: 'Edit existing',
    shortRole: 'Loads clean web fonts for readable text and code with a couple of lines in index.html.',
    startPoint:
      'Open index.html (Step 1) to add the Google Fonts links, then add the font tokens (Step 2) to the CSS file imported by src/main.tsx (src/App.css or src/index.css).',
    flow: ['Add <link> in index.html', 'Set font vars in index.css', 'Applies across whole UI'],
    stepActions: ['edit', 'edit'],
  },
  'browser-apis': {
    layers: ['screen'],
    statusLabel: 'Add new file',
    shortRole: 'Free tools built into every browser for requests, local saving, clipboard copy, fullscreen, and downloads.',
    startPoint:
      'Nothing to install—these are built into Chrome, Safari, Edge, and Tauri’s webview. Create helper files inside src/lib/ only for the features your app actually needs.',
    flow: ['User clicks or types', 'Call built-in browser API', 'Save, copy, fullscreen, or export'],
    stepActions: ['create', 'create', 'create', 'create'],
  },
  'express-5': {
    layers: ['server'],
    statusLabel: 'Edit existing',
    shortRole: 'Your backend web server—handles /api requests, checks input, and keeps secrets safe.',
    startPoint:
      'Start Here already created a tiny server/index.ts with /api/health. Expand that file with Step 1, then add server/static.ts or route files as your app grows.',
    flow: ['React calls /api/...', 'Express validates request', 'Returns JSON response'],
    stepActions: ['edit', 'create', 'create'],
  },
  tsx: {
    layers: ['server'],
    statusLabel: 'Edit existing',
    shortRole: 'Runs TypeScript server files directly and restarts your backend automatically on save.',
    startPoint:
      'tsx is already installed from Start Here. Add the "dev:server" script to package.json so you can type "bun run dev:server" instead of the long bunx command.',
    flow: ['Save a file in server/', 'tsx reloads Node instantly', 'Run tsc separately for types'],
    stepActions: ['edit', 'run'],
  },
  'node-sqlite': {
    layers: ['server', 'file'],
    statusLabel: 'Add new file',
    shortRole: 'A complete database stored in one local file (data/app.db), built straight into Node.js.',
    startPoint:
      'Nothing to install—SQLite is built into Node.js v22.5+. Create server/db.ts and import its helper functions inside your Express routes; data/app.db creates itself.',
    flow: ['Route calls db helper', 'Prepared SQL runs safely', 'Row saved in data/app.db'],
    stepActions: ['create', 'edit', 'edit'],
  },
  'node-crypto': {
    layers: ['server'],
    statusLabel: 'Add new file',
    shortRole: 'Built-in Node.js security tools for random IDs, salted password hashing, and checksums.',
    startPoint:
      'Nothing to install—built into Node.js. Create server/crypto.ts only when you need random IDs, password hashing, or file checksums.',
    flow: ['Pass text or empty call', 'Node runs native crypto', 'Returns safe ID, hash, or key'],
    stepActions: ['create', 'edit', 'edit'],
  },
  'custom-env-loader': {
    layers: ['server', 'file'],
    statusLabel: 'Add new file',
    shortRole: 'A small 25-line helper that loads private keys from a local .env file into your server.',
    startPoint:
      'Create .env (private keys, never commit) and .env.example (blank template), then create server/env.ts and call loadEnv() at the very top of server/index.ts.',
    flow: ['Read lines from .env', 'Skip comments & blanks', 'Load into process.env'],
    stepActions: ['create', 'create'],
  },
  'tmdb-api': {
    layers: ['screen', 'server', 'api'],
    statusLabel: 'Add new file',
    shortRole: 'External movie database your server calls to fetch titles, release years, ratings, and plots.',
    startPoint:
      'Requires Chapter 12 (.env loader) and a free TMDB Read Access Token in .env. Put the API call in server/routes/tmdb.ts so your secret key never touches the browser.',
    flow: ['Screen sends search text', 'Express adds Bearer token', 'TMDB JSON returns clean list'],
    stepActions: ['create', 'create'],
  },
  'tmdb-image-cdn': {
    layers: ['screen', 'api'],
    statusLabel: 'Add new file',
    shortRole: 'Turns a short image path from TMDB into a fast, exact-sized poster or backdrop URL.',
    startPoint:
      'No secret key needed for poster URLs. Create src/lib/tmdbImage.ts to build sized image URLs and src/components/MoviePoster.tsx to handle missing posters cleanly.',
    flow: ['Receive poster_path string', 'Pick size (w342 / w780)', 'CDN serves image or fallback'],
    stepActions: ['create', 'create'],
  },
  bun: {
    layers: ['shell'],
    statusLabel: 'Already in app',
    shortRole: 'Fast package manager and script runner—installs libraries and runs project commands.',
    startPoint:
      'You already ran bun create tauri-app in Start Here—skip Step 1 below. Keep this page handy as a quick reference for daily bun run and bunx commands.',
    flow: ['bun add saves package', 'bun run executes script', 'bunx runs one-off tool'],
    stepActions: ['example', 'run'],
  },
  'tauri-v2': {
    layers: ['screen', 'shell'],
    statusLabel: 'Already in app',
    shortRole: 'Wraps your web app inside a tiny native desktop window using your OS’s built-in web viewer.',
    startPoint:
      'Start Here already generated src-tauri/ for you—skip Step 1 (don’t re-run tauri init). Use Steps 2–4 to customize window size, build installers, or connect Express.',
    flow: ['Vite serves UI / dist/', 'Tauri opens native window', 'Capabilities limit OS access'],
    stepActions: ['example', 'edit', 'run', 'create'],
  },
  'rust-2024': {
    layers: ['screen', 'shell'],
    statusLabel: 'Edit existing',
    shortRole: 'Powers Tauri’s native window and runs fast, safe OS-level code that browsers can’t access.',
    startPoint:
      'Start Here already created src-tauri/Cargo.toml and src-tauri/src/main.rs. Only touch these when you want native OS code (like reading files or system info) from React.',
    flow: ['React calls invoke("...")', 'Rust command runs natively', 'Typed result returns to UI'],
    stepActions: ['edit', 'edit', 'create', 'edit'],
  },
  'build-backend': {
    layers: ['server', 'file', 'api'],
    statusLabel: 'Full app',
    shortRole: 'Connects .env, SQLite, and TMDB into one complete Express 5 server with full CRUD routes.',
    startPoint:
      'Append the update helper to server/db.ts, then replace server/index.ts with the complete wired server below.',
    flow: ['Load .env & DB first', 'Handle CRUD & TMDB routes', 'Catch errors as JSON'],
    stepActions: ['edit', 'edit', 'edit'],
  },
  'build-frontend': {
    layers: ['screen'],
    statusLabel: 'Full app',
    shortRole: 'Complete React 19 UI wired to search, save, status edits, notes, delete, export, and errors.',
    startPoint:
      'Add WatchlistItem to src/types.ts, then replace src/App.tsx with the complete connected interface below.',
    flow: ['Search debounces to /api', 'CRUD updates SQLite', 'UI reloads with error safety'],
    stepActions: ['edit', 'edit'],
  },
  'build-verify': {
    layers: ['screen', 'server', 'file', 'api'],
    statusLabel: 'Full app',
    shortRole: 'Smoke-tests Express with curl and verifies saving, editing, and persistence across restarts.',
    startPoint:
      'Keep Express running in Tab 1 and Vite in Tab 2, then run the 3 curl checks and 6-point checklist.',
    flow: ['Test /api with curl', 'Exercise every UI action', 'Restart to confirm persistence'],
    stepActions: ['run', 'run', 'example'],
  },
  'build-desktop': {
    layers: ['screen', 'shell'],
    statusLabel: 'Full app',
    shortRole: 'Tightens Tauri’s CSP allowlist, adds a guarded Rust badge, and boots the full desktop window.',
    startPoint:
      'Update security.csp in src-tauri/tauri.conf.json, add CollectionBadge.tsx, and run bun run tauri dev.',
    flow: ['Allow TMDB & fonts in CSP', 'Guard Rust invoke() safely', 'Launch native desktop app'],
    stepActions: ['edit', 'create', 'run'],
  },
  'ship-debugging': {
    layers: ['screen', 'server', 'file', 'api', 'shell'],
    statusLabel: 'Launch guide',
    shortRole: 'Shows where errors live and decodes the 8 most common crashes in plain English.',
    startPoint:
      'Open this page whenever something turns red—check Browser DevTools, Terminal Tab 1, and bun run typecheck.',
    flow: ['Pick the failing layer', 'Read the first app line', 'Fix one thing & re-test'],
    stepActions: ['example', 'example', 'example'],
  },
  'ship-git': {
    layers: ['shell'],
    statusLabel: 'Launch guide',
    shortRole: 'Sets up a safe .gitignore (hiding .env & data/*.db) and teaches daily Git save checkpoints.',
    startPoint:
      'Create .gitignore in app/ before running git init so secrets and build files are never uploaded to GitHub.',
    flow: ['Ignore secrets & artifacts', 'Check git status first', 'Commit working checkpoints'],
    stepActions: ['create', 'run', 'run'],
  },
  'ship-production': {
    layers: ['screen', 'server', 'file', 'shell'],
    statusLabel: 'Launch guide',
    shortRole: 'Explains web deployment vs. Tauri desktop installers, env vars, SQLite disks, and pre-launch checks.',
    startPoint:
      'Choose Path A (single Express web server) or Path B (Tauri installer + hosted API / sidecar / Rust).',
    flow: ['Typecheck & build dist/', 'Pick backend hosting path', 'Run pre-launch checklist'],
    stepActions: ['run', 'example', 'run'],
  },
};

export const SECTION_LAYER_HINT: Record<string, string> = {
  prerequisites: 'Basics',
  frontend: 'Screen',
  backend: 'Server & File',
  services: 'API',
  desktop: 'Shell',
  build: 'End-to-End',
  ship: 'Launch',
};

export const SECTION_BEGINNER_NOTE: Record<string, string> = {
  prerequisites: 'Start here if you are new to coding or want a fast refresher. These 8 short guides teach every concept assumed by the chapters below.',
  frontend: 'Everything the user sees and clicks. Runs inside the browser (or Tauri’s desktop window) and lives in src/.',
  backend: 'The behind-the-scenes engine running in Node.js. Keeps secrets hidden, handles requests, and saves data in data/.',
  services: 'Outside websites your app pulls live data and images from so you don’t have to type everything yourself.',
  desktop: 'The tools that install your packages and turn the finished web app into a real downloadable desktop app.',
  build: 'Put everything together into one complete, working Movie Watchlist app—every import, route, state hook, and check wired end-to-end.',
  ship: 'The real-world skills you need once the code works: decoding errors, saving safely with Git, and shipping to users.',
};

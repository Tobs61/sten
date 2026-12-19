import { useState } from 'react';
import { ArrowDown, ArrowRight, Check } from 'lucide-react';
import { CodeBlock } from './CodeBlock';

interface QuickstartProps {
  doneSteps: string[];
  onToggleStep: (stepId: string) => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenDocs: () => void;
}

const FOLDER_MAP: Array<{ path: string; note: string; indent?: number }> = [
  { path: 'app/', note: 'Your project root folder' },
  { path: 'package.json', note: 'Lists installed packages and terminal scripts (managed by Bun)', indent: 1 },
  { path: 'tsconfig.json', note: 'TypeScript 6 rules for checking types', indent: 1 },
  { path: 'vite.config.ts', note: 'Vite 8 settings and /api proxy (1420 -> 3001)', indent: 1 },
  { path: 'index.html', note: 'Page shell loading Google Fonts and src/main.tsx', indent: 1 },
  { path: '.env', note: 'Private secret keys (never commit or share)', indent: 1 },
  { path: 'src/', note: 'Screen — React 19 UI, Tailwind CSS v4, Lucide icons', indent: 1 },
  { path: 'main.tsx', note: 'Mounts <App /> into index.html', indent: 2 },
  { path: 'index.css', note: 'Tailwind v4 import and theme font tokens', indent: 2 },
  { path: 'App.tsx', note: 'Your screens and interactive components', indent: 2 },
  { path: 'server/', note: 'Server — Node.js + Express 5 (run with tsx)', indent: 1 },
  { path: 'env.ts', note: 'Reads key=value lines from .env', indent: 2 },
  { path: 'db.ts', note: 'Opens SQLite using built-in node:sqlite', indent: 2 },
  { path: 'crypto.ts', note: 'Safe IDs and hashing with node:crypto', indent: 2 },
  { path: 'index.ts', note: 'Express 5 routes and TMDB API proxy', indent: 2 },
  { path: 'data/', note: 'File — created automatically for your SQLite .db file', indent: 1 },
  { path: 'src-tauri/', note: 'Desktop shell — Tauri v2 window + Rust (edition 2024)', indent: 1 },
  { path: 'Cargo.toml', note: 'Rust dependencies and edition = "2024"', indent: 2 },
  { path: 'tauri.conf.json', note: 'Window title, size, and Vite dist/ path', indent: 2 },
  { path: 'src/main.rs', note: 'Starts the desktop window and Rust commands', indent: 2 },
];

const TROUBLESHOOTING = [
  {
    issue: 'Command not found after installing Bun or Rust',
    fix: 'Close your Terminal window completely and open a fresh one so it reloads your PATH.',
  },
  {
    issue: 'Cannot find module "node:sqlite"',
    fix: 'Run "node -v". If your version is below v22.5, install the latest LTS from nodejs.org.',
  },
  {
    issue: 'Port 1420 or 3001 is already in use',
    fix: 'Another copy of your app is still running. Close that Terminal tab or press Ctrl+C inside it.',
  },
  {
    issue: 'Tauri fails to compile on first run',
    fix: 'Install OS build tools once: Xcode CLI on macOS ("xcode-select --install"), C++ Build Tools + WebView2 on Windows, or libwebkit2gtk-4.1-dev on Linux.',
  },
];

export function Quickstart({
  doneSteps,
  onToggleStep,
  onOpenLesson,
  onOpenDocs,
}: QuickstartProps) {
  const [os, setOs] = useState<'unix' | 'windows'>('unix');

  const isSetupDone = (id: string) => doneSteps.includes(id);

  const chipBtn = (lessonId: string, label: string) => (
    <button
      key={lessonId}
      type="button"
      onClick={() => onOpenLesson(lessonId)}
      className="rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-xs text-zinc-300 cursor-pointer transition-colors hover:border-zinc-500 hover:text-white"
    >
      {label}
    </button>
  );

  return (
    <div className="mx-auto max-w-3xl px-6 py-12 lg:py-16">
      {/* Intro */}
      <header className="border-b border-zinc-800/80 pb-10">
        <p className="font-mono text-xs text-zinc-500">
          Start Here · Architecture &amp; Local Setup
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
          How the app works, and how to start it on your computer.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-400">
          Before writing features, get the big picture straight and spin up a clean project folder on your own machine. Once it runs, open <span className="text-zinc-200">Docs</span> to learn each technology one by one.
        </p>
      </header>

      <div className="divide-y divide-zinc-800/80">
        {/* 01. Big Picture: Screen / Server / File / API */}
        <section className="py-12">
          <p className="font-mono text-xs text-zinc-500">01 · Big Picture</p>
          <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-zinc-50">
            How the whole app works together
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
            Your project is split into clear roles so secret tokens stay safe and saved data survives restarts. Click any technology below to open its guide.
          </p>

          {/* Visual Architecture Map */}
          <div className="mt-6 rounded-xl border border-zinc-800 bg-[#0d0d10] p-4 sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-zinc-500">
                Desktop Shell · wraps your built Screen
              </span>
              <div className="flex flex-wrap gap-1.5">
                {chipBtn('tauri-v2', 'Tauri v2')}
                {chipBtn('rust-2024', 'Rust 2024')}
                {chipBtn('bun', 'Bun')}
              </div>
            </div>

            {/* Screen Box */}
            <div className="rounded-lg border border-zinc-700/80 bg-zinc-950 p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-zinc-100">
                  Screen (Frontend)
                </span>
                <span className="font-mono text-[11px] text-zinc-500">
                  localhost:1420 · src/
                </span>
              </div>
              <p className="mt-1 text-xs text-zinc-400">
                What users see and click. Never holds secret API tokens or touches database files directly.
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {chipBtn('react-19', 'React 19')}
                {chipBtn('typescript-6', 'TypeScript 6')}
                {chipBtn('vite-8', 'Vite 8')}
                {chipBtn('tailwind-v4', 'Tailwind v4')}
                {chipBtn('lucide-react', 'Lucide React')}
                {chipBtn('google-fonts', 'Google Fonts')}
                {chipBtn('browser-apis', 'Browser APIs')}
              </div>
            </div>

            {/* Connector: Screen -> Server */}
            <div className="flex items-center justify-center gap-2 py-2.5 font-mono text-[11px] text-zinc-500">
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>fetch(&quot;/api/...&quot;) · Vite proxy forwards 1420 → 3001</span>
            </div>

            {/* Server Box */}
            <div className="rounded-lg border border-zinc-700/80 bg-zinc-950 p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-zinc-100">
                  Server (Backend)
                </span>
                <span className="font-mono text-[11px] text-zinc-500">
                  localhost:3001 · server/
                </span>
              </div>
              <p className="mt-1 text-xs text-zinc-400">
                Checks requests, reads your hidden <span className="font-mono text-zinc-300">.env</span> file, protects data, and talks to your database and outside APIs.
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {chipBtn('express-5', 'Express 5')}
                {chipBtn('tsx', 'tsx')}
                {chipBtn('custom-env-loader', '.env loader')}
                {chipBtn('node-crypto', 'node:crypto')}
              </div>
            </div>

            {/* Connector: Server -> File & API */}
            <div className="grid grid-cols-2 gap-3 py-2.5">
              <div className="flex items-center justify-center gap-1.5 font-mono text-[11px] text-zinc-500">
                <ArrowDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>SQL queries</span>
              </div>
              <div className="flex items-center justify-center gap-1.5 font-mono text-[11px] text-zinc-500">
                <ArrowDown className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>HTTPS + Bearer token</span>
              </div>
            </div>

            {/* File & API Split */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-semibold text-zinc-100">
                    File (Database)
                  </span>
                  <span className="font-mono text-[11px] text-zinc-500">data/</span>
                </div>
                <p className="mt-1 text-xs text-zinc-400">
                  One local database file so saved records stay permanent offline.
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {chipBtn('node-sqlite', 'SQLite (node:sqlite)')}
                </div>
              </div>

              <div className="rounded-lg border border-zinc-800 bg-zinc-950 p-4">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-semibold text-zinc-100">
                    API (External Services)
                  </span>
                  <span className="font-mono text-[11px] text-zinc-500">Internet</span>
                </div>
                <p className="mt-1 text-xs text-zinc-400">
                  Live movie metadata via Express and fast poster images from CDN.
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {chipBtn('tmdb-api', 'TMDB API')}
                  {chipBtn('tmdb-image-cdn', 'TMDB Image CDN')}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02. Project Folder Map */}
        <section className="py-12">
          <p className="font-mono text-xs text-zinc-500">02 · Project Map</p>
          <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-zinc-50">
            What your folder will look like
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
            You don’t need to create every file right now—this is simply the map you’ll grow into as you work through the Docs.
          </p>

          <dl className="mt-6 divide-y divide-zinc-800/70 rounded-lg border border-zinc-800 bg-[#0d0d10]">
            {FOLDER_MAP.map((entry) => (
              <div
                key={`${entry.indent ?? 0}-${entry.path}`}
                className="grid grid-cols-1 gap-1 px-4 py-2.5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
              >
                <dt
                  className="font-mono text-xs text-zinc-100 sm:col-span-5"
                  style={{ paddingLeft: `${(entry.indent ?? 0) * 16}px` }}
                >
                  {entry.path}
                </dt>
                <dd className="text-xs text-zinc-400 sm:col-span-7">{entry.note}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 03. Install Tools on Your Machine */}
        <section className="py-12">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-zinc-500">03 · Prerequisites</p>
              <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-zinc-50">
                Install the 4 free tools on your computer
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onToggleStep('install')}
              className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                isSetupDone('install')
                  ? 'border-zinc-100 bg-zinc-100 text-zinc-950'
                  : 'border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-zinc-100'
              }`}
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isSetupDone('install') ? 'Done' : 'Mark done'}</span>
            </button>
          </div>

          <ul className="mt-4 space-y-2 text-sm text-zinc-300">
            <li>1. <span className="font-medium text-zinc-100">VS Code</span> — free code editor from code.visualstudio.com</li>
            <li>2. <span className="font-medium text-zinc-100">Node.js v22.5+</span> — latest LTS from nodejs.org (includes SQLite &amp; crypto)</li>
            <li>3. <span className="font-medium text-zinc-100">Bun</span> — fast package installer &amp; script runner (bun.sh)</li>
            <li>4. <span className="font-medium text-zinc-100">Rust</span> — builds the Tauri v2 desktop shell (rustup.rs)</li>
          </ul>

          <div className="mt-5 inline-flex gap-0.5 rounded-md border border-zinc-800 bg-zinc-950 p-0.5">
            {(
              [
                { id: 'unix', label: 'macOS / Linux' },
                { id: 'windows', label: 'Windows (PowerShell)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setOs(tab.id)}
                className={`rounded px-3 py-1 text-xs font-medium cursor-pointer transition-colors ${
                  os === tab.id
                    ? 'bg-zinc-800 text-zinc-100'
                    : 'text-zinc-500 hover:text-zinc-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {os === 'unix' ? (
            <CodeBlock
              block={{
                filename: 'Terminal',
                language: 'bash',
                code: `# Install Bun
curl -fsSL https://bun.sh/install | bash

# Install Rust (press Enter to accept defaults)
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh

# Reopen Terminal, then confirm all three print a version number:
node -v
bun -v
rustc --version`,
                explanation:
                  'Run these once on your computer. Reopen Terminal afterward so the new commands are recognized.',
              }}
            />
          ) : (
            <CodeBlock
              block={{
                filename: 'PowerShell',
                language: 'powershell',
                code: `# Install Bun
powershell -c "irm bun.sh/install.ps1 | iex"

# Download & run the Rust installer from https://rustup.rs
# (Also install Microsoft C++ Build Tools when prompted for Tauri later.)

# Reopen PowerShell, then confirm all three print a version number:
node -v
bun -v
rustc --version`,
                explanation:
                  'After closing and reopening PowerShell, each command should print its version number cleanly.',
              }}
            />
          )}
        </section>

        {/* 04. Full-Stack + Tauri v2 Initialization */}
        <section className="py-12">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="font-mono text-xs text-zinc-500">04 · Initialize (Web + Desktop)</p>
              <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-zinc-50">
                Create the starter app &amp; open the desktop window
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onToggleStep('init')}
              className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium cursor-pointer transition-colors ${
                isSetupDone('init')
                  ? 'border-zinc-100 bg-zinc-100 text-zinc-950'
                  : 'border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-zinc-100'
              }`}
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isSetupDone('init') ? 'Done' : 'Mark done'}</span>
            </button>
          </div>

          <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
            Let the official generator create your React 19, TypeScript, Vite, and Tauri v2 files for you so you barely copy-paste anything. You’ll customize each layer inside <span className="text-zinc-200">Docs</span>.
          </p>

          <CodeBlock
            block={{
              filename: '1. Terminal — generate app & add packages',
              language: 'bash',
              code: `bun create tauri-app app
cd app
bun add express lucide-react
bun add -d tailwindcss @tailwindcss/vite tsx @types/express @types/node`,
              explanation:
                'When prompted, pick: TypeScript / JavaScript → Bun → React → TypeScript. Then open the "app" folder in VS Code.',
            }}
          />

          <CodeBlock
            block={{
              filename: '2. server/index.ts — create this 1 small file',
              language: 'ts',
              code: `import express from 'express';

const app = express();
app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.listen(3001, () => console.log('API running on :3001'));`,
              explanation:
                'Create a server/ folder and drop in this tiny Express 5 server. You’ll add routes, .env, crypto, and SQLite inside Docs.',
            }}
          />

          <CodeBlock
            block={{
              filename: '3. vite.config.ts — add 3 lines inside server: { ... }',
              language: 'ts',
              code: `proxy: {
  '/api': 'http://localhost:3001',
},`,
              explanation:
                'Keep everything Tauri generated in vite.config.ts—just add this proxy block inside the existing server object so /api reaches Express.',
            }}
          />

          <CodeBlock
            block={{
              filename: '4. Two Terminals — launch your desktop app',
              language: 'bash',
              code: `# Terminal 1 — Express 5 server
bunx tsx watch server/index.ts

# Terminal 2 — Tauri v2 desktop window (auto-starts Vite)
bun run tauri dev`,
              explanation:
                'Your native desktop window opens with React running live. Check src-tauri/Cargo.toml later when Docs switch Rust to edition = "2024".',
            }}
          />
        </section>

        {/* 05. Complete Build Path (All 17 technologies -> Desktop App) */}
        <section className="py-12">
          <p className="font-mono text-xs text-zinc-500">
            05 · Build Path (Starter → Full App)
          </p>
          <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-zinc-50">
            Follow these 4 stages to finish the full desktop app
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
            Your desktop window and Express server are ready. Follow the four stages below inside <span className="text-zinc-200">Docs</span> to wire Tailwind, Browser APIs, SQLite, secrets, TMDB, Rust commands, and production builds.
          </p>

          <div className="mt-6 space-y-3">
            {[
              {
                stage: 'Stage 01',
                title: 'Build the Frontend Interface',
                docs: [
                  { id: 'react-19', label: 'React 19' },
                  { id: 'typescript-6', label: 'TypeScript 6' },
                  { id: 'vite-8', label: 'Vite 8' },
                  { id: 'tailwind-v4', label: 'Tailwind CSS v4' },
                  { id: 'lucide-react', label: 'Lucide React' },
                  { id: 'google-fonts', label: 'Google Fonts' },
                  { id: 'browser-apis', label: 'Built-in Browser APIs' },
                ],
                goal: 'Typed, styled UI with fonts, icons, localStorage, sessionStorage, Clipboard, Fullscreen, and Blob export working in the browser.',
              },
              {
                stage: 'Stage 02',
                title: 'Add the Backend & SQLite Database',
                docs: [
                  { id: 'custom-env-loader', label: 'Custom .env loader' },
                  { id: 'node-crypto', label: 'node:crypto' },
                  { id: 'node-sqlite', label: 'SQLite (node:sqlite)' },
                  { id: 'express-5', label: 'Express 5' },
                  { id: 'tsx', label: 'tsx' },
                ],
                goal: 'Two terminals running cleanly (Express on :3001 via tsx watch, Vite proxying /api from :1420) with rows persisted inside data/*.db.',
              },
              {
                stage: 'Stage 03',
                title: 'Connect External Movie Services',
                docs: [
                  { id: 'tmdb-api', label: 'TMDB API' },
                  { id: 'tmdb-image-cdn', label: 'TMDB Image CDN' },
                ],
                goal: 'Live movie search proxied securely through Express using your .env token, displaying fast w342/w780 posters with null fallbacks.',
              },
              {
                stage: 'Stage 04',
                title: 'Wrap It as a Native Desktop App',
                docs: [
                  { id: 'bun', label: 'Bun' },
                  { id: 'tauri-v2', label: 'Tauri v2' },
                  { id: 'rust-2024', label: 'Rust (edition 2024)' },
                ],
                goal: 'Compiled dist/ UI running inside a native OS window via bunx tauri dev, calling a Rust edition 2024 command, ready for bunx tauri build.',
              },
            ].map((item) => (
              <div
                key={item.stage}
                className="rounded-lg border border-zinc-800 bg-[#0d0d10] p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-zinc-100">
                    {item.title}
                  </h3>
                  <span className="font-mono text-[11px] text-zinc-500">
                    {item.stage}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  Done when: {item.goal}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.docs.map((doc) => chipBtn(doc.id, doc.label))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 06. Troubleshooting */}
        <section className="py-12">
          <p className="font-mono text-xs text-zinc-500">06 · Reference</p>
          <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-zinc-50">
            If something breaks
          </h2>
          <dl className="mt-5 divide-y divide-zinc-800/70 rounded-lg border border-zinc-800 bg-[#0d0d10]">
            {TROUBLESHOOTING.map((item) => (
              <div key={item.issue} className="p-4">
                <dt className="text-sm font-medium text-zinc-100">{item.issue}</dt>
                <dd className="mt-1 text-xs leading-relaxed text-zinc-400">{item.fix}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      {/* Clear Handoff to Docs */}
      <section className="mt-4 flex flex-col gap-4 rounded-lg border border-zinc-800 bg-[#0d0d10] p-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-zinc-100">
            Ready to learn the stack and build the full app?
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            Open Docs to go from Prerequisites through all 17 stack chapters, wire the full Movie Watchlist app end-to-end, and debug, commit with Git, and ship it.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenDocs}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-zinc-100 px-4 py-2 text-xs font-medium text-zinc-950 whitespace-nowrap shrink-0 cursor-pointer hover:bg-white"
        >
          <span>Open Docs</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </section>
    </div>
  );
}

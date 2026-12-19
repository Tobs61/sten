import type { Lesson } from '../types/curriculum';

export const SHIP_LESSONS: Lesson[] = [
  {
    id: 'ship-debugging',
    number: 'S1',
    title: 'Reading Errors & Debugging',
    sectionId: 'ship',
    sectionLabel: 'Debug, Git & Ship',
    readTime: '7 min read',
    difficulty: 'Beginner',
    tagline: 'Stop guessing when something breaks—find the exact file, line, and root cause in under a minute.',
    plainEnglish:
      'Error messages look intimidating, but they are almost always telling you the exact problem in the first two lines. The trick is knowing which window to look in: UI and fetch errors appear in Browser DevTools; database, .env, and TMDB errors appear in the Terminal running Express.',
    whyItMatters:
      'Every real developer spends half their time reading errors. Learning where to look turns a frustrating blank screen into a 30-second fix.',
    prerequisites: ['P5: Terminal & Node.js', 'P6: HTTP & Status Codes'],
    steps: [
      {
        title: 'Check the 3 places errors hide',
        body: 'Start with the layer that failed instead of staring at random files.',
        code: {
          filename: 'where-to-look.txt',
          language: 'text',
          code: `1. Browser DevTools (F12 or Cmd+Option+I)
   -> Console tab: red React/JS crashes & failed fetch messages
   -> Network tab: click a red /api/... row to see Status & Response JSON

2. Terminal Tab 1 (Express server)
   -> Read the TOP line of the error message
   -> Look for the FIRST file path inside YOUR app/ folder (ignore node_modules/)

3. TypeScript check (bun run typecheck)
   -> Catches typos, wrong prop types, and missing imports BEFORE runtime`,
          explanation: 'In a long stack trace, skip lines inside node_modules/—the bug is almost always on the first line pointing to src/ or server/.',
        },
      },
      {
        title: 'Decode the 8 most common beginner errors',
        body: 'Keep this cheat sheet handy—nearly every issue you hit in this stack is one of these eight.',
        code: {
          filename: 'common-errors.txt',
          language: 'text',
          code: `EADDRINUSE :3001 or :1420
  -> Old server still running. Press Ctrl+C in the other Terminal tab.

SyntaxError: Unexpected token '<', "<!doctype "... is not valid JSON
  -> fetch() hit an HTML page (usually Vite 404) instead of Express JSON.
     Check the /api proxy in vite.config.ts and make sure Express is running.

TMDB responded with HTTP 401
  -> Missing or wrong TMDB_READ_TOKEN in .env (or loadEnv() not called first).
     Restart Tab 1 after editing .env.

Cannot find module 'node:sqlite'
  -> Node.js is older than v22.5. Run "node -v" and install the latest LTS.

ERR_MODULE_NOT_FOUND in server/
  -> Missing ".ts" extension on a local import (use "./db.ts", not "./db").

TypeError: Cannot read properties of undefined (reading 'title')
  -> Data has not loaded yet, or the API returned a different shape.
     Log the response with console.log(data) or check with ?. (movie?.title).

SQLITE_CONSTRAINT_UNIQUE
  -> Tried inserting a duplicate movie_id. Use ON CONFLICT DO UPDATE (Ch 10).

Blank movie posters in Tauri
  -> CSP in tauri.conf.json blocked https://image.tmdb.org (see B4).`,
          explanation: 'Always read the Network tab Response body for 4xx/5xx API errors—our Express error handler returns a helpful JSON { error: "..." } message.',
        },
      },
      {
        title: 'Use console.log strategically, then clean up',
        body: 'When data looks wrong, print it with a clear label right before the line that breaks—never guess what a variable holds.',
        code: {
          filename: 'debug-tip.ts',
          language: 'ts',
          code: `// Print a label + the exact value inside { } so you see its name too
console.log({ query, status: res.status, results });

// Remove temporary console.log lines before your final commit.`,
          explanation: 'Wrapping variables in { } prints { query: "arrival", status: 200, results: [...] } so you immediately spot unexpected values.',
        },
      },
    ],
    commonMistake: {
      mistake: 'Changing five files at once without re-testing after each small fix.',
      whyItBreaks: 'You lose track of which change helped and often introduce a second bug while chasing the first.',
      fix: 'Change ONE thing at a time, save, and verify in DevTools or curl before moving on.',
    },
  },
  {
    id: 'ship-git',
    number: 'S2',
    title: 'Git & Version Control',
    sectionId: 'ship',
    sectionLabel: 'Debug, Git & Ship',
    readTime: '6 min read',
    difficulty: 'Beginner',
    tagline: 'Save safe checkpoints of your project, undo mistakes cleanly, and push to GitHub without leaking secrets.',
    plainEnglish:
      'Think of Git like video-game save slots for your code. Before trying a risky change, commit a clean checkpoint. If you break everything twenty minutes later, you can inspect exactly what changed or rewind straight back to your working version.',
    whyItMatters:
      'Without Git and a proper .gitignore, one accidental edit can break a working app—or worse, uploading .env to a public GitHub repo leaks your private TMDB token to bots within minutes.',
    prerequisites: ['P5: Terminal & Node.js'],
    steps: [
      {
        title: 'Create a safe .gitignore BEFORE your first commit',
        body: 'Git should track your source code—never your secrets, installed packages, build output, or local database file.',
        code: {
          filename: '.gitignore',
          language: 'text',
          code: `# Secrets (NEVER commit these!)
.env
.env.local

# Dependencies & build output
node_modules/
dist/

# Local SQLite database files
data/*.db
data/*.db-shm
data/*.db-wal

# Rust / Tauri compiled artifacts
src-tauri/target/

# OS clutter
.DS_Store`,
          explanation: 'Commit .env.example (with blank placeholders) so you remember which variables exist without exposing real tokens.',
        },
      },
      {
        title: 'Initialize Git and save your first checkpoint',
        body: 'Run these inside your app/ folder. Always run git status before committing to double-check that .env is NOT listed.',
        code: {
          filename: 'Terminal',
          language: 'bash',
          code: `# One-time setup in your app/ folder
git init
git status

# Stage all non-ignored files and save your first checkpoint
git add .
git commit -m "Initial working watchlist app"`,
          explanation: 'Verify ".env" never appears under "Changes to be committed." If it does, add it to .gitignore and run git reset.',
        },
      },
      {
        title: 'Daily save, inspect, and undo commands',
        body: 'Commit small working milestones (e.g. "Add status filter" or "Style movie cards"). You only need five commands day to day.',
        code: {
          filename: 'Terminal',
          language: 'bash',
          code: `# See which files you edited
git status

# Inspect line-by-line changes before committing
git diff

# Save another checkpoint
git add .
git commit -m "Add personal notes editor"

# Discard unsaved edits in ONE broken file
git checkout -- src/App.tsx

# View recent checkpoints
git log --oneline -n 10`,
          explanation: 'Once you create a blank repository on GitHub, run the two remote commands GitHub shows (git remote add origin ... and git push -u origin main).',
        },
      },
    ],
    commonMistake: {
      mistake: 'Running git add . and pushing to GitHub before adding .env to .gitignore.',
      whyItBreaks: 'Once a secret API token is pushed publicly, deleting it in a new commit does NOT erase it from Git history—automated scanners grab it immediately.',
      fix: 'If a token is ever committed by accident, revoke and regenerate the token in your TMDB dashboard right away.',
    },
  },
  {
    id: 'ship-production',
    number: 'S3',
    title: 'Shipping to Production',
    sectionId: 'ship',
    sectionLabel: 'Debug, Git & Ship',
    readTime: '7 min read',
    difficulty: 'Intermediate',
    tagline: 'Build, configure, and launch your finished web app or desktop installer outside your laptop.',
    plainEnglish:
      'In development, two dev servers (Vite on :1420 and tsx watch on :3001) run side by side. In production, Vite compiles your React app into static files inside dist/, and your backend either serves dist/ directly on a web host or runs separately from your packaged Tauri desktop installer.',
    whyItMatters:
      'Knowing how dev mode differs from production prevents the #1 launch shock: "It worked on localhost, why does every /api call fail after I built the installer?"',
    prerequisites: [
      'B3: Run & Verify End-to-End',
      'B4: Connect the Desktop Shell',
      'S2: Git & Version Control',
    ],
    steps: [
      {
        title: 'Path A — Ship as a single full-stack web app',
        body: 'In production, Express serves both your /api routes AND the compiled dist/ folder from one single port—no Vite dev server or proxy needed.',
        code: {
          filename: 'Terminal',
          language: 'bash',
          code: `# 1. Verify zero TypeScript errors
bun run typecheck

# 2. Build the optimized React bundle into dist/
bun run build

# 3. Start Express in production mode (serves API + dist/ on one port)
bun run start`,
          explanation: 'Deploy this repo to any Node.js host (Railway, Render, Fly.io, or a VPS), set NODE_ENV=production, TMDB_READ_TOKEN, and attach a persistent volume for data/ so your SQLite file is not wiped on redeploy.',
        },
      },
      {
        title: 'Path B — Build a native desktop installer with Tauri v2',
        body: 'Decide where your backend lives before sharing the installer. Tauri packages only dist/ + Rust—it does NOT automatically bundle Node.js or Express.',
        code: {
          filename: 'desktop-backend-options.txt',
          language: 'text',
          code: `Option 1 (Easiest): Host Express online (Path A)
  -> Set VITE_API_URL=https://your-api.example.com before running tauri build
  -> Add that domain to connect-src in src-tauri/tauri.conf.json

Option 2 (Fully offline, intermediate): Rewrite SQLite/TMDB as Rust commands
  -> Replace fetch("/api/...") with Tauri invoke() calls inside src-tauri/
  -> Users install one self-contained file with zero server required

Option 3 (Offline Node/Bun): Bundle Express as a Tauri sidecar binary
  -> Configure externalBin in tauri.conf.json and launch it on startup`,
          explanation: 'Most solo builders start with Option 1 because it works immediately with the exact Express + SQLite code you already built.',
        },
      },
      {
        title: 'Build the installer and run the pre-launch checklist',
        body: 'Run tauri build on each target OS (macOS builds .dmg, Windows builds .msi/.exe, Linux builds .AppImage/.deb).',
        code: {
          filename: 'Terminal',
          language: 'bash',
          code: `# Optional: point frontend at your live hosted API for desktop builds
# (macOS / Linux)
VITE_API_URL=https://your-api.example.com bunx tauri build

# Pre-launch check:
# [ ] bun run typecheck passes with zero errors
# [ ] .env is NOT committed to Git
# [ ] tauri.conf.json uses a real CSP (not null)
# [ ] TMDB_READ_TOKEN is set in your host's Environment Variables panel
# [ ] Persistent disk volume mounted for data/app.db (if using SQLite on a host)`,
          explanation: 'Finished desktop installers are saved under src-tauri/target/release/bundle/.',
        },
      },
    ],
    commonMistake: {
      mistake: 'Hosting SQLite on a serverless or ephemeral container host without a persistent disk volume.',
      whyItBreaks: 'Every time the host restarts or redeploys, the temporary filesystem resets and data/app.db is wiped clean.',
      fix: 'Mount a persistent volume mapped to your app’s data/ folder—or migrate to a managed hosted database if scaling beyond a single server.',
    },
  },
];

import type { Lesson, SectionMeta } from '../types/curriculum';
import { FULL_BUILD_LESSONS } from './fullBuildLessons';
import { PREREQUISITE_LESSONS } from './prerequisites';
import { SHIP_LESSONS } from './shipLessons';

export const SECTIONS: SectionMeta[] = [
  {
    id: 'prerequisites',
    number: '00',
    title: 'Prerequisites',
    description: 'HTML, CSS, JavaScript, Terminal, HTTP, SQL, and node:fs fundamentals—everything assumed by the main chapters.',
  },
  {
    id: 'frontend',
    number: '01',
    title: 'Frontend',
    description: 'Build the interface users see, type it safely, style it cleanly, and connect built-in browser capabilities.',
  },
  {
    id: 'backend',
    number: '02',
    title: 'Backend & Database',
    description: 'Run a lightweight API server, persist records locally in SQLite, protect secrets, and handle cryptography natively.',
  },
  {
    id: 'services',
    number: '03',
    title: 'External Services',
    description: 'Search live film metadata through TMDB and serve crisp responsive poster artwork from its global image CDN.',
  },
  {
    id: 'desktop',
    number: '04',
    title: 'Desktop Shell & Tooling',
    description: 'Manage packages fast with Bun, wrap the interface in a native Tauri v2 window, and write safe Rust commands.',
  },
  {
    id: 'build',
    number: '05',
    title: 'Build the Full App',
    description: 'Wire every piece into one complete, working Movie Watchlist app—backend, React UI, verification, and desktop shell.',
  },
  {
    id: 'ship',
    number: '06',
    title: 'Debug, Git & Ship',
    description: 'Read real errors fast, save safe Git checkpoints without leaking secrets, and deploy to the web or desktop.',
  },
];

export const LESSONS: Lesson[] = [
  ...PREREQUISITE_LESSONS,

  // ── 01. FRONTEND ──────────────────────────────────────────────────────────
  {
    id: 'react-19',
    number: '01',
    title: 'React 19',
    sectionId: 'frontend',
    sectionLabel: 'Frontend',
    readTime: '6 min read',
    difficulty: 'Beginner',
    tagline: 'Describe what the screen should look like for any piece of state, and let React keep the DOM in sync.',
    plainEnglish:
      'Think of React like a blueprint machine. Instead of manually finding a button or list item on the page and editing its text one step at a time, you write a JavaScript function that returns the UI for the current data. Whenever the data changes, React re-runs the function and updates only the exact pixels that changed.',
    whyItMatters:
      'Every screen in our example movie watchlist app—the search bar, results grid, detail modal, and saved shelf—is composed from small, reusable React 19 components.',
    prerequisites: ['Basic HTML tags (div, button, input)', 'JavaScript functions, arrays, and destructuring'],
    steps: [
      {
        title: 'Write your first component with state',
        body: 'A component is a function whose name starts with a capital letter. Calling useState gives it memory that survives across re-renders.',
        code: {
          filename: 'src/components/WatchButton.tsx',
          language: 'tsx',
          code: `import { useState } from 'react';

export function WatchButton({ title }: { title: string }) {
  const [saved, setSaved] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setSaved((prev) => !prev)}
      className="rounded-md border border-zinc-700 px-4 py-2 text-sm text-zinc-100 hover:border-zinc-400"
    >
      {saved ? \`Saved "\${title}"\` : \`Save "\${title}"\`}
    </button>
  );
}`,
          explanation: 'Passing a function (prev) => !prev guarantees you always toggle from the latest value.',
        },
      },
      {
        title: 'Pass ref directly as a regular prop',
        body: 'In older versions of React, passing a DOM reference to a custom input required wrapping the component in forwardRef. React 19 removes that boilerplate—ref is just a normal prop.',
        code: {
          filename: 'src/components/SearchInput.tsx',
          language: 'tsx',
          code: `import type { Ref } from 'react';

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  ref?: Ref<HTMLInputElement>;
}

export function SearchInput({ value, onChange, ref }: SearchInputProps) {
  return (
    <input
      ref={ref}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder="Search films..."
      className="w-full border-b border-zinc-700 bg-transparent py-2 text-zinc-100 outline-none focus:border-zinc-300"
    />
  );
}`,
          explanation: 'No forwardRef wrapper needed. Cleaner code and simpler TypeScript signatures.',
        },
      },
      {
        title: 'Handle async forms cleanly with useActionState',
        body: 'React 19 introduces useActionState so forms can track pending status and returned error messages without juggling three separate useState hooks.',
        code: {
          filename: 'src/components/NoteForm.tsx',
          language: 'tsx',
          code: `import { useActionState } from 'react';

async function saveNote(_prev: string | null, formData: FormData) {
  const note = String(formData.get('note') ?? '').trim();
  if (!note) return 'Write a short note before saving.';
  await fetch('/api/notes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ note }),
  });
  return null;
}

export function NoteForm() {
  const [error, action, isPending] = useActionState(saveNote, null);

  return (
    <form action={action} className="space-y-2">
      <input
        name="note"
        placeholder="Personal review note"
        className="rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-zinc-100"
      />
      <button
        disabled={isPending}
        className="rounded-md bg-zinc-100 px-4 py-2 text-xs font-medium text-zinc-950 disabled:opacity-50"
      >
        {isPending ? 'Saving...' : 'Save note'}
      </button>
      {error && <p className="text-sm text-zinc-400">{error}</p>}
    </form>
  );
}`,
          explanation: 'React tracks isPending automatically while the async save runs.',
        },
      },
    ],
    commonMistake: {
      mistake: 'Mutating an array or object in state directly, like items.push(newMovie).',
      whyItBreaks: 'React checks whether the reference changed. Pushing into the existing array leaves the reference identical, so React skips re-rendering.',
      fix: 'Always return a brand-new array or object: setItems((prev) => [...prev, newMovie]).',
    },
  },
  {
    id: 'typescript-6',
    number: '02',
    title: 'TypeScript 6',
    sectionId: 'frontend',
    sectionLabel: 'Frontend',
    readTime: '6 min read',
    difficulty: 'Beginner',
    tagline: 'Catch typos, missing fields, and mismatched API data in your editor before the code ever runs.',
    plainEnglish:
      'JavaScript lets you accidentally write movie.titel instead of movie.title and only discovers the mistake when a user clicks the button. TypeScript adds labels (types) describing the exact shape of your data, so your editor warns you the instant you make a spelling mistake.',
    whyItMatters:
      'Sharing one Movie interface between your React frontend and Express backend guarantees that changing a database field immediately highlights every screen that needs updating.',
    prerequisites: ['Chapter 01: React 19'],
    steps: [
      {
        title: 'Define data contracts with interfaces',
        body: 'Describe the shape of data arriving from TMDB or SQLite once in a dedicated types file.',
        code: {
          filename: 'src/types.ts',
          language: 'ts',
          code: `export interface Movie {
  id: number;
  title: string;
  releaseYear: string;
  posterPath: string | null;
  overview: string;
  rating: number;
}

export type WatchStatus = 'planned' | 'watching' | 'watched';

export interface SavedEntry {
  movie: Movie;
  status: WatchStatus;
  personalNote: string;
}`,
          explanation: 'Marking posterPath as string | null forces you to handle movies that lack a poster image.',
        },
      },
      {
        title: 'Configure strict modern tsconfig.json',
        body: 'Keep TypeScript 6 configured for bundler resolution, type-safe imports, and erasable syntax so tools like Node.js and tsx can strip types effortlessly.',
        code: {
          filename: 'tsconfig.json',
          language: 'json',
          code: `{
  "compilerOptions": {
    "target": "ES2023",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "allowImportingTsExtensions": true,
    "erasableSyntaxOnly": true,
    "skipLibCheck": true,
    "noEmit": true
  },
  "include": ["src", "server"]
}`,
          explanation: 'noEmit: true lets Vite handle bundling while TypeScript checks correctness. allowImportingTsExtensions lets you write explicit "./env.ts" imports that match Node.js and tsx.',
        },
      },
      {
        title: 'Validate literal objects with satisfies',
        body: 'The satisfies operator checks that an object matches a type while preserving its exact literal keys for autocomplete.',
        code: {
          filename: 'src/lib/labels.ts',
          language: 'ts',
          code: `import type { WatchStatus } from '../types';

export const STATUS_LABEL = {
  planned: 'Want to watch',
  watching: 'Currently watching',
  watched: 'Finished',
} satisfies Record<WatchStatus, string>;`,
          explanation: 'If you forget a status or misspell one, TypeScript flags it immediately.',
        },
      },
    ],
    commonMistake: {
      mistake: 'Silencing errors by typing variables as any.',
      whyItBreaks: 'any turns off type checking for everything touching that value, reintroducing silent runtime crashes.',
      fix: 'Use unknown for untrusted data (like parsed JSON), then narrow it with a quick runtime check or type guard.',
    },
  },
  {
    id: 'vite-8',
    number: '03',
    title: 'Vite 8',
    sectionId: 'frontend',
    sectionLabel: 'Frontend',
    readTime: '5 min read',
    difficulty: 'Beginner',
    tagline: 'Serve your app instantly during development and bundle it tightly for production and Tauri.',
    plainEnglish:
      'Browsers understand HTML, CSS, and standard JavaScript—not raw TypeScript or JSX. Vite acts as your ultra-fast translator and workshop: it starts in milliseconds during development, forwards /api calls to your Express server, and packs everything into clean static files inside dist/ when you ship.',
    whyItMatters:
      'Vite 8 compiles your React 19 frontend, runs the Tailwind CSS v4 plugin, and produces the exact dist/ folder that Tauri v2 embeds inside your desktop app.',
    prerequisites: ['Chapter 01: React 19', 'Chapter 02: TypeScript 6'],
    steps: [
      {
        title: 'Wire React, Tailwind v4, and an API proxy',
        body: 'In development, your frontend runs on port 1420 and your Express backend runs on port 3001. Adding a proxy lets the frontend call fetch("/api/movies") without CORS headaches.',
        code: {
          filename: 'vite.config.ts',
          language: 'ts',
          code: `import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 1420,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});`,
          explanation: 'Any request starting with /api is seamlessly forwarded to Express on port 3001 during development.',
        },
      },
      {
        title: 'Understand client environment variable rules',
        body: 'Vite intentionally hides environment variables from browser code unless their name starts with VITE_. That stops you from accidentally leaking secret API keys into public JavaScript.',
        code: {
          filename: 'src/config.ts',
          language: 'ts',
          code: `// Safe to expose in the browser
export const APP_TITLE = import.meta.env.VITE_APP_TITLE ?? 'app';

// Undefined in the browser on purpose — keep TMDB_READ_TOKEN on the Express server!
// import.meta.env.TMDB_READ_TOKEN -> undefined`,
          explanation: 'Only non-sensitive settings should ever carry the VITE_ prefix.',
        },
      },
      {
        title: 'Use the three core scripts',
        body: 'Set "type": "module" and add three scripts in package.json to cover your entire frontend lifecycle.',
        code: {
          filename: 'package.json',
          language: 'json',
          code: `{
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}`,
          explanation: 'preview serves your finished dist/ bundle locally so you can verify production behavior before packaging.',
        },
      },
    ],
    commonMistake: {
      mistake: 'Naming a secret API key VITE_TMDB_API_KEY so the frontend can read it.',
      whyItBreaks: 'Vite bakes every VITE_ variable literally into the browser JavaScript file where anyone can view it in DevTools.',
      fix: 'Keep secret tokens unprefixed and call the TMDB API from your Express 5 backend proxy instead.',
    },
  },
  {
    id: 'tailwind-v4',
    number: '04',
    title: 'Tailwind CSS v4',
    sectionId: 'frontend',
    sectionLabel: 'Frontend',
    readTime: '5 min read',
    difficulty: 'Beginner',
    tagline: 'Style directly with crisp utility classes and CSS-first design tokens—no separate config file needed.',
    plainEnglish:
      'Instead of inventing dozens of CSS class names like .movie-card-wrapper-inner and hopping between files, Tailwind gives you small, predictable building blocks like flex, gap-4, border-b, and text-sm. Version 4 removes tailwind.config.js completely—everything lives right inside your CSS file.',
    whyItMatters:
      'A minimalist monochromatic aesthetic relies on exact spacing, subtle hairline borders, and disciplined type scale—Tailwind v4 makes those ratios effortless to keep consistent.',
    prerequisites: ['Basic CSS concepts (padding, margin, flexbox, grid)'],
    steps: [
      {
        title: 'Import Tailwind and define theme tokens in CSS',
        body: 'In Tailwind v4, a single @import "tailwindcss"; directive replaces the old three-line @tailwind setup. Use @theme to register custom font families or spacing tokens.',
        code: {
          filename: 'src/index.css',
          language: 'css',
          code: `@import "tailwindcss";

@theme {
  --font-display: "Plus Jakarta Sans", system-ui, sans-serif;
  --font-sans: "Plus Jakarta Sans", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
}

body {
  color-scheme: dark;
  background-color: #09090b;
  color: #f4f4f5;
  font-family: var(--font-sans);
}`,
          explanation: 'CSS-first @theme tokens replace tailwind.config.js completely and keep fonts consistent across every utility class.',
        },
      },
      {
        title: 'Build monochrome cards with hairline dividers',
        body: 'Pair whitespace with subtle 1px borders instead of heavy shadows to achieve a calm, minimal dark hierarchy.',
        code: {
          filename: 'src/components/FilmRow.tsx',
          language: 'tsx',
          code: `export function FilmRow({ title, year }: { title: string; year: string }) {
  return (
    <article className="flex items-baseline justify-between border-b border-zinc-800 py-4">
      <h3 className="text-base font-medium text-zinc-100">
        {title}
      </h3>
      <span className="font-mono text-xs tabular-nums text-zinc-500">
        {year}
      </span>
    </article>
  );
}`,
          explanation: 'tabular-nums keeps release years vertically aligned in clean columns.',
        },
      },
      {
        title: 'Use responsive prefixes mobile-first',
        body: 'Unprefixed classes apply on mobile phones first. Prefixes like md: and lg: expand the layout on tablets and desktops.',
        code: {
          filename: 'src/components/PosterGrid.tsx',
          language: 'tsx',
          code: `<div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-6">
  {/* Movie poster tiles */}
</div>`,
          explanation: 'Two columns on phones, three on tablets, five on wide desktop monitors—no media queries written by hand.',
        },
      },
    ],
    commonMistake: {
      mistake: 'Constructing class names dynamically like `bg-${color}-500` with template strings.',
      whyItBreaks: 'Tailwind scans your source files as plain text to include only the classes you actually use; dynamic fragments cannot be detected.',
      fix: 'Always write complete class names in a lookup object: { active: "bg-zinc-100 text-zinc-950", idle: "bg-zinc-900 text-zinc-300" }.',
    },
  },
  {
    id: 'lucide-react',
    number: '05',
    title: 'Lucide React',
    sectionId: 'frontend',
    sectionLabel: 'Frontend',
    readTime: '3 min read',
    difficulty: 'Beginner',
    tagline: 'Consistent, ultra-lightweight SVG icons imported as ordinary React components.',
    plainEnglish:
      'Instead of hunting down random SVG files or downloading an entire icon font, Lucide gives you hundreds of crisp line icons crafted on one uniform 24×24 grid. Each icon is its own component, so your bundle only ships the exact icons you import.',
    whyItMatters:
      'Clean stroke icons reinforce minimalist monochrome interfaces—search magnifying glass, copy checkmark, fullscreen expand, and navigation arrows.',
    prerequisites: ['Chapter 01: React 19'],
    steps: [
      {
        title: 'Import only the icons you render',
        body: 'Named imports let Vite tree-shake every unused icon out of your final bundle.',
        code: {
          filename: 'src/components/ActionBar.tsx',
          language: 'tsx',
          code: `import { Bookmark, Copy, Maximize2, Search } from 'lucide-react';

export function ActionBar() {
  return (
    <div className="flex items-center gap-3">
      <Search className="h-4 w-4 text-zinc-500" aria-hidden="true" />
      <button type="button" aria-label="Bookmark film" className="rounded-md p-2 text-zinc-300 hover:bg-zinc-900 hover:text-zinc-100">
        <Bookmark className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
      </button>
      <button type="button" aria-label="Copy link" className="rounded-md p-2 text-zinc-300 hover:bg-zinc-900 hover:text-zinc-100">
        <Copy className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
      </button>
      <button type="button" aria-label="Enter fullscreen" className="rounded-md p-2 text-zinc-300 hover:bg-zinc-900 hover:text-zinc-100">
        <Maximize2 className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
      </button>
    </div>
  );
}`,
          explanation: 'Setting strokeWidth={1.5} gives icons a refined editorial line weight matching thin hairline borders.',
        },
      },
      {
        title: 'Keep icon buttons accessible',
        body: 'Screen readers cannot see an SVG shape. Always put aria-label on icon-only buttons and aria-hidden="true" on decorative icons inside text buttons.',
        code: {
          filename: 'src/components/CloseButton.tsx',
          language: 'tsx',
          code: `import { X } from 'lucide-react';

export function CloseButton({ onClose }: { onClose: () => void }) {
  return (
    <button
      type="button"
      onClick={onClose}
      aria-label="Close modal"
      className="flex h-10 w-10 items-center justify-center rounded-md border border-zinc-800 text-zinc-300 hover:border-zinc-500 hover:text-zinc-100"
    >
      <X className="h-4 w-4" aria-hidden="true" />
    </button>
  );
}`,
          explanation: 'Notice h-10 w-10 (40px) keeps the click target comfortable on both mouse and touch screens.',
        },
      },
    ],
    commonMistake: {
      mistake: 'Adding a decorative icon before every single line of prose and every table cell.',
      whyItBreaks: 'Visual noise overwhelms the eye and weakens the meaning of icons that represent real interactive buttons.',
      fix: 'Reserve icons for clear actions (copy, expand, search, check, navigate) rather than decorating plain text.',
    },
  },
  {
    id: 'google-fonts',
    number: '06',
    title: 'Google Fonts',
    sectionId: 'frontend',
    sectionLabel: 'Frontend',
    readTime: '4 min read',
    difficulty: 'Beginner',
    tagline: 'Pair a clean geometric sans-serif with a crisp monospace font without self-hosting headaches.',
    plainEnglish:
      'In a monochromatic interface with zero bright colors, typography carries the entire personality of your app. Google Fonts lets you link high-craft typefaces with a single stylesheet tag and automatic variable-weight optimization.',
    whyItMatters:
      'This guide pairs Plus Jakarta Sans (clean geometric sans for headings and body prose) with JetBrains Mono (crisp monospace for code and numbers) using the exact pattern below.',
    prerequisites: ['Basic HTML <head> structure', 'Chapter 04: Tailwind CSS v4'],
    steps: [
      {
        title: 'Preconnect and request only the families you use',
        body: 'Adding preconnect lets the browser start the handshake early. Always keep display=swap so text stays readable before the web font finishes downloading.',
        code: {
          filename: 'index.html',
          language: 'html',
          code: `<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
  rel="stylesheet"
/>`,
          explanation: 'Requesting only the exact weights you use keeps the initial font payload small and fast.',
        },
      },
      {
        title: 'Pair fonts intentionally with fallback stacks',
        body: 'Keep typography minimal: one clean sans-serif family for headings and body copy, plus one monospace face strictly for code and tabular numbers.',
        code: {
          filename: 'src/index.css',
          language: 'css',
          code: `@theme {
  --font-display: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
  --font-sans: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
}`,
          explanation: 'Fallback fonts prevent jarring layout shifts if a user is temporarily offline in your Tauri desktop app.',
        },
      },
    ],
    commonMistake: {
      mistake: 'Loading five or six font families with every italic and bold weight available.',
      whyItBreaks: 'Slows down first paint and creates visual clutter that fights against minimalist clarity.',
      fix: 'Stick to 2 main families + 1 monospace face, and request only the weights you genuinely style with.',
    },
  },
  {
    id: 'browser-apis',
    number: '07',
    title: 'Built-in Browser APIs',
    sectionId: 'frontend',
    sectionLabel: 'Frontend',
    readTime: '9 min read',
    difficulty: 'Beginner',
    tagline: 'Six native browser superpowers that require zero npm packages.',
    plainEnglish:
      'Before installing a library, check what the browser already gives you for free. Modern browsers include networking (fetch), persistent key-value memory (localStorage), tab-only memory (sessionStorage), clipboard copying, true fullscreen mode, and in-memory file generation (Blob + URL.createObjectURL).',
    whyItMatters:
      'Our movie app uses all six: fetch talks to Express, localStorage saves preferences and theme, sessionStorage remembers your active search tab, Clipboard copies share links, Fullscreen expands film backdrops, and Blob exports your watchlist as a JSON file.',
    prerequisites: ['JavaScript Promises and async/await', 'Chapter 01: React 19'],
    steps: [
      {
        title: '1. fetch — talk to servers cleanly',
        body: 'fetch returns a Promise. Remember that HTTP errors like 404 or 500 do NOT reject the Promise—always check response.ok before parsing JSON.',
        code: {
          filename: 'src/lib/api.ts',
          language: 'ts',
          code: `export async function searchMovies(query: string) {
  const res = await fetch(\`/api/movies/search?q=\${encodeURIComponent(query)}\`);
  if (!res.ok) {
    throw new Error(\`Request failed with status \${res.status}\`);
  }
  return res.json();
}`,
          explanation: 'encodeURIComponent safely escapes spaces and special symbols like & or ? inside the query string.',
        },
      },
      {
        title: '2 & 3. localStorage vs sessionStorage',
        body: 'Both store string key/value pairs (~5 MB limit). localStorage survives closing the browser; sessionStorage clears automatically when the tab closes. Wrap JSON.parse in try/catch in case saved data is ever corrupted.',
        code: {
          filename: 'src/lib/storage.ts',
          language: 'ts',
          code: `export function saveLocal<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function loadLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

// Temporary per-tab state (e.g. last scroll position or draft search query)
sessionStorage.setItem('draftQuery', 'blade runner');`,
          explanation: 'Never store passwords or secret API tokens in either storage—both are readable by any script on the page.',
        },
      },
      {
        title: '4 & 5. Clipboard API and Fullscreen API',
        body: 'Both are asynchronous, promise-based APIs that must be triggered directly by a user click (otherwise browsers block them to prevent abuse).',
        code: {
          filename: 'src/lib/interactions.ts',
          language: 'ts',
          code: `// Copy text to the OS clipboard
export async function copyText(text: string) {
  await navigator.clipboard.writeText(text);
}

// Toggle fullscreen on a specific DOM container
export async function toggleFullscreen(element: HTMLElement | null) {
  if (!element) return;
  if (!document.fullscreenElement) {
    await element.requestFullscreen();
  } else {
    await document.exitFullscreen();
  }
}`,
          explanation: 'Calling document.exitFullscreen() lets users exit via either your button or the Escape key.',
        },
      },
      {
        title: '6. Blob & URL.createObjectURL — export files offline',
        body: 'A Blob holds raw bytes in memory. URL.createObjectURL turns it into a temporary downloadable link without touching a server. Always revoke the URL afterward so memory is freed.',
        code: {
          filename: 'src/lib/export.ts',
          language: 'ts',
          code: `export function downloadJson(filename: string, data: unknown) {
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
}`,
          explanation: 'Always revoke the object URL right after clicking the download link so the browser frees memory immediately.',
        },
      },
    ],
    commonMistake: {
      mistake: 'Forgetting to call URL.revokeObjectURL(url) after creating Blob object URLs.',
      whyItBreaks: 'Each object URL pins the underlying file data in RAM until the tab is closed, causing subtle memory leaks on repeated exports.',
      fix: 'Call URL.revokeObjectURL(url) right after triggering the download or once an image finishes loading.',
    },
  },

  // ── 02. BACKEND & DATABASE ────────────────────────────────────────────────
  {
    id: 'express-5',
    number: '08',
    title: 'Node.js with Express 5',
    sectionId: 'backend',
    sectionLabel: 'Backend & Database',
    readTime: '7 min read',
    difficulty: 'Beginner',
    tagline: 'Expose clean HTTP endpoints that keep secrets safe, talk to SQLite, and handle async errors natively.',
    plainEnglish:
      'Think of Express as the waiter between your frontend dining room and the kitchen (your database and external APIs). When React requests GET /api/movies, Express decides which function runs, checks the input, fetches the answer, and hands back tidy JSON.',
    whyItMatters:
      'Express 5 proxies TMDB calls using your private token and serves CRUD endpoints for your local SQLite watchlist. Best of all, Express 5 catches rejected async promises automatically—no more manual try/catch boilerplate around every route.',
    prerequisites: ['HTTP methods (GET, POST, DELETE) and status codes (200, 400, 404, 500)'],
    steps: [
      {
        title: 'Create a minimal Express 5 server',
        body: 'Mount express.json() so incoming JSON request bodies are parsed into req.body automatically.',
        code: {
          filename: 'server/index.ts',
          language: 'ts',
          code: `import express, { type Request, type Response, type NextFunction } from 'express';
import { loadEnv } from './env.ts';

loadEnv();

const app = express();
const PORT = Number(process.env.PORT ?? 3001);

app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('/api/watchlist', async (_req, res) => {
  // If an awaited promise throws here, Express 5 forwards it
  // straight to the error middleware below!
  res.json({ items: [] });
});

// Express 5 error handler (must have 4 arguments)
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err.message);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(\`API listening on http://localhost:\${PORT}\`);
});`,
          explanation: 'In Express 4, unhandled async rejections crashed the server unless wrapped in try/catch. Express 5 handles them automatically. You will build server/env.ts in Chapter 12.',
        },
      },
      {
        title: 'Watch out for Express 5 wildcard syntax',
        body: 'When serving a built Single-Page App fallback route, Express 5 replaced the bare "*" wildcard with a named splat parameter like "/{*splat}". Export a helper function you call from server/index.ts.',
        code: {
          filename: 'server/static.ts',
          language: 'ts',
          code: `import path from 'node:path';
import express, { type Express } from 'express';

export function mountStaticFrontend(app: Express) {
  const distDir = path.resolve(process.cwd(), 'dist');
  app.use(express.static(distDir));

  // Express 5 syntax (NOT app.get('*', ...))
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}`,
          explanation: 'Using bare "*" in Express 5 throws a path-to-regexp startup error. Use "/{*splat}" instead.',
        },
      },
      {
        title: 'Validate input with an Express Router',
        body: 'Split feature endpoints into routers and never trust req.body blindly. Check required fields and return HTTP 400 (Bad Request) with a helpful message.',
        code: {
          filename: 'server/routes/watchlist.ts',
          language: 'ts',
          code: `import { Router } from 'express';

export const watchlistRouter = Router();

watchlistRouter.post('/api/watchlist', (req, res) => {
  const { movieId, title } = req.body ?? {};

  if (typeof movieId !== 'number' || typeof title !== 'string' || !title.trim()) {
    res.status(400).json({ error: 'Valid numeric movieId and non-empty title required.' });
    return;
  }

  res.status(201).json({ movieId, title: title.trim() });
});

// In server/index.ts, mount it with: app.use(watchlistRouter);`,
          explanation: 'Returning early with return; stops execution immediately after sending the 400 response.',
        },
      },
    ],
    commonMistake: {
      mistake: 'Writing app.get("*", ...) to serve index.html in Express 5.',
      whyItBreaks: 'Express 5 upgraded path-to-regexp, requiring every wildcard to have an explicit name.',
      fix: 'Replace "*" with "/{*splat}" so Express matches every client route cleanly.',
    },
  },
  {
    id: 'tsx',
    number: '09',
    title: 'tsx',
    sectionId: 'backend',
    sectionLabel: 'Backend & Database',
    readTime: '3 min read',
    difficulty: 'Beginner',
    tagline: 'Run TypeScript server files directly with instant auto-restart whenever you save.',
    plainEnglish:
      'Normally, running a TypeScript backend requires compiling .ts files to .js into a build folder, waiting, and then running node on the output every time you tweak one line. tsx (TypeScript Execute) lets you run server/index.ts directly in one step and reloads whenever you save.',
    whyItMatters:
      'With tsx watch running in one terminal and Vite running in another, your entire full-stack loop refreshes in under a second.',
    prerequisites: ['Chapter 02: TypeScript 6', 'Chapter 08: Node.js with Express 5'],
    steps: [
      {
        title: 'Add a dev:server script powered by tsx watch',
        body: 'Keep "type": "module" enabled in package.json so ES imports work cleanly. The watch flag monitors imported files and restarts Express on changes.',
        code: {
          filename: 'package.json',
          language: 'json',
          code: `{
  "type": "module",
  "scripts": {
    "dev": "vite",
    "dev:server": "tsx watch server/index.ts",
    "start": "tsx server/index.ts"
  }
}`,
          explanation: 'Remember that tsx strips types quickly using esbuild, but does not type-check. Run tsc --noEmit separately to catch type errors.',
        },
      },
      {
        title: 'Check types separately with tsc',
        body: 'Pair fast tsx execution with periodic type checking so you get speed AND safety.',
        code: {
          filename: 'Terminal',
          language: 'bash',
          code: `# Fast dev reload
bun run dev:server

# Full type verification (writes zero files because noEmit: true)
bunx tsc --noEmit`,
          explanation: 'Splitting runtime speed (tsx) from strict checking (tsc) is the standard modern workflow.',
        },
      },
    ],
    commonMistake: {
      mistake: 'Assuming that if tsx runs your file without complaining, there are zero TypeScript errors.',
      whyItBreaks: 'tsx removes type annotations for speed instead of running the full TypeScript type checker.',
      fix: 'Run tsc --noEmit before committing or packaging your app to verify every type strictly.',
    },
  },
  {
    id: 'node-sqlite',
    number: '10',
    title: 'SQLite (node:sqlite)',
    sectionId: 'backend',
    sectionLabel: 'Backend & Database',
    readTime: '7 min read',
    difficulty: 'Beginner',
    tagline: 'A fast, single-file relational database built directly into Node.js—zero native addon installs.',
    plainEnglish:
      'Think of SQLite as a supercharged spreadsheet stored in a single ordinary file (like app.db). You don’t need to install Docker, run a separate database server, or compile C++ addons—Node.js v22.5+ ships node:sqlite right in the box.',
    whyItMatters:
      'Every item a user saves, their status, and personal notes are stored safely on disk in data/app.db, surviving app restarts and working completely offline inside Tauri.',
    prerequisites: ['Node.js v22.5 or newer', 'Basic SQL verbs (CREATE TABLE, SELECT, INSERT, DELETE)'],
    steps: [
      {
        title: 'Create the data folder, open the database, and create your table',
        body: 'Always create ./data first with fs.mkdirSync(..., { recursive: true }) so SQLite never fails on a fresh checkout. Enabling WAL mode improves concurrent reads and writes.',
        code: {
          filename: 'server/db.ts',
          language: 'ts',
          code: `import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const dataDir = path.resolve(process.cwd(), 'data');
fs.mkdirSync(dataDir, { recursive: true });

export const db = new DatabaseSync(path.join(dataDir, 'app.db'));

db.exec(\`
  PRAGMA journal_mode = WAL;

  CREATE TABLE IF NOT EXISTS watchlist (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    movie_id INTEGER NOT NULL UNIQUE,
    title TEXT NOT NULL,
    poster_path TEXT,
    status TEXT NOT NULL DEFAULT 'planned',
    note TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
\`);`,
          explanation: 'UNIQUE on movie_id prevents accidentally bookmarking the same film twice. On Node.js 22.x you may see a harmless ExperimentalWarning for node:sqlite.',
        },
      },
      {
        title: 'Always use parameterized prepared statements',
        body: 'Use ? placeholders instead of gluing user input into SQL strings. This completely stops SQL injection attacks.',
        code: {
          filename: 'server/db.ts',
          language: 'ts',
          code: `const insertMovie = db.prepare(\`
  INSERT INTO watchlist (movie_id, title, poster_path)
  VALUES (?, ?, ?)
  ON CONFLICT(movie_id) DO UPDATE SET title = excluded.title
\`);

const listMovies = db.prepare(\`
  SELECT movie_id, title, poster_path, status, note, created_at
  FROM watchlist
  ORDER BY created_at DESC
\`);

export function saveMovie(movieId: number, title: string, posterPath: string | null) {
  insertMovie.run(movieId, title, posterPath);
}

export function getWatchlist() {
  return listMovies.all();
}`,
          explanation: 'Prepared statements are both safer AND faster because SQLite parses the query structure only once.',
        },
      },
      {
        title: 'Add a delete helper by movie ID',
        body: 'Removing rows cleanly checks statement.run().changes so Express can return 404 when an ID does not exist.',
        code: {
          filename: 'server/db.ts',
          language: 'ts',
          code: `const deleteMovie = db.prepare('DELETE FROM watchlist WHERE movie_id = ?');

export function removeMovie(movieId: number): boolean {
  const result = deleteMovie.run(movieId);
  return result.changes > 0;
}`,
          explanation: 'result.changes tells you exactly how many rows were modified or deleted.',
        },
      },
    ],
    commonMistake: {
      mistake: 'Interpolating variables into SQL strings: `SELECT * FROM watchlist WHERE title = "${userInput}"`.',
      whyItBreaks: 'Crafted input (or even a movie title containing a quote like "Ocean\'s Eleven") breaks the query or exposes your database to SQL injection.',
      fix: 'Always pass values as separate arguments to a prepared statement with ? placeholders.',
    },
  },
  {
    id: 'node-crypto',
    number: '11',
    title: 'node:crypto',
    sectionId: 'backend',
    sectionLabel: 'Backend & Database',
    readTime: '6 min read',
    difficulty: 'Intermediate',
    tagline: 'Generate unguessable IDs, hash passwords properly, and compare secrets safely using built-in Node cryptography.',
    plainEnglish:
      'Never invent your own encryption or use Math.random() for anything important. Math.random() is predictable; node:crypto asks the operating system for real cryptographic randomness and provides battle-tested hashing functions right out of the box.',
    whyItMatters:
      'Whenever you add local user profiles, session tokens, export checksums, or API cache keys, node:crypto gives you secure primitives without adding a single npm package.',
    prerequisites: ['Chapter 08: Node.js with Express 5'],
    steps: [
      {
        title: 'Generate safe random IDs and tokens',
        body: 'Use randomUUID() for unique record IDs and randomBytes() for URL-safe session tokens.',
        code: {
          filename: 'server/crypto.ts',
          language: 'ts',
          code: `import { randomBytes, randomUUID } from 'node:crypto';

export function createRecordId(): string {
  return randomUUID();
}

export function createSessionToken(): string {
  // 32 random bytes encoded as URL-safe base64
  return randomBytes(32).toString('base64url');
}`,
          explanation: 'Never use Math.random().toString(36) for tokens or IDs that protect access.',
        },
      },
      {
        title: 'Hash passwords with a unique random salt (scrypt)',
        body: 'Never store plain-text passwords. scryptSync is intentionally slow so brute-force guessing is impractical, and a per-user random salt ensures identical passwords produce completely different hashes.',
        code: {
          filename: 'server/crypto.ts',
          language: 'ts',
          code: `import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex');
  const derived = scryptSync(password, salt, 64).toString('hex');
  return \`\${salt}:\${derived}\`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, keyHex] = stored.split(':');
  if (!salt || !keyHex) return false;

  const derived = scryptSync(password, salt, 64);
  const storedKey = Buffer.from(keyHex, 'hex');
  if (derived.length !== storedKey.length) return false;

  return timingSafeEqual(derived, storedKey);
}`,
          explanation: 'timingSafeEqual takes the exact same time regardless of where two buffers differ, blocking timing attacks.',
        },
      },
      {
        title: 'Compute SHA-256 checksums for exports or cache keys',
        body: 'Use createHash when you need a fast deterministic fingerprint of data (never for passwords).',
        code: {
          filename: 'server/crypto.ts',
          language: 'ts',
          code: `import { createHash } from 'node:crypto';

export function fingerprint(input: string): string {
  return createHash('sha256').update(input).digest('hex');
}`,
          explanation: 'Two identical watchlist exports produce the exact same SHA-256 hash; changing a single character changes the entire digest.',
        },
      },
    ],
    commonMistake: {
      mistake: 'Hashing user passwords with plain SHA-256 or comparing tokens with ===.',
      whyItBreaks: 'SHA-256 is so fast that attackers can test billions of password guesses per second; === leaks match length via subtle timing differences.',
      fix: 'Use salted scryptSync for passwords and timingSafeEqual for secret comparisons.',
    },
  },
  {
    id: 'custom-env-loader',
    number: '12',
    title: 'Custom .env loader',
    sectionId: 'backend',
    sectionLabel: 'Backend & Database',
    readTime: '4 min read',
    difficulty: 'Beginner',
    tagline: 'Load secret configuration from a local .env file in 25 lines of clear TypeScript—no extra dependency.',
    plainEnglish:
      'A .env file is simply a text document holding secret key=value pairs (like your TMDB read token) that you keep out of Git. Writing your own tiny loader demystifies how environment tools actually work under the hood.',
    whyItMatters:
      'Zero external packages means fewer supply-chain updates, smaller installs, and exact control over whether shell variables override your local file.',
    prerequisites: ['Basic file reading with node:fs', 'Chapter 08: Node.js with Express 5'],
    steps: [
      {
        title: 'Create .env and a safe .env.example template',
        body: 'Commit .env.example with placeholder values so collaborators know which variables exist, and add .env to .gitignore immediately.',
        code: {
          filename: '.env.example',
          language: 'bash',
          code: `# Copy this file to .env and fill in real values locally
PORT=3001
TMDB_READ_TOKEN="your_tmdb_read_access_token_here"`,
          explanation: 'Double-check your .gitignore includes .env before your very first git commit.',
        },
      },
      {
        title: 'Parse key-value lines safely',
        body: 'Read the file if it exists, skip blank lines and # comments, split only on the FIRST = sign (tokens can contain =), strip optional surrounding quotes, and never overwrite variables already set in the shell.',
        code: {
          filename: 'server/env.ts',
          language: 'ts',
          code: `import fs from 'node:fs';
import path from 'node:path';

export function loadEnv(filePath = path.resolve(process.cwd(), '.env')) {
  if (!fs.existsSync(filePath)) return;

  const content = fs.readFileSync(filePath, 'utf8');

  for (const rawLine of content.split(/\\r?\\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;

    const eqIndex = line.indexOf('=');
    if (eqIndex === -1) continue;

    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    // Preserve explicit environment variables provided by the OS or host
    if (process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}`,
          explanation: 'Using indexOf("=") instead of split("=") preserves any "=" padding characters inside Base64 tokens.',
        },
      },
    ],
    commonMistake: {
      mistake: 'Using line.split("=") to separate keys from values.',
      whyItBreaks: 'API tokens and Base64 strings frequently end with "=" or "==", which gets silently chopped off by split("=").',
      fix: 'Find the first "=" with indexOf("=") and slice before and after it.',
    },
  },

  // ── 03. EXTERNAL SERVICES ─────────────────────────────────────────────────
  {
    id: 'tmdb-api',
    number: '13',
    title: 'TMDB API',
    sectionId: 'services',
    sectionLabel: 'External Services',
    readTime: '6 min read',
    difficulty: 'Beginner',
    tagline: 'Search millions of films, cast lists, and release metadata through a clean backend proxy.',
    plainEnglish:
      'The Movie Database (TMDB) maintains an enormous public encyclopedia of movies and TV shows. Instead of typing plot summaries and release years yourself, your Express backend asks TMDB over HTTPS using your Read Access Token and sends back only the clean fields React needs.',
    whyItMatters:
      'Keeping the TMDB call inside Express hides your private token, lets you normalize messy JSON into your exact TypeScript Movie shape, and keeps your frontend simple.',
    prerequisites: ['Chapter 08: Node.js with Express 5', 'Chapter 12: Custom .env loader'],
    steps: [
      {
        title: 'Build a reusable server-side TMDB proxy route',
        body: 'Read TMDB_READ_TOKEN from process.env and pass it inside the Authorization: Bearer header. Never expose this token directly in React.',
        code: {
          filename: 'server/routes/tmdb.ts',
          language: 'ts',
          code: `const TMDB_BASE = 'https://api.themoviedb.org/3';

interface TmdbSearchResult {
  id: number;
  title: string;
  release_date?: string;
  poster_path: string | null;
  overview: string;
  vote_average: number;
}

export async function searchTmdbMovies(query: string) {
  const token = process.env.TMDB_READ_TOKEN;
  if (!token) throw new Error('Missing TMDB_READ_TOKEN in .env');

  const url = new URL(\`\${TMDB_BASE}/search/movie\`);
  url.searchParams.set('query', query);
  url.searchParams.set('include_adult', 'false');

  const res = await fetch(url, {
    headers: {
      Authorization: \`Bearer \${token}\`,
      Accept: 'application/json',
    },
  });

  if (!res.ok) {
    throw new Error(\`TMDB responded with HTTP \${res.status}\`);
  }

  const data = (await res.json()) as { results: TmdbSearchResult[] };

  // Reshape snake_case API data into clean camelCase for React
  return data.results.map((item) => ({
    id: item.id,
    title: item.title,
    releaseYear: item.release_date ? item.release_date.slice(0, 4) : '—',
    posterPath: item.poster_path,
    overview: item.overview,
    rating: Number(item.vote_average.toFixed(1)),
  }));
}`,
          explanation: 'Reshaping snake_case (poster_path) into camelCase (posterPath) in one place keeps your React components spotless.',
        },
      },
      {
        title: 'Debounce typing on the frontend',
        body: 'Don’t fire an API request on every single keystroke. Wait ~300ms after the user pauses typing so you stay fast and respectful of rate limits.',
        code: {
          filename: 'src/hooks/useDebouncedValue.ts',
          language: 'ts',
          code: `import { useEffect, useState } from 'react';

export function useDebouncedValue<T>(value: T, delayMs = 300): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);

  return debounced;
}`,
          explanation: 'Returning clearTimeout cancels the previous timer whenever the user presses another key.',
        },
      },
    ],
    commonMistake: {
      mistake: 'Calling api.themoviedb.org directly from React with your private Bearer token hardcoded in a component.',
      whyItBreaks: 'Anyone opening browser DevTools can copy your token and drain your account quota.',
      fix: 'Call your own /api/movies/search endpoint on Express, and let Express attach the Bearer token privately.',
    },
  },
  {
    id: 'tmdb-image-cdn',
    number: '14',
    title: 'TMDB Image CDN',
    sectionId: 'services',
    sectionLabel: 'External Services',
    readTime: '4 min read',
    difficulty: 'Beginner',
    tagline: 'Assemble exact-sized, fast-loading movie posters and backdrops from three simple pieces.',
    plainEnglish:
      'TMDB’s API does not return full image URLs—it only sends a short filename like "/abc123.jpg". You combine that filename with TMDB’s CDN base URL and a size token (like w342 for cards or w1280 for widescreen banners) so phones never waste bandwidth downloading massive 4K posters.',
    whyItMatters:
      'Choosing the right size token makes your poster grid feel instantaneous while keeping detail banners razor sharp on Retina screens.',
    prerequisites: ['Chapter 13: TMDB API'],
    steps: [
      {
        title: 'Write a type-safe image URL builder',
        body: 'Restrict allowed size tokens with TypeScript union types so you never accidentally request a nonexistent width.',
        code: {
          filename: 'src/lib/tmdbImage.ts',
          language: 'ts',
          code: `const IMAGE_BASE = 'https://image.tmdb.org/t/p';

export type PosterSize = 'w185' | 'w342' | 'w500' | 'w780' | 'original';
export type BackdropSize = 'w780' | 'w1280' | 'original';

export function buildPosterUrl(
  path: string | null,
  size: PosterSize = 'w342'
): string | null {
  if (!path) return null;
  return \`\${IMAGE_BASE}/\${size}\${path}\`;
}`,
          explanation: 'Remember that TMDB paths already begin with a leading slash "/", so there is no extra slash before ${path}.',
        },
      },
      {
        title: 'Render responsive images with a clean fallback',
        body: 'Add aspect-[2/3] to reserve space before images arrive (preventing layout jump), loading="lazy" for off-screen posters, and a minimal monochrome fallback when posterPath is null.',
        code: {
          filename: 'src/components/MoviePoster.tsx',
          language: 'tsx',
          code: `import { buildPosterUrl } from '../lib/tmdbImage';

export function MoviePoster({
  title,
  posterPath,
}: {
  title: string;
  posterPath: string | null;
}) {
  const src = buildPosterUrl(posterPath, 'w342');
  const src2x = buildPosterUrl(posterPath, 'w780');

  if (!src) {
    return (
      <div className="flex aspect-[2/3] items-end rounded-md border border-zinc-800 bg-zinc-900 p-3">
        <span className="text-sm font-medium text-zinc-400">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      srcSet={src2x ? \`\${src} 1x, \${src2x} 2x\` : undefined}
      alt={\`Poster for \${title}\`}
      loading="lazy"
      referrerPolicy="no-referrer"
      className="aspect-[2/3] w-full object-cover"
    />
  );
}`,
          explanation: 'Supplying srcSet lets sharp HiDPI screens automatically choose w780 while standard screens download w342.',
        },
      },
    ],
    commonMistake: {
      mistake: 'Using "original" for every small thumbnail in a 5-column poster grid.',
      whyItBreaks: 'Original posters can be several megabytes each; loading 20 of them stalls the page and slows scrolling.',
      fix: 'Match size tokens to display width: w342 for cards, w780 for detail panes, w1280 for fullscreen backdrops.',
    },
  },

  // ── 04. DESKTOP SHELL & TOOLING ───────────────────────────────────────────
  {
    id: 'bun',
    number: '15',
    title: 'Bun',
    sectionId: 'desktop',
    sectionLabel: 'Desktop Shell & Tooling',
    readTime: '4 min read',
    difficulty: 'Beginner',
    tagline: 'Install dependencies, manage lockfiles, and run workspace scripts dramatically faster.',
    plainEnglish:
      'Think of Bun as a drop-in high-speed replacement for npm. It reads the exact same package.json you already know, creates a fast lockfile, installs packages in a fraction of the time, and lets you run scripts cleanly with bun run.',
    whyItMatters:
      'Setting up React, Tailwind, Lucide, Express, and Tauri CLI becomes quick and frictionless, keeping your tooling unified across frontend, backend, and desktop packaging.',
    prerequisites: ['Basic terminal navigation (cd, ls, running commands)'],
    steps: [
      {
        title: 'Scaffold and install packages cleanly',
        body: 'Use bun add for runtime libraries and bun add -d for developer tools like TypeScript and Vite plugins.',
        code: {
          filename: 'Terminal',
          language: 'bash',
          code: `# Initialize a new project folder
mkdir app && cd app
bun init -y

# Install frontend dependencies
bun add react react-dom lucide-react
bun add -d vite @vitejs/plugin-react tailwindcss @tailwindcss/vite typescript tsx

# Install backend dependencies
bun add express
bun add -d @types/express @types/node @types/react @types/react-dom`,
          explanation: 'bun install reads bun.lock on other machines so everyone gets identical dependency versions.',
        },
      },
      {
        title: 'Run daily commands with bun run and bunx',
        body: 'bun run executes scripts from package.json; bunx runs one-off CLI tools like tsc or tauri without installing them globally.',
        code: {
          filename: 'Terminal',
          language: 'bash',
          code: `# Start Vite frontend
bun run dev

# Start Express 5 backend with tsx watch
bun run dev:server

# Run a one-off CLI tool
bunx tsc --noEmit`,
          explanation: 'Notice you can still run Node.js-specific APIs like node:sqlite by launching server/index.ts through Node/tsx.',
        },
      },
    ],
    commonMistake: {
      mistake: 'Mixing npm install, pnpm install, and bun install inside the same repository.',
      whyItBreaks: 'Creates conflicting lockfiles (package-lock.json, bun.lock) that drift out of sync and cause mysterious version mismatches.',
      fix: 'Pick Bun as your single package manager for the repo and commit only bun.lock.',
    },
  },
  {
    id: 'tauri-v2',
    number: '16',
    title: 'Tauri v2',
    sectionId: 'desktop',
    sectionLabel: 'Desktop Shell & Tooling',
    readTime: '6 min read',
    difficulty: 'Intermediate',
    tagline: 'Turn your web app into a tiny, fast, native desktop application using the operating system WebView.',
    plainEnglish:
      'Electron ships an entire copy of the Chrome browser inside every desktop app, making tiny apps over 100 MB. Tauri v2 reuses the web viewer already built into macOS, Windows, or Linux, paired with a lean Rust core—often resulting in desktop installers under 10 MB.',
    whyItMatters:
      'Your exact React 19 + Tailwind v4 interface compiles into dist/ and opens in its own frameless native window, complete with OS shortcuts, file dialogs, and fast Rust helpers.',
    prerequisites: ['Chapter 03: Vite 8', 'Chapter 15: Bun'],
    steps: [
      {
        title: 'Add Tauri v2 CLI and initialize src-tauri/',
        body: 'Installing @tauri-apps/cli as a dev dependency lets you initialize the native desktop folder directly inside your existing web project.',
        code: {
          filename: 'Terminal',
          language: 'bash',
          code: `bun add -d @tauri-apps/cli
bun add @tauri-apps/api
bunx tauri init`,
          explanation: 'When prompted, point devUrl to http://localhost:1420 and frontendDist to ../dist.',
        },
      },
      {
        title: 'Configure window geometry and Vite hooks',
        body: 'tauri.conf.json tells Tauri how to start Vite in development, where built files live for production, and how your desktop window should look.',
        code: {
          filename: 'src-tauri/tauri.conf.json',
          language: 'json',
          code: `{
  "$schema": "https://schema.tauri.app/config/2",
  "productName": "app",
  "version": "0.1.0",
  "identifier": "com.example.app",
  "build": {
    "beforeDevCommand": "bun run dev",
    "devUrl": "http://localhost:1420",
    "beforeBuildCommand": "bun run build",
    "frontendDist": "../dist"
  },
  "app": {
    "windows": [
      {
        "title": "app",
        "width": 1200,
        "height": 800,
        "minWidth": 900,
        "minHeight": 640
      }
    ],
    "security": {
      "csp": null
    }
  }
}`,
          explanation: 'Note: Before shipping publicly, replace "csp": null with a strict Content Security Policy permitting only your trusted origins (like https://image.tmdb.org).',
        },
      },
      {
        title: 'Launch your native desktop window',
        body: 'Running tauri dev boots Vite and opens your React UI inside a real OS window with live updates.',
        code: {
          filename: 'Terminal',
          language: 'bash',
          code: `# Development desktop window
bunx tauri dev

# Production installer (.dmg / .msi / .AppImage)
bunx tauri build`,
          explanation: 'Tauri v2 enforces explicit permissions under src-tauri/capabilities/ so the web layer only accesses OS features you approve.',
        },
      },
      {
        title: 'Connect your Express 5 + SQLite backend to Tauri',
        body: 'In development, keep "bun run dev:server" running in Terminal Tab 1 while "bunx tauri dev" runs Vite + the desktop window in Tab 2—Vite’s proxy forwards /api calls straight to Express. When packaging a finished desktop app with "bunx tauri build", choose one of three paths for your backend:',
        code: {
          filename: 'src/lib/apiBase.ts',
          language: 'ts',
          code: `// Development uses Vite's /api proxy automatically.
// Production desktop apps have no dev proxy, so point to your live API URL
// (or launch Express as a Tauri sidecar / move SQLite calls into Rust):
export const API_BASE = import.meta.env.VITE_API_URL ?? '';

export function apiUrl(path: string) {
  return \`\${API_BASE}\${path}\`;
}`,
          explanation: 'Three production options: (1) Host Express online and set VITE_API_URL, (2) bundle your Node/Bun server as a Tauri sidecar binary, or (3) rewrite local SQLite/TMDB calls directly as Rust #[tauri::command] functions.',
        },
      },
    ],
    commonMistake: {
      mistake: 'Forgetting to add new plugin permissions in src-tauri/capabilities/default.json.',
      whyItBreaks: 'Tauri v2 denies OS capabilities by default for security, so calls silently fail with a permission error.',
      fix: 'Explicitly list each capability you need (such as dialog or fs permissions) inside capabilities/default.json.',
    },
  },
  {
    id: 'rust-2024',
    number: '17',
    title: 'Rust (edition 2024)',
    sectionId: 'desktop',
    sectionLabel: 'Desktop Shell & Tooling',
    readTime: '7 min read',
    difficulty: 'Intermediate',
    tagline: 'Write rock-solid native commands for Tauri with strict compile-time safety and zero garbage collector.',
    plainEnglish:
      'Think of Rust as TypeScript turned up to eleven for system code. Instead of checking only types, the Rust compiler checks who "owns" every value in memory and ensures you handle every possible error—so if it compiles, whole classes of crashes simply cannot happen.',
    whyItMatters:
      'In a Tauri v2 app, Rust boots the desktop window and handles native tasks that browsers cannot do cleanly (like reading OS paths, opening native dialogs, or talking to system APIs).',
    prerequisites: ['Chapter 02: TypeScript 6', 'Chapter 16: Tauri v2'],
    steps: [
      {
        title: 'Declare edition = "2024" in Cargo.toml',
        body: 'Cargo is Rust’s equivalent of Bun/npm. Setting edition = "2024" opts into the modern Rust language edition with refined syntax and safety defaults.',
        code: {
          filename: 'src-tauri/Cargo.toml',
          language: 'toml',
          code: `[package]
name = "app"
version = "0.1.0"
edition = "2024"

[dependencies]
tauri = { version = "2", features = [] }
serde = { version = "1", features = ["derive"] }
serde_json = "1"`,
          explanation: 'serde converts Rust structs automatically to and from JSON when communicating with React.',
        },
      },
      {
        title: 'Expose a command from Rust to React',
        body: 'Decorate a Rust function with #[tauri::command] and register it in invoke_handler. Notice Result<String, String>: Rust forces explicit error handling instead of hidden exceptions.',
        code: {
          filename: 'src-tauri/src/main.rs',
          language: 'rust',
          code: `#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

#[tauri::command]
fn greet_collection(name: String, count: usize) -> Result<String, String> {
    if name.trim().is_empty() {
        return Err("Collection name cannot be empty.".to_string());
    }
    Ok(format!("{} holds {} saved films.", name.trim(), count))
}

fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![greet_collection])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}`,
          explanation: 'Notice there are no semicolons on the final Ok(...) expression—in Rust, the last expression is returned automatically.',
        },
      },
      {
        title: 'Call that Rust command from React',
        body: 'Use invoke() from @tauri-apps/api/core. Notice argument keys match the exact Rust parameter names (name, count).',
        code: {
          filename: 'src/lib/native.ts',
          language: 'ts',
          code: `import { invoke } from '@tauri-apps/api/core';

export async function getCollectionSummary(name: string, count: number) {
  return invoke<string>('greet_collection', { name, count });
}`,
          explanation: 'When running in a regular browser outside Tauri, guard native calls with a helper check before invoking.',
        },
      },
      {
        title: 'Guard browser-only runs & build your finished installer',
        body: 'Before calling invoke(), check whether the app is currently inside the Tauri window so the same React codebase keeps working in a regular browser too. Then compile your finished desktop installer.',
        code: {
          filename: 'src/lib/native.ts',
          language: 'ts',
          code: `import { invoke, isTauri } from '@tauri-apps/api/core';

export async function safeCollectionSummary(name: string, count: number) {
  if (!isTauri()) {
    return \`\${name} holds \${count} saved films (browser mode).\`;
  }
  return invoke<string>('greet_collection', { name, count });
}`,
          explanation: 'Run "bunx tauri build" in Terminal to output a shareable native installer (.dmg, .msi, or .AppImage) under src-tauri/target/release/bundle/.',
        },
      },
    ],
    commonMistake: {
      mistake: 'Fighting the borrow checker by cloning everything blindly—or forgetting to register a new command inside generate_handler![].',
      whyItBreaks: 'If you forget to list your function in generate_handler![], invoke() throws "command not found" at runtime.',
      fix: 'Add every #[tauri::command] to tauri::generate_handler![...] and prefer passing &str slices when a function only needs to read a string.',
    },
  },
  ...FULL_BUILD_LESSONS,
  ...SHIP_LESSONS,
];

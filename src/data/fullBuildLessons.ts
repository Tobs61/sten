import type { Lesson } from '../types/curriculum';

export const FULL_BUILD_LESSONS: Lesson[] = [
  {
    id: 'build-backend',
    number: 'B1',
    title: 'Wire the Backend',
    sectionId: 'build',
    sectionLabel: 'Build the Full App',
    readTime: '8 min read',
    difficulty: 'Beginner',
    tagline: 'Connect .env, SQLite, and TMDB into one complete Express 5 server with full create/read/update/delete routes.',
    plainEnglish:
      'Chapters 08–13 introduced each backend file one at a time. Here is the exact glue code that plugs them all together so React can search live movies, save them to disk, change watch status, edit personal notes, and delete entries.',
    whyItMatters:
      'Seeing the complete server in one place removes the guesswork about where imports go, how routes validate input, and how Express 5 handles errors consistently.',
    prerequisites: [
      'Chapter 08: Node.js with Express 5',
      'Chapter 10: SQLite (node:sqlite)',
      'Chapter 12: Custom .env loader',
      'Chapter 13: TMDB API',
    ],
    steps: [
      {
        title: 'Add status & note updating to server/db.ts',
        body: 'Append this helper to the bottom of server/db.ts (from Chapter 10) so users can switch a movie between planned, watching, and watched and save a personal note.',
        code: {
          filename: 'server/db.ts (add at bottom)',
          language: 'ts',
          code: `export type WatchStatus = 'planned' | 'watching' | 'watched';

const updateEntry = db.prepare(\`
  UPDATE watchlist
  SET status = ?, note = ?
  WHERE movie_id = ?
\`);

export function updateWatchlistEntry(
  movieId: number,
  status: WatchStatus,
  note: string
): boolean {
  const result = updateEntry.run(status, note, movieId);
  return result.changes > 0;
}`,
          explanation: 'Returning result.changes > 0 lets Express reply with HTTP 404 when someone tries to update a movie ID that is not saved.',
        },
      },
      {
        title: 'Replace server/index.ts with the complete API server',
        body: 'This single file loads .env first, registers health, TMDB search, and all four watchlist CRUD endpoints, validates every request body, and catches async errors automatically.',
        code: {
          filename: 'server/index.ts',
          language: 'ts',
          code: `import express, {
  type NextFunction,
  type Request,
  type Response,
} from 'express';
import { loadEnv } from './env.ts';
import {
  getWatchlist,
  removeMovie,
  saveMovie,
  updateWatchlistEntry,
  type WatchStatus,
} from './db.ts';
import { searchTmdbMovies } from './routes/tmdb.ts';
import { mountStaticFrontend } from './static.ts';

loadEnv();

const app = express();
const PORT = Number(process.env.PORT ?? 3001);
const ALLOWED_STATUSES = new Set<WatchStatus>(['planned', 'watching', 'watched']);

app.use(express.json());

// 1. Health check
app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

// 2. TMDB movie search proxy (keeps TMDB_READ_TOKEN off the browser)
app.get('/api/movies/search', async (req, res) => {
  const query = String(req.query.q ?? '').trim();
  if (!query) {
    res.json({ results: [] });
    return;
  }

  const results = await searchTmdbMovies(query);
  res.json({ results });
});

// 3. List all saved watchlist entries
app.get('/api/watchlist', (_req, res) => {
  const items = getWatchlist();
  res.json({ items });
});

// 4. Save a movie to SQLite
app.post('/api/watchlist', (req, res) => {
  const { movieId, title, posterPath } = req.body ?? {};

  if (
    typeof movieId !== 'number' ||
    !Number.isInteger(movieId) ||
    typeof title !== 'string' ||
    !title.trim()
  ) {
    res.status(400).json({ error: 'Valid numeric movieId and title are required.' });
    return;
  }

  const safePoster =
    posterPath === null || typeof posterPath === 'string' ? posterPath : null;

  saveMovie(movieId, title.trim(), safePoster);
  res.status(201).json({ ok: true });
});

// 5. Update watch status and note
app.patch('/api/watchlist/:movieId', (req, res) => {
  const movieId = Number(req.params.movieId);
  const { status, note } = req.body ?? {};

  if (!Number.isInteger(movieId)) {
    res.status(400).json({ error: 'movieId must be an integer.' });
    return;
  }
  if (!ALLOWED_STATUSES.has(status)) {
    res.status(400).json({ error: 'status must be planned, watching, or watched.' });
    return;
  }

  const safeNote = typeof note === 'string' ? note.slice(0, 500) : '';
  const updated = updateWatchlistEntry(movieId, status, safeNote);

  if (!updated) {
    res.status(404).json({ error: 'Movie not found in watchlist.' });
    return;
  }

  res.json({ ok: true });
});

// 6. Remove a movie from SQLite
app.delete('/api/watchlist/:movieId', (req, res) => {
  const movieId = Number(req.params.movieId);
  if (!Number.isInteger(movieId)) {
    res.status(400).json({ error: 'movieId must be an integer.' });
    return;
  }

  const deleted = removeMovie(movieId);
  if (!deleted) {
    res.status(404).json({ error: 'Movie not found in watchlist.' });
    return;
  }

  res.json({ ok: true });
});

// Serve the built React dist/ folder when running in production
if (process.env.NODE_ENV === 'production') {
  mountStaticFrontend(app);
}

// Express 5 global error handler (4 parameters required)
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[server error]', err.message);
  res.status(500).json({ error: err.message || 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(\`API listening on http://localhost:\${PORT}\`);
});`,
          explanation: 'Note: make sure server/static.ts exists (from Chapter 08, Step 2). Keep loadEnv() at the top so process.env.TMDB_READ_TOKEN is ready before any route runs.',
        },
      },
      {
        title: 'Double-check your package.json scripts',
        body: 'Confirm all four scripts are present in package.json so development, type checking, and production builds use short, repeatable commands.',
        code: {
          filename: 'package.json (scripts section)',
          language: 'json',
          code: `{
  "type": "module",
  "scripts": {
    "dev": "vite",
    "dev:server": "tsx watch server/index.ts",
    "build": "vite build",
    "start": "NODE_ENV=production tsx server/index.ts",
    "typecheck": "tsc --noEmit"
  }
}`,
          explanation: 'On Windows PowerShell, run production as: $env:NODE_ENV="production"; bunx tsx server/index.ts',
        },
      },
    ],
    commonMistake: {
      mistake: 'Forgetting to add .ts extensions on relative imports inside server/index.ts (like "./db" instead of "./db.ts").',
      whyItBreaks: 'Modern Node.js and strict TypeScript (allowImportingTsExtensions) require explicit .ts extensions for server-side ES modules.',
      fix: 'Include .ts on every local import inside server/ (./env.ts, ./db.ts, ./routes/tmdb.ts, ./static.ts).',
    },
  },
  {
    id: 'build-frontend',
    number: 'B2',
    title: 'Wire the Frontend',
    sectionId: 'build',
    sectionLabel: 'Build the Full App',
    readTime: '9 min read',
    difficulty: 'Beginner',
    tagline: 'Replace the starter screen with one complete, working React 19 UI wired to search, SQLite, export, and error states.',
    plainEnglish:
      'Instead of leaving separate demo components floating around, this chapter connects every frontend piece—MoviePoster, useDebouncedValue, downloadJson, and apiUrl—into a real, working app screen with clear loading, empty, and error feedback.',
    whyItMatters:
      'Most beginner apps break in the gaps between components (forgetting loading states, not refreshing the list after saving, or swallowing API errors). Seeing one complete App.tsx shows how to avoid all of those.',
    prerequisites: [
      'Chapter 04: Tailwind CSS v4',
      'Chapter 07: Built-in Browser APIs',
      'Chapter 14: TMDB Image CDN',
      'B1: Wire the Backend',
    ],
    steps: [
      {
        title: 'Add a tiny shared WatchlistItem type',
        body: 'Match the exact column names returned by SQLite so TypeScript catches any typo in your UI.',
        code: {
          filename: 'src/types.ts (add at bottom)',
          language: 'ts',
          code: `export interface WatchlistItem {
  movie_id: number;
  title: string;
  poster_path: string | null;
  status: WatchStatus;
  note: string;
  created_at: string;
}`,
          explanation: 'Keeping SQLite’s snake_case names here means zero extra mapping code between GET /api/watchlist and React.',
        },
      },
      {
        title: 'Build the complete connected src/App.tsx',
        body: 'Paste this into src/App.tsx. It debounces movie searches, saves films to SQLite, lets you change status and edit personal notes, deletes entries, exports watchlist.json, and displays friendly errors if the backend is offline.',
        code: {
          filename: 'src/App.tsx',
          language: 'tsx',
          code: `import { useCallback, useEffect, useState } from 'react';
import { Bookmark, Download, Search, Trash2 } from 'lucide-react';
import { MoviePoster } from './components/MoviePoster';
import { useDebouncedValue } from './hooks/useDebouncedValue';
import { apiUrl } from './lib/apiBase';
import { downloadJson } from './lib/export';
import type { Movie, WatchlistItem, WatchStatus } from './types';

const STATUS_OPTIONS: { value: WatchStatus; label: string }[] = [
  { value: 'planned', label: 'Want to watch' },
  { value: 'watching', label: 'Watching' },
  { value: 'watched', label: 'Watched' },
];

export default function App() {
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebouncedValue(query, 300);

  const [results, setResults] = useState<Movie[]>([]);
  const [searching, setSearching] = useState(false);

  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [draftNotes, setDraftNotes] = useState<Record<number, string>>({});
  const [error, setError] = useState<string | null>(null);

  const loadWatchlist = useCallback(async () => {
    try {
      setError(null);
      const res = await fetch(apiUrl('/api/watchlist'));
      if (!res.ok) throw new Error(\`Could not load watchlist (\${res.status}).\`);
      const data = (await res.json()) as { items: WatchlistItem[] };
      setWatchlist(data.items);
      setDraftNotes(
        Object.fromEntries(data.items.map((item) => [item.movie_id, item.note]))
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Backend unreachable. Is bun run dev:server running?'
      );
    } finally {
      setLoadingList(false);
    }
  }, []);

  useEffect(() => {
    loadWatchlist();
  }, [loadWatchlist]);

  useEffect(() => {
    const trimmed = debouncedQuery.trim();
    if (!trimmed) {
      setResults([]);
      return;
    }

    let cancelled = false;
    setSearching(true);
    setError(null);

    fetch(apiUrl(\`/api/movies/search?q=\${encodeURIComponent(trimmed)}\`))
      .then(async (res) => {
        if (!res.ok) {
          const body = (await res.json().catch(() => ({}))) as { error?: string };
          throw new Error(body.error ?? \`Search failed (\${res.status}).\`);
        }
        return (await res.json()) as { results: Movie[] };
      })
      .then((data) => {
        if (!cancelled) setResults(data.results);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Search failed.');
        }
      })
      .finally(() => {
        if (!cancelled) setSearching(false);
      });

    return () => {
      cancelled = true;
    };
  }, [debouncedQuery]);

  const savedIds = new Set(watchlist.map((item) => item.movie_id));

  const handleSave = async (movie: Movie) => {
    try {
      setError(null);
      const res = await fetch(apiUrl('/api/watchlist'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          movieId: movie.id,
          title: movie.title,
          posterPath: movie.posterPath,
        }),
      });
      if (!res.ok) throw new Error(\`Could not save movie (\${res.status}).\`);
      await loadWatchlist();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed.');
    }
  };

  const handleUpdate = async (
    movieId: number,
    status: WatchStatus,
    note: string
  ) => {
    try {
      setError(null);
      const res = await fetch(apiUrl(\`/api/watchlist/\${movieId}\`), {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, note }),
      });
      if (!res.ok) throw new Error(\`Could not update entry (\${res.status}).\`);
      await loadWatchlist();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Update failed.');
    }
  };

  const handleDelete = async (movieId: number) => {
    try {
      setError(null);
      const res = await fetch(apiUrl(\`/api/watchlist/\${movieId}\`), {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error(\`Could not remove movie (\${res.status}).\`);
      await loadWatchlist();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed.');
    }
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <main className="mx-auto max-w-5xl px-6 py-10 space-y-12">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-6">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Watchlist</h1>
            <p className="mt-1 text-sm text-zinc-400">
              Search live films via TMDB and save them locally in SQLite.
            </p>
          </div>

          <button
            type="button"
            disabled={watchlist.length === 0}
            onClick={() => downloadJson('watchlist.json', watchlist)}
            className="inline-flex items-center gap-2 rounded-md border border-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-zinc-500 disabled:opacity-40"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Export JSON
          </button>
        </header>

        {error && (
          <div className="rounded-lg border border-rose-900/70 bg-rose-950/30 px-4 py-3 text-sm text-rose-200">
            {error}
          </div>
        )}

        {/* Search Section */}
        <section className="space-y-4">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
              aria-hidden="true"
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search movies (e.g. Arrival, Blade Runner)..."
              className="w-full rounded-md border border-zinc-800 bg-zinc-950 py-2.5 pl-10 pr-4 text-sm text-zinc-100 outline-none focus:border-zinc-500"
            />
          </div>

          {searching && <p className="text-xs text-zinc-500">Searching TMDB...</p>}

          {!searching && results.length > 0 && (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
              {results.slice(0, 10).map((movie) => {
                const alreadySaved = savedIds.has(movie.id);
                return (
                  <article
                    key={movie.id}
                    className="flex flex-col overflow-hidden rounded-lg border border-zinc-800 bg-[#0d0d10]"
                  >
                    <MoviePoster title={movie.title} posterPath={movie.posterPath} />
                    <div className="flex flex-1 flex-col justify-between p-3">
                      <div>
                        <h2 className="line-clamp-1 text-sm font-medium text-zinc-100">
                          {movie.title}
                        </h2>
                        <p className="text-xs text-zinc-500">
                          {movie.releaseYear} · {movie.rating}/10
                        </p>
                      </div>
                      <button
                        type="button"
                        disabled={alreadySaved}
                        onClick={() => handleSave(movie)}
                        className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-md bg-zinc-100 px-2.5 py-1.5 text-xs font-medium text-zinc-950 hover:bg-white disabled:bg-zinc-800 disabled:text-zinc-400"
                      >
                        <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                        {alreadySaved ? 'Saved' : 'Save'}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Saved Watchlist */}
        <section className="space-y-4">
          <div className="flex items-baseline justify-between border-b border-zinc-800 pb-2">
            <h2 className="text-lg font-semibold">Saved Shelf</h2>
            <span className="font-mono text-xs text-zinc-500">
              {watchlist.length} films
            </span>
          </div>

          {loadingList ? (
            <p className="text-sm text-zinc-500">Loading saved films...</p>
          ) : watchlist.length === 0 ? (
            <p className="rounded-lg border border-dashed border-zinc-800 p-8 text-center text-sm text-zinc-500">
              Nothing saved yet. Search for a movie above and click Save.
            </p>
          ) : (
            <ul className="divide-y divide-zinc-800 rounded-lg border border-zinc-800 bg-[#0d0d10]">
              {watchlist.map((item) => {
                const noteDraft = draftNotes[item.movie_id] ?? '';
                return (
                  <li
                    key={item.movie_id}
                    className="flex flex-col gap-4 p-4 sm:flex-row sm:items-start"
                  >
                    <div className="w-16 shrink-0 overflow-hidden rounded">
                      <MoviePoster
                        title={item.title}
                        posterPath={item.poster_path}
                      />
                    </div>

                    <div className="flex-1 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-medium text-zinc-100">{item.title}</h3>
                        <div className="flex items-center gap-2">
                          <select
                            aria-label={\`Status for \${item.title}\`}
                            value={item.status}
                            onChange={(e) =>
                              handleUpdate(
                                item.movie_id,
                                e.target.value as WatchStatus,
                                noteDraft
                              )
                            }
                            className="rounded-md border border-zinc-800 bg-zinc-950 px-2 py-1 text-xs text-zinc-200"
                          >
                            {STATUS_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.label}
                              </option>
                            ))}
                          </select>

                          <button
                            type="button"
                            aria-label={\`Remove \${item.title}\`}
                            onClick={() => handleDelete(item.movie_id)}
                            className="rounded-md border border-zinc-800 p-1.5 text-zinc-400 hover:border-zinc-500 hover:text-zinc-100"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <input
                          value={noteDraft}
                          onChange={(e) =>
                            setDraftNotes((prev) => ({
                              ...prev,
                              [item.movie_id]: e.target.value,
                            }))
                          }
                          placeholder="Add a personal note..."
                          className="flex-1 rounded-md border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-xs text-zinc-200 outline-none focus:border-zinc-500"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            handleUpdate(item.movie_id, item.status, noteDraft)
                          }
                          className="rounded-md border border-zinc-800 px-3 py-1.5 text-xs text-zinc-200 hover:border-zinc-500"
                        >
                          Save note
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}`,
          explanation: 'Notice the `cancelled` flag inside the search useEffect—it stops an older slow search response from overwriting newer typing.',
        },
      },
    ],
    commonMistake: {
      mistake: 'Forgetting to handle loading, empty, and error states (only coding the "happy path").',
      whyItBreaks: 'When the backend is stopped or a search finds nothing, the screen looks frozen or blank with zero clue why.',
      fix: 'Always track loading/error state and show a plain-English banner when !res.ok or fetch() throws.',
    },
  },
  {
    id: 'build-verify',
    number: 'B3',
    title: 'Run & Verify End-to-End',
    sectionId: 'build',
    sectionLabel: 'Build the Full App',
    readTime: '5 min read',
    difficulty: 'Beginner',
    tagline: 'Boot both terminals, test every endpoint directly, and confirm data survives a full restart.',
    plainEnglish:
      'When something fails in a full-stack app, test from the bottom up: first verify the server responds directly, then verify the UI talks through Vite’s proxy, then verify SQLite actually kept your data after restarting.',
    whyItMatters:
      'A 2-minute sanity check isolates whether a bug lives in .env, Express, SQLite, Vite’s proxy, or React—saving hours of guessing.',
    prerequisites: ['B1: Wire the Backend', 'B2: Wire the Frontend'],
    steps: [
      {
        title: 'Run the backend and frontend in two Terminal tabs',
        body: 'Make sure .env exists in app/ with your real TMDB_READ_TOKEN before starting Tab 1.',
        code: {
          filename: 'Two Terminal Tabs',
          language: 'bash',
          code: `# Tab 1 — Express 5 + SQLite backend on :3001
bun run dev:server

# Tab 2 — Vite React frontend on :1420 (or bun run tauri dev for desktop)
bun run dev`,
          explanation: 'You should see "API listening on http://localhost:3001" in Tab 1 and "http://localhost:1420" in Tab 2.',
        },
      },
      {
        title: 'Smoke-test the API directly with curl',
        body: 'Open a third tab to test Express without involving React at all. If these return JSON cleanly, your backend and .env are solid.',
        code: {
          filename: 'Terminal Tab 3',
          language: 'bash',
          code: `# 1. Health check -> expects {"ok":true}
curl http://localhost:3001/api/health

# 2. TMDB proxy -> expects {"results":[...]}
curl "http://localhost:3001/api/movies/search?q=arrival"

# 3. Saved SQLite list -> expects {"items":[...]}
curl http://localhost:3001/api/watchlist`,
          explanation: 'On Windows PowerShell, use curl.exe instead of curl so PowerShell runs the real curl command.',
        },
      },
      {
        title: 'Run the 6-point browser & persistence check',
        body: 'Open http://localhost:1420 and walk through this quick check. If all six pass, your entire full-stack app works.',
        code: {
          filename: 'checklist.txt',
          language: 'text',
          code: `[ ] 1. Search "Arrival" -> posters load with release year & rating
[ ] 2. Click Save -> button changes to "Saved" & film appears below
[ ] 3. Change status to "Watching" + save a short personal note
[ ] 4. Stop Tab 1 (Ctrl+C), restart it, refresh browser -> film & note are STILL there
[ ] 5. Click Export JSON -> watchlist.json downloads with your saved records
[ ] 6. Click trash icon -> film disappears and stays gone after refresh`,
          explanation: 'Also run `bun run typecheck` to confirm zero TypeScript errors across both src/ and server/.',
        },
      },
    ],
    commonMistake: {
      mistake: 'Debugging React components when the actual problem is that Terminal Tab 1 (Express) is not running or missing .env.',
      whyItBreaks: 'Vite’s /api proxy returns a 500 or connection-refused error whenever nothing is listening on port 3001.',
      fix: 'Always verify `curl http://localhost:3001/api/health` first before editing frontend code.',
    },
  },
  {
    id: 'build-desktop',
    number: 'B4',
    title: 'Connect the Desktop Shell',
    sectionId: 'build',
    sectionLabel: 'Build the Full App',
    readTime: '5 min read',
    difficulty: 'Intermediate',
    tagline: 'Lock down Tauri’s Content Security Policy, verify Rust commands safely, and run inside a real OS window.',
    plainEnglish:
      'Your web app already works in Chrome. To make it a polished Tauri v2 desktop app, tighten its security policy so only trusted origins load, guard native Rust calls so browser mode never breaks, and launch it with bun run tauri dev.',
    whyItMatters:
      'Skipping CSP and browser-mode guards causes confusing blank images in production builds or crashes whenever someone opens the UI outside Tauri.',
    prerequisites: ['B3: Run & Verify End-to-End', 'Chapter 16: Tauri v2', 'Chapter 17: Rust (edition 2024)'],
    steps: [
      {
        title: 'Set a real Content Security Policy in tauri.conf.json',
        body: 'Replace "csp": null with an explicit allowlist so posters from image.tmdb.org and your local API work safely without opening the door to unknown scripts.',
        code: {
          filename: 'src-tauri/tauri.conf.json (security block)',
          language: 'json',
          code: `"security": {
  "csp": "default-src 'self'; img-src 'self' https://image.tmdb.org data:; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; connect-src 'self' http://localhost:3001 https://your-api.example.com"
}`,
          explanation: 'Replace https://your-api.example.com with your real hosted backend domain when you ship.',
        },
      },
      {
        title: 'Show an optional native summary using your Rust command',
        body: 'Use safeCollectionSummary() from Chapter 17 (which checks isTauri()) so the exact same React app works in both the desktop window and a normal browser.',
        code: {
          filename: 'src/components/CollectionBadge.tsx',
          language: 'tsx',
          code: `import { useEffect, useState } from 'react';
import { safeCollectionSummary } from '../lib/native';

export function CollectionBadge({ count }: { count: number }) {
  const [summary, setSummary] = useState('');

  useEffect(() => {
    safeCollectionSummary('Watchlist', count)
      .then(setSummary)
      .catch(() => setSummary(\`\${count} saved films\`));
  }, [count]);

  return (
    <span className="font-mono text-xs text-zinc-500">
      {summary}
    </span>
  );
}`,
          explanation: 'Drop <CollectionBadge count={watchlist.length} /> inside App.tsx’s header to see Rust answer live inside Tauri.',
        },
      },
      {
        title: 'Launch your full desktop app',
        body: 'Keep your Express server running in Tab 1 and start Tauri in Tab 2. Tauri automatically starts Vite and opens your native window.',
        code: {
          filename: 'Two Terminal Tabs',
          language: 'bash',
          code: `# Tab 1 — Express backend + SQLite
bun run dev:server

# Tab 2 — Native Tauri v2 window (auto-boots Vite)
bun run tauri dev`,
          explanation: 'Remember: for the final shareable installer (bunx tauri build), read S3 (Shipping to Production) to pick how your backend runs outside dev mode.',
        },
      },
    ],
    commonMistake: {
      mistake: 'Leaving "csp": null in production OR setting a strict CSP that forgets https://image.tmdb.org.',
      whyItBreaks: 'Null disables important browser security; forgetting image.tmdb.org silently blocks every single movie poster in the desktop window.',
      fix: 'Explicitly allow https://image.tmdb.org in img-src and Google Fonts in style-src/font-src.',
    },
  },
];

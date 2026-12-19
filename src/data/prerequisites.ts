import type { Lesson } from '../types/curriculum';

export const PREREQUISITE_LESSONS: Lesson[] = [
  {
    id: 'prereq-html',
    number: 'P1',
    title: 'HTML Basics',
    sectionId: 'prerequisites',
    sectionLabel: 'Prerequisites',
    readTime: '5 min read',
    difficulty: 'Beginner',
    tagline: 'The skeleton of every web page: metadata in <head>, visible elements in <body>, and interactive tags.',
    plainEnglish:
      'HTML describes what is on a page using tags wrapped in angle brackets like <button>Save</button>. Every HTML document has two halves: <head> (invisible setup like the tab title and fonts) and <body> (the buttons, text, and inputs users actually see).',
    whyItMatters:
      'React writes HTML-like tags (JSX) inside components, and index.html uses <head> to load your page title and Google Fonts.',
    prerequisites: ['None — start right here'],
    steps: [
      {
        title: 'Know the <head> and <body> document shell',
        body: 'The browser reads <head> first to set the tab title, mobile viewport width, and font stylesheets. Everything visible lives inside <body>.',
        code: {
          filename: 'index.html',
          language: 'html',
          code: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>My Movie App</title>
    <!-- Font links and stylesheets go here -->
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`,
          explanation: 'In a React + Vite app, <div id="root"></div> is the empty anchor where React draws your entire interface.',
        },
      },
      {
        title: 'Use core layout and interactive tags',
        body: 'You can build almost any screen with a handful of tags: <div> groups elements, <h1>–<h3> mark headings, <p> holds paragraphs, <button> handles clicks, and <input> accepts typing.',
        code: {
          filename: 'example.html',
          language: 'html',
          code: `<div class="search-bar">
  <h1>Find a film</h1>
  <p>Search by title and save favorites locally.</p>

  <label for="movie-query">Movie title</label>
  <input id="movie-query" type="text" placeholder="Type a movie..." />
  <button type="button">Search</button>
</div>`,
          explanation: 'Always add type="button" on clickable buttons that are not submitting a form, so they never accidentally reload the page.',
        },
      },
      {
        title: 'Forms, links, and images',
        body: 'Use <form> to group inputs that submit on Enter, <a> for clickable navigation links, and <img> with an alt description for images.',
        code: {
          filename: 'example.html',
          language: 'html',
          code: `<form>
  <input name="note" placeholder="Add a short note" />
  <button type="submit">Save note</button>
</form>

<a href="#docs">Read the docs</a>
<img src="poster.jpg" alt="Poster for Arrival" />`,
          explanation: 'Screen readers read the alt text aloud and browsers show it if an image fails to load.',
        },
      },
    ],
    commonMistake: {
      mistake: 'Putting visible text inside <head>, or leaving off closing tags like </div>.',
      whyItBreaks: 'Browsers ignore or hide content placed in <head>, and unclosed tags swallow the rest of the layout below them.',
      fix: 'Keep titles, meta tags, and font <link> tags in <head>, keep all visible UI in <body>, and close every paired tag cleanly.',
    },
  },
  {
    id: 'prereq-css',
    number: 'P2',
    title: 'CSS Basics',
    sectionId: 'prerequisites',
    sectionLabel: 'Prerequisites',
    readTime: '6 min read',
    difficulty: 'Beginner',
    tagline: 'Control spacing, rows, and multi-column layouts using the box model, flexbox, and grid.',
    plainEnglish:
      'If HTML is the frame of a house, CSS is the spacing, paint, and furniture layout. Four concepts cover 90% of day-to-day UI work: padding (space inside a box), margin (space outside), flexbox (lining items up in one row or column), and grid (rows and columns together).',
    whyItMatters:
      'Tailwind CSS v4 (Chapter 04) is simply shorthand class names for these exact CSS rules—once you recognize them, Tailwind reads like plain English.',
    prerequisites: ['P1: HTML Basics'],
    steps: [
      {
        title: 'Understand padding, border, and margin',
        body: 'Every element is a rectangle. Padding pushes content inward from the border, border draws the outline, and margin pushes neighboring boxes away.',
        code: {
          filename: 'box-model.css',
          language: 'css',
          code: `.card {
  padding: 16px;            /* inner breathing room (Tailwind: p-4) */
  border: 1px solid #27272a;/* subtle outline       (Tailwind: border) */
  border-radius: 8px;       /* rounded corners      (Tailwind: rounded-lg) */
  margin-bottom: 12px;      /* space below card     (Tailwind: mb-3) */
}`,
          explanation: 'Inside = padding. Outside = margin. Tailwind uses a 4px scale, so p-4 equals 16px and mb-3 equals 12px.',
        },
      },
      {
        title: 'Align items in one direction with Flexbox',
        body: 'Flexbox arranges children along a single line (horizontal row by default) and makes centering or pushing items to opposite ends effortless.',
        code: {
          filename: 'header.css',
          language: 'css',
          code: `.toolbar {
  display: flex;                  /* Tailwind: flex */
  align-items: center;            /* Tailwind: items-center */
  justify-content: space-between; /* Tailwind: justify-between */
  gap: 12px;                      /* Tailwind: gap-3 */
}`,
          explanation: 'Use gap instead of putting margins on every child—it only adds space between items, never on the outer edges.',
        },
      },
      {
        title: 'Build card rows and page layouts with CSS Grid',
        body: 'Grid divides a container into neat equal columns and automatically wraps items onto the next row.',
        code: {
          filename: 'grid.css',
          language: 'css',
          code: `.poster-grid {
  display: grid;                         /* Tailwind: grid */
  grid-template-columns: repeat(3, 1fr); /* Tailwind: grid-cols-3 */
  gap: 16px;                             /* Tailwind: gap-4 */
}`,
          explanation: '1fr means “one equal share of the remaining space.” Three 1fr columns always stay balanced.',
        },
      },
    ],
    commonMistake: {
      mistake: 'Adding margins to every button to separate them, then fighting uneven left/right edges.',
      whyItBreaks: 'Outer items get extra margin that knocks them out of alignment with headings and cards.',
      fix: 'Turn the parent into display: flex or display: grid and use gap to space children evenly.',
    },
  },
  {
    id: 'prereq-js',
    number: 'P3',
    title: 'JavaScript Essentials',
    sectionId: 'prerequisites',
    sectionLabel: 'Prerequisites',
    readTime: '7 min read',
    difficulty: 'Beginner',
    tagline: 'Functions, arrays, objects, and destructuring—the exact JS syntax you will see in every React file.',
    plainEnglish:
      'You do not need to memorize all of JavaScript before building apps. Almost every React component and Express route repeats the same five patterns: const variables, arrow functions, array .map()/.filter(), object destructuring, and copying arrays without mutating them.',
    whyItMatters:
      'Every component in Chapter 01 (React 19) is a JavaScript function that takes destructured props and turns arrays of data into visible UI.',
    prerequisites: ['None'],
    steps: [
      {
        title: 'Variables and arrow functions',
        body: 'Default to const (cannot be reassigned). Use let only when a value genuinely needs to change later. Arrow functions are a short way to write reusable logic.',
        code: {
          filename: 'basics.js',
          language: 'js',
          code: `const appName = 'Watchlist';
let count = 0;
count = 1;

function double(n) {
  return n * 2;
}

// Same function written as an arrow function:
const addOne = (n) => n + 1;

// Template literal for building strings cleanly:
const message = \`\${appName} has \${addOne(count)} saved films.\`;`,
          explanation: 'Backticks (`) let you drop variables straight inside a string using ${...}.',
        },
      },
      {
        title: 'Transform arrays with .map(), .filter(), and spread (...)',
        body: '.map() turns every item into something new (like a list of cards). .filter() keeps only items matching a rule. Spread (...) builds a brand-new array instead of mutating the old one.',
        code: {
          filename: 'arrays.js',
          language: 'js',
          code: `const movies = [
  { id: 1, title: 'Arrival', watched: true },
  { id: 2, title: 'Dune', watched: false },
];

// Pick only unwatched movies
const remaining = movies.filter((m) => !m.watched);

// Extract just the titles
const titles = movies.map((m) => m.title); // ['Arrival', 'Dune']

// Add a movie without changing the original array
const nextMovies = [...movies, { id: 3, title: 'Her', watched: false }];`,
          explanation: 'React detects updates by checking if you returned a new array—that is why [...movies, newItem] is preferred over movies.push(...).',
        },
      },
      {
        title: 'Unpack values cleanly with destructuring',
        body: 'Destructuring pulls properties straight out of an object or array into local variables with matching names.',
        code: {
          filename: 'destructuring.js',
          language: 'js',
          code: `const movie = { title: 'Arrival', year: 2016, rating: 7.9 };

// Pull out fields by name
const { title, year } = movie;

// Very common in React component parameters:
function MovieTitle({ title, year }) {
  return \`\${title} (\${year})\`;
}

// Array destructuring (used by React's useState):
const [saved, setSaved] = [false, () => {}];`,
          explanation: 'When you see function Card({ title }) or const [open, setOpen] = useState(false), that is just destructuring.',
        },
      },
    ],
    commonMistake: {
      mistake: 'Using var everywhere or forgetting return inside curly-brace arrow functions.',
      whyItBreaks: 'Writing (m) => { m.title } with braces returns undefined unless you explicitly type return.',
      fix: 'Use const by default, and either omit braces for one-line returns ((m) => m.title) or write an explicit return inside { ... }.',
    },
  },
  {
    id: 'prereq-async',
    number: 'P4',
    title: 'Promises & async/await',
    sectionId: 'prerequisites',
    sectionLabel: 'Prerequisites',
    readTime: '6 min read',
    difficulty: 'Beginner',
    tagline: 'Wait for slow tasks—like API calls and file reads—without freezing the rest of your app.',
    plainEnglish:
      'Asking a server for movie data takes time (maybe 200ms). Instead of freezing the whole screen until the answer arrives, JavaScript hands back a Promise—a ticket representing a future result that will eventually succeed (resolve) or fail (reject). async/await lets you wait for that ticket in clean, top-to-bottom code.',
    whyItMatters:
      'fetch() (Chapter 07), Express 5 async routes (Chapter 08), TMDB search (Chapter 13), and Tauri Rust invoke() (Chapter 17) all return Promises.',
    prerequisites: ['P3: JavaScript Essentials'],
    steps: [
      {
        title: 'Write readable async functions with await',
        body: 'Mark a function with async to unlock the await keyword inside it. await pauses only that function until the Promise finishes, keeping the UI responsive.',
        code: {
          filename: 'fetch-example.js',
          language: 'js',
          code: `async function loadHealth() {
  const response = await fetch('/api/health');
  const data = await response.json();
  return data;
}

// Note: calling an async function always returns a Promise.`,
          explanation: 'Both fetch() and response.json() take time, so both need await.',
        },
      },
      {
        title: 'Handle failures with try/catch and response.ok',
        body: 'If the network drops, await throws an error you catch in catch. Even trickier: a 404 or 500 server reply does NOT throw automatically—check response.ok first.',
        code: {
          filename: 'safe-fetch.js',
          language: 'js',
          code: `async function fetchMovie(id) {
  try {
    const res = await fetch(\`/api/movies/\${id}\`);

    if (!res.ok) {
      throw new Error(\`Server returned HTTP \${res.status}\`);
    }

    return await res.json();
  } catch (err) {
    console.error('Could not load movie:', err);
    return null;
  }
}`,
          explanation: 'Checking if (!res.ok) prevents trying to parse an HTML error page as JSON.',
        },
      },
    ],
    commonMistake: {
      mistake: 'Forgetting await before fetch(...) or response.json().',
      whyItBreaks: 'Without await, your variable holds Promise { <pending> } instead of the actual movie data, so data.title is undefined.',
      fix: 'Always mark the enclosing function async and place await before every call that returns a Promise.',
    },
  },
  {
    id: 'prereq-terminal',
    number: 'P5',
    title: 'Terminal & Node.js',
    sectionId: 'prerequisites',
    sectionLabel: 'Prerequisites',
    readTime: '5 min read',
    difficulty: 'Beginner',
    tagline: 'Move around folders, run scripts, stop servers, and verify Node.js v22.5+ from the command line.',
    plainEnglish:
      'The terminal (Terminal on macOS/Linux, PowerShell on Windows) is simply a text-based way to navigate folders and tell tools like Node, Bun, and Rust what to do. You only need five commands to feel completely comfortable.',
    whyItMatters:
      'Every install command, dev server (bun run dev, bun run dev:server), type check, and Tauri build runs in the terminal. SQLite also requires Node.js v22.5 or newer.',
    prerequisites: ['None'],
    steps: [
      {
        title: 'Navigate folders with pwd, ls, and cd',
        body: 'You are always standing inside one “current folder.” Print where you are, list what is inside, and move into or out of subfolders.',
        code: {
          filename: 'Terminal',
          language: 'bash',
          code: `# Print your current folder path
pwd

# List files inside this folder (use "dir" on older Windows cmd)
ls

# Move into the "app" folder
cd app

# Move back up one parent folder
cd ..`,
          explanation: 'Tip: type "cd " and drag a folder straight into Terminal to paste its path automatically.',
        },
      },
      {
        title: 'Check your Node.js, Bun, and Rust versions',
        body: 'Built-in SQLite (node:sqlite) only exists in Node.js v22.5 or newer. Confirm all three tools respond cleanly before starting.',
        code: {
          filename: 'Terminal',
          language: 'bash',
          code: `# Must be v22.5.0 or higher for node:sqlite
node -v

# Package manager & script runner
bun -v

# Native desktop compiler (needed for Tauri v2)
rustc --version`,
          explanation: 'If you get "command not found" right after installing a tool, close Terminal completely and open a fresh window.',
        },
      },
      {
        title: 'Start and stop long-running commands',
        body: 'Dev servers keep running until you stop them, which means that terminal tab stays busy. Open a second tab for another server, and press Ctrl+C to quit.',
        code: {
          filename: 'Terminal',
          language: 'bash',
          code: `# Stop a running server (same shortcut on macOS, Windows, and Linux):
# Press Ctrl + C in that terminal tab

# Clear a cluttered terminal screen
clear`,
          explanation: 'Pressing Up Arrow recalls your previous command so you rarely have to retype long lines.',
        },
      },
    ],
    commonMistake: {
      mistake: 'Running bun run dev from your home folder instead of inside the app/ project folder.',
      whyItBreaks: 'Tools look for package.json in the folder you are currently standing in; outside app/, it does not exist.',
      fix: 'Run ls to confirm you see package.json before running bun, tsx, or tauri commands.',
    },
  },
  {
    id: 'prereq-http',
    number: 'P6',
    title: 'HTTP & Status Codes',
    sectionId: 'prerequisites',
    sectionLabel: 'Prerequisites',
    readTime: '5 min read',
    difficulty: 'Beginner',
    tagline: 'How your frontend talks to your backend: verbs (GET, POST, DELETE) and reply codes (200–500).',
    plainEnglish:
      'Every time your React app asks Express for data, it sends an HTTP request made of a URL (like /api/watchlist), a method describing the action (GET = read, POST = create, DELETE = remove), and optional JSON data. Express replies with a numbered status code telling the browser how it went.',
    whyItMatters:
      'Understanding these four verbs and five status codes makes reading and writing Express 5 routes (Chapter 08) and fetch() calls (Chapter 07) immediate.',
    prerequisites: ['P4: Promises & async/await'],
    steps: [
      {
        title: 'Match HTTP methods to the job',
        body: 'Different methods let the same URL (/api/watchlist) handle reading, saving, and deleting cleanly.',
        code: {
          filename: 'http-verbs.txt',
          language: 'text',
          code: `GET    /api/watchlist      # Read data (changes nothing)
POST   /api/watchlist      # Send new JSON data to save
DELETE /api/watchlist/550  # Delete an existing record by ID`,
          explanation: 'When sending JSON with POST, include the header "Content-Type: application/json" so Express knows how to read it.',
        },
      },
      {
        title: 'Read the 6 status codes you will see most',
        body: 'Status codes fall into clean families: 2xx = success, 4xx = caller mistake, 5xx = server bug.',
        code: {
          filename: 'status-codes.js',
          language: 'js',
          code: `const STATUS_CODES = {
  200: 'OK — request succeeded (standard GET/DELETE reply)',
  201: 'Created — a new record was saved (standard POST reply)',
  400: 'Bad Request — missing or invalid input from the client',
  401: 'Unauthorized — missing or wrong API token / login',
  404: 'Not Found — that URL or record ID does not exist',
  500: 'Internal Server Error — something crashed on the server',
};`,
          explanation: '4xx means check what the frontend sent. 5xx means check the terminal running your Express server for the error message.',
        },
      },
    ],
    commonMistake: {
      mistake: 'Sending a POST request with JSON.stringify(...) while forgetting the Content-Type header.',
      whyItBreaks: 'Without Content-Type: application/json, express.json() skips parsing and req.body arrives empty (undefined).',
      fix: 'Always pass headers: { "Content-Type": "application/json" } when sending a JSON body in fetch().',
    },
  },
  {
    id: 'prereq-sql',
    number: 'P7',
    title: 'SQL Basics',
    sectionId: 'prerequisites',
    sectionLabel: 'Prerequisites',
    readTime: '6 min read',
    difficulty: 'Beginner',
    tagline: 'Create tables and read, insert, update, or remove rows using the five everyday SQL verbs.',
    plainEnglish:
      'Think of a SQL database table like a strict spreadsheet: every column has a name and a type (TEXT for words, INTEGER for whole numbers), and every row is one record. SQL is simply the short English-like language you use to create tables and ask for rows.',
    whyItMatters:
      'Chapter 10 (SQLite with node:sqlite) stores your app’s permanent data inside a single file using these exact statements.',
    prerequisites: ['P5: Terminal & Node.js'],
    steps: [
      {
        title: 'Define a table with CREATE TABLE',
        body: 'List each column name, its data type, and simple safety rules like NOT NULL (required) or UNIQUE (no duplicates).',
        code: {
          filename: 'schema.sql',
          language: 'sql',
          code: `CREATE TABLE IF NOT EXISTS watchlist (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  movie_id INTEGER NOT NULL UNIQUE,
  title TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'planned'
);`,
          explanation: 'IF NOT EXISTS ensures restarting your server never crashes when the table is already created.',
        },
      },
      {
        title: 'Insert, read, update, and delete rows',
        body: 'These four verbs are called CRUD (Create, Read, Update, Delete). Notice the ? placeholders—those keep user values separate from the SQL command.',
        code: {
          filename: 'queries.sql',
          language: 'sql',
          code: `-- Create a row
INSERT INTO watchlist (movie_id, title) VALUES (?, ?);

-- Read rows newest first
SELECT movie_id, title, status FROM watchlist ORDER BY id DESC;

-- Update one specific row
UPDATE watchlist SET status = ? WHERE movie_id = ?;

-- Delete one specific row
DELETE FROM watchlist WHERE movie_id = ?;`,
          explanation: 'Never glue user input directly into SQL strings—always pass values into ? placeholders using prepared statements.',
        },
      },
    ],
    commonMistake: {
      mistake: 'Running UPDATE or DELETE without a WHERE clause.',
      whyItBreaks: 'Without WHERE, SQL applies the change to every single row in the entire table—wiping out all saved records.',
      fix: 'Always include WHERE id = ? (or another unique column) on every UPDATE and DELETE statement.',
    },
  },
  {
    id: 'prereq-node-fs',
    number: 'P8',
    title: 'Reading Files with node:fs',
    sectionId: 'prerequisites',
    sectionLabel: 'Prerequisites',
    readTime: '4 min read',
    difficulty: 'Beginner',
    tagline: 'Safely check folders, build cross-platform paths, and read text files using built-in Node modules.',
    plainEnglish:
      'Browser JavaScript cannot read arbitrary files on your computer for security reasons, but Node.js on your server can. The built-in node:fs (filesystem) and node:path modules let you read text files like .env and create folders like data/ without installing any package.',
    whyItMatters:
      'Both Chapter 10 (creating the data/ folder for SQLite) and Chapter 12 (reading your secret .env file) rely directly on these four functions.',
    prerequisites: ['P3: JavaScript Essentials', 'P5: Terminal & Node.js'],
    steps: [
      {
        title: 'Build safe file paths with node:path',
        body: 'Windows uses backslashes (\\) while macOS and Linux use forward slashes (/). path.resolve and path.join pick the right separator automatically.',
        code: {
          filename: 'paths.ts',
          language: 'ts',
          code: `import path from 'node:path';

// Folder where you launched the terminal command (your app/ root)
const root = process.cwd();

// Build safe paths on macOS, Linux, and Windows
const envPath = path.resolve(root, '.env');
const dbPath = path.join(root, 'data', 'app.db');`,
          explanation: 'The "node:" prefix makes it crystal clear the module is built right into Node.js, not downloaded from npm.',
        },
      },
      {
        title: 'Check, read, and create folders with node:fs',
        body: 'Always verify a file exists before reading it, pass "utf8" so you get a readable string (not raw bytes), and use recursive: true when creating folders.',
        code: {
          filename: 'files.ts',
          language: 'ts',
          code: `import fs from 'node:fs';
import path from 'node:path';

const envPath = path.resolve(process.cwd(), '.env');

if (fs.existsSync(envPath)) {
  // Always pass 'utf8' to receive plain text
  const text = fs.readFileSync(envPath, 'utf8');
  console.log(text.split(/\\r?\\n/));
}

// Create data/ safely (does nothing if it already exists)
const dataDir = path.resolve(process.cwd(), 'data');
fs.mkdirSync(dataDir, { recursive: true });`,
          explanation: 'Splitting with /\\r?\\n/ handles both Windows (\\r\\n) and macOS/Linux (\\n) line endings cleanly.',
        },
      },
    ],
    commonMistake: {
      mistake: 'Calling fs.readFileSync(filePath) without "utf8" or forgetting fs.existsSync().',
      whyItBreaks: 'Without "utf8", Node returns a binary Buffer instead of text; reading a missing file crashes your server at startup.',
      fix: 'Check fs.existsSync(filePath) first and always pass "utf8" as the second argument when reading text files.',
    },
  },
];

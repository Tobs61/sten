import Prism from 'prismjs';
import 'prismjs/components/prism-markup';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-clike';
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-tsx';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-toml';
import 'prismjs/components/prism-rust';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-powershell';
import 'prismjs/components/prism-sql';

const LANGUAGE_MAP: Record<string, string> = {
  ts: 'typescript',
  typescript: 'typescript',
  tsx: 'tsx',
  js: 'javascript',
  javascript: 'javascript',
  jsx: 'jsx',
  json: 'json',
  css: 'css',
  html: 'markup',
  xml: 'markup',
  markup: 'markup',
  toml: 'toml',
  rust: 'rust',
  rs: 'rust',
  bash: 'bash',
  sh: 'bash',
  shell: 'bash',
  powershell: 'powershell',
  ps1: 'powershell',
  sql: 'sql',
};

const TERMINAL_LANGUAGES = new Set(['bash', 'sh', 'shell', 'powershell', 'ps1']);

export function isTerminalLanguage(language: string): boolean {
  return TERMINAL_LANGUAGES.has(language.toLowerCase());
}

export function tokenizeCode(code: string, language: string): Array<string | Prism.Token> {
  const key = LANGUAGE_MAP[language.toLowerCase()] ?? 'plain';
  const grammar = Prism.languages[key];
  if (!grammar) {
    return [code];
  }
  return Prism.tokenize(code, grammar);
}

export function getTokenClassName(type: string, alias?: string | string[]): string {
  const aliases = Array.isArray(alias) ? alias : alias ? [alias] : [];
  const names = [type, ...aliases];

  for (const name of names) {
    switch (name) {
      case 'comment':
      case 'prolog':
      case 'doctype':
      case 'cdata':
        return 'text-zinc-500';
      case 'keyword':
      case 'atrule':
      case 'important':
      case 'rule':
        return 'text-violet-300';
      case 'string':
      case 'char':
      case 'attr-value':
      case 'template-string':
      case 'inserted':
        return 'text-emerald-300';
      case 'number':
      case 'boolean':
      case 'constant':
      case 'symbol':
      case 'unit':
        return 'text-amber-300';
      case 'function':
      case 'function-name':
      case 'macro':
      case 'assign-left':
        return 'text-sky-300';
      case 'class-name':
      case 'builtin':
      case 'namespace':
      case 'table':
      case 'maybe-class-name':
        return 'text-cyan-200';
      case 'tag':
      case 'selector':
      case 'regex':
      case 'deleted':
        return 'text-rose-300';
      case 'property':
      case 'attr-name':
      case 'key':
      case 'variable':
      case 'parameter':
        return 'text-zinc-100';
      case 'operator':
      case 'punctuation':
        return 'text-zinc-400';
      default:
        break;
    }
  }

  return 'text-zinc-200';
}

import { Fragment, type ReactNode, useMemo, useState } from 'react';
import type Prism from 'prismjs';
import { Check, Copy } from 'lucide-react';
import type { CodeBlock as CodeBlockType } from '../types/curriculum';
import {
  getTokenClassName,
  isTerminalLanguage,
  tokenizeCode,
} from '../utils/syntax';

interface CodeBlockProps {
  block: CodeBlockType;
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      return document.execCommand('copy');
    } finally {
      document.body.removeChild(textarea);
    }
  }
}

function renderTokens(
  tokens: Array<string | Prism.Token>,
  keyPrefix = ''
): ReactNode[] {
  return tokens.map((token, index) => {
    const key = `${keyPrefix}-${index}`;
    if (typeof token === 'string') {
      return <Fragment key={key}>{token}</Fragment>;
    }

    const className = getTokenClassName(token.type, token.alias);
    const content = Array.isArray(token.content)
      ? renderTokens(token.content, key)
      : typeof token.content === 'string'
        ? token.content
        : renderTokens([token.content], key);

    return (
      <span key={key} className={className}>
        {content}
      </span>
    );
  });
}

function HighlightedCode({
  code,
  language,
}: {
  code: string;
  language: string;
}) {
  const nodes = useMemo(
    () => renderTokens(tokenizeCode(code, language), language),
    [code, language]
  );
  return <>{nodes}</>;
}

interface TerminalLine {
  kind: 'blank' | 'comment' | 'command';
  text: string;
  commandIndex?: number;
}

function parseTerminalLines(code: string): TerminalLine[] {
  let commandCount = 0;
  return code.split('\n').map((raw) => {
    const trimmed = raw.trim();
    if (trimmed === '') {
      return { kind: 'blank', text: '' };
    }
    if (trimmed.startsWith('#')) {
      return { kind: 'comment', text: raw };
    }
    const line: TerminalLine = {
      kind: 'command',
      text: raw,
      commandIndex: commandCount,
    };
    commandCount += 1;
    return line;
  });
}

export function CodeBlock({ block }: CodeBlockProps) {
  const [copiedHeader, setCopiedHeader] = useState(false);
  const [copiedLine, setCopiedLine] = useState<number | null>(null);

  const isTerminal = isTerminalLanguage(block.language);
  const isPowerShell =
    block.language.toLowerCase() === 'powershell' ||
    block.language.toLowerCase() === 'ps1';

  const terminalLines = useMemo(
    () => (isTerminal ? parseTerminalLines(block.code) : []),
    [isTerminal, block.code]
  );

  const runnableCommands = useMemo(
    () =>
      terminalLines
        .filter((line) => line.kind === 'command')
        .map((line) => line.text),
    [terminalLines]
  );

  const hasMultipleCommands = isTerminal && runnableCommands.length > 1;

  const handleHeaderCopy = async () => {
    const textToCopy = isTerminal
      ? runnableCommands.join('\n')
      : block.code;
    const ok = await copyTextToClipboard(textToCopy);
    if (ok) {
      setCopiedHeader(true);
      window.setTimeout(() => setCopiedHeader(false), 1800);
    }
  };

  const handleLineCopy = async (command: string, index: number) => {
    const ok = await copyTextToClipboard(command);
    if (ok) {
      setCopiedLine(index);
      window.setTimeout(() => {
        setCopiedLine((current) => (current === index ? null : current));
      }, 1800);
    }
  };

  return (
    <div className="mt-4 overflow-hidden rounded-lg border border-zinc-800 bg-[#0d0d10]">
      <div className="flex items-center justify-between gap-4 border-b border-zinc-800/90 bg-zinc-950 px-4 py-2">
        <div className="flex min-w-0 items-center gap-2 text-xs text-zinc-500">
          <span className="truncate font-mono text-zinc-200">{block.filename}</span>
          <span aria-hidden="true" className="text-zinc-700">
            ·
          </span>
          <span className="shrink-0 font-mono text-zinc-500">{block.language}</span>
        </div>

        <button
          type="button"
          onClick={handleHeaderCopy}
          className="inline-flex items-center gap-1.5 rounded px-2 py-1 text-xs font-medium text-zinc-400 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:bg-zinc-900 hover:text-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-300"
          aria-label={
            hasMultipleCommands
              ? `Copy all commands from ${block.filename}`
              : `Copy code from ${block.filename}`
          }
        >
          {copiedHeader ? (
            <>
              <Check className="h-3.5 w-3.5 text-zinc-100" aria-hidden="true" />
              <span className="text-zinc-100">Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{hasMultipleCommands ? 'Copy all' : 'Copy'}</span>
            </>
          )}
        </button>
      </div>

      {isTerminal ? (
        <div className="py-3 font-mono text-[13px] leading-[1.65]">
          {terminalLines.map((line, i) => {
            if (line.kind === 'blank') {
              return <div key={`blank-${i}`} className="h-2.5" aria-hidden="true" />;
            }

            if (line.kind === 'comment') {
              return (
                <div
                  key={`comment-${i}`}
                  className="px-4 py-0.5 text-xs text-zinc-500 select-none"
                >
                  {line.text}
                </div>
              );
            }

            const cmdIdx = line.commandIndex ?? i;
            const isCopied = copiedLine === cmdIdx;

            return (
              <div
                key={`cmd-${i}`}
                className="group flex items-center gap-3 px-4 py-1 transition-colors hover:bg-zinc-900/60"
              >
                <div className="flex min-w-0 flex-1 items-baseline gap-2.5 overflow-x-auto">
                  <span
                    className="shrink-0 text-zinc-600 select-none"
                    aria-hidden="true"
                  >
                    {isPowerShell ? '>' : '$'}
                  </span>
                  <code className="whitespace-pre text-zinc-200">
                    <HighlightedCode code={line.text} language={block.language} />
                  </code>
                </div>

                {hasMultipleCommands && (
                  <button
                    type="button"
                    onClick={() => handleLineCopy(line.text, cmdIdx)}
                    aria-label={`Copy command: ${line.text}`}
                    title="Copy command"
                    className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-300 ${
                      isCopied
                        ? 'bg-zinc-800 text-zinc-100'
                        : 'text-zinc-500 hover:bg-zinc-800 hover:text-zinc-100'
                    }`}
                  >
                    {isCopied ? (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <pre className="overflow-x-auto p-4 text-[13px] leading-[1.65] text-zinc-200">
          <code>
            <HighlightedCode code={block.code} language={block.language} />
          </code>
        </pre>
      )}

      <div className="border-t border-zinc-800/80 bg-zinc-950/60 px-4 py-2.5 text-xs leading-relaxed text-zinc-400">
        {block.explanation}
      </div>
    </div>
  );
}

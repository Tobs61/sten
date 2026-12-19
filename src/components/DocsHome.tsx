import { ArrowRight, Check } from 'lucide-react';
import { LESSONS, SECTIONS } from '../data/curriculum';
import {
  DOCS_QUICK_FINDER,
  LESSON_META,
  SECTION_BEGINNER_NOTE,
  SECTION_LAYER_HINT,
} from '../data/lessonMeta';

interface DocsHomeProps {
  completedIds: string[];
  lastLessonId: string | null;
  onSelectLesson: (id: string) => void;
}

const LESSON_BY_ID = Object.fromEntries(LESSONS.map((l) => [l.id, l]));

export function DocsHome({
  completedIds,
  lastLessonId,
  onSelectLesson,
}: DocsHomeProps) {
  const firstPrereq = LESSONS.find((l) => l.sectionId === 'prerequisites') ?? LESSONS[0];
  const firstStack = LESSONS.find((l) => l.sectionId === 'frontend') ?? LESSONS[0];
  const continueLesson =
    lastLessonId && lastLessonId !== firstPrereq.id && lastLessonId !== firstStack.id
      ? LESSON_BY_ID[lastLessonId]
      : null;

  return (
    <div className="max-w-3xl">
      {/* Intro */}
      <header className="border-b border-zinc-800/80 pb-8">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
          <span className="font-mono">Docs · Overview</span>
          <span className="font-mono tabular-nums">
            {completedIds.length}/{LESSONS.length} guides read
          </span>
        </div>

        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
          What’s in this stack, and where to find it.
        </h1>

        <p className="mt-3.5 text-base leading-relaxed text-zinc-400">
          You don’t need to know all 17 technologies—or even the basics—before opening Docs. Start with the 8 short <span className="text-zinc-200">Prerequisites</span> if you’re new, or jump straight to the exact chapter you need below.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onSelectLesson(firstPrereq.id)}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-zinc-100 px-4 py-2 text-xs font-medium text-zinc-950 whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-white"
          >
            <span>Start Prerequisites ({firstPrereq.number})</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onSelectLesson(firstStack.id)}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-zinc-800 bg-[#0d0d10] px-4 py-2 text-xs font-medium text-zinc-200 whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:border-zinc-500 hover:text-white"
          >
            <span>Jump to {firstStack.number}. {firstStack.title}</span>
          </button>

          {continueLesson && (
            <button
              type="button"
              onClick={() => onSelectLesson(continueLesson.id)}
              className="inline-flex items-center justify-center gap-1.5 px-1 py-2 text-xs font-medium text-zinc-400 whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-zinc-100"
            >
              <span>
                Continue {continueLesson.number}. {continueLesson.title}
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
            </button>
          )}
        </div>
      </header>

      {/* Before You Start */}
      <section className="border-b border-zinc-800/80 py-10">
        <p className="font-mono text-xs text-zinc-500">01 · Before you dive in</p>
        <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-zinc-50">
          What you need to know first
        </h2>

        <div className="mt-5 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-zinc-800 bg-zinc-800 sm:grid-cols-3">
          <div className="bg-[#0d0d10] p-4">
            <h3 className="text-xs font-semibold text-zinc-100">
              Minimum background
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-zinc-400">
              None required. Everything assumed by the chapters—HTML, CSS, JS, async/await, Terminal, HTTP, SQL, and <span className="font-mono text-zinc-300">node:fs</span>—is taught inside{' '}
              <button
                type="button"
                onClick={() => onSelectLesson(firstPrereq.id)}
                className="text-zinc-200 underline underline-offset-4 cursor-pointer hover:text-white"
              >
                Prerequisites (P1–P8)
              </button>
              .
            </p>
          </div>

          <div className="bg-[#0d0d10] p-4">
            <h3 className="text-xs font-semibold text-zinc-100">
              How chapters are tagged
            </h3>
            <ul className="mt-2 space-y-1.5 text-xs text-zinc-400">
              <li>
                <span className="font-mono text-sky-300">Edit file</span> — update a file you already have
              </li>
              <li>
                <span className="font-mono text-emerald-300">Create file</span> — add a brand-new file
              </li>
              <li>
                <span className="font-mono text-amber-300">Run in terminal</span> — paste and run a command
              </li>
              <li>
                <span className="font-mono text-zinc-500">Example only</span> — just read to learn, don’t copy
              </li>
            </ul>
          </div>

          <div className="bg-[#0d0d10] p-4">
            <h3 className="text-xs font-semibold text-zinc-100">
              Two ways to read
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-zinc-400">
              Skim <span className="font-mono text-zinc-200">P1 → P8</span> first if you’re new, then follow <span className="font-mono text-zinc-200">01 → 17</span> in order—or jump straight to any topic below.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Finder: What I want to do -> Which page */}
      <section className="border-b border-zinc-800/80 py-10">
        <p className="font-mono text-xs text-zinc-500">02 · Quick finder</p>
        <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-zinc-50">
          Which page do I open?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          Not sure where a topic lives? Match what you’re trying to build with the right chapter.
        </p>

        <dl className="mt-5 divide-y divide-zinc-800/80 overflow-hidden rounded-lg border border-zinc-800 bg-[#0d0d10]">
          {DOCS_QUICK_FINDER.map((item) => (
            <div
              key={item.need}
              className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
            >
              <div className="min-w-0">
                <dt className="text-sm font-medium text-zinc-100">{item.need}</dt>
                <dd className="mt-0.5 text-xs leading-relaxed text-zinc-500">
                  {item.detail}
                </dd>
              </div>
              <div className="flex flex-wrap gap-1.5 sm:justify-end sm:shrink-0">
                {item.lessonIds.map((id) => {
                  const lesson = LESSON_BY_ID[id];
                  if (!lesson) return null;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onSelectLesson(id)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-xs text-zinc-300 whitespace-nowrap cursor-pointer transition-colors hover:border-zinc-500 hover:text-white"
                    >
                      <span className="font-mono text-[10px] text-zinc-500 tabular-nums">
                        {lesson.number}
                      </span>
                      <span>{lesson.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </dl>
      </section>

      {/* Complete Tech Stack Explained */}
      <section className="py-10">
        <p className="font-mono text-xs text-zinc-500">03 · Tech stack explained</p>
        <h2 className="mt-1.5 text-xl font-semibold tracking-tight text-zinc-50">
          What every piece of the stack does
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          A plain-English summary of the 8 prerequisite guides and all 17 stack chapters, grouped by layer. Click any row to open its full guide.
        </p>

        <div className="mt-8 space-y-10">
          {SECTIONS.map((section) => {
            const items = LESSONS.filter((l) => l.sectionId === section.id);
            const layerHint = SECTION_LAYER_HINT[section.id];
            const beginnerNote = SECTION_BEGINNER_NOTE[section.id];
            const doneCount = items.filter((l) => completedIds.includes(l.id)).length;

            return (
              <div key={section.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-zinc-800/80 pb-2.5">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <span className="font-mono text-xs text-zinc-600 tabular-nums">
                      {section.number}
                    </span>
                    <h3 className="text-base font-semibold text-zinc-100">
                      {section.title}
                    </h3>
                    {layerHint && (
                      <span className="font-mono text-[11px] text-zinc-500">
                        · {layerHint}
                      </span>
                    )}
                  </div>
                  <span className="font-mono text-[11px] text-zinc-600 tabular-nums">
                    {doneCount}/{items.length} read
                  </span>
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                  {beginnerNote ?? section.description}
                </p>

                <ul className="mt-4 divide-y divide-zinc-800/70 overflow-hidden rounded-lg border border-zinc-800 bg-[#0d0d10]">
                  {items.map((lesson) => {
                    const meta = LESSON_META[lesson.id];
                    const done = completedIds.includes(lesson.id);

                    return (
                      <li key={lesson.id}>
                        <button
                          type="button"
                          onClick={() => onSelectLesson(lesson.id)}
                          className="group flex w-full items-start justify-between gap-4 px-4 py-3.5 text-left cursor-pointer transition-colors hover:bg-zinc-900/60"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                              <span className="font-mono text-[11px] text-zinc-600 tabular-nums">
                                {lesson.number}
                              </span>
                              <span className="text-sm font-medium text-zinc-100 group-hover:text-white">
                                {lesson.title}
                              </span>
                              {meta && (
                                <span className="font-mono text-[10px] text-zinc-500">
                                  {meta.statusLabel}
                                </span>
                              )}
                              {done && (
                                <Check
                                  className="h-3.5 w-3.5 text-zinc-300"
                                  aria-label="Completed"
                                />
                              )}
                            </div>

                            <p className="mt-1 text-xs leading-relaxed text-zinc-400 sm:pl-6">
                              {meta?.shortRole ?? lesson.tagline}
                            </p>
                          </div>

                          <div className="flex shrink-0 items-center gap-3 pt-0.5">
                            <span className="hidden font-mono text-[11px] text-zinc-600 sm:inline">
                              {lesson.readTime.replace(' read', '')}
                            </span>
                            <ArrowRight
                              className="h-3.5 w-3.5 text-zinc-600 transition-transform group-hover:translate-x-0.5 group-hover:text-zinc-200"
                              aria-hidden="true"
                            />
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

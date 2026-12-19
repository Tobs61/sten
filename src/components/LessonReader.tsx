import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  LayoutGrid,
  Search,
  X,
} from 'lucide-react';
import { LESSONS, SECTIONS } from '../data/curriculum';
import {
  LAYER_DEFS,
  LESSON_META,
  SECTION_LAYER_HINT,
  type StepAction,
} from '../data/lessonMeta';
import type { Lesson } from '../types/curriculum';
import { CodeBlock } from './CodeBlock';
import { DocsHome } from './DocsHome';

interface LessonReaderProps {
  activeLessonId: string | null;
  lastLessonId: string | null;
  onSelectLesson: (id: string | null) => void;
  completedIds: string[];
  onToggleComplete: (id: string) => void;
}

const ACTION_LABEL: Record<StepAction, string> = {
  create: 'Create file',
  edit: 'Edit file',
  run: 'Run in terminal',
  example: 'Example only',
};

const ACTION_STYLE: Record<StepAction, string> = {
  create: 'text-emerald-300',
  edit: 'text-sky-300',
  run: 'text-amber-300',
  example: 'text-zinc-500',
};

export function LessonReader({
  activeLessonId,
  lastLessonId,
  onSelectLesson,
  completedIds,
  onToggleComplete,
}: LessonReaderProps) {
  const [mobileIndexOpen, setMobileIndexOpen] = useState(false);
  const [sidebarQuery, setSidebarQuery] = useState('');
  const contentTopRef = useRef<HTMLDivElement>(null);

  const normalizedQuery = sidebarQuery.trim().toLowerCase();
  const visibleLessons = useMemo(() => {
    if (!normalizedQuery) return LESSONS;
    return LESSONS.filter((lesson) => {
      const role = LESSON_META[lesson.id]?.shortRole ?? '';
      return (
        lesson.title.toLowerCase().includes(normalizedQuery) ||
        lesson.number.toLowerCase().includes(normalizedQuery) ||
        lesson.sectionLabel.toLowerCase().includes(normalizedQuery) ||
        role.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [normalizedQuery]);

  const activeIndex = useMemo(
    () => (activeLessonId ? LESSONS.findIndex((l) => l.id === activeLessonId) : -1),
    [activeLessonId]
  );
  const activeLesson: Lesson | null =
    activeIndex >= 0 ? (LESSONS[activeIndex] ?? null) : null;
  const meta = activeLesson ? LESSON_META[activeLesson.id] : undefined;
  const prevLesson = activeIndex > 0 ? LESSONS[activeIndex - 1] : null;
  const nextLesson =
    activeIndex >= 0 && activeIndex < LESSONS.length - 1
      ? LESSONS[activeIndex + 1]
      : null;
  const isCompleted = activeLesson ? completedIds.includes(activeLesson.id) : false;

  useEffect(() => {
    contentTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [activeLessonId]);

  const handleChooseLesson = (id: string | null) => {
    onSelectLesson(id);
    setMobileIndexOpen(false);
  };

  const indexContent = (
    <nav aria-label="Documentation chapters" className="space-y-6">
      <div className="space-y-2">
        <div className="flex items-baseline justify-between px-2 text-xs text-zinc-500">
          <span>Docs</span>
          <span className="font-mono tabular-nums">
            {completedIds.length}/{LESSONS.length}
          </span>
        </div>

        <button
          type="button"
          onClick={() => handleChooseLesson(null)}
          className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[13px] cursor-pointer transition-colors ${
            activeLesson === null
              ? 'bg-zinc-900 font-medium text-zinc-100'
              : 'text-zinc-400 hover:text-zinc-200'
          }`}
        >
          <LayoutGrid className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Overview</span>
        </button>

        <div className="relative pt-1">
          <Search
            className="pointer-events-none absolute left-2.5 top-[calc(50%+2px)] h-3.5 w-3.5 -translate-y-1/2 text-zinc-600"
            aria-hidden="true"
          />
          <input
            type="search"
            value={sidebarQuery}
            onChange={(e) => setSidebarQuery(e.target.value)}
            placeholder="Filter guides..."
            aria-label="Filter documentation guides"
            className="w-full rounded-md border border-zinc-800/90 bg-zinc-950 py-1.5 pl-8 pr-7 text-xs text-zinc-200 placeholder:text-zinc-600 outline-none transition-colors focus:border-zinc-600"
          />
          {sidebarQuery && (
            <button
              type="button"
              onClick={() => setSidebarQuery('')}
              aria-label="Clear filter"
              className="absolute right-2 top-[calc(50%+2px)] -translate-y-1/2 text-zinc-500 cursor-pointer hover:text-zinc-200"
            >
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {visibleLessons.length === 0 ? (
        <p className="px-2 text-xs text-zinc-500">
          No guides match “{sidebarQuery.trim()}”.
        </p>
      ) : (
        SECTIONS.map((section) => {
          const items = visibleLessons.filter((l) => l.sectionId === section.id);
          if (items.length === 0) return null;
          const layerHint = SECTION_LAYER_HINT[section.id];
        return (
          <div key={section.id}>
            <div className="mb-1.5 flex items-baseline justify-between gap-2 px-2">
              <p className="text-[11px] font-medium text-zinc-400">
                {section.title}
              </p>
              {layerHint && (
                <span className="font-mono text-[10px] text-zinc-600">
                  {layerHint}
                </span>
              )}
            </div>
            <ul className="space-y-0.5">
              {items.map((lesson) => {
                const active = activeLesson?.id === lesson.id;
                const done = completedIds.includes(lesson.id);
                return (
                  <li key={lesson.id}>
                    <button
                      type="button"
                      onClick={() => handleChooseLesson(lesson.id)}
                      className={`flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-[13px] cursor-pointer transition-colors ${
                        active
                          ? 'bg-zinc-900 font-medium text-zinc-100'
                          : 'text-zinc-500 hover:text-zinc-200'
                      }`}
                    >
                      <span className="flex min-w-0 items-baseline gap-2">
                        <span
                          className={`font-mono text-[11px] tabular-nums shrink-0 ${
                            active ? 'text-zinc-400' : 'text-zinc-700'
                          }`}
                        >
                          {lesson.number}
                        </span>
                        <span className="truncate">{lesson.title}</span>
                      </span>
                      {done && (
                        <Check
                          className="h-3.5 w-3.5 shrink-0 text-zinc-300"
                          aria-label="Completed"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        );
        })
      )}
    </nav>
  );

  return (
    <div className="mx-auto max-w-5xl px-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-12">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3 lg:py-12">
          <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-2">
            {indexContent}
          </div>
        </aside>

        {/* Mobile Chapter Switcher */}
        <div className="border-b border-zinc-800/80 py-4 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileIndexOpen((prev) => !prev)}
            className="flex w-full items-center justify-between rounded-md border border-zinc-800 bg-[#0d0d10] px-3.5 py-2.5 text-left text-sm cursor-pointer"
          >
            <span className="truncate font-medium text-zinc-100">
              {activeLesson
                ? `${activeLesson.number}. ${activeLesson.title}`
                : 'Overview — Stack Guide'}
            </span>
            <ChevronDown
              className={`h-4 w-4 shrink-0 text-zinc-500 transition-transform ${
                mobileIndexOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {mobileIndexOpen && (
            <div className="mt-3 max-h-[60vh] overflow-y-auto rounded-lg border border-zinc-800 bg-[#0d0d10] p-4">
              {indexContent}
            </div>
          )}
        </div>

        {/* Focused Reading Column or Docs Home */}
        <div
          ref={contentTopRef}
          className="py-10 lg:col-span-9 lg:py-12 scroll-mt-16"
        >
          {activeLesson === null ? (
            <DocsHome
              completedIds={completedIds}
              lastLessonId={lastLessonId}
              onSelectLesson={(id) => handleChooseLesson(id)}
            />
          ) : (
            <article className="max-w-2xl">
              {/* Back to Docs Home */}
              <button
                type="button"
                onClick={() => handleChooseLesson(null)}
                className="mb-4 inline-flex items-center gap-1.5 text-xs text-zinc-500 cursor-pointer transition-colors hover:text-zinc-200"
              >
                <ArrowLeft className="h-3 w-3" aria-hidden="true" />
                <span>Docs Overview</span>
              </button>

              {/* Chapter Header */}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-500">
                <span>{activeLesson.sectionLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {(() => {
                    const isStack =
                      activeLesson.sectionId === 'frontend' ||
                      activeLesson.sectionId === 'backend' ||
                      activeLesson.sectionId === 'services' ||
                      activeLesson.sectionId === 'desktop';
                    const total = isStack
                      ? LESSONS.filter(
                          (l) =>
                            l.sectionId === 'frontend' ||
                            l.sectionId === 'backend' ||
                            l.sectionId === 'services' ||
                            l.sectionId === 'desktop'
                        ).length
                      : LESSONS.filter((l) => l.sectionId === activeLesson.sectionId)
                          .length;
                    return `${activeLesson.number} of ${total}`;
                  })()}
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeLesson.readTime}</span>
              </div>

              <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <h1 className="text-3xl font-semibold tracking-tight text-zinc-50">
                  {activeLesson.title}
                </h1>

                <button
                  type="button"
                  onClick={() => onToggleComplete(activeLesson.id)}
                  className={`inline-flex items-center justify-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    isCompleted
                      ? 'border-zinc-100 bg-zinc-100 text-zinc-950 hover:bg-white'
                      : 'border-zinc-800 text-zinc-300 hover:border-zinc-500 hover:text-zinc-100'
                  }`}
                >
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isCompleted ? 'Completed' : 'Mark read'}</span>
                </button>
              </div>

            <p className="mt-3 text-base leading-relaxed text-zinc-400">
              {activeLesson.tagline}
            </p>

            {/* Visual Layer Locator + Start-Here Orientation */}
            {meta && (
              <section
                aria-label="Where this fits and what to do"
                className="mt-7 overflow-hidden rounded-lg border border-zinc-800 bg-[#0d0d10]"
              >
                {/* Active layer strip */}
                <div className="border-b border-zinc-800/80 bg-zinc-950/70 px-4 py-3">
                  <div className="mb-2 flex items-center justify-between gap-2 text-[11px]">
                    <span className="text-zinc-500">Where this lives in your app</span>
                    <span className="font-mono text-zinc-300">{meta.statusLabel}</span>
                  </div>
                  <div className="grid grid-cols-5 gap-1.5">
                    {LAYER_DEFS.map((layer) => {
                      const active = meta.layers.includes(layer.id);
                      return (
                        <div
                          key={layer.id}
                          className={`rounded-md border px-2 py-2 text-center transition-colors ${
                            active
                              ? 'border-zinc-300 bg-zinc-900 text-zinc-50'
                              : 'border-zinc-800/70 bg-transparent text-zinc-600'
                          }`}
                        >
                          <div className="text-[11px] font-medium leading-tight">
                            {layer.label}
                          </div>
                          <div
                            className={`mt-0.5 truncate font-mono text-[10px] ${
                              active ? 'text-zinc-400' : 'text-zinc-700'
                            }`}
                          >
                            {layer.sub}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* First move after Start Here */}
                <div className="px-4 py-3.5">
                  <p className="text-[11px] font-medium text-zinc-500">
                    What to do in your <span className="font-mono text-zinc-300">app/</span> folder
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-200">
                    {meta.startPoint}
                  </p>
                </div>

                {/* 3-step visual mental model */}
                <div className="border-t border-zinc-800/80 bg-zinc-950/40 px-4 py-3">
                  <p className="mb-2 text-[11px] font-medium text-zinc-500">
                    How it works
                  </p>
                  <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-2">
                    {meta.flow.map((item, idx) => (
                      <div
                        key={item}
                        className="flex flex-1 items-center gap-2 min-w-0"
                      >
                        <div className="flex-1 rounded border border-zinc-800/90 bg-zinc-950 px-2.5 py-1.5 text-xs text-zinc-300">
                          <span className="mr-1.5 font-mono text-[10px] text-zinc-600">
                            {idx + 1}
                          </span>
                          {item}
                        </div>
                        {idx < meta.flow.length - 1 && (
                          <ArrowRight
                            className="hidden h-3 w-3 shrink-0 text-zinc-600 sm:block"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            )}

            {/* Concise 2-column Overview */}
            <section className="mt-8 grid grid-cols-1 gap-6 border-b border-zinc-800/80 pb-8 sm:grid-cols-2">
              <div>
                <h2 className="text-xs font-medium text-zinc-500">In plain English</h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {activeLesson.plainEnglish}
                </p>
              </div>
              <div>
                <h2 className="text-xs font-medium text-zinc-500">Why your app uses it</h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {activeLesson.whyItMatters}
                </p>
                {activeLesson.prerequisites.length > 0 && (
                  <p className="mt-3 text-xs text-zinc-500">
                    Needs: {activeLesson.prerequisites.join(' · ')}
                  </p>
                )}
              </div>
            </section>

            {/* Clear legend for step tags */}
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-zinc-500">
              <span>Step tags:</span>
              <span className="font-mono text-sky-300">Edit file</span>
              <span className="font-mono text-emerald-300">Create file</span>
              <span className="font-mono text-amber-300">Run in terminal</span>
              <span className="font-mono text-zinc-500">Example only</span>
            </div>

            {/* Steps */}
            <section className="mt-6 space-y-10">
              {activeLesson.steps.map((step, index) => {
                const action: StepAction | undefined = meta?.stepActions[index];
                return (
                  <div key={step.title}>
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <span className="font-mono text-xs tabular-nums text-zinc-600">
                        0{index + 1}
                      </span>
                      {action && (
                        <span className={`font-mono text-[11px] ${ACTION_STYLE[action]}`}>
                          {ACTION_LABEL[action]}
                        </span>
                      )}
                      {action && (
                        <span aria-hidden="true" className="text-zinc-800">
                          ·
                        </span>
                      )}
                      <h2 className="text-base font-medium text-zinc-100">
                        {step.title}
                      </h2>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {step.body}
                    </p>
                    {step.code && <CodeBlock block={step.code} />}
                  </div>
                );
              })}
            </section>

            {/* Common Mistake */}
            <section className="mt-12 rounded-lg border border-zinc-800/90 bg-[#0d0d10] p-5">
              <p className="text-xs font-medium text-zinc-500">Watch out for</p>
              <p className="mt-2 text-sm font-medium text-zinc-100">
                {activeLesson.commonMistake.mistake}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                {activeLesson.commonMistake.whyItBreaks}
              </p>
              <p className="mt-3 border-t border-zinc-800/80 pt-3 text-sm text-zinc-200">
                <span className="font-medium text-zinc-100">Fix: </span>
                {activeLesson.commonMistake.fix}
              </p>
            </section>

            {/* Previous / Next */}
            <nav
              aria-label="Documentation pagination"
              className="mt-10 flex flex-col gap-3 border-t border-zinc-800/80 pt-6 sm:flex-row sm:justify-between"
            >
              <div>
                {prevLesson ? (
                  <button
                    type="button"
                    onClick={() => handleChooseLesson(prevLesson.id)}
                    className="inline-flex items-center gap-2 text-sm text-zinc-400 cursor-pointer transition-colors hover:text-zinc-100"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {prevLesson.number}. {prevLesson.title}
                    </span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleChooseLesson(null)}
                    className="inline-flex items-center gap-2 text-sm text-zinc-400 cursor-pointer transition-colors hover:text-zinc-100"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Docs Overview</span>
                  </button>
                )}
              </div>

              <div>
                {nextLesson ? (
                  <button
                    type="button"
                    onClick={() => handleChooseLesson(nextLesson.id)}
                    className="inline-flex items-center gap-2 text-sm font-medium text-zinc-100 cursor-pointer transition-colors hover:text-white"
                  >
                    <span>
                      Next: {nextLesson.number}. {nextLesson.title}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleChooseLesson(null)}
                    className="inline-flex items-center gap-2 text-sm font-medium text-zinc-100 cursor-pointer transition-colors hover:text-white"
                  >
                    <span>Back to Docs Overview</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </nav>
            </article>
          )}
        </div>
      </div>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { Header, type ViewId } from './components/Header';
import { LessonReader } from './components/LessonReader';
import { Quickstart } from './components/Quickstart';
import { LESSONS } from './data/curriculum';

const STORAGE_KEYS = {
  setupSteps: 'sten_setup_steps_v4',
  completedLessons: 'sten_completed_lessons_v1',
  lastLesson: 'sten_last_lesson_v1',
} as const;

function readStringArray(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string')
      : [];
  } catch {
    return [];
  }
}

function parseHashRoute(hash: string): { view: ViewId; lessonId?: string } | null {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) return null;
  if (cleaned === 'start') return { view: 'start' };
  if (cleaned === 'docs') return { view: 'docs' };
  if (cleaned.startsWith('docs/')) {
    const id = cleaned.slice('docs/'.length);
    if (LESSONS.some((l) => l.id === id)) {
      return { view: 'docs', lessonId: id };
    }
    return { view: 'docs' };
  }
  return null;
}

function formatHash(view: ViewId, lessonId: string | null): string {
  if (view === 'start') return '#start';
  return lessonId ? `#docs/${lessonId}` : '#docs';
}

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>(() => {
    const route = parseHashRoute(window.location.hash);
    return route ? route.view : 'start';
  });
  const [doneSteps, setDoneSteps] = useState<string[]>(() =>
    readStringArray(STORAGE_KEYS.setupSteps)
  );
  const [completedLessons, setCompletedLessons] = useState<string[]>(() =>
    readStringArray(STORAGE_KEYS.completedLessons)
  );
  const [activeLessonId, setActiveLessonId] = useState<string | null>(() => {
    const route = parseHashRoute(window.location.hash);
    return route?.lessonId ?? null;
  });
  const [lastLessonId, setLastLessonId] = useState<string | null>(() => {
    const route = parseHashRoute(window.location.hash);
    if (route?.lessonId) return route.lessonId;
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.lastLesson);
      if (saved && LESSONS.some((l) => l.id === saved)) return saved;
    } catch {
      // ignore
    }
    return null;
  });

  useEffect(() => {
    const nextHash = formatHash(activeView, activeLessonId);
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  }, [activeView, activeLessonId]);

  useEffect(() => {
    const onHashChange = () => {
      const route = parseHashRoute(window.location.hash);
      if (!route) return;
      setActiveView(route.view);
      if (route.view === 'docs') {
        setActiveLessonId(route.lessonId ?? null);
        if (route.lessonId) {
          setLastLessonId(route.lessonId);
        }
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.setupSteps, JSON.stringify(doneSteps));
    } catch {
      // ignore
    }
  }, [doneSteps]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEYS.completedLessons,
        JSON.stringify(completedLessons)
      );
    } catch {
      // ignore
    }
  }, [completedLessons]);

  useEffect(() => {
    try {
      if (lastLessonId) {
        localStorage.setItem(STORAGE_KEYS.lastLesson, lastLessonId);
      } else {
        localStorage.removeItem(STORAGE_KEYS.lastLesson);
      }
    } catch {
      // ignore
    }
  }, [lastLessonId]);

  const handleToggleStep = (stepId: string) => {
    setDoneSteps((prev) =>
      prev.includes(stepId) ? prev.filter((id) => id !== stepId) : [...prev, stepId]
    );
  };

  const handleToggleLesson = (lessonId: string) => {
    setCompletedLessons((prev) =>
      prev.includes(lessonId)
        ? prev.filter((id) => id !== lessonId)
        : [...prev, lessonId]
    );
  };

  const handleSelectView = (view: ViewId) => {
    if (view === 'docs') {
      setActiveLessonId(null);
    }
    setActiveView(view);
  };

  const handleSelectLesson = (lessonId: string | null) => {
    setActiveLessonId(lessonId);
    if (lessonId) {
      setLastLessonId(lessonId);
    }
  };

  const handleOpenLesson = (lessonId: string) => {
    if (LESSONS.some((l) => l.id === lessonId)) {
      setActiveLessonId(lessonId);
      setLastLessonId(lessonId);
      setActiveView('docs');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleReset = () => {
    setDoneSteps([]);
    setCompletedLessons([]);
    setActiveLessonId(null);
    setLastLessonId(null);
    setActiveView('start');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100">
      <Header activeView={activeView} onSelectView={handleSelectView} />

      <main>
        {activeView === 'start' && (
          <Quickstart
            doneSteps={doneSteps}
            onToggleStep={handleToggleStep}
            onOpenLesson={handleOpenLesson}
            onOpenDocs={() => {
              setActiveLessonId(null);
              setActiveView('docs');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeView === 'docs' && (
          <LessonReader
            activeLessonId={activeLessonId}
            lastLessonId={lastLessonId}
            onSelectLesson={handleSelectLesson}
            completedIds={completedLessons}
            onToggleComplete={handleToggleLesson}
          />
        )}
      </main>

      <footer className="border-t border-zinc-800/80">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-7 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-medium tracking-[0.12em] text-zinc-300">STEN</span>
          <div className="flex items-center gap-5">
            <span>Progress saved in your browser</span>
            {(doneSteps.length > 0 || completedLessons.length > 0) && (
              <button
                type="button"
                onClick={handleReset}
                className="text-zinc-400 underline underline-offset-4 cursor-pointer hover:text-zinc-100"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}

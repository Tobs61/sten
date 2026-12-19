import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type ViewId = 'start' | 'docs';

interface HeaderProps {
  activeView: ViewId;
  onSelectView: (view: ViewId) => void;
}

const NAV_ITEMS: { id: ViewId; label: string }[] = [
  { id: 'start', label: 'Start Here' },
  { id: 'docs', label: 'Docs' },
];

export function Header({ activeView, onSelectView }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (view: ViewId) => {
    onSelectView(view);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/80 bg-[#09090b]/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-8 px-6">
        {/* Zone 1: Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('start')}
          className="text-sm font-semibold tracking-[0.14em] text-zinc-100 whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-400"
        >
          STEN
        </button>

        {/* Zone 2: Minimal nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden sm:flex items-center gap-7 text-[13px]"
        >
          {NAV_ITEMS.map((item) => {
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-400 ${
                  active
                    ? 'font-medium text-zinc-100'
                    : 'text-zinc-500 hover:text-zinc-200'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[1.05rem] h-px bg-zinc-100"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNav(activeView === 'start' ? 'docs' : 'start')}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-zinc-100 px-3.5 py-1.5 text-xs font-medium text-zinc-950 whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400"
          >
            {activeView === 'start' ? 'Open Docs' : 'Start Here'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="inline-flex sm:hidden h-9 w-9 items-center justify-center rounded-md border border-zinc-800 text-zinc-200 cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-zinc-800 bg-[#09090b] px-6 py-3 sm:hidden"
        >
          <div className="flex flex-col divide-y divide-zinc-900">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`py-2.5 text-left text-sm cursor-pointer ${
                  activeView === item.id
                    ? 'font-medium text-zinc-100'
                    : 'text-zinc-400'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

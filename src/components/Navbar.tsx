import { Command, Moon, Sun } from 'lucide-react';

export type NavSectionId = 'hello' | 'about-me' | 'projects' | 'contact-me';

interface NavbarProps {
  activeSection: NavSectionId;
  themeMode: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenPalette: () => void;
  onNavigate: (id: NavSectionId) => void;
}

const LEFT_TABS: Array<{ id: NavSectionId; label: string }> = [
  { id: 'hello', label: '_hello' },
  { id: 'about-me', label: '_about-me' },
  { id: 'projects', label: '_projects' },
];

/**
 * Sticky IDE window header bar replicating the Figma V.2.1 bordered tab layout
 * with warm amber active underline (#FFB86A) and Ctrl+K command palette launcher.
 */
export function Navbar({
  activeSection,
  themeMode,
  onToggleTheme,
  onOpenPalette,
  onNavigate,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[#CBD5E1] bg-white/95 backdrop-blur-md dark:border-[#314158] dark:bg-[#0F172B]/95">
      <div className="flex flex-wrap items-center justify-between">
        <div className="flex items-center">
          <a
            href="#hello"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('hello');
            }}
            className="flex items-center px-4 py-3.5 text-sm font-medium text-slate-700 transition hover:text-slate-950 sm:w-[270px] sm:px-6 dark:text-[#90A1B9] dark:hover:text-[#F8FAFC]"
          >
            shivansh-hingve
          </a>

          <nav className="hidden items-center md:flex" aria-label="Primary IDE navigation">
            {LEFT_TABS.map((tab, idx) => {
              const isActive = activeSection === tab.id;
              return (
                <a
                  key={tab.id}
                  href={`#${tab.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(tab.id);
                  }}
                  className={`border-r border-[#CBD5E1] px-6 py-3.5 text-sm transition dark:border-[#314158] ${
                    idx === 0 ? 'border-l' : ''
                  } ${
                    isActive
                      ? 'border-b-[3px] border-b-[#FFB86A] font-medium text-slate-950 dark:text-[#F8FAFC]'
                      : 'border-b-[3px] border-b-transparent text-slate-600 hover:text-slate-950 dark:text-[#90A1B9] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {tab.label}
                </a>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center">
          <div className="flex items-center gap-2 px-3 py-2">
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command palette"
              className="inline-flex items-center gap-1.5 rounded border border-[#CBD5E1] bg-slate-100 px-2.5 py-1.5 text-xs text-slate-700 transition hover:bg-slate-200 dark:border-[#314158] dark:bg-[#020618] dark:text-[#90A1B9] dark:hover:text-[#F8FAFC]"
            >
              <Command className="h-3.5 w-3.5 text-[#615FFF]" />
              <span className="hidden sm:inline">quick-jump</span>
              <kbd className="rounded bg-white px-1 text-[10px] text-slate-500 ring-1 ring-slate-300 dark:bg-[#1D293D] dark:text-slate-300 dark:ring-[#314158]">
                Ctrl+K
              </kbd>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${themeMode === 'dark' ? 'light' : 'dark'} theme`}
              className="rounded border border-[#CBD5E1] bg-white p-1.5 text-slate-700 transition hover:bg-slate-100 dark:border-[#314158] dark:bg-[#020618] dark:text-[#90A1B9] dark:hover:text-[#F8FAFC]"
            >
              {themeMode === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>

          <a
            href="#contact-me"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('contact-me');
            }}
            className={`hidden border-l border-[#CBD5E1] px-6 py-3.5 text-sm transition sm:block dark:border-[#314158] ${
              activeSection === 'contact-me'
                ? 'border-b-[3px] border-b-[#FFB86A] font-medium text-slate-950 dark:text-[#F8FAFC]'
                : 'border-b-[3px] border-b-transparent text-slate-600 hover:text-slate-950 dark:text-[#90A1B9] dark:hover:text-[#F8FAFC]'
            }`}
          >
            _contact-me
          </a>
        </div>
      </div>

      {/* Mobile IDE tab strip */}
      <nav
        className="flex border-t border-[#CBD5E1] md:hidden dark:border-[#314158]"
        aria-label="Mobile IDE navigation"
      >
        {[...LEFT_TABS, { id: 'contact-me' as const, label: '_contact-me' }].map((tab) => {
          const isActive = activeSection === tab.id;
          return (
            <a
              key={tab.id}
              href={`#${tab.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(tab.id);
              }}
              className={`flex-1 border-r border-[#CBD5E1] py-2 text-center text-[11px] last:border-r-0 dark:border-[#314158] ${
                isActive
                  ? 'border-b-2 border-b-[#FFB86A] font-semibold text-slate-950 dark:text-[#F8FAFC]'
                  : 'text-slate-600 dark:text-[#90A1B9]'
              }`}
            >
              {tab.label}
            </a>
          );
        })}
      </nav>
    </header>
  );
}

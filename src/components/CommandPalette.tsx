import { useEffect, useMemo, useState } from 'react';
import { Copy, FileDown, Search, Sparkles, X } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/projects';
import type { ProjectId } from '../types/portfolio';

interface PaletteAction {
  id: string;
  label: string;
  category: string;
  hint: string;
  run: () => void;
}

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onJumpScenario: (projectId: ProjectId, scenarioId: string) => void;
  onCopyEmail: () => void;
}

/**
 * Keyboard-first Ctrl+K launcher allowing recruiters and engineers to jump
 * to projects, trigger workflow failure scenarios, or download monographs.
 */
export function CommandPalette({
  isOpen,
  onClose,
  onJumpScenario,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) setQuery('');
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const actions = useMemo<PaletteAction[]>(() => {
    const projectJumps = PROJECTS.flatMap((project) => [
      {
        id: `jump-${project.id}`,
        label: `Go to ${project.name}`,
        category: 'Section',
        hint: project.orderLabel,
        run: () => {
          document.getElementById(project.id)?.scrollIntoView({ behavior: 'smooth' });
        },
      },
      ...project.scenarios.map((sc) => ({
        id: `scenario-${project.id}-${sc.id}`,
        label: `${project.shortName}: Run "${sc.label}" Animation`,
        category: 'Workflow',
        hint: sc.badge,
        run: () => onJumpScenario(project.id, sc.id),
      })),
      {
        id: `pdf-${project.id}`,
        label: `Download ${project.pdfLabel}`,
        category: 'PDF',
        hint: 'Monograph',
        run: () => {
          window.open(project.pdfUrl, '_blank', 'noopener,noreferrer');
        },
      },
    ]);

    return [
      ...projectJumps,
      {
        id: 'copy-email',
        label: `Copy email (${PROFILE.email})`,
        category: 'Contact',
        hint: 'Clipboard',
        run: onCopyEmail,
      },
      {
        id: 'open-cda',
        label: 'Open Live CodeDebugArena Deployment',
        category: 'Live App',
        hint: 'External',
        run: () => {
          window.open(PROFILE.cdaLive, '_blank', 'noopener,noreferrer');
        },
      },
    ];
  }, [onCopyEmail, onJumpScenario]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q),
    );
  }, [actions, query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/65 px-4 pt-20 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio command palette"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to project, trigger SIGKILL / Blind Gate / LCEL, or download PDF..."
            className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="rounded p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ul className="max-h-80 overflow-y-auto divide-y divide-slate-100 p-2 dark:divide-slate-800/70">
          {filtered.length === 0 ? (
            <li className="px-3 py-6 text-center text-xs text-slate-500">
              No matching command found.
            </li>
          ) : (
            filtered.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    item.run();
                    onClose();
                  }}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-xs transition hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <div className="flex items-center gap-2.5">
                    {item.category === 'PDF' ? (
                      <FileDown className="h-3.5 w-3.5 text-indigo-500" />
                    ) : item.category === 'Contact' ? (
                      <Copy className="h-3.5 w-3.5 text-emerald-500" />
                    ) : (
                      <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                    )}
                    <span className="font-medium text-slate-900 dark:text-slate-100">
                      {item.label}
                    </span>
                  </div>
                  <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[10px] text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                    {item.hint}
                  </span>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

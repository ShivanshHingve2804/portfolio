import { useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronRight,
  Cpu,
  Database,
  ExternalLink,
  Layers,
  ShieldCheck,
  Workflow,
  X,
} from 'lucide-react';
import { ACCENT_THEMES, PROJECTS } from '../data/projects';
import type { ProjectId } from '../types/portfolio';
import { AdditionalSystems } from './AdditionalSystems';
import { ProjectSection } from './ProjectSection';

interface FilterOption {
  id: string;
  label: string;
  matchProjects: ProjectId[];
}

const FILTER_OPTIONS: FilterOption[] = [
  { id: 'python', label: 'Python', matchProjects: ['adorchestrator', 'cda', 'rag'] },
  { id: 'temporal', label: 'Temporal / Sagas', matchProjects: ['adorchestrator'] },
  { id: 'docker', label: 'Docker Sandbox', matchProjects: ['adorchestrator', 'cda'] },
  { id: 'faiss', label: 'FAISS / LangChain', matchProjects: ['rag'] },
  { id: 'postgres', label: 'PostgreSQL / Redis', matchProjects: ['adorchestrator'] },
  { id: 'fastapi', label: 'FastAPI / SSE', matchProjects: ['adorchestrator', 'cda'] },
];

const CARD_ICONS: Record<ProjectId, typeof Workflow> = {
  adorchestrator: Workflow,
  cda: ShieldCheck,
  rag: Cpu,
};

interface ProjectsWorkspaceProps {
  forcedScenarios: Partial<Record<ProjectId, { id: string; nonce: number }>>;
}

/**
 * Figma `_projects` IDE workspace featuring left filter checkboxes, open editor
 * tabs, Project 1..3 overview cards, and full-width workflow showcase chapters
 * directly under each project.
 */
export function ProjectsWorkspace({ forcedScenarios }: ProjectsWorkspaceProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);

  const toggleFilter = (id: string) => {
    setSelectedFilters((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const visibleProjects = useMemo(() => {
    if (selectedFilters.length === 0) return PROJECTS;
    const allowed = new Set<ProjectId>();
    for (const fid of selectedFilters) {
      const opt = FILTER_OPTIONS.find((f) => f.id === fid);
      opt?.matchProjects.forEach((pid) => allowed.add(pid));
    }
    return PROJECTS.filter((p) => allowed.has(p.id));
  }, [selectedFilters]);

  const activeFilterLabel =
    selectedFilters.length === 0
      ? 'all-flagships (3)'
      : selectedFilters
          .map((id) => FILTER_OPTIONS.find((f) => f.id === id)?.label ?? id)
          .join('; ');

  return (
    <section
      id="projects"
      className="scroll-mt-14 border-b border-[#CBD5E1] dark:border-[#314158]"
    >
      <div className="flex flex-col lg:flex-row">
        {/* Left Filter Sidebar matching Figma node 26535:4370 */}
        <aside className="border-b border-[#CBD5E1] lg:w-[310px] lg:shrink-0 lg:border-b-0 lg:border-r dark:border-[#314158]">
          <button
            type="button"
            onClick={() => setSidebarOpen((p) => !p)}
            className="flex w-full items-center gap-2 border-b border-[#CBD5E1] px-5 py-3 text-left text-sm font-medium text-slate-950 dark:border-[#314158] dark:text-[#F8FAFC]"
          >
            {sidebarOpen ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronRight className="h-4 w-4" />
            )}
            <span>projects</span>
          </button>

          {sidebarOpen && (
            <div className="space-y-2.5 p-4">
              {FILTER_OPTIONS.map((opt) => {
                const checked = selectedFilters.includes(opt.id);
                return (
                  <label
                    key={opt.id}
                    className="flex cursor-pointer items-center gap-4 rounded px-2 py-1 text-xs transition hover:bg-slate-100 dark:hover:bg-white/5"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleFilter(opt.id)}
                      className="sr-only"
                    />
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-[2px] border transition ${
                        checked
                          ? 'border-[#62748E] bg-[#62748E] text-white'
                          : 'border-[#62748E] bg-white dark:bg-[#0F172B]'
                      }`}
                    >
                      {checked && <Check className="h-3.5 w-3.5" />}
                    </span>
                    <span
                      className={
                        checked
                          ? 'font-medium text-slate-950 dark:text-[#F8FAFC]'
                          : 'text-slate-600 dark:text-[#90A1B9]'
                      }
                    >
                      {opt.label}
                    </span>
                  </label>
                );
              })}

              {selectedFilters.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedFilters([])}
                  className="mt-2 inline-flex items-center gap-1 rounded border border-[#314158] px-2.5 py-1 text-[11px] text-slate-600 hover:text-slate-950 dark:text-[#90A1B9] dark:hover:text-[#F8FAFC]"
                >
                  <X className="h-3 w-3" />
                  <span>clear filters</span>
                </button>
              )}

              <div className="mt-4 rounded-[8px] border border-[#CBD5E1] bg-slate-50 p-3 text-[11px] leading-relaxed text-slate-600 dark:border-[#314158] dark:bg-[#020618] dark:text-[#90A1B9]">
                <div className="mb-1 flex items-center gap-1.5 font-semibold text-[#615FFF]">
                  <Database className="h-3.5 w-3.5" />
                  <span>workspace-guide</span>
                </div>
                Every project section below includes its dedicated interactive SVG workflow
                animation, verified traces, and market tool comparison.
              </div>
            </div>
          )}
        </aside>

        {/* Right Editor Pane */}
        <div className="min-w-0 flex-1">
          {/* Open Tab Bar */}
          <div className="flex flex-wrap items-center border-b border-[#CBD5E1] dark:border-[#314158]">
            <div className="flex items-center gap-3 border-r border-[#CBD5E1] px-5 py-3 text-xs text-slate-700 dark:border-[#314158] dark:text-[#90A1B9]">
              <span>{activeFilterLabel}</span>
              {selectedFilters.length > 0 && (
                <button
                  type="button"
                  aria-label="Reset project filters"
                  onClick={() => setSelectedFilters([])}
                  className="hover:text-slate-950 dark:hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <div className="hidden items-center gap-2 px-4 py-2 text-[11px] text-slate-500 sm:flex dark:text-[#62748E]">
              <Layers className="h-3.5 w-3.5" />
              <span>Click a card below or scroll directly to inspect each workflow animation</span>
            </div>
          </div>

          {/* Figma Project Cards Strip (Project 1..3 // _slug) */}
          <div className="border-b border-[#CBD5E1] p-6 sm:p-10 dark:border-[#314158]">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {visibleProjects.map((project, idx) => {
                const theme = ACCENT_THEMES[project.accent];
                const Icon = CARD_ICONS[project.id];
                return (
                  <div key={project.id} className="flex flex-col gap-3">
                    <p className="text-xs sm:text-sm">
                      <span className="font-bold text-[#615FFF]">Project {idx + 1}</span>{' '}
                      <span className="text-slate-400 dark:text-[#62748E]">//</span>{' '}
                      <span className="text-slate-600 dark:text-[#90A1B9]">_{project.id}</span>
                    </p>

                    <div className="flex flex-1 flex-col overflow-hidden rounded-[16px] border border-[#CBD5E1] bg-slate-50 dark:border-[#1D293D] dark:bg-[#020618]">
                      {/* Schematic Visual Header Card */}
                      <div
                        className="relative flex h-[132px] flex-col justify-between border-b border-[#CBD5E1] p-4 dark:border-[#1D293D]"
                        style={{
                          background: `radial-gradient(circle at 80% 25%, ${theme.hex}33, transparent 62%), linear-gradient(135deg, rgba(15,23,43,0.95), rgba(2,6,24,0.98))`,
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-medium text-slate-200">
                            {project.kpis[0]?.value}
                          </span>
                          <span
                            className="flex h-7 w-7 items-center justify-center rounded-[4px]"
                            style={{ backgroundColor: `${theme.hex}30`, color: '#F8FAFC' }}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                        </div>
                        <div>
                          <div className="text-sm font-bold text-white">{project.shortName}</div>
                          <div className="mt-0.5 truncate text-[11px] text-slate-300">
                            {project.eyebrow}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                        <p className="prose-copy text-xs leading-relaxed text-slate-600 dark:text-[#90A1B9]">
                          {project.tagline}
                        </p>
                        <div className="flex flex-wrap items-center gap-2">
                          <a
                            href={`#${project.id}`}
                            className="rounded-[8px] bg-[#45556C] px-3.5 py-2 text-xs font-medium text-[#F8FAFC] transition hover:bg-[#615FFF]"
                          >
                            view-workflow
                          </a>
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-[8px] border border-[#314158] px-3 py-2 text-xs text-slate-700 transition hover:bg-slate-200/60 dark:text-[#90A1B9] dark:hover:text-white"
                            >
                              <span>live</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Dedicated Full-Width Project Sections (Workflow Animations + Highlights + Market Comparison) */}
          {visibleProjects.map((project) => (
            <ProjectSection
              key={project.id}
              project={project}
              forcedScenario={forcedScenarios[project.id] ?? null}
            />
          ))}

          {/* Additional Pinned Systems Strip */}
          <AdditionalSystems />
        </div>
      </div>
    </section>
  );
}

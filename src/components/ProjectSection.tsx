import { useEffect, useState, type ReactElement } from 'react';
import {
  Activity,
  ExternalLink,
  FileDown,
  Github,
  Scale,
  TerminalSquare,
} from 'lucide-react';
import { ACCENT_THEMES } from '../data/projects';
import { useWorkflowPlayer, type WorkflowPlayerState } from '../hooks/useWorkflowPlayer';
import type { ProjectId, ProjectSpec } from '../types/portfolio';
import { MarketComparisonTable } from './MarketComparisonTable';
import { AdOrchestratorWorkflow } from './workflows/AdOrchestratorWorkflow';
import { CodeDebugArenaWorkflow } from './workflows/CodeDebugArenaWorkflow';
import { RagPipelineWorkflow } from './workflows/RagPipelineWorkflow';
import { WorkflowControls } from './workflows/WorkflowControls';

type ProjectTab = 'workflow' | 'traces' | 'tradeoffs';

const WORKFLOW_DIAGRAMS: Record<
  ProjectId,
  (props: { player: WorkflowPlayerState; accentHex: string }) => ReactElement
> = {
  adorchestrator: AdOrchestratorWorkflow,
  cda: CodeDebugArenaWorkflow,
  rag: RagPipelineWorkflow,
};

interface ProjectSectionProps {
  project: ProjectSpec;
  forcedScenario?: { id: string; nonce: number } | null;
}

/**
 * Full-width project showcase chapter containing workflow animations, KPI
 * telemetry, verified traces, architectural trade-offs, highlights, and
 * market tool comparisons inside the Figma IDE frame.
 */
export function ProjectSection({ project, forcedScenario }: ProjectSectionProps) {
  const [activeTab, setActiveTab] = useState<ProjectTab>('workflow');
  const theme = ACCENT_THEMES[project.accent];
  const player = useWorkflowPlayer(project.scenarios);
  const { selectScenario } = player;

  useEffect(() => {
    if (!forcedScenario) return;
    const matchIndex = project.scenarios.findIndex((s) => s.id === forcedScenario.id);
    if (matchIndex >= 0) {
      selectScenario(matchIndex);
      setActiveTab('workflow');
    }
  }, [forcedScenario, project.scenarios, selectScenario]);

  const WorkflowDiagram = WORKFLOW_DIAGRAMS[project.id];

  return (
    <article
      id={project.id}
      className="scroll-mt-16 border-b border-[#CBD5E1] p-6 sm:p-10 dark:border-[#314158]"
    >
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-end">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`rounded px-2.5 py-1 text-xs font-semibold ${theme.badgeClass}`}>
              {project.orderLabel}
            </span>
            <span className="text-xs text-slate-500 dark:text-[#90A1B9]">{project.eyebrow}</span>
          </div>

          <h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl dark:text-[#F8FAFC]">
            {project.name}
          </h2>
          <p className="prose-copy mt-2 text-sm font-medium text-slate-700 sm:text-base dark:text-slate-200">
            {project.tagline}
          </p>
          <p className="prose-copy mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-[#90A1B9]">
            {project.summary}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-[8px] bg-[#FFB86A] px-3.5 py-2 text-xs font-semibold text-[#020618] transition hover:brightness-105"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>live-app</span>
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-[8px] border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-[#314158] dark:bg-[#020618] dark:text-[#F8FAFC] dark:hover:bg-[#1D293D]"
          >
            <Github className="h-3.5 w-3.5" />
            <span>source-repo</span>
          </a>
          <a
            href={project.pdfUrl}
            download
            className="inline-flex items-center gap-2 rounded-[8px] border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-100 dark:border-[#314158] dark:bg-[#020618] dark:text-[#F8FAFC] dark:hover:bg-[#1D293D]"
          >
            <FileDown className="h-3.5 w-3.5" />
            <span>deep-dive.pdf</span>
          </a>
        </div>
      </div>

      {/* Stack Badges */}
      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded border border-[#CBD5E1] bg-slate-100 px-2.5 py-1 text-[11px] text-slate-700 dark:border-[#314158] dark:bg-[#020618] dark:text-[#90A1B9]"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Verified KPI Telemetry Strip */}
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {project.kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-[12px] border border-[#CBD5E1] bg-slate-50 p-4 dark:border-[#314158] dark:bg-[#020618]"
          >
            <div className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-[#62748E]">
              {kpi.label}
            </div>
            <div className={`mt-1 text-sm font-bold sm:text-base ${theme.textClass}`}>
              {kpi.value}
            </div>
            <div className="prose-copy mt-1 text-xs text-slate-600 dark:text-[#90A1B9]">
              {kpi.detail}
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Workbench: Workflow Animation | Traces | Trade-Offs */}
      <div
        className={`mt-7 rounded-[14px] border bg-white p-4 sm:p-6 dark:bg-[#020618]/80 ${theme.borderClass}`}
        style={{ boxShadow: theme.glowStyle }}
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#CBD5E1] pb-3 dark:border-[#314158]">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('workflow')}
              className={`inline-flex items-center gap-1.5 rounded-[8px] px-3 py-1.5 text-xs font-semibold transition ${
                activeTab === 'workflow'
                  ? `${theme.buttonClass}`
                  : 'text-slate-600 hover:bg-slate-100 dark:text-[#90A1B9] dark:hover:bg-[#1D293D]'
              }`}
            >
              <Activity className="h-3.5 w-3.5" />
              <span>Workflow Showcase Animation</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('traces')}
              className={`inline-flex items-center gap-1.5 rounded-[8px] px-3 py-1.5 text-xs font-semibold transition ${
                activeTab === 'traces'
                  ? `${theme.buttonClass}`
                  : 'text-slate-600 hover:bg-slate-100 dark:text-[#90A1B9] dark:hover:bg-[#1D293D]'
              }`}
            >
              <TerminalSquare className="h-3.5 w-3.5" />
              <span>Verified Trace &amp; Diffs</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('tradeoffs')}
              className={`inline-flex items-center gap-1.5 rounded-[8px] px-3 py-1.5 text-xs font-semibold transition ${
                activeTab === 'tradeoffs'
                  ? `${theme.buttonClass}`
                  : 'text-slate-600 hover:bg-slate-100 dark:text-[#90A1B9] dark:hover:bg-[#1D293D]'
              }`}
            >
              <Scale className="h-3.5 w-3.5" />
              <span>Trade-Offs &amp; Roadmap</span>
            </button>
          </div>

          <span className="text-[11px] text-slate-500 dark:text-[#62748E]">
            {'// click any node or switch scenarios'}
          </span>
        </div>

        {activeTab === 'workflow' && (
          <div className="space-y-4">
            <WorkflowControls scenarios={project.scenarios} player={player} theme={theme} />
            <WorkflowDiagram player={player} accentHex={theme.hex} />
          </div>
        )}

        {activeTab === 'traces' && (
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
            {project.traces.map((trace) => (
              <div
                key={trace.title}
                className="overflow-hidden rounded-[12px] border border-[#314158] bg-[#020618] text-slate-100"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#314158] bg-[#0F172B] px-3.5 py-2">
                  <span className="text-xs font-semibold text-[#F8FAFC]">{trace.title}</span>
                  <code className="text-[10px] text-[#90A1B9]">{trace.commandOrSource}</code>
                </div>
                <pre className="overflow-x-auto p-3.5 text-[11px] leading-relaxed text-[#43D9AD]">
                  {trace.output}
                </pre>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'tradeoffs' && (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {project.tradeoffs.map((item) => (
              <div
                key={item.title}
                className="rounded-[12px] border border-[#CBD5E1] bg-slate-50 p-4 dark:border-[#314158] dark:bg-[#0F172B]"
              >
                <h4 className="text-sm font-bold text-slate-950 dark:text-[#F8FAFC]">
                  {item.title}
                </h4>
                <p className={`mt-1 text-xs font-medium ${theme.textClass}`}>
                  Decision: {item.decision}
                </p>
                <p className="prose-copy mt-2 text-xs leading-relaxed text-slate-600 dark:text-[#90A1B9]">
                  {item.rationale}
                </p>
                <div className="prose-copy mt-3 rounded-lg border border-[#CBD5E1] bg-white px-3 py-2 text-xs text-slate-700 dark:border-[#314158] dark:bg-[#020618] dark:text-[#90A1B9]">
                  <span className="font-mono text-[10px] font-semibold uppercase text-[#FFB86A]">
                    Next Hardening:{' '}
                  </span>
                  {item.nextStep}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Highlights Grid */}
      <div className="mt-8">
        <h3 className="mb-3 text-base font-bold text-slate-950 dark:text-[#F8FAFC]">
          {'// Core Engineering Highlights'}
        </h3>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {project.highlights.map((hl) => (
            <div
              key={hl.title}
              className="rounded-[12px] border border-[#CBD5E1] bg-slate-50 p-4 dark:border-[#314158] dark:bg-[#020618]"
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-xs font-bold sm:text-sm text-slate-950 dark:text-[#F8FAFC]">
                  {hl.title}
                </h4>
                <span className={`shrink-0 rounded px-2 py-0.5 text-[10px] ${theme.badgeClass}`}>
                  {hl.metric}
                </span>
              </div>
              <p className="prose-copy mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-[#90A1B9]">
                {hl.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Better Than Market Tools Table */}
      <MarketComparisonTable
        projectName={project.shortName}
        competitorHeaders={project.competitorHeaders}
        rows={project.comparisonRows}
        theme={theme}
      />
    </article>
  );
}

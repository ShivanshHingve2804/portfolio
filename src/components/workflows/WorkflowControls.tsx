import { ChevronLeft, ChevronRight, FastForward, Pause, Play } from 'lucide-react';
import type { AccentTheme, WorkflowScenario } from '../../types/portfolio';
import type { WorkflowPlayerState } from '../../hooks/useWorkflowPlayer';

interface WorkflowControlsProps {
  scenarios: WorkflowScenario[];
  player: WorkflowPlayerState;
  theme: AccentTheme;
}

const TONE_PILL: Record<string, string> = {
  neutral: 'bg-slate-500/15 text-slate-600 dark:text-slate-300',
  accent: 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300',
  success: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
  danger: 'bg-rose-500/15 text-rose-700 dark:text-rose-300',
  warn: 'bg-amber-500/15 text-amber-800 dark:text-amber-300',
};

/**
 * Scenario selector pills, transport controls, and active-step readout bar for
 * each project's interactive workflow showcase.
 */
export function WorkflowControls({ scenarios, player, theme }: WorkflowControlsProps) {
  const activeStep = player.scenario.steps[player.stepIndex];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Workflow scenarios">
          {scenarios.map((sc, idx) => {
            const active = idx === player.scenarioIndex;
            return (
              <button
                key={sc.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => player.selectScenario(idx)}
                className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  active
                    ? `${theme.buttonClass} shadow-sm`
                    : 'border border-slate-300/80 bg-white/80 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <span>{sc.label}</span>
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                    active ? 'bg-white/20 text-white' : 'bg-slate-200/80 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                  }`}
                >
                  {sc.badge}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={player.prevStep}
            aria-label="Previous workflow step"
            className="rounded-lg border border-slate-300/80 bg-white/90 p-1.5 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={player.togglePlay}
            aria-label={player.isPlaying ? 'Pause workflow animation' : 'Play workflow animation'}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300/80 bg-white/90 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {player.isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{player.isPlaying ? 'Pause' : 'Play'}</span>
          </button>
          <button
            type="button"
            onClick={player.nextStep}
            aria-label="Next workflow step"
            className="rounded-lg border border-slate-300/80 bg-white/90 p-1.5 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={player.toggleSpeed}
            aria-label="Toggle animation speed"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300/80 bg-white/90 px-2 py-1.5 font-mono text-[11px] text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <FastForward className="h-3 w-3" />
            <span>{player.speedMultiplier}x</span>
          </button>
        </div>
      </div>

      <p className="text-xs text-slate-600 dark:text-slate-400">{player.scenario.summary}</p>

      {/* Step progress pills */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {player.scenario.steps.map((step, idx) => {
          const isActive = idx === player.stepIndex;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => player.stepTo(idx)}
              className={`rounded-lg border p-2.5 text-left transition ${
                isActive
                  ? `${theme.borderClass} ${theme.softBgClass} shadow-sm`
                  : 'border-slate-200 bg-white/60 opacity-75 hover:opacity-100 dark:border-slate-800 dark:bg-slate-900/50'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {step.stage}
                </span>
                <span
                  className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                    TONE_PILL[step.tone] ?? TONE_PILL.neutral
                  }`}
                >
                  {idx + 1}/{player.scenario.steps.length}
                </span>
              </div>
              <div className="mt-1 text-xs font-semibold text-slate-900 dark:text-slate-100">
                {step.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Synchronized active step narrative */}
      {activeStep && (
        <div className="flex flex-col justify-between gap-2 rounded-lg border border-slate-200 bg-slate-100/80 px-3.5 py-2.5 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-950/70">
          <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            <strong className="font-semibold text-slate-900 dark:text-white">
              {activeStep.title}:
            </strong>{' '}
            {activeStep.detail}
          </p>
          <code className="shrink-0 rounded bg-slate-900 px-2.5 py-1 font-mono text-[11px] text-emerald-300 dark:bg-slate-900 dark:ring-1 dark:ring-slate-700">
            {activeStep.telemetry}
          </code>
        </div>
      )}
    </div>
  );
}

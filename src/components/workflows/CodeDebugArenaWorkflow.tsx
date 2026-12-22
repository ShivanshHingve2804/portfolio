import type { WorkflowPlayerState } from '../../hooks/useWorkflowPlayer';
import { SvgArrowDefs, WorkflowEdge, WorkflowNodeBox, type NodeTone } from './svgPrimitives';

interface Props {
  player: WorkflowPlayerState;
  accentHex: string;
}

/**
 * Interactive SVG workflow animation for CodeDebugArena v2 showing zero-leak
 * blind prompting, post-generation read-only pytest injection inside hardened
 * Docker containers, and zero-cost SQLite Instant Cached Replays.
 */
export function CodeDebugArenaWorkflow({ player, accentHex }: Props) {
  const sid = player.scenario.id;
  const step = player.stepIndex;

  const isLive = sid === 'blind-live';
  const isCached = sid === 'cached-replay';

  const uiTone: NodeTone = step === 0 ? 'accent' : 'idle';
  const vaultTone: NodeTone = isLive
    ? step === 0
      ? 'warn'
      : step === 2
        ? 'danger'
        : 'idle'
    : 'idle';
  const llmTone: NodeTone = isLive && step === 1 ? 'accent' : 'idle';
  const sandboxTone: NodeTone = isLive
    ? step === 2
      ? 'danger'
      : step === 3
        ? 'success'
        : 'idle'
    : 'idle';
  const dbTone: NodeTone =
    (isLive && step === 3) || isCached ? 'success' : 'idle';

  return (
    <div className="dot-canvas overflow-x-auto rounded-xl border border-[#CBD5E1] bg-slate-50/90 p-3 dark:border-[#314158] dark:bg-[#020618]">
      <svg
        viewBox="0 0 760 280"
        className="h-auto min-w-[640px] w-full select-none"
        role="img"
        aria-label="CodeDebugArena blind-test and sandbox workflow diagram"
      >
        <SvgArrowDefs prefix="cda" accentHex={accentHex} />

        {/* Row 1: Control Room -> Blind Prompt / LLM -> Hardened Docker Sandbox */}
        <WorkflowNodeBox
          x={18}
          y={20}
          w={195}
          h={104}
          header="Public FastAPI + SSE UI"
          lines={[
            'Zero-login C1–C12 selector',
            'Rate cap: 3 live runs / 10m / IP',
            'Global asyncio.Semaphore(2)',
          ]}
          badge={isCached ? 'Instant Replay Mode' : 'SSE Stream Active'}
          tone={uiTone}
          accentHex={accentHex}
          active={step === 0}
          onClick={() => player.stepTo(0)}
        />

        <WorkflowNodeBox
          x={264}
          y={20}
          w={220}
          h={104}
          header="Blind Prompt & LLM Stream"
          lines={[
            'Sends ONLY buggy.py + slug',
            'Gemini 3.8 Flash / GPT-OSS 120B',
            'ast.parse() syntax gate',
          ]}
          badge={isLive && step === 1 ? 'STREAMING PATCH' : '0 TESTS IN PROMPT'}
          tone={llmTone}
          accentHex={accentHex}
          active={isLive && step === 1}
          onClick={() => player.stepTo(isLive ? 1 : 0)}
        />

        <WorkflowNodeBox
          x={534}
          y={20}
          w={208}
          h={112}
          header="Hardened Docker Sandbox"
          lines={[
            '--user 10001 --read-only',
            '--network=none --cap-drop=ALL',
            '256m RAM · 64 PIDs · 15s kill',
          ]}
          badge={
            isLive && step === 2
              ? 'PYTEST MOUNTED :ro'
              : isLive && step === 3
                ? '4/4 PASSED (0.14s)'
                : 'Ephemeral Container'
          }
          tone={sandboxTone}
          accentHex={accentHex}
          active={isLive && (step === 2 || step === 3)}
          onClick={() => player.stepTo(isLive ? 2 : 1)}
        />

        {/* Row 2: Zero-Leak Vault + SQLite Instant Cached Replay */}
        <WorkflowNodeBox
          x={18}
          y={156}
          w={270}
          h={104}
          header="Zero-Leak Test Vault"
          lines={[
            'Holds test_challenge.py & fixed.py',
            'Withheld from model during inference',
            'Mounted :ro strictly post-generation',
          ]}
          badge={
            isLive && step === 0
              ? 'LOCKED FROM LLM'
              : isLive && step === 2
                ? 'INJECTING TO SANDBOX'
                : 'Anti-Cheat Isolation'
          }
          tone={vaultTone}
          accentHex={accentHex}
          active={isLive && (step === 0 || step === 2)}
          onClick={() => player.stepTo(isLive ? 0 : 0)}
        />

        <WorkflowNodeBox
          x={344}
          y={156}
          w={398}
          h={104}
          header="SQLite Runs DB (arena.db) · Instant Cached Replay"
          lines={[
            'Persists unified diff, token latency & hidden pytest diagnostics',
            'Updates C1–C12 model × challenge heatmap & leaderboard',
            'Unlimited zero-API-cost visitor replays (<50 ms)',
          ]}
          badge={isCached ? 'CACHE HIT · $0.00 · 18 ms' : 'Persisted Replay Ready'}
          tone={dbTone}
          accentHex={accentHex}
          active={(isLive && step === 3) || isCached}
          onClick={() => player.stepTo(isLive ? 3 : 1)}
        />

        {/* Edges */}
        <WorkflowEdge
          d="M 213 72 L 260 72"
          prefix="cda"
          tone={llmTone !== 'idle' ? llmTone : uiTone}
          accentHex={accentHex}
          active={isLive && step <= 1}
        />
        <WorkflowEdge
          d="M 484 72 L 530 72"
          prefix="cda"
          tone={sandboxTone}
          accentHex={accentHex}
          active={isLive && (step === 1 || step === 2)}
        />
        {/* Post-generation test mount from Vault into Hardened Sandbox */}
        <WorkflowEdge
          d="M 288 202 L 326 202 L 326 142 L 605 142 L 605 134"
          prefix="cda"
          tone={isLive && step === 2 ? 'danger' : 'idle'}
          accentHex={accentHex}
          active={isLive && step === 2}
          dashedIdle
        />
        {/* Sandbox verdict -> SQLite */}
        <WorkflowEdge
          d="M 656 132 L 656 152"
          prefix="cda"
          tone={dbTone}
          accentHex={accentHex}
          active={isLive && step === 3}
        />
        {/* Instant Cached Replay shortcut */}
        <WorkflowEdge
          d="M 115 124 L 115 142 L 420 142 L 420 152"
          prefix="cda"
          tone={isCached ? 'success' : 'idle'}
          accentHex={accentHex}
          active={isCached}
          dashedIdle
        />
      </svg>
    </div>
  );
}

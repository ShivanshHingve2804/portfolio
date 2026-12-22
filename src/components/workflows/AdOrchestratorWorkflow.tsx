import type { WorkflowPlayerState } from '../../hooks/useWorkflowPlayer';
import { SvgArrowDefs, WorkflowEdge, WorkflowNodeBox, type NodeTone } from './svgPrimitives';

interface Props {
  player: WorkflowPlayerState;
  accentHex: string;
}

/**
 * Interactive SVG workflow animation for AdOrchestrator covering SIGKILL crash
 * recovery, reverse-order Temporal saga rollback, and 20-thread budget locking.
 */
export function AdOrchestratorWorkflow({ player, accentHex }: Props) {
  const sid = player.scenario.id;
  const step = player.stepIndex;

  const isSigkill = sid === 'sigkill';
  const isRollback = sid === 'rollback';
  const isBudget = sid === 'budget-race';

  const apiTone: NodeTone =
    (isSigkill && step === 0) || (isRollback && step === 0) ? 'accent' : 'idle';
  const temporalTone: NodeTone = isSigkill
    ? step === 1
      ? 'accent'
      : step === 2
        ? 'danger'
        : step === 3
          ? 'success'
          : 'idle'
    : isRollback
      ? step === 1
        ? 'danger'
        : step === 2
          ? 'warn'
          : 'accent'
      : 'idle';

  const platformsTone: NodeTone = isSigkill
    ? step === 3
      ? 'success'
      : step === 1
        ? 'accent'
        : 'idle'
    : isRollback
      ? step === 1
        ? 'danger'
        : step === 2
          ? 'warn'
          : 'accent'
      : 'idle';

  const redisTone: NodeTone = isBudget ? (step === 0 ? 'warn' : 'accent') : 'idle';
  const pgTone: NodeTone = isBudget
    ? step === 1
      ? 'accent'
      : step === 2
        ? 'success'
        : 'idle'
    : 'idle';
  const beatTone: NodeTone = isBudget && step === 2 ? 'success' : 'idle';

  return (
    <div className="dot-canvas overflow-x-auto rounded-xl border border-[#CBD5E1] bg-slate-50/90 p-3 dark:border-[#314158] dark:bg-[#020618]">
      <svg
        viewBox="0 0 760 285"
        className="h-auto min-w-[640px] w-full select-none"
        role="img"
        aria-label="AdOrchestrator interactive workflow diagram"
      >
        <SvgArrowDefs prefix="ado" accentHex={accentHex} />

        {/* Row 1: Ingress -> Temporal Saga -> Mock Ad Platforms */}
        <WorkflowNodeBox
          x={18}
          y={20}
          w={190}
          h={106}
          header="Django 5.1 REST API"
          lines={[
            '/api/campaigns/{id}/bulk_launch/',
            'select_for_update() guard',
            'Key: {key}:{platform}:{cid}',
          ]}
          badge={isBudget && step === 0 ? '20-Thread Race' : 'HTTP 202 Dispatched'}
          tone={apiTone}
          accentHex={accentHex}
          active={(isSigkill || isRollback) && step === 0}
          onClick={() => player.stepTo(0)}
        />

        <WorkflowNodeBox
          x={260}
          y={20}
          w={235}
          h={106}
          header="Temporal Saga Worker"
          lines={[
            'validate -> upload -> create',
            'set_budget -> activate (5x retry)',
            isSigkill && step === 2
              ? 'SIGNAL: SIGKILL received!'
              : isRollback && step === 2
                ? 'reversed(completed) rollback'
                : 'Event-history checkpointed',
          ]}
          badge={
            isSigkill && step === 2
              ? 'CRASHED @ STEP 3'
              : isSigkill && step === 3
                ? 'REPLAYED · 0 DUPES'
                : isRollback && step === 2
                  ? 'COMPENSATING'
                  : 'ad-orchestrator-queue'
          }
          tone={temporalTone}
          accentHex={accentHex}
          active={(isSigkill && step >= 1) || (isRollback && step >= 1)}
          onClick={() => player.stepTo(isSigkill || isRollback ? 1 : 0)}
        />

        <WorkflowNodeBox
          x={548}
          y={20}
          w={194}
          h={106}
          header="Meta · Google · TikTok"
          lines={[
            'FastAPI Chaos Mocks (:8090)',
            isRollback && step === 1
              ? 'TikTok -> InvalidMediaError (422)'
              : isRollback && step === 2
                ? 'DELETE /campaign/{id}'
                : '15% 429 · 8% 500 · 5% 504',
            'Idempotent platform deploy',
          ]}
          badge={
            isSigkill && step === 3
              ? "['ACTIVE', 'ACTIVE', 'ACTIVE']"
              : isRollback && step === 2
                ? '0 ORPHAN SPEND'
                : 'CHAOS SIMULATOR'
          }
          tone={platformsTone}
          accentHex={accentHex}
          active={(isSigkill && step === 3) || (isRollback && step >= 1)}
          onClick={() => player.stepTo(isSigkill ? 3 : isRollback ? 2 : 0)}
        />

        {/* Row 2: Two-Layer Budget Lock + PG Partitioned MVs + Celery Beat */}
        <WorkflowNodeBox
          x={18}
          y={160}
          w={215}
          h={106}
          header="Redis 7 Lock & Cache"
          lines={[
            'SET budget_lock:{id} NX EX 10',
            'Lua compare-and-delete release',
            'report:v{ver}:{cid}:{days}',
          ]}
          badge={isBudget && step === 0 ? '1 LEASE · 19 HTTP 409' : 'Warm Cache: 0.21 ms'}
          tone={redisTone}
          accentHex={accentHex}
          active={isBudget && (step === 0 || step === 2)}
          onClick={() => player.stepTo(isBudget ? 0 : 0)}
        />

        <WorkflowNodeBox
          x={272}
          y={160}
          w={222}
          h={106}
          header="PostgreSQL 16 State & MVs"
          lines={[
            'SELECT FOR UPDATE + F(version)',
            'AdEvent RANGE(event_time) UTC',
            'MV_campaign_daily_perf',
          ]}
          badge={isBudget && step === 1 ? '1 BudgetAdjustment Row' : 'Cold MV: 1.26 ms'}
          tone={pgTone}
          accentHex={accentHex}
          active={isBudget && step >= 1}
          onClick={() => player.stepTo(isBudget ? 1 : 0)}
        />

        <WorkflowNodeBox
          x={534}
          y={160}
          w={208}
          h={106}
          header="Celery 5.4 + Creative AI"
          lines={[
            '15m: MV CONCURRENTLY refresh',
            '15m: CPA/ROAS anomaly cuts',
            'ffmpeg 5-frame VLM -> SQL ROAS',
          ]}
          badge={isBudget && step === 2 ? 'CACHE BUMPED' : '4 Beat Schedules'}
          tone={beatTone}
          accentHex={accentHex}
          active={isBudget && step === 2}
          onClick={() => player.stepTo(isBudget ? 2 : 0)}
        />

        {/* Edges */}
        <WorkflowEdge
          d="M 208 72 L 256 72"
          prefix="ado"
          tone={apiTone !== 'idle' ? apiTone : temporalTone}
          accentHex={accentHex}
          active={(isSigkill || isRollback) && step <= 1}
        />

        <WorkflowEdge
          d="M 495 62 L 544 62"
          prefix="ado"
          tone={platformsTone}
          accentHex={accentHex}
          active={(isSigkill && (step === 1 || step === 3)) || (isRollback && step <= 1)}
        />

        {/* Reverse Saga Compensation Edge */}
        <WorkflowEdge
          d="M 548 92 L 499 92"
          prefix="ado"
          tone={isRollback && step === 2 ? 'warn' : 'idle'}
          accentHex={accentHex}
          active={isRollback && step === 2}
          reverse
          dashedIdle
        />

        {/* Budget Lock & Analytics Edges */}
        <WorkflowEdge
          d="M 112 126 L 112 156"
          prefix="ado"
          tone={redisTone}
          accentHex={accentHex}
          active={isBudget && step === 0}
        />
        <WorkflowEdge
          d="M 233 212 L 268 212"
          prefix="ado"
          tone={pgTone}
          accentHex={accentHex}
          active={isBudget && step === 1}
        />
        <WorkflowEdge
          d="M 534 212 L 498 212"
          prefix="ado"
          tone={beatTone}
          accentHex={accentHex}
          active={isBudget && step === 2}
        />
      </svg>
    </div>
  );
}

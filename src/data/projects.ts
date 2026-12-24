import type {
  AccentTheme,
  HostingOption,
  ProjectAccent,
  ProjectSpec,
  SecondaryProject,
} from '../types/portfolio';

export const PROFILE = {
  name: 'Shivansh Hingve',
  role: 'Backend, Analytics & AI Systems Engineer',
  subline:
    'Building fault-tolerant distributed workflows, anti-cheat AI evaluation sandboxes, and privacy-first local retrieval pipelines.',
  location: 'Pune, India · Open to Full-Time Founding / Backend / AI Systems Roles',
  education: 'B.Tech CS (AI & ML), LNCT University (2026)',
  email: 'shivanshhingve@gmail.com',
  github: 'https://github.com/ShivanshHingve2804',
  linkedin: 'https://linkedin.com/in/shivansh-hingve-6a18a7258',
  huggingface: 'https://huggingface.co/ShivanshSenpai',
  cdaLive: 'https://codedebugarena.shivanshhingve.workers.dev/',
};

export const ACCENT_THEMES: Record<ProjectAccent, AccentTheme> = {
  indigo: {
    hex: '#4F46E5',
    badgeClass:
      'bg-indigo-500/10 text-indigo-700 ring-1 ring-indigo-500/30 dark:text-indigo-300 dark:ring-indigo-400/30',
    borderClass: 'border-indigo-500/30 dark:border-indigo-400/30',
    softBgClass: 'bg-indigo-500/8 dark:bg-indigo-500/10',
    textClass: 'text-indigo-600 dark:text-indigo-400',
    buttonClass: 'bg-indigo-600 hover:bg-indigo-500 text-white',
    glowStyle: '0 0 40px -12px rgba(79, 70, 229, 0.35)',
  },
  amber: {
    hex: '#D97706',
    badgeClass:
      'bg-amber-500/10 text-amber-800 ring-1 ring-amber-500/30 dark:text-amber-300 dark:ring-amber-400/30',
    borderClass: 'border-amber-500/30 dark:border-amber-400/30',
    softBgClass: 'bg-amber-500/8 dark:bg-amber-500/10',
    textClass: 'text-amber-600 dark:text-amber-400',
    buttonClass: 'bg-amber-600 hover:bg-amber-500 text-white',
    glowStyle: '0 0 40px -12px rgba(217, 119, 6, 0.35)',
  },
  violet: {
    hex: '#7C3AED',
    badgeClass:
      'bg-violet-500/10 text-violet-700 ring-1 ring-violet-500/30 dark:text-violet-300 dark:ring-violet-400/30',
    borderClass: 'border-violet-500/30 dark:border-violet-400/30',
    softBgClass: 'bg-violet-500/8 dark:bg-violet-500/10',
    textClass: 'text-violet-600 dark:text-violet-400',
    buttonClass: 'bg-violet-600 hover:bg-violet-500 text-white',
    glowStyle: '0 0 40px -12px rgba(124, 58, 237, 0.35)',
  },
};

export const HOSTING_PLATFORMS: HostingOption[] = [
  {
    name: 'Cloudflare Pages',
    bandwidth: 'Unlimited static bandwidth',
    buildLimit: '500 builds/mo · 20m timeout',
    domainsSsl: '100 custom domains/project + free SSL',
    commercialRule: 'Personal & commercial allowed',
    verdict: 'Best overall: zero traffic cap even under viral recruiter spikes.',
    recommended: true,
  },
  {
    name: 'GitHub Pages',
    bandwidth: '100 GB/mo soft limit',
    buildLimit: '1 GB published site · Actions CI/CD',
    domainsSsl: '1 custom domain + free HTTPS',
    commercialRule: 'Portfolio & docs allowed (no SaaS)',
    verdict: 'Best zero-account fit alongside existing GitHub repos.',
    recommended: true,
  },
  {
    name: 'Vercel (Hobby)',
    bandwidth: '100 GB/mo + 1M CDN requests',
    buildLimit: '6,000 build min/mo (hard cap pause)',
    domainsSsl: 'Free custom domain + auto-SSL',
    commercialRule: 'Strict non-commercial only',
    verdict: 'Great preview-PR workflow for personal portfolios.',
  },
  {
    name: 'Firebase Hosting (Spark)',
    bandwidth: '10 GB/mo data transfer',
    buildLimit: '10 GB release storage',
    domainsSsl: 'Free custom domain + auto-SSL',
    commercialRule: 'Allowed on Spark',
    verdict: 'Easy CLI deploy & preview channels; tighter 10 GB transfer cap.',
  },
  {
    name: 'Netlify (Free Credits)',
    bandwidth: '300 credits/mo (~15 GB max)',
    buildLimit: '15 credits per prod deploy',
    domainsSsl: 'Free custom domain + auto-SSL',
    commercialRule: 'Allowed',
    verdict: 'Workable for low traffic, but frequent deploys/PDFs burn credits quickly.',
  },
];

export const PROJECTS: ProjectSpec[] = [
  {
    id: 'adorchestrator',
    orderLabel: '01 / DISTRIBUTED ORCHESTRATION',
    eyebrow: 'Temporal Sagas · Two-Layer Locking · Partitioned PG16',
    name: 'AdOrchestrator',
    shortName: 'AdOrchestrator',
    tagline:
      'Fault-tolerant multi-platform ad campaign orchestrator, concurrency-safe budget engine, and sub-millisecond partitioned analytics.',
    summary:
      'Coordinates multi-step launches across Meta, Google, and TikTok with durable Temporal sagas and reverse-order rollback, serializes simultaneous human and Celery budget edits via Redis SET NX + PostgreSQL FOR UPDATE, and queries UTC-day partitioned AdEvents with concurrently refreshed materialized views.',
    accent: 'indigo',
    stack: [
      'Python 3.12',
      'Django 5.1 + DRF',
      'Temporal Workflows',
      'Celery 5.4 + RabbitMQ',
      'PostgreSQL 16 Partitions',
      'Redis 7 Lua Locks',
      'FastAPI Chaos Mocks',
      'Docker Compose (10 Svcs)',
    ],
    githubUrl: 'https://github.com/ShivanshHingve2804/adorchestrator',
    pdfUrl: './docs/01_adorchestrator_Deep_Dive.pdf',
    pdfLabel: 'AdOrchestrator Deep Dive PDF',
    kpis: [
      {
        label: 'SIGKILL Chaos Recovery',
        value: 'COMPLETED · 0 Dupes',
        detail: "Worker killed mid-flight recovered 3/3 ['ACTIVE'] deployments",
      },
      {
        label: '20-Thread Budget Race',
        value: '1 Winner · 19 HTTP 409',
        detail: 'Redis SET NX EX 10 + PG SELECT FOR UPDATE + optimistic version',
      },
      {
        label: '25k Event Read Latency',
        value: '1.26 ms / 0.21 ms',
        detail: 'Cold MV SQL aggregation vs warm Redis cache (suite p95 0.19–0.38 ms)',
      },
      {
        label: 'Verified CI Suite',
        value: '55 Tests · 10 Services',
        detail: 'PR #1 P0 concurrency/saga + BudgetAdjustment fixes green in GitHub Actions',
      },
    ],
    highlights: [
      {
        title: 'Durable 5-Step Saga & Reverse Rollback',
        metric: '5x backoff · 0 orphans',
        detail:
          'Executes validate -> upload -> create -> set_budget -> activate per {idempotency_key}:{platform}:{creative_id}, rolling back completed deployments in reverse order on terminal InvalidMediaError.',
      },
      {
        title: 'Two-Layer Budget Concurrency Control',
        metric: '10/10 race iterations',
        detail:
          'Fails contenders fast in Redis (HTTP 409) before DB lock acquisition, then commits inside PostgreSQL SELECT FOR UPDATE + F("version") + 1 with immutable BudgetAdjustment audit rows and atomic Lua lock release.',
      },
      {
        title: 'Decoupled UTC-Day Partitions & MVs',
        metric: '-90d to +30d · lock-free',
        detail:
          'Stores raw UUIDs without parent foreign keys on analytics_ad_event so dropping 90-day-old partitions never stalls campaign tables; Celery Beat refreshes MVs CONCURRENTLY every 15 minutes.',
      },
      {
        title: 'SSRF-Safe Creative AI Pipeline',
        metric: '5-frame ffmpeg · SQL ROAS',
        detail:
          'Validates public DNS IPs (is_global), blocks redirects, caps media bytes (10 MiB image / 50 MiB video), extracts structured VLM traits, and forbids LLM extrapolation in weekly summaries.',
      },
    ],
    competitorHeaders: [
      'Native Ad UIs (Meta / Google)',
      'Cron / Celery-Only Scripts',
      'Naive DB-Lock Backends',
    ],
    comparisonRows: [
      {
        capability: 'Cross-Platform Launch Atomicity',
        competitors: [
          {
            toolName: 'Native Ad UIs',
            limitation: 'Siloed per channel; partial failures leave active spend on 2 of 3 platforms.',
          },
          {
            toolName: 'Celery Scripts',
            limitation: 'Worker crash mid-loop risks duplicate launches or orphaned campaigns.',
          },
          {
            toolName: 'Naive Backends',
            limitation: 'Manual cleanup scripts with non-idempotent retry side effects.',
          },
        ],
        ours: 'Temporal durable saga resumes from mid-flight SIGKILL checkpoints and executes reverse rollback_campaign.',
      },
      {
        capability: 'Concurrent Budget Edits',
        competitors: [
          {
            toolName: 'Native Ad UIs',
            limitation: 'Human edits silently overwrite automated pacing rules ("last write wins").',
          },
          {
            toolName: 'Celery Scripts',
            limitation: 'No distributed lock; simultaneous anomaly cuts race and corrupt totals.',
          },
          {
            toolName: 'Naive Backends',
            limitation: 'Direct DB row locks risk connection-pool exhaustion during traffic bursts.',
          },
        ],
        ours: 'Redis SET NX fast-fail (HTTP 409) + PG SELECT FOR UPDATE + optimistic version + immutable ledger.',
      },
      {
        capability: 'Event Retention & Reporting',
        competitors: [
          {
            toolName: 'Native Ad UIs',
            limitation: 'Black-box reporting delays with rigid CSV exports.',
          },
          {
            toolName: 'Celery Scripts',
            limitation: 'Heavy DELETE queries lock event tables during retention cleanup.',
          },
          {
            toolName: 'Naive Backends',
            limitation: 'Foreign keys on raw events block fast partition drops and stall reads.',
          },
        ],
        ours: 'Decoupled-UUID UTC-day partitions + CONCURRENTLY MVs + versioned Redis cache (0.21 ms warm).',
      },
    ],
    traces: [
      {
        title: 'Live SIGKILL Crash Recovery (chaos_test.py)',
        commandOrSource: 'tests/chaos/chaos_test.py · docker compose kill -s SIGKILL temporal-worker',
        output: `$ python tests/chaos/chaos_test.py
[1/4] POST /api/campaigns/17/bulk_launch/ (platforms=[META, GOOGLE, TIKTOK])
[2/4] Wait 0.20s -> docker compose kill -s SIGKILL temporal-worker
[3/4] Pause 3.00s -> docker compose start temporal-worker
[4/4] Polling GET /api/campaigns/17/launch-status/ ...
Worker recovery result: ('COMPLETED', ['ACTIVE', 'ACTIVE', 'ACTIVE']);
deployment rows=3; duplicate keys=0`,
      },
      {
        title: '20-Thread Budget Race & Latency Benchmarks',
        commandOrSource: 'apps/budgets/tests/test_locking.py · docs/LATENCY_BENCHMARKS.md',
        output: `20-Thread BudgetService.adjust_budget() Stress Test:
  -> Winners:            1  (HTTP 200 · BudgetAdjustment row committed)
  -> Contenders:        19  (HTTP 409 ConflictError via Redis SET NX fast-fail)
  -> Ledger audit rows:  1  (original_budget=1000.0000 -> locked token verified)

25,000 Seeded AdEvents Query Latency (546 MV rows -> 21 report rows):
  -> Cold Materialized View SQL:  1.26 ms  (target < 200 ms)
  -> Warm Redis Report Cache:     0.21 ms  (suite 30-sample p95: 0.19–0.38 ms)`,
      },
    ],
    tradeoffs: [
      {
        title: 'Temporal for Launches vs. Celery + RabbitMQ for Analytics',
        decision: 'Split async workloads across two orchestrators by failure semantics.',
        rationale:
          'Multi-step external ad publication spans minutes and requires per-step event replay plus reverse-order compensation. Scheduled 15m MV refreshes, anomaly cuts, and VLM extraction are stateless periodic tasks better suited to Celery Beat.',
        nextStep: 'Add OpenTelemetry trace propagation linking DRF request IDs through Temporal headers into mock platform spans.',
      },
      {
        title: 'Decoupled UUIDs on Partitioned AdEvent',
        decision: 'Omit SQL foreign keys on high-volume analytics_ad_event.',
        rationale:
          'PostgreSQL partition drops stay instantaneous without parent campaign row lock contention; PerformanceSnapshot upserts re-associate campaign/creative metadata cleanly.',
        nextStep: 'Add automated pg_partman or monthly archival export to S3 Parquet before dropping >90-day partitions.',
      },
    ],
    scenarios: [
      {
        id: 'sigkill',
        label: 'SIGKILL Recovery',
        badge: 'Chaos Proven',
        summary:
          'Temporal worker receives SIGKILL mid-flight during step 3, restarts after 3s, and replays event history with 0 duplicate idempotency keys.',
        steps: [
          {
            id: 'api',
            stage: 'Step 1 · Ingress',
            title: 'Atomic Launch Seed & Workflow Dispatch',
            detail:
              'POST /api/campaigns/{id}/bulk_launch/ takes select_for_update() on Campaign and seeds deterministic {key}:{platform}:{creative_id} deployment rows.',
            telemetry: 'HTTP 202 · workflow_id=bulk-launch-17-k9f2',
            tone: 'accent',
          },
          {
            id: 'temporal',
            stage: 'Step 2 · Durable Saga',
            title: '5-Step Per-Platform Execution Starts',
            detail:
              'Temporal worker executes validate_creative -> upload_media -> create_campaign across Meta, Google, and TikTok with 5x exponential retry policy.',
            telemetry: 'completed=[META:create, GOOGLE:upload] · retry_backoff=2s..60s',
            tone: 'accent',
          },
          {
            id: 'crash',
            stage: 'Step 3 · Fault Injection',
            title: 'SIGKILL Kills temporal-worker Mid-Flight',
            detail:
              'Process terminates abruptly at t=0.2s. Temporal Server retains persisted event history checkpoints while worker is offline for 3 seconds.',
            telemetry: 'docker kill -s SIGKILL · state preserved in Temporal history',
            tone: 'danger',
          },
          {
            id: 'replay',
            stage: 'Step 4 · Replay & Finish',
            title: 'History Replay Resumes Without Dupes',
            detail:
              'Restarted worker replays history, skips completed steps, completes set_budget -> activate on all 3 platforms, and lands ACTIVE.',
            telemetry: "status='COMPLETED' · ['ACTIVE','ACTIVE','ACTIVE'] · dupes=0",
            tone: 'success',
          },
        ],
      },
      {
        id: 'rollback',
        label: 'Saga Rollback',
        badge: 'Zero Orphan Spend',
        summary:
          'Terminal InvalidMediaError on TikTok aborts retries and fires reverse-order DELETE compensations across Meta and Google.',
        steps: [
          {
            id: 'fanout',
            stage: 'Step 1 · Fan-Out',
            title: 'Meta & Google Create Campaigns',
            detail:
              'Meta and Google complete create_campaign and set_budget, appending platform campaign IDs to completed[].',
            telemetry: 'completed=[META:cmp_881, GOOGLE:cmp_402]',
            tone: 'accent',
          },
          {
            id: 'terminal',
            stage: 'Step 2 · Terminal Fault',
            title: 'TikTok Raises InvalidMediaError',
            detail:
              'Platform simulator rejects creative aspect ratio with non-retryable 4xx InvalidMediaError (bypasses retry backoff immediately).',
            telemetry: 'HTTP 422 · non_retryable=true · halting forward launch',
            tone: 'danger',
          },
          {
            id: 'compensate',
            stage: 'Step 3 · Reverse Saga',
            title: 'reversed(completed) Issues Rollbacks',
            detail:
              'Workflow iterates completed in reverse order, firing DELETE /campaign/{id} (treating 404 as idempotent success) and marking deployments ROLLED_BACK.',
            telemetry: 'DELETE GOOGLE:cmp_402 -> DELETE META:cmp_881 · 0 orphans',
            tone: 'warn',
          },
        ],
      },
      {
        id: 'budget-race',
        label: '20-Thread Budget + MV',
        badge: '0.21 ms Cache',
        summary:
          'Two-layer Redis + PG locking serializes 20 concurrent budget mutations while Celery Beat maintains partitioned analytics views.',
        steps: [
          {
            id: 'contend',
            stage: 'Step 1 · 20-Thread Contention',
            title: 'Redis SET NX EX 10 Fast-Fail Gate',
            detail:
              '20 threads race on BudgetService.adjust_budget(). Thread #1 acquires budget_lock:{id} with UUID token; 19 contenders fail fast with HTTP 409.',
            telemetry: '1 lease granted · 19 HTTP 409 Conflict · 0 DB pool starvation',
            tone: 'warn',
          },
          {
            id: 'commit',
            stage: 'Step 2 · DB Commit + Lua Release',
            title: 'PG SELECT FOR UPDATE + Ledger Commit',
            detail:
              'Winner locks DB row, increments F("version") + 1, appends immutable BudgetAdjustment row, and releases Redis atomically via Lua compare-and-delete.',
            telemetry: '1 BudgetAdjustment committed · lock_token verified',
            tone: 'accent',
          },
          {
            id: 'analytics',
            stage: 'Step 3 · Partitioned Analytics',
            title: 'CONCURRENTLY MV Refresh & Cache Bump',
            detail:
              'Celery Beat refreshes analytics_mv_campaign_daily_perf across UTC-day partitions and bumps report:cache_version.',
            telemetry: 'Cold MV: 1.26 ms · Warm Redis: 0.21 ms (25k AdEvents)',
            tone: 'success',
          },
        ],
      },
    ],
  },
  {
    id: 'cda',
    orderLabel: '02 / AI AGENT EVALUATION',
    eyebrow: 'Zero-Leak Blind Benchmark · Hardened Docker Sandbox · SSE',
    name: 'CodeDebugArena (CDA)',
    shortName: 'CodeDebugArena',
    tagline:
      'Public, zero-login blind-test benchmark evaluating AI coding agents on 12 real Python failure modes inside isolated Docker containers.',
    summary:
      'Replaces greenfield boilerplate evals with authentic bug-fixing under strict test isolation: models receive only buggy.py, generated patches execute inside non-root networkless read-only Docker containers, hidden pytest suites mount post-generation, and completed runs persist in SQLite for zero-cost Instant Cached Replays.',
    accent: 'amber',
    stack: [
      'Python · FastAPI + SSE',
      'SQLite Runs & Heatmap',
      'Hardened Docker Sandbox',
      'Gemini 3.8 Flash',
      'Groq GPT-OSS 120B',
      'pytest Dual-Target',
      'Caddy TLS',
      'Multi-OS CI (Py 3.9–3.12)',
    ],
    githubUrl: 'https://github.com/ShivanshHingve2804/CodeDebugArena',
    liveUrl: 'https://codedebugarena-sf2pdj.v2.appdeploy.ai/',
    pdfUrl: './docs/02_CodeDebugArena_Deep_Dive.pdf',
    pdfLabel: 'CodeDebugArena Deep Dive PDF',
    kpis: [
      {
        label: 'Benchmark Suite',
        value: '12 Bugs · 51 Tests',
        detail: '+ 15 v2 FastAPI/sandbox tests · validated across Ubuntu/Windows/macOS CI',
      },
      {
        label: 'Sandbox Isolation',
        value: '--network=none · RO',
        detail: 'UID 10001, --read-only, --cap-drop=ALL, 256 MB RAM, 64 PIDs, 15s timeout',
      },
      {
        label: 'Zero-Leak Guarantee',
        value: 'buggy.py Only',
        detail: 'test_challenge.py & fixed.py withheld until after model emits patch',
      },
      {
        label: 'Public Access Model',
        value: '0 Login · Cached Replay',
        detail: '3/10m IP live limit + asyncio.Semaphore(2) + unlimited SQLite replays',
      },
    ],
    highlights: [
      {
        title: 'Strict Zero-Leak Blind Prompting',
        metric: 'Post-gen :ro test mount',
        detail:
          'Prompt builder passes strictly buggy.py and slug—never test_challenge.py, fixed.py, or root-cause READMEs—preventing models from overfitting to visible assertions.',
      },
      {
        title: 'Defense-in-Depth Container Sandbox',
        metric: '7 Linux kernel guards',
        detail:
          'Runs pytest inside ephemeral containers with --user 10001:10001, --read-only, --network=none, --cap-drop=ALL, --security-opt=no-new-privileges, --tmpfs noexec, and 15s forced docker rm -f cleanup.',
      },
      {
        title: 'Deterministic Concurrency & Complexity Traps',
        metric: 'C1–C12 Bug Taxonomy',
        detail:
          'Includes threading.Barrier(2) deterministic race detection (C06), O(n) memoization enforcement via fibonacci(50) < 2s (C09), IEEE 754 float tolerance, NFC/NFD normalization, and cache poisoning.',
      },
      {
        title: 'Dual-Target Anti-Trivial CI Validator',
        metric: 'runner.py validate',
        detail:
          'Verifies fixed.py passes 100% while buggy.py fails behavioral assertions (rejecting syntax/import shortcuts) so benchmark quality never drifts.',
      },
    ],
    competitorHeaders: [
      'HumanEval / MBPP',
      'Heavy SWE-bench Harnesses',
      'Login-Walled Playgrounds',
    ],
    comparisonRows: [
      {
        capability: 'Real Debugging Signal',
        competitors: [
          {
            toolName: 'HumanEval / MBPP',
            limitation: 'Tests greenfield function synthesis from docstrings, widely memorized.',
          },
          {
            toolName: 'SWE-bench Harnesses',
            limitation: 'Heavy multi-GB GitHub repo images make rapid per-bug experimentation slow.',
          },
          {
            toolName: 'Playgrounds',
            limitation: 'Ad-hoc user prompts without calibrated regression test suites.',
          },
        ],
        ours: '12 surgical Python failure modes (races, IEEE 754, FD leaks, late-binding) calibrated in seconds.',
      },
      {
        capability: 'Test-Leakage & Security',
        competitors: [
          {
            toolName: 'HumanEval / MBPP',
            limitation: 'Public prompt suites often execute generated code unsandboxed via local exec().',
          },
          {
            toolName: 'SWE-bench Harnesses',
            limitation: 'Requires complex local Docker/VM setup to isolate untrusted code.',
          },
          {
            toolName: 'Playgrounds',
            limitation: 'Often expose test assertions in prompt or lack networkless container boundaries.',
          },
        ],
        ours: 'Blind buggy.py-only inference + --network=none --read-only --cap-drop=ALL ephemeral sandbox.',
      },
      {
        capability: 'Visitor Accessibility & Cost',
        competitors: [
          {
            toolName: 'HumanEval / MBPP',
            limitation: 'CLI scripts outputting static JSONL files—no visual diff or heatmap.',
          },
          {
            toolName: 'SWE-bench Harnesses',
            limitation: 'High token bills per run; non-interactive leaderboard tables.',
          },
          {
            toolName: 'Playgrounds',
            limitation: 'Require visitor sign-in or personal API keys before testing.',
          },
        ],
        ours: 'Public zero-login UI with live SSE streaming + \$0 SQLite Instant Cached Replays & Heatmap.',
      },
    ],
    traces: [
      {
        title: 'Challenge C06: Thread-Unsafe Counter Diff',
        commandOrSource: 'challenges/06_thread_unsafe_counter/{buggy.py -> fixed.py}',
        output: `--- buggy.py (sent to model — test_challenge.py & README withheld)
+++ fixed.py (or verified model patch graded inside --network=none sandbox)
@@ -4,10 +4,12 @@
 class Counter:
     def __init__(self):
         self.value = 0
+        self._lock = threading.Lock()
 
     def increment(self):
-        # BUG: read-modify-write is not atomic
-        current = self.value
-        self.value = current + 1
+        with self._lock:
+            self.value += 1`,
      },
      {
        title: 'Hardened Docker Sandbox Invocation & SSE Verdict',
        commandOrSource: 'web/sandbox.py · docker/Dockerfile.sandbox',
        output: `$ docker run --rm --user 10001:10001 --read-only --network=none \\
    --cap-drop=ALL --security-opt=no-new-privileges:true \\
    --cpus=0.5 --memory=256m --pids-limit=64 \\
    --tmpfs /tmp:rw,noexec,nosuid,size=32m \\
    -v /tmp/cda_runs/run_84f:/work:ro cda-sandbox:latest pytest -q
-> 4 passed in 0.14s (CHALLENGE_TARGET=buggy, test_challenge.py mounted post-gen)
-> Stored in SQLite (arena.db): Instant Cached Replay ready ($0 future replays)`,
      },
    ],
    tradeoffs: [
      {
        title: 'Zero-Login Rate Limits + SQLite Instant Cached Replays',
        decision: 'Replace v1 Bearer auth walls with 3/10m per-IP live caps + cached SQLite runs.',
        rationale:
          'Recruiters and engineers immediately bounce off login walls. Caching every model×challenge run lets anyone inspect diffs, latency, and hidden pytest output at \$0 marginal API cost while bounding free-tier Gemini/Groq usage.',
        nextStep: 'Add signed benchmark snapshot exports and optional BYOK header override for testing custom endpoints.',
      },
      {
        title: 'Focused 12-Challenge Corpus vs. Giant Repo Clones',
        decision: 'Curate 12 crisp single-file failure archetypes with 51 targeted pytest assertions.',
        rationale:
          'Single-file tasks finish sandbox grading in <15s and isolate specific reasoning failures (e.g., Barrier race vs O(2^n) recursion) cleanly without noise from build-system setup.',
        nextStep: 'Expand with async/await deadlock and SQL injection challenges while keeping sub-15s container budgets.',
      },
    ],
    scenarios: [
      {
        id: 'blind-live',
        label: 'Blind Live Run (SSE)',
        badge: 'Zero-Leak Gate',
        summary:
          'Model sees only buggy.py while test_challenge.py stays locked in the vault; patch runs inside networkless read-only Docker.',
        steps: [
          {
            id: 'select',
            stage: 'Step 1 · Blind Gate',
            title: 'Vault Locks Tests & Sends Only buggy.py',
            detail:
              'Visitor selects Challenge C06 + Gemini 3.8 Flash. test_challenge.py and fixed.py stay withheld; rate limiter checks 3/10m IP budget + Semaphore(2).',
            telemetry: 'vault=LOCKED · payload=buggy.py (14 lines) · 0 leaked tests',
            tone: 'warn',
          },
          {
            id: 'infer',
            stage: 'Step 2 · SSE Model Stream',
            title: 'Model Emits Candidate Fix via AST Gate',
            detail:
              'OpenAI-compatible client streams response over SSE and validates Python syntax before writing candidate buggy.py into temp workspace.',
            telemetry: 'model=gemini-3.8-flash · ast.parse=OK · +threading.Lock()',
            tone: 'accent',
          },
          {
            id: 'sandbox',
            stage: 'Step 3 · Hardened Sandbox',
            title: 'Ephemeral Container Injects Held-Out Pytest',
            detail:
              'Container boots with --user 10001, --read-only, --network=none, --cap-drop=ALL, 256m RAM; test_challenge.py mounts :ro post-generation.',
            telemetry: 'UID=10001 · net=none · cap=NONE · 15s watchdog',
            tone: 'danger',
          },
          {
            id: 'verdict',
            stage: 'Step 4 · Verdict & Persist',
            title: 'Pytest Passes & Updates Leaderboard + DB',
            detail:
              'Hidden Barrier(2) concurrency test passes 4/4. Diff, token metrics, and pytest log persist in SQLite for future Instant Cached Replays.',
            telemetry: '4/4 passed (0.14s) · saved to arena.db',
            tone: 'success',
          },
        ],
      },
      {
        id: 'cached-replay',
        label: 'Instant Cached Replay',
        badge: '$0 API Cost',
        summary:
          'Visitors bypass external LLM latency and IP rate limits by replaying verified SQLite runs directly into the diff & heatmap UI.',
        steps: [
          {
            id: 'lookup',
            stage: 'Step 1 · Cache Hit',
            title: 'SQLite Lookup by Model × Challenge',
            detail:
              'Clicking Instant Cached Replay queries arena.db directly without consuming the 3/10m live IP rate budget or calling Gemini/Groq APIs.',
            telemetry: 'rate_limit=BYPASSED · api_cost=$0.00 · hit=arena.db',
            tone: 'accent',
          },
          {
            id: 'render',
            stage: 'Step 2 · Replay Diff & Pytest Log',
            title: 'Stream Stored Patch Diff & Failure Tags',
            detail:
              'UI reconstructs the unified diff, lines_changed count, token latency, and exact hidden pytest output in <50 ms.',
            telemetry: 'latency=18 ms · 12×2 heatmap cell updated',
            tone: 'success',
          },
        ],
      },
    ],
  },
  {
    id: 'rag',
    orderLabel: '03 / LOCAL AI RETRIEVAL',
    eyebrow: 'Zero-Cloud Privacy · FAISS + LCEL · 2-Signal Retrieval Evals',
    name: 'RAG Document Analysis System',
    shortName: 'RAG Doc Analysis',
    tagline:
      'Privacy-first, 100% local PDF question-answering pipeline combining CPU embeddings, FAISS persistence, LangChain LCEL, and quantitative evals.',
    summary:
      'Eliminates cloud API data leakage by running PDF ingestion (PyPDFLoader + RecursiveCharacterTextSplitter), 384-dim all-MiniLM-L6-v2 CPU embeddings, FAISS disk persistence, single-pass LCEL prompt grounding, and Ollama/Qwen2.5 inference completely offline—backed by a dual-signal keyword + cosine retrieval benchmark.',
    accent: 'violet',
    stack: [
      'Python 3.10+ · LangChain LCEL',
      'FAISS (CPU)',
      'all-MiniLM-L6-v2 (384-dim)',
      'Ollama (llama3)',
      'Qwen2.5-1.5B Fallback',
      'PyPDF + ReportLab',
      'Streamlit UI + ragdoc CLI',
      '17 Unit Tests + CI',
    ],
    githubUrl: 'https://github.com/ShivanshHingve2804/RAG-Document-Analysis-System',
    pdfUrl: './docs/04_RAG-Document-Analysis-System_Deep_Dive.pdf',
    pdfLabel: 'RAG System Deep Dive PDF',
    kpis: [
      {
        label: 'Chunking Strategy',
        value: '1000 / 150 chars',
        detail: 'RecursiveCharacterTextSplitter preserving source filename & page metadata',
      },
      {
        label: 'Local Embeddings',
        value: '384-dim · ~90 MB',
        detail: 'Cached singleton all-MiniLM-L6-v2 (L2-normalized, CPU-ready)',
      },
      {
        label: 'Dual LLM Factory',
        value: 'Ollama / HuggingFace',
        detail: 'ChatOllama(llama3) primary; Qwen2.5-1.5B-Instruct in-process fallback',
      },
      {
        label: '2-Signal Eval Gate',
        value: 'kw >= 0.6 | cos >= 0.45',
        detail: '10 labeled Q&A benchmark pairs (>90% retrieval relevance target)',
      },
    ],
    highlights: [
      {
        title: '100% Offline Privacy Execution',
        metric: 'Zero cloud API calls',
        detail:
          'Documents never leave the local machine: embeddings, FAISS vector persistence (index.faiss + index.pkl), and LLM generation run locally on CPU or local GPU.',
      },
      {
        title: 'Single-Pass LCEL Grounding',
        metric: '1x FAISS lookup · TOP_K=4',
        detail:
          'Refactored from double-retrieval notebook prototypes so RAGPipeline.query() retrieves once, tags chunks [Source: file | page N], and returns the exact chunks used in RAGResult.',
      },
      {
        title: 'Dual-Mode Streamlit UI + ragdoc JSON CLI',
        metric: 'app.py + cli.py',
        detail:
          'Shared core src/ pipeline serves interactive PDF uploads and expandable citation cards in Streamlit alongside scriptable --top-k and --format json CLI workflows.',
      },
      {
        title: 'Deterministic + Semantic Retrieval Benchmark',
        metric: 'src/evaluate.py · 17 tests',
        detail:
          'Scores retrieval recall deterministically without slow/flaky LLM-as-judge APIs by checking expected keyword coverage (>= 0.6) OR reference-answer cosine similarity (>= 0.45).',
      },
    ],
    competitorHeaders: [
      'Cloud SaaS PDF Chats',
      'Notebook RAG Prototypes',
      'LLM-as-Judge-Only Evals',
    ],
    comparisonRows: [
      {
        capability: 'Data Privacy & Cost',
        competitors: [
          {
            toolName: 'Cloud PDF Chats',
            limitation: 'Uploads confidential PDFs to third-party servers with per-token SaaS fees.',
          },
          {
            toolName: 'Notebook Prototypes',
            limitation: 'Usually hardcode OpenAI keys and re-embed files every session.',
          },
          {
            toolName: 'LLM-Judge Evals',
            limitation: 'Requires paid API calls for every regression check.',
          },
        ],
        ours: '100% local CPU/GPU pipeline with persisted FAISS index and \$0 token cost.',
      },
      {
        capability: 'Citation Integrity',
        competitors: [
          {
            toolName: 'Cloud PDF Chats',
            limitation: 'Opaque chunking and heuristic post-hoc page matching.',
          },
          {
            toolName: 'Notebook Prototypes',
            limitation: 'Often invoke retriever twice—risking cited sources differing from prompt context.',
          },
          {
            toolName: 'LLM-Judge Evals',
            limitation: 'Measures answer prose without isolating retriever citation accuracy.',
          },
        ],
        ours: 'Single-pass RAGPipeline.query() binds exact [Source: file.pdf | page N] chunks to RAGResult.',
      },
      {
        capability: 'Automation & Testing',
        competitors: [
          {
            toolName: 'Cloud PDF Chats',
            limitation: 'Manual click-only browser UI; impossible to script in pipelines.',
          },
          {
            toolName: 'Notebook Prototypes',
            limitation: 'Unstructured cells with zero unit tests or CI checks.',
          },
          {
            toolName: 'LLM-Judge Evals',
            limitation: 'Non-deterministic scores that flake across runs.',
          },
        ],
        ours: 'Shared core powers Streamlit UI + JSON ragdoc CLI + 2-signal benchmark + 17-test Python 3.10–3.12 CI.',
      },
    ],
    traces: [
      {
        title: 'CLI Query with Grounded Citations (ragdoc JSON)',
        commandOrSource: 'cli.py · src/rag_pipeline.py',
        output: `$ python cli.py query "What is the remote work equipment stipend?" --top-k 4 --format json
{
  "question": "What is the remote work equipment stipend?",
  "answer": "Employees receive a $500 home-office equipment stipend [Source: remote_work_policy.pdf | page 1].",
  "sources": [
    {
      "source": "remote_work_policy.pdf",
      "page": 1,
      "chunk_id": 2,
      "preview": "Remote Work Policy — Equipment Stipend: Full-time staff receive $500..."
    }
  ]
}`,
      },
      {
        title: '2-Signal Retrieval Benchmark Scoring (src/evaluate.py)',
        commandOrSource: 'python -m src.evaluate · benchmark/benchmark_queries.json',
        output: `$ python -m src.evaluate
Evaluating 10 labeled queries (pass if keyword_coverage >= 0.60 OR max_cosine_sim >= 0.45)
  [PASS] Q01 Transformer scaled dot-product attention   kw=1.00  cos=0.71
  [PASS] Q04 Multi-head attention projection dims        kw=0.80  cos=0.66
  [PASS] Q07 Remote work equipment stipend               kw=1.00  cos=0.74
  ...
Target threshold: >90% retrieval relevance · Zero LLM judge API calls`,
      },
    ],
    tradeoffs: [
      {
        title: 'Dense FAISS vs. Hybrid BM25 + Cross-Encoder Reranking',
        decision: 'Start with CPU L2-normalized all-MiniLM-L6-v2 inside FAISS flat index.',
        rationale:
          'Delivers sub-second local setup with minimal footprint (~90 MB model) and strong paraphrase recall, though exact part codes or dollar figures can lose to semantic neighbors.',
        nextStep:
          'Wire hybrid BM25 + dense RRF fusion and activate config.SCORE_THRESHOLD filtering for out-of-domain refusal.',
      },
      {
        title: 'Retrieval Benchmark vs. End-to-End Faithfulness Scoring',
        decision: 'Evaluate retriever recall deterministically in src/evaluate.py without calling an LLM.',
        rationale:
          'Keeps local and CI evaluations fast, reproducible, and free of LLM variance; also surfaced cli.py:73 arg mismatch vs python -m src.evaluate.',
        nextStep: 'Fix cli.py evaluate arg forwarding and add optional local RAGAS faithfulness pass.',
      },
    ],
    scenarios: [
      {
        id: 'offline-ingest',
        label: 'Offline Ingestion',
        badge: 'Zero Cloud Calls',
        summary:
          'Extracts PDFs per page, slices 1000-char chunks with 150-char overlap, embeds into 384-dim unit vectors, and persists FAISS locally.',
        steps: [
          {
            id: 'pdf',
            stage: 'Step 1 · Page Extraction',
            title: 'PyPDFLoader Normalizes Page Metadata',
            detail:
              'Reads sorted PDFs from data/pdfs/, emitting one Document per page with normalized basename metadata["source"] and 0-indexed page.',
            telemetry: '1 Document/page · metadata={source, page}',
            tone: 'accent',
          },
          {
            id: 'chunk',
            stage: 'Step 2 · Overlapping Split',
            title: 'Recursive Chunker Preserves Context',
            detail:
              'RecursiveCharacterTextSplitter splits on paragraph/sentence boundaries into 1,000-char chunks with 150-char overlap and sequential chunk_id.',
            telemetry: 'chunk_size=1000 · overlap=150 · sequential chunk_id',
            tone: 'warn',
          },
          {
            id: 'embed',
            stage: 'Step 3 · CPU Vectorization',
            title: 'all-MiniLM-L6-v2 Normalized Embeddings',
            detail:
              'Cached singleton model encodes each chunk into L2-normalized 384-dimensional vectors entirely on CPU (~90 MB weights).',
            telemetry: 'dim=384 · normalize_embeddings=True · 0 network calls',
            tone: 'accent',
          },
          {
            id: 'persist',
            stage: 'Step 4 · Binary Persistence',
            title: 'FAISS Writes index.faiss & index.pkl',
            detail:
              'Persists searchable vector index and docstore metadata to vector_index/ for instant reload across Streamlit and CLI sessions.',
            telemetry: 'Saved index.faiss + index.pkl locally',
            tone: 'success',
          },
        ],
      },
      {
        id: 'lcel-query',
        label: 'Single-Pass LCEL Query',
        badge: 'Cited Answer + Eval',
        summary:
          'Executes 1x FAISS retrieval (top_k=4), formats source-tagged context, runs local Ollama/Qwen2.5 LCEL chain, and passes 2-signal eval.',
        steps: [
          {
            id: 'retrieve',
            stage: 'Step 1 · Single-Pass Retrieval',
            title: 'FAISS Fetches Top-4 Chunks Once',
            detail:
              'RAGPipeline.retrieve(question) pulls top_k=4 chunks once—eliminating duplicate lookups and keeping returned citations locked to prompt context.',
            telemetry: 'retriever.invoke() x1 · top_k=4 chunks retained',
            tone: 'accent',
          },
          {
            id: 'ground',
            stage: 'Step 2 · Prompt Grounding',
            title: '_format_docs Tags Source & Page',
            detail:
              'Wraps each passage as [Source: file.pdf | page N] inside ChatPromptTemplate with SYSTEM_PROMPT instructing strict context adherence.',
            telemetry: '[Source: file.pdf | page N] injected',
            tone: 'warn',
          },
          {
            id: 'llm',
            stage: 'Step 3 · Local LLM Factory',
            title: 'Ollama llama3 or Qwen2.5-1.5B LCEL Pipe',
            detail:
              'Executes prompt | get_llm() | StrOutputParser() locally (ChatOllama temp=0.2 primary, HuggingFacePipeline 512-tok fallback).',
            telemetry: 'RAG_LLM_BACKEND=ollama|huggingface · 100% private',
            tone: 'accent',
          },
          {
            id: 'eval',
            stage: 'Step 4 · Cited Result & 2-Signal Gate',
            title: 'RAGResult Emits Verified Citations',
            detail:
              'Returns RAGResult(answer, sources) to Streamlit/JSON CLI; src/evaluate.py verifies kw >= 0.6 or cosine_sim >= 0.45 across 10 golden Q&A pairs.',
            telemetry: 'kw_coverage >= 0.60 OR cos_sim >= 0.45 -> PASS',
            tone: 'success',
          },
        ],
      },
    ],
  },
];

export const SECONDARY_PROJECTS: SecondaryProject[] = [
  {
    name: 'PayFlow',
    stack: 'FastAPI · PostgreSQL 16 · Kafka · Airflow · Alembic',
    summary:
      'ACID-compliant 8-currency (56 FX pairs) fintech ledger API with ordered SELECT FOR UPDATE deadlock prevention, SHA-256 idempotency fingerprinting, transactional Kafka outbox, and Airflow reconciliation DAGs.',
    proof: '43 tests (87.16% coverage) · 52/52 Kafka outbox E2E · 24.18 ms p50 transfer',
    githubUrl: 'https://github.com/ShivanshHingve2804/PayFlow',
  },
  {
    name: 'FlowGuard',
    stack: 'FastAPI · Starlette ASGI · Redis 7 Lua · AsyncIO',
    summary:
      'Thread-safe & Redis-distributed rate limiter implementing 4 algorithms (Token Bucket, Leaky Bucket, Sliding Window Log/Counter), 64-stripe CRC32 sharding, and pure ASGI X-RateLimit-* middleware.',
    proof: '32 tests (89.58% coverage) · 39.7k QPS in-memory · 4.29k QPS Redis Lua',
    githubUrl: 'https://github.com/ShivanshHingve2804/FlowGuard',
  },
  {
    name: 'PyAudit',
    stack: 'Python · AST · Zero-Dep CLI',
    summary:
      'Zero-dependency static code and security analyzer inspecting Python AST directly without executing untrusted target code across 20 bug, security, and quality rules for frictionless CI gating.',
    proof: 'Zero third-party dependencies · 20 AST rules · CI-ready',
    githubUrl: 'https://github.com/ShivanshHingve2804/PyAudit',
  },
];

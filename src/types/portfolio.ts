export type ProjectId = 'adorchestrator' | 'cda' | 'rag';
export type ProjectAccent = 'indigo' | 'amber' | 'violet';

export interface AccentTheme {
  hex: string;
  badgeClass: string;
  borderClass: string;
  softBgClass: string;
  textClass: string;
  buttonClass: string;
  glowStyle: string;
}

export interface KpiItem {
  label: string;
  value: string;
  detail: string;
}

export interface HighlightItem {
  title: string;
  metric: string;
  detail: string;
}

export interface ComparisonCell {
  toolName: string;
  limitation: string;
}

export interface ComparisonRow {
  capability: string;
  competitors: ComparisonCell[];
  ours: string;
}

export interface TraceSample {
  title: string;
  commandOrSource: string;
  output: string;
}

export interface TradeoffItem {
  title: string;
  decision: string;
  rationale: string;
  nextStep: string;
}

export interface WorkflowStep {
  id: string;
  stage: string;
  title: string;
  detail: string;
  telemetry: string;
  tone: 'neutral' | 'accent' | 'success' | 'danger' | 'warn';
}

export interface WorkflowScenario {
  id: string;
  label: string;
  badge: string;
  summary: string;
  steps: WorkflowStep[];
}

export interface ProjectSpec {
  id: ProjectId;
  orderLabel: string;
  eyebrow: string;
  name: string;
  shortName: string;
  tagline: string;
  summary: string;
  accent: ProjectAccent;
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  pdfUrl: string;
  pdfLabel: string;
  kpis: KpiItem[];
  highlights: HighlightItem[];
  competitorHeaders: string[];
  comparisonRows: ComparisonRow[];
  traces: TraceSample[];
  tradeoffs: TradeoffItem[];
  scenarios: WorkflowScenario[];
}

export interface SecondaryProject {
  name: string;
  stack: string;
  summary: string;
  proof: string;
  githubUrl: string;
}

export interface HostingOption {
  name: string;
  bandwidth: string;
  buildLimit: string;
  domainsSsl: string;
  commercialRule: string;
  verdict: string;
  recommended?: boolean;
}

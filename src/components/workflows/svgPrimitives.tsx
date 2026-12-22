import type { ReactNode } from 'react';

export type NodeTone = 'idle' | 'accent' | 'success' | 'danger' | 'warn';

const TONE_STROKES: Record<Exclude<NodeTone, 'accent'>, string> = {
  idle: '#64748b',
  success: '#10b981',
  danger: '#f43f5e',
  warn: '#f59e0b',
};

export function resolveStroke(tone: NodeTone, accentHex: string): string {
  if (tone === 'accent') return accentHex;
  return TONE_STROKES[tone];
}

interface SvgArrowDefsProps {
  prefix: string;
  accentHex: string;
}

/**
 * Reusable directional arrowhead markers for interactive SVG workflow charts.
 */
export function SvgArrowDefs({ prefix, accentHex }: SvgArrowDefsProps) {
  const markers: Array<{ id: string; color: string }> = [
    { id: `${prefix}-idle`, color: '#64748b' },
    { id: `${prefix}-accent`, color: accentHex },
    { id: `${prefix}-success`, color: '#10b981' },
    { id: `${prefix}-danger`, color: '#f43f5e' },
    { id: `${prefix}-warn`, color: '#f59e0b' },
  ];

  return (
    <defs>
      {markers.map((m) => (
        <marker
          key={m.id}
          id={m.id}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill={m.color} />
        </marker>
      ))}
    </defs>
  );
}

interface WorkflowNodeBoxProps {
  x: number;
  y: number;
  w: number;
  h: number;
  header: string;
  lines: string[];
  badge?: string;
  tone: NodeTone;
  accentHex: string;
  active?: boolean;
  onClick?: () => void;
  children?: ReactNode;
}

/**
 * Interactive schematic node box rendered inside workflow SVG canvases.
 */
export function WorkflowNodeBox({
  x,
  y,
  w,
  h,
  header,
  lines,
  badge,
  tone,
  accentHex,
  active = false,
  onClick,
  children,
}: WorkflowNodeBoxProps) {
  const stroke = resolveStroke(tone, accentHex);
  const headerFill = tone === 'idle' ? '#1e293b' : stroke;

  return (
    <g
      onClick={onClick}
      className={onClick ? 'cursor-pointer' : undefined}
      role={onClick ? 'button' : undefined}
    >
      {active && (
        <rect
          x={x - 4}
          y={y - 4}
          width={w + 8}
          height={h + 8}
          rx={11}
          fill="none"
          stroke={stroke}
          strokeWidth={2}
          className="animate-node-ring"
        />
      )}

      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={8}
        className="fill-white dark:fill-slate-900"
        stroke={stroke}
        strokeWidth={active ? 2 : 1.3}
      />

      <rect x={x} y={y} width={w} height={24} rx={8} fill={headerFill} />
      <rect x={x} y={y + 14} width={w} height={10} fill={headerFill} />

      <text
        x={x + 10}
        y={y + 16}
        fill="#ffffff"
        fontSize={10}
        fontWeight={700}
        className="font-mono"
      >
        {header}
      </text>

      {lines.map((line, i) => (
        <text
          key={`${header}-${i}`}
          x={x + 10}
          y={y + 42 + i * 15}
          fontSize={9.5}
          fontWeight={i === 0 ? 600 : 400}
          className={
            i === 0
              ? 'fill-slate-900 dark:fill-slate-100'
              : 'fill-slate-600 dark:fill-slate-400'
          }
        >
          {line}
        </text>
      ))}

      {badge && (
        <g>
          <rect
            x={x + 10}
            y={y + h - 22}
            width={Math.min(w - 20, badge.length * 6.4 + 14)}
            height={16}
            rx={4}
            fill={stroke}
            fillOpacity={0.14}
          />
          <text
            x={x + 17}
            y={y + h - 11}
            fill={stroke}
            fontSize={8.5}
            fontWeight={700}
            className="font-mono"
          >
            {badge}
          </text>
        </g>
      )}
      {children}
    </g>
  );
}

interface WorkflowEdgeProps {
  d: string;
  prefix: string;
  tone: NodeTone;
  accentHex: string;
  active?: boolean;
  reverse?: boolean;
  dashedIdle?: boolean;
}

/**
 * Animated SVG edge supporting forward flow, reverse compensation, and idle dashed connections.
 */
export function WorkflowEdge({
  d,
  prefix,
  tone,
  accentHex,
  active = false,
  reverse = false,
  dashedIdle = false,
}: WorkflowEdgeProps) {
  const stroke = resolveStroke(tone, accentHex);
  const markerId = `${prefix}-${tone}`;

  let flowClass = '';
  if (active) {
    flowClass = reverse ? 'animate-dash-reverse' : 'animate-dash-flow';
  }

  return (
    <path
      d={d}
      fill="none"
      stroke={stroke}
      strokeWidth={active ? 2.4 : 1.4}
      strokeDasharray={!active && dashedIdle ? '4 4' : undefined}
      strokeOpacity={active ? 1 : 0.45}
      className={flowClass}
      markerEnd={`url(#${markerId})`}
    />
  );
}

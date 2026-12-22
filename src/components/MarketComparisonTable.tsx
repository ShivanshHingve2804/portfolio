import { CheckCircle2, XCircle } from 'lucide-react';
import type { AccentTheme, ComparisonRow } from '../types/portfolio';

interface MarketComparisonTableProps {
  projectName: string;
  competitorHeaders: string[];
  rows: ComparisonRow[];
  theme: AccentTheme;
}

/**
 * Contrasts a featured system against existing SaaS, script, or benchmark
 * market tools across key engineering guarantees inside the IDE aesthetic.
 */
export function MarketComparisonTable({
  projectName,
  competitorHeaders,
  rows,
  theme,
}: MarketComparisonTableProps) {
  return (
    <div className="mt-8">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-base font-bold text-slate-950 dark:text-[#F8FAFC]">
          How {projectName} Beats Market Tools
        </h3>
        <span className="text-[11px] text-slate-500 dark:text-[#62748E]">
          {'// Architectural Differentiation'}
        </span>
      </div>

      <div className="overflow-x-auto rounded-[12px] border border-[#CBD5E1] bg-white dark:border-[#314158] dark:bg-[#020618]">
        <table className="w-full min-w-[680px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[#CBD5E1] bg-slate-100/90 dark:border-[#314158] dark:bg-[#0F172B]">
              <th className="px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-[#90A1B9]">
                Capability
              </th>
              {competitorHeaders.map((header) => (
                <th
                  key={header}
                  className="px-4 py-3 font-semibold text-slate-600 dark:text-[#90A1B9]"
                >
                  {header}
                </th>
              ))}
              <th
                className={`border-l px-4 py-3 text-xs font-bold ${theme.borderClass} ${theme.softBgClass} ${theme.textClass}`}
              >
                {projectName} (Ours)
              </th>
            </tr>
          </thead>
          <tbody className="prose-copy divide-y divide-[#CBD5E1]/70 dark:divide-[#314158]/80">
            {rows.map((row) => (
              <tr key={row.capability} className="align-top">
                <td className="px-4 py-3.5 font-mono font-semibold text-slate-900 dark:text-[#F8FAFC]">
                  {row.capability}
                </td>
                {row.competitors.map((comp) => (
                  <td
                    key={`${row.capability}-${comp.toolName}`}
                    className="px-4 py-3.5 text-slate-600 dark:text-[#90A1B9]"
                  >
                    <div className="flex items-start gap-1.5">
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-500/80" />
                      <span>{comp.limitation}</span>
                    </div>
                  </td>
                ))}
                <td
                  className={`border-l px-4 py-3.5 font-medium text-slate-900 dark:text-[#F8FAFC] ${theme.borderClass} ${theme.softBgClass}`}
                >
                  <div className="flex items-start gap-1.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#43D9AD]" />
                    <span>{row.ours}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

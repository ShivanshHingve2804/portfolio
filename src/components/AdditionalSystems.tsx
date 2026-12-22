import { ArrowUpRight, Layers } from 'lucide-react';
import { SECONDARY_PROJECTS } from '../data/projects';

/**
 * Compact showcase strip for PayFlow, FlowGuard, and PyAudit complementing
 * the three flagship chapters.
 */
export function AdditionalSystems() {
  return (
    <div id="more-systems" className="scroll-mt-16 p-6 sm:p-10">
      <div className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-[#62748E]">
        <Layers className="h-3.5 w-3.5" />
        <span>{'// ADDITIONAL PINNED SYSTEMS'}</span>
      </div>
      <h2 className="mt-1 text-xl font-bold text-slate-950 sm:text-2xl dark:text-[#F8FAFC]">
        Fintech Ledger, Distributed Rate Limiter &amp; Static AST Security
      </h2>

      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
        {SECONDARY_PROJECTS.map((item) => (
          <a
            key={item.name}
            href={item.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col justify-between rounded-[12px] border border-[#CBD5E1] bg-slate-50 p-5 transition hover:-translate-y-0.5 hover:border-[#615FFF] dark:border-[#314158] dark:bg-[#020618]"
          >
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-slate-950 dark:text-[#F8FAFC]">
                  {item.name}
                </h3>
                <ArrowUpRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-[#62748E]" />
              </div>
              <div className="mt-1 text-[11px] text-[#615FFF]">{item.stack}</div>
              <p className="prose-copy mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-[#90A1B9]">
                {item.summary}
              </p>
            </div>
            <div className="mt-4 rounded border border-[#CBD5E1] bg-white px-3 py-2 text-[11px] text-emerald-700 dark:border-[#314158] dark:bg-[#0F172B] dark:text-[#43D9AD]">
              {item.proof}
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

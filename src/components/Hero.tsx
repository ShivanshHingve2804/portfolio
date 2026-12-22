import { useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ExternalLink } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/projects';

function CornerBolt({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute flex h-3.5 w-3.5 items-center justify-center rounded-full border border-emerald-950/60 bg-gradient-to-br from-emerald-300/60 to-teal-900 shadow-inner ${className}`}
    >
      <span className="h-[1px] w-2 rotate-45 bg-emerald-950/70" />
    </span>
  );
}

/**
 * Figma V.2.1 `_hello` hero screen adapted with live ambient radial blurs and
 * an interactive bolted glassmorphism system-console preview widget.
 */
export function Hero() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeProject = PROJECTS[selectedIdx];

  const cyclePrev = () => setSelectedIdx((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length);
  const cycleNext = () => setSelectedIdx((prev) => (prev + 1) % PROJECTS.length);

  return (
    <section
      id="hello"
      className="relative scroll-mt-14 overflow-hidden border-b border-[#CBD5E1] px-5 py-14 sm:px-10 lg:px-16 lg:py-24 dark:border-[#314158]"
    >
      {/* Signature Figma teal + indigo background blurs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[18%] top-8 h-72 w-72 rounded-full bg-[#43D9AD]/20 blur-[110px] dark:bg-[#43D9AD]/25"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 right-[8%] h-80 w-80 rounded-full bg-[#615FFF]/20 blur-[120px] dark:bg-[#4D5BCE]/30"
      />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center justify-between gap-12 lg:flex-row lg:gap-14">
        {/* Left Hero Introduction */}
        <div className="w-full max-w-xl">
          <p className="text-base text-slate-600 sm:text-lg dark:text-[#90A1B9]">Hi all. I am</p>
          <h1 className="mt-1 text-4xl font-semibold tracking-tight text-slate-950 sm:text-6xl dark:text-[#F8FAFC]">
            {PROFILE.name}
          </h1>
          <p className="mt-2 text-lg font-medium text-[#615FFF] sm:text-2xl">
            &gt; {PROFILE.role}
          </p>

          <p className="prose-copy mt-5 max-w-lg text-sm leading-relaxed text-slate-600 dark:text-[#90A1B9]">
            {PROFILE.subline}
          </p>

          <div className="mt-8 space-y-2 text-xs sm:text-sm">
            <p className="text-slate-500 dark:text-[#62748E]">
              {'// inspect interactive workflow animations below'}
            </p>
            <p className="text-slate-500 dark:text-[#62748E]">
              {'// find my profile on GitHub & live CDA benchmark:'}
            </p>
            <p className="break-all leading-relaxed text-slate-800 dark:text-[#F8FAFC]">
              <span className="text-[#615FFF]">const</span>{' '}
              <span className="text-[#0D9488] dark:text-[#00D5BE]">githubLink</span> ={' '}
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="text-rose-600 underline underline-offset-4 hover:opacity-80 dark:text-[#FFA1AD]"
              >
                &quot;{PROFILE.github}&quot;
              </a>
            </p>
            <p className="break-all leading-relaxed text-slate-800 dark:text-[#F8FAFC]">
              <span className="text-[#615FFF]">const</span>{' '}
              <span className="text-[#0D9488] dark:text-[#00D5BE]">liveBenchmark</span> ={' '}
              <a
                href={PROFILE.cdaLive}
                target="_blank"
                rel="noreferrer"
                className="text-rose-600 underline underline-offset-4 hover:opacity-80 dark:text-[#FFA1AD]"
              >
                &quot;{PROFILE.cdaLive}&quot;
              </a>
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="rounded-lg bg-[#FFB86A] px-4 py-2.5 text-xs font-semibold text-[#020618] shadow-sm transition hover:brightness-105"
            >
              explore-projects
            </a>
            <a
              href={PROFILE.cdaLive}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-xs font-medium text-slate-800 transition hover:bg-slate-100 dark:border-[#F8FAFC]/60 dark:bg-transparent dark:text-[#F8FAFC] dark:hover:bg-white/5"
            >
              <span>live-cda-demo</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Right Bolted Glassmorphism System Console (replaces placeholder Snake card) */}
        <div
          className="relative w-full max-w-[505px] rounded-[8px] border border-[#314158] p-6 shadow-2xl backdrop-blur-2xl sm:p-7"
          style={{
            backgroundImage:
              'linear-gradient(152deg, rgba(23, 85, 83, 0.72) 2%, rgba(15, 23, 43, 0.88) 55%, rgba(67, 217, 173, 0.14) 98%)',
          }}
        >
          <CornerBolt className="left-3 top-3" />
          <CornerBolt className="right-3 top-3" />
          <CornerBolt className="bottom-3 left-3" />
          <CornerBolt className="bottom-3 right-3" />

          <div className="flex flex-col gap-5 sm:flex-row">
            {/* Inner Dark Terminal Display */}
            <div className="flex flex-1 flex-col justify-between rounded-[8px] bg-[#1D293D] p-4 shadow-[inset_1px_5px_11px_0px_rgba(2,18,27,0.72)]">
              <div>
                <div className="flex items-center justify-between text-[11px] text-[#43D9AD]">
                  <span>{activeProject.orderLabel}</span>
                  <span className="h-2 w-2 rounded-full bg-[#43D9AD]" />
                </div>
                <div className="mt-2 text-base font-bold text-[#F8FAFC]">
                  {activeProject.shortName}
                </div>
                <p className="prose-copy mt-1.5 text-[11px] leading-relaxed text-[#90A1B9]">
                  {activeProject.eyebrow}
                </p>

                <div className="mt-4 space-y-2 rounded border border-[#314158] bg-[#020618]/80 p-2.5 text-[11px]">
                  {activeProject.kpis.slice(0, 2).map((kpi) => (
                    <div key={kpi.label} className="flex items-center justify-between gap-2">
                      <span className="text-[#90A1B9]">{kpi.label}:</span>
                      <span className="font-semibold text-[#43D9AD]">{kpi.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href={`#${activeProject.id}`}
                className="mt-5 inline-flex w-full items-center justify-center rounded-[8px] bg-[#FFB86A] px-3 py-2 text-xs font-semibold text-[#020618] transition hover:brightness-105"
              >
                inspect-workflow
              </a>
            </div>

            {/* Right Keyboard-Style Switcher & System Dots */}
            <div className="flex flex-col justify-between gap-4 sm:w-[170px]">
              <div className="rounded-[8px] bg-[#1D293D]/90 p-3">
                <p className="text-[11px] leading-snug text-[#F8FAFC]">
                  {'// switch system'}
                  <br />
                  {'// arrows to cycle'}
                </p>
                <div className="mt-3 flex flex-col items-center gap-1.5">
                  <button
                    type="button"
                    onClick={cyclePrev}
                    aria-label="Previous flagship system"
                    className="flex h-7 w-11 items-center justify-center rounded-[6px] border border-[#314158] bg-[#0A0A0A] text-white transition hover:border-[#43D9AD]"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={cyclePrev}
                      aria-label="Cycle left"
                      className="flex h-7 w-11 items-center justify-center rounded-[6px] border border-[#314158] bg-[#0A0A0A] text-white transition hover:border-[#43D9AD]"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={cycleNext}
                      aria-label="Cycle down"
                      className="flex h-7 w-11 items-center justify-center rounded-[6px] border border-[#314158] bg-[#0A0A0A] text-white transition hover:border-[#43D9AD]"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={cycleNext}
                      aria-label="Next flagship system"
                      className="flex h-7 w-11 items-center justify-center rounded-[6px] border border-[#314158] bg-[#0A0A0A] text-white transition hover:border-[#43D9AD]"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="px-1">
                <p className="text-[11px] text-[#F8FAFC]">{'// systems verified'}</p>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {PROJECTS.map((proj, idx) => {
                    const active = idx === selectedIdx;
                    return (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => setSelectedIdx(idx)}
                        aria-label={`Preview ${proj.shortName}`}
                        className={`rounded px-1.5 py-1 text-[10px] transition ${
                          active
                            ? 'bg-[#43D9AD] font-bold text-[#020618] shadow-[0_0_12px_rgba(67,217,173,0.7)]'
                            : 'bg-[#43D9AD]/20 text-[#43D9AD] hover:bg-[#43D9AD]/35'
                        }`}
                      >
                        0{idx + 1}
                      </button>
                    );
                  })}
                </div>
              </div>

              <a
                href="#projects"
                className="self-end rounded-[8px] border border-[#F8FAFC]/80 px-3 py-1.5 text-xs text-[#F8FAFC] transition hover:bg-white/10"
              >
                skip-to-all
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

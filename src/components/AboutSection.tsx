import { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Cpu,
  FileDown,
  Folder,
  Mail,
  Star,
  Terminal,
  User,
  X,
} from 'lucide-react';
import { ACCENT_THEMES, PROFILE, PROJECTS } from '../data/projects';

type AboutDocId = 'bio' | 'experience' | 'university';

interface AboutDoc {
  id: AboutDocId;
  tabLabel: string;
  folderLabel: string;
  lines: string[];
}

const ABOUT_DOCS: Record<AboutDocId, AboutDoc> = {
  bio: {
    id: 'bio',
    tabLabel: 'bio.md',
    folderLabel: 'bio',
    lines: [
      '/**',
      ' * About Shivansh Hingve',
      ' * Backend, Analytics & AI Systems Engineer (Pune, India)',
      ' *',
      ' * I design production-grade distributed backends, partitioned',
      ' * PostgreSQL analytics engines, hardened AI evaluation sandboxes,',
      ' * and 100% offline Retrieval-Augmented Generation pipelines.',
      ' *',
      ' * Core focus areas:',
      ' * - Durable Temporal sagas & reverse-order compensation',
      ' * - Two-layer Redis SET NX + PostgreSQL SELECT FOR UPDATE locks',
      ' * - Zero-leak blind coding benchmarks in rootless Docker',
      ' * - Local FAISS + LCEL document Q&A with deterministic evals',
      ' */',
    ],
  },
  experience: {
    id: 'experience',
    tabLabel: 'experience.md',
    folderLabel: 'experience',
    lines: [
      '/**',
      ' * Experience & Open Source Contributions',
      ' *',
      ' * 1. Data Analytics Process Automation Intern',
      ' *    AICTE-EduSkills / Alteryx SparkED (Jan–Mar 2025)',
      ' *    Automated Python & Alteryx ETL cutting manual time ~35%.',
      ' *',
      ' * 2. Machine Learning Intern — 8bit Warriors (Jan–Feb 2024)',
      ' *    Built scikit-learn pipelines (+18% accuracy, -30% prep).',
      ' *',
      ' * 3. Open Source — binance/binance-skills-hub',
      ' *    Shipped market anomaly detection skill & docs (#280, #281).',
      ' */',
    ],
  },
  university: {
    id: 'university',
    tabLabel: 'university.md',
    folderLabel: 'education',
    lines: [
      '/**',
      ' * Education & Verification',
      ' *',
      ' * Degree: B.Tech in Computer Science (AI & ML)',
      ' * Institution: LNCT University (Graduating May 2026)',
      ' * Location: Pune, India (Open to Relocation / Remote)',
      ' *',
      ' * Flagship Systems Verified with Automated CI:',
      ' * - AdOrchestrator (55 tests · SIGKILL recovery · 0.21ms cache)',
      ' * - CodeDebugArena v2 (12 bugs · 51 tests · Live FastAPI+SSE)',
      ' * - RAG Document Analysis (17 tests · 2-signal >90% target)',
      ' * - PayFlow (43 tests) · FlowGuard (32 tests) · PyAudit',
      ' */',
    ],
  },
};

const CODE_SHOWCASE = [
  {
    id: 'ado-snippet',
    subtitle: 'AdOrchestrator · workflows/bulk_launch_workflow.py',
    badge: 'Temporal Saga',
    code: [
      'for step in ["validate", "upload", "create", "set_budget", "activate"]:',
      '    await workflow.execute_activity(step, idempotency_key=deploy_key)',
      '# On terminal InvalidMediaError -> reverse-order compensation:',
      'for dep in reversed(completed):',
      '    await workflow.execute_activity("rollback_campaign", dep)',
    ],
  },
  {
    id: 'cda-snippet',
    subtitle: 'CodeDebugArena · web/sandbox.py',
    badge: 'Hardened Sandbox',
    code: [
      'docker run --rm --user 10001:10001 --read-only --network=none \\',
      '  --cap-drop=ALL --security-opt=no-new-privileges:true \\',
      '  --cpus=0.5 --memory=256m --pids-limit=64 \\',
      '  -v /tmp/cda_runs/run_id:/work:ro cda-sandbox pytest -q',
    ],
  },
];

/**
 * Figma node 26533:4061 `_about-me` IDE view: left icon rail + explorer tree,
 * line-numbered JSDoc code viewer, and right-side snippet + Deep-Dive PDF cards.
 */
export function AboutSection() {
  const [activeDoc, setActiveDoc] = useState<AboutDocId>('bio');
  const [personalOpen, setPersonalOpen] = useState(true);
  const [contactsOpen, setContactsOpen] = useState(true);

  const doc = ABOUT_DOCS[activeDoc];

  return (
    <section
      id="about-me"
      className="scroll-mt-14 border-b border-[#CBD5E1] dark:border-[#314158]"
    >
      <div className="flex flex-col lg:flex-row">
        {/* Left Activity Bar + Explorer Accordion (matches Figma node 26533:3752) */}
        <aside className="flex border-b border-[#CBD5E1] lg:w-[310px] lg:shrink-0 lg:border-b-0 lg:border-r dark:border-[#314158]">
          {/* Vertical Icon Rail */}
          <div className="hidden w-[64px] shrink-0 flex-col items-center gap-6 border-r border-[#CBD5E1] py-4 sm:flex dark:border-[#314158]">
            <button
              type="button"
              onClick={() => setActiveDoc('experience')}
              aria-label="Professional info"
              className={`rounded p-2 transition ${
                activeDoc === 'experience'
                  ? 'text-slate-950 dark:text-[#F8FAFC]'
                  : 'text-slate-400 hover:text-slate-700 dark:text-[#62748E] dark:hover:text-[#90A1B9]'
              }`}
            >
              <Terminal className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setActiveDoc('bio')}
              aria-label="Personal info"
              className={`rounded p-2 transition ${
                activeDoc === 'bio'
                  ? 'text-slate-950 dark:text-[#F8FAFC]'
                  : 'text-slate-400 hover:text-slate-700 dark:text-[#62748E] dark:hover:text-[#90A1B9]'
              }`}
            >
              <User className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setActiveDoc('university')}
              aria-label="Education and systems"
              className={`rounded p-2 transition ${
                activeDoc === 'university'
                  ? 'text-slate-950 dark:text-[#F8FAFC]'
                  : 'text-slate-400 hover:text-slate-700 dark:text-[#62748E] dark:hover:text-[#90A1B9]'
              }`}
            >
              <Cpu className="h-5 w-5" />
            </button>
          </div>

          {/* Folder Tree */}
          <div className="flex-1">
            <button
              type="button"
              onClick={() => setPersonalOpen((p) => !p)}
              className="flex w-full items-center gap-2 border-b border-[#CBD5E1] px-5 py-3 text-left text-sm text-slate-950 dark:border-[#314158] dark:text-[#F8FAFC]"
            >
              {personalOpen ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
              <span>personal-info</span>
            </button>

            {personalOpen && (
              <div className="space-y-1.5 px-4 py-3 text-sm">
                <button
                  type="button"
                  onClick={() => setActiveDoc('bio')}
                  className={`flex w-full items-center gap-2 rounded px-2 py-1 text-left transition ${
                    activeDoc === 'bio'
                      ? 'text-slate-950 dark:text-[#F8FAFC]'
                      : 'text-slate-600 hover:text-slate-950 dark:text-[#90A1B9] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                  <Folder className="h-4 w-4 shrink-0 text-rose-400" />
                  <span>bio</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveDoc('experience')}
                  className={`flex w-full items-center gap-2 rounded px-2 py-1 text-left transition ${
                    activeDoc === 'experience'
                      ? 'text-slate-950 dark:text-[#F8FAFC]'
                      : 'text-slate-600 hover:text-slate-950 dark:text-[#90A1B9] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                  <Folder className="h-4 w-4 shrink-0 text-[#43D9AD]" />
                  <span>experience</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveDoc('university')}
                  className={`flex w-full items-center gap-2 rounded px-2 py-1 text-left transition ${
                    activeDoc === 'university'
                      ? 'text-slate-950 dark:text-[#F8FAFC]'
                      : 'text-slate-600 hover:text-slate-950 dark:text-[#90A1B9] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  <ChevronDown className="h-3.5 w-3.5 shrink-0" />
                  <Folder className="h-4 w-4 shrink-0 text-[#615FFF]" />
                  <span>education</span>
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setContactsOpen((p) => !p)}
              className="flex w-full items-center gap-2 border-y border-[#CBD5E1] px-5 py-3 text-left text-sm text-slate-950 dark:border-[#314158] dark:text-[#F8FAFC]"
            >
              {contactsOpen ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
              <span>contacts</span>
            </button>

            {contactsOpen && (
              <div className="space-y-2 px-4 py-3 text-xs">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-2 text-slate-600 hover:text-slate-950 dark:text-[#90A1B9] dark:hover:text-[#F8FAFC]"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{PROFILE.email}</span>
                </a>
              </div>
            )}
          </div>
        </aside>

        {/* Right Editor Split: Line-Numbered Doc + Gist Snippet & PDF Monographs */}
        <div className="flex-1">
          {/* Open File Tabs */}
          <div className="flex items-center border-b border-[#CBD5E1] dark:border-[#314158]">
            {(Object.keys(ABOUT_DOCS) as AboutDocId[]).map((key) => {
              const item = ABOUT_DOCS[key];
              const isOpen = key === activeDoc;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveDoc(key)}
                  className={`flex items-center gap-4 border-r border-[#CBD5E1] px-5 py-3 text-xs transition dark:border-[#314158] ${
                    isOpen
                      ? 'bg-slate-100 font-semibold text-slate-950 dark:bg-[#020618]/60 dark:text-[#F8FAFC]'
                      : 'text-slate-500 hover:text-slate-900 dark:text-[#90A1B9] dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  <span>{item.tabLabel}</span>
                  <X className="h-3.5 w-3.5 opacity-60" />
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2">
            {/* Line-Numbered JSDoc Code Pane */}
            <div className="border-b border-[#CBD5E1] p-5 sm:p-8 xl:border-b-0 xl:border-r dark:border-[#314158]">
              <div className="flex gap-5 overflow-x-auto text-xs leading-7 sm:text-sm sm:leading-7">
                <div
                  aria-hidden="true"
                  className="select-none text-right text-slate-400 dark:text-[#62748E]"
                >
                  {doc.lines.map((_, idx) => (
                    <div key={`${doc.id}-ln-${idx + 1}`}>{idx + 1}</div>
                  ))}
                </div>
                <pre className="whitespace-pre-wrap text-slate-700 dark:text-[#90A1B9]">
                  {doc.lines.join('\n')}
                </pre>
              </div>
            </div>

            {/* Right Code Snippet Showcase + Deep-Dive PDFs */}
            <div id="monographs" className="scroll-mt-16 space-y-5 p-5 sm:p-8">
              <p className="text-sm text-slate-500 dark:text-[#90A1B9]">
                {'// Code snippet showcase & architecture monographs:'}
              </p>

              <div className="space-y-5">
                {CODE_SHOWCASE.map((snippet) => (
                  <div key={snippet.id} className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <div>
                        <span className="font-bold text-[#615FFF]">@ShivanshHingve2804</span>
                        <span className="ml-2 text-slate-500 dark:text-[#90A1B9]">
                          · {snippet.subtitle}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-slate-500 dark:text-[#90A1B9]">
                        <Star className="h-3.5 w-3.5 text-[#FFB86A]" />
                        <span>{snippet.badge}</span>
                      </span>
                    </div>
                    <pre className="overflow-x-auto rounded-[14px] border border-[#CBD5E1] bg-slate-950 p-4 text-xs leading-relaxed text-[#90A1B9] dark:border-[#314158] dark:bg-[#020618]">
                      {snippet.code.join('\n')}
                    </pre>
                  </div>
                ))}
              </div>

              {/* Technical Deep-Dive PDF Monograph Downloads */}
              <div className="pt-2">
                <p className="mb-2.5 text-xs text-slate-500 dark:text-[#90A1B9]">
                  {'// Downloadable PDF Deep-Dive Monographs:'}
                </p>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {PROJECTS.map((project) => {
                    const theme = ACCENT_THEMES[project.accent];
                    return (
                      <a
                        key={project.id}
                        href={project.pdfUrl}
                        download
                        className={`flex items-center justify-between gap-2 rounded-lg border bg-slate-50 px-3 py-2.5 text-xs transition hover:-translate-y-0.5 dark:bg-[#020618] ${theme.borderClass}`}
                      >
                        <div>
                          <div className={`text-[10px] font-semibold ${theme.textClass}`}>
                            {project.shortName}
                          </div>
                          <div className="font-medium text-slate-900 dark:text-[#F8FAFC]">
                            Deep Dive PDF
                          </div>
                        </div>
                        <FileDown className="h-4 w-4 shrink-0 text-slate-500 dark:text-[#90A1B9]" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

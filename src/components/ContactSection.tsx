import { useState } from 'react';
import { Check, ChevronDown, Copy, ExternalLink, Mail } from 'lucide-react';
import { PROFILE } from '../data/projects';

interface ContactSectionProps {
  copiedEmail: boolean;
  onCopyEmail: () => void;
}

/**
 * Figma `_contact-me` IDE section pairing an interactive contact composer on
 * the left with a live-updating JavaScript payload snippet on the right.
 */
export function ContactSection({ copiedEmail, onCopyEmail }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[Portfolio Inquiry] ${name.trim() || 'Recruiter / Engineer'}`,
    );
    const body = encodeURIComponent(
      `From: ${name.trim() || 'Visitor'} (${email.trim() || 'no-email-provided'})\n\n${message.trim()}`,
    );
    setSentNotice(true);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact-me"
      className="scroll-mt-14 border-b border-[#CBD5E1] dark:border-[#314158]"
    >
      <div className="flex flex-col lg:flex-row">
        {/* Left Sidebar */}
        <aside className="border-b border-[#CBD5E1] lg:w-[310px] lg:shrink-0 lg:border-b-0 lg:border-r dark:border-[#314158]">
          <div className="flex items-center gap-2 border-b border-[#CBD5E1] px-5 py-3 text-sm font-medium text-slate-950 dark:border-[#314158] dark:text-[#F8FAFC]">
            <ChevronDown className="h-4 w-4" />
            <span>contacts</span>
          </div>
          <div className="space-y-2.5 px-5 py-4 text-xs">
            <button
              type="button"
              onClick={onCopyEmail}
              className="flex w-full items-center gap-2 text-left text-slate-600 transition hover:text-slate-950 dark:text-[#90A1B9] dark:hover:text-[#F8FAFC]"
            >
              {copiedEmail ? (
                <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
              ) : (
                <Copy className="h-3.5 w-3.5 shrink-0" />
              )}
              <span>{copiedEmail ? 'Copied to clipboard!' : PROFILE.email}</span>
            </button>
            <a
              href={`mailto:${PROFILE.email}`}
              className="flex items-center gap-2 text-slate-600 transition hover:text-slate-950 dark:text-[#90A1B9] dark:hover:text-[#F8FAFC]"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" />
              <span>Open mail client</span>
            </a>
          </div>

          <div className="flex items-center gap-2 border-y border-[#CBD5E1] px-5 py-3 text-sm font-medium text-slate-950 dark:border-[#314158] dark:text-[#F8FAFC]">
            <ChevronDown className="h-4 w-4" />
            <span>find-me-also-in</span>
          </div>
          <div className="space-y-2.5 px-5 py-4 text-xs">
            {[
              { label: 'GitHub (@ShivanshHingve2804)', url: PROFILE.github },
              { label: 'LinkedIn', url: PROFILE.linkedin },
              { label: 'Hugging Face (ShivanshSenpai)', url: PROFILE.huggingface },
              { label: 'Live CodeDebugArena Benchmark', url: PROFILE.cdaLive },
            ].map((ext) => (
              <a
                key={ext.label}
                href={ext.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-slate-600 transition hover:text-slate-950 dark:text-[#90A1B9] dark:hover:text-[#F8FAFC]"
              >
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                <span>{ext.label}</span>
              </a>
            ))}
          </div>
        </aside>

        {/* Center Form + Right Live JS Snippet */}
        <div className="grid flex-1 grid-cols-1 xl:grid-cols-2">
          <form
            onSubmit={handleSubmit}
            className="space-y-4 border-b border-[#CBD5E1] p-6 sm:p-10 xl:border-b-0 xl:border-r dark:border-[#314158]"
          >
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs text-slate-600 dark:text-[#90A1B9]"
              >
                _name:
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Recruiter or Engineer Name"
                className="mt-1.5 w-full rounded-[8px] border border-[#CBD5E1] bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 outline-none focus:border-[#615FFF] dark:border-[#314158] dark:bg-[#020618] dark:text-[#F8FAFC]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs text-slate-600 dark:text-[#90A1B9]"
              >
                _email:
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="mt-1.5 w-full rounded-[8px] border border-[#CBD5E1] bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 outline-none focus:border-[#615FFF] dark:border-[#314158] dark:bg-[#020618] dark:text-[#F8FAFC]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs text-slate-600 dark:text-[#90A1B9]"
              >
                _message:
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Role details or technical question..."
                className="mt-1.5 w-full rounded-[8px] border border-[#CBD5E1] bg-slate-50 px-3.5 py-2.5 text-xs text-slate-900 outline-none focus:border-[#615FFF] dark:border-[#314158] dark:bg-[#020618] dark:text-[#F8FAFC]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="rounded-[8px] bg-[#45556C] px-4 py-2.5 text-xs font-medium text-white transition hover:bg-[#615FFF]"
              >
                submit-message
              </button>
              {sentNotice && (
                <span className="text-xs text-emerald-500">
                  Mail draft opened for {PROFILE.email}.
                </span>
              )}
            </div>
          </form>

          {/* Right Line-Numbered Live Code Preview */}
          <div className="flex items-center p-6 sm:p-10">
            <div className="flex w-full gap-4 overflow-x-auto rounded-[12px] border border-[#CBD5E1] bg-slate-950 p-5 text-xs leading-6 dark:border-[#314158] dark:bg-[#020618]">
              <div aria-hidden="true" className="select-none text-right text-[#62748E]">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((n) => (
                  <div key={n}>{n}</div>
                ))}
              </div>
              <pre className="whitespace-pre-wrap text-[#90A1B9]">
                <span className="text-[#C98BDF]">const</span> button = document.
                <span className="text-[#615FFF]">querySelector</span>(&apos;#sendBtn&apos;);
                {'\n\n'}
                <span className="text-[#C98BDF]">const</span> message = {'{\n'}
                {'  '}name:{' '}
                <span className="text-[#FFB86A]">&quot;{name || 'Engineering Lead'}&quot;</span>,
                {'\n'}
                {'  '}email:{' '}
                <span className="text-[#FFB86A]">&quot;{email || 'team@company.com'}&quot;</span>,
                {'\n'}
                {'  '}message:{' '}
                <span className="text-[#FFB86A]">
                  &quot;{message || 'Interested in AdOrchestrator / CDA / RAG'}&quot;
                </span>
                ,{'\n'}
                {'  '}target: <span className="text-[#FFB86A]">&quot;{PROFILE.email}&quot;</span>
                {'\n}'}
                {'\n\n'}
                button.addEventListener(&apos;click&apos;, () =&gt; form.send(message));
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

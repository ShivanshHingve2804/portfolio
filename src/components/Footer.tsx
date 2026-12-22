import { Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/projects';

interface FooterProps {
  copiedEmail: boolean;
  onCopyEmail: () => void;
}

/**
 * Figma V.2.1 IDE bottom status bar (`find me in:` social cells on the left
 * and `@ShivanshHingve2804` GitHub badge on the right).
 */
export function Footer({ copiedEmail, onCopyEmail }: FooterProps) {
  return (
    <footer className="flex flex-wrap items-center justify-between border-t border-[#CBD5E1] bg-white text-xs text-slate-600 dark:border-[#314158] dark:bg-[#0F172B] dark:text-[#90A1B9]">
      <div className="flex flex-wrap items-center">
        <div className="border-r border-[#CBD5E1] px-4 py-3.5 sm:px-6 dark:border-[#314158]">
          find me in:
        </div>
        <a
          href={PROFILE.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn profile"
          className="border-r border-[#CBD5E1] p-3.5 transition hover:bg-slate-100 hover:text-slate-950 dark:border-[#314158] dark:hover:bg-white/5 dark:hover:text-[#F8FAFC]"
        >
          <Linkedin className="h-4 w-4" />
        </a>
        <a
          href={`mailto:${PROFILE.email}`}
          aria-label="Send email"
          className="border-r border-[#CBD5E1] p-3.5 transition hover:bg-slate-100 hover:text-slate-950 dark:border-[#314158] dark:hover:bg-white/5 dark:hover:text-[#F8FAFC]"
        >
          <Mail className="h-4 w-4" />
        </a>
        <button
          type="button"
          onClick={onCopyEmail}
          className="inline-flex items-center gap-1.5 border-r border-[#CBD5E1] px-4 py-3.5 transition hover:bg-slate-100 hover:text-slate-950 dark:border-[#314158] dark:hover:bg-white/5 dark:hover:text-[#F8FAFC]"
        >
          {copiedEmail ? (
            <Check className="h-3.5 w-3.5 text-[#43D9AD]" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
          <span className="hidden sm:inline">
            {copiedEmail ? 'copied!' : PROFILE.email}
          </span>
        </button>
      </div>

      <a
        href={PROFILE.github}
        target="_blank"
        rel="noreferrer"
        className="flex items-center gap-2 border-l border-[#CBD5E1] px-5 py-3.5 transition hover:bg-slate-100 hover:text-slate-950 dark:border-[#314158] dark:hover:bg-white/5 dark:hover:text-[#F8FAFC]"
      >
        <span>@ShivanshHingve2804</span>
        <Github className="h-4 w-4" />
      </a>
    </footer>
  );
}

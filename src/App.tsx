import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar, type NavSectionId } from './components/Navbar';
import { ProjectsWorkspace } from './components/ProjectsWorkspace';
import { PROFILE } from './data/projects';
import type { ProjectId } from './types/portfolio';

const SECTION_ORDER: NavSectionId[] = ['hello', 'about-me', 'projects', 'contact-me'];

export function App() {
  const [themeMode, setThemeMode] = useState<'dark' | 'light'>(() => {
    if (typeof document === 'undefined') return 'dark';
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  });
  const [activeSection, setActiveSection] = useState<NavSectionId>('hello');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [forcedScenarios, setForcedScenarios] = useState<
    Partial<Record<ProjectId, { id: string; nonce: number }>>
  >({});

  const toggleTheme = useCallback(() => {
    setThemeMode((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.classList.toggle('dark', next === 'dark');
      try {
        localStorage.setItem('portfolio-theme', next);
      } catch {
        // Ignore storage errors in restricted browsing contexts.
      }
      return next;
    });
  }, []);

  const handleNavigate = useCallback((id: NavSectionId) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const offset = window.scrollY + 140;
      let current: NavSectionId = 'hello';
      for (const id of SECTION_ORDER) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= offset) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleJumpScenario = useCallback((projectId: ProjectId, scenarioId: string) => {
    setForcedScenarios((prev) => ({
      ...prev,
      [projectId]: { id: scenarioId, nonce: (prev[projectId]?.nonce ?? 0) + 1 },
    }));
    setActiveSection('projects');
    window.setTimeout(() => {
      document.getElementById(projectId)?.scrollIntoView({ behavior: 'smooth' });
    }, 30);
  }, []);

  const handleCopyEmail = useCallback(() => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 2000);
  }, []);

  return (
    <div className="min-h-screen bg-slate-200 p-2 sm:p-4 lg:p-6 dark:bg-[#020618]">
      {/* Outer Figma IDE Frame Window */}
      <div className="mx-auto max-w-[1680px] overflow-hidden rounded-[8px] border border-[#CBD5E1] bg-white shadow-2xl dark:border-[#314158] dark:bg-[#0F172B]">
        <Navbar
          activeSection={activeSection}
          themeMode={themeMode}
          onToggleTheme={toggleTheme}
          onOpenPalette={() => setPaletteOpen(true)}
          onNavigate={handleNavigate}
        />

        <main>
          <Hero />
          <AboutSection />
          <ProjectsWorkspace forcedScenarios={forcedScenarios} />
          <ContactSection copiedEmail={copiedEmail} onCopyEmail={handleCopyEmail} />
        </main>

        <Footer copiedEmail={copiedEmail} onCopyEmail={handleCopyEmail} />
      </div>

      <CommandPalette
        isOpen={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onJumpScenario={handleJumpScenario}
        onCopyEmail={handleCopyEmail}
      />
    </div>
  );
}

export default App;

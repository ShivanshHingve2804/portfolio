import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { App } from '../App';

describe('Figma IDE Engineering Portfolio', () => {
  it('renders IDE shell tabs, all three flagship sections, and market comparisons', () => {
    render(<App />);

    expect(screen.getAllByText('_hello').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('_about-me').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('_projects').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('_contact-me').length).toBeGreaterThanOrEqual(1);

    expect(screen.getByRole('heading', { name: 'AdOrchestrator' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'CodeDebugArena (CDA)' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'RAG Document Analysis System' })).toBeInTheDocument();

    expect(screen.getByText(/How AdOrchestrator Beats Market Tools/i)).toBeInTheDocument();
    expect(screen.getByText(/How CodeDebugArena Beats Market Tools/i)).toBeInTheDocument();
    expect(screen.getByText(/How RAG Doc Analysis Beats Market Tools/i)).toBeInTheDocument();
  });

  it('switches _about-me IDE files and filters _projects by technology checkbox', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'experience.md' }));
    expect(screen.getByText(/AICTE-EduSkills/i)).toBeInTheDocument();

    const faissCheckbox = screen.getByLabelText('FAISS / LangChain');
    fireEvent.click(faissCheckbox);
    expect(screen.getByRole('heading', { name: 'RAG Document Analysis System' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'AdOrchestrator' })).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /clear filters/i }));
    expect(screen.getByRole('heading', { name: 'AdOrchestrator' })).toBeInTheDocument();
  });

  it('switches workflow scenarios across all three projects', () => {
    render(<App />);

    const rollbackTab = screen.getByRole('tab', { name: /Saga Rollback/i });
    fireEvent.click(rollbackTab);
    expect(rollbackTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(/completed=\[META:cmp_881, GOOGLE:cmp_402\]/i)).toBeInTheDocument();

    const cachedTab = screen.getByRole('tab', { name: /Instant Cached Replay/i });
    fireEvent.click(cachedTab);
    expect(cachedTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(/rate_limit=BYPASSED · api_cost=\$0\.00/i)).toBeInTheDocument();

    const lcelTab = screen.getByRole('tab', { name: /Single-Pass LCEL Query/i });
    fireEvent.click(lcelTab);
    expect(lcelTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(/retriever\.invoke\(\) x1 · top_k=4/i)).toBeInTheDocument();
  });

  it('updates live contact code snippet, opens Ctrl+K palette, and toggles theme', () => {
    document.documentElement.classList.add('dark');
    render(<App />);

    fireEvent.change(screen.getByLabelText('_name:'), { target: { value: 'Ada Lovelace' } });
    expect(screen.getByText(/"Ada Lovelace"/)).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'k', ctrlKey: true });
    expect(screen.getByRole('dialog', { name: /Portfolio command palette/i })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });

    const toggleBtn = screen.getByRole('button', { name: /Switch to light theme/i });
    fireEvent.click(toggleBtn);
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

  it('auto-advances workflow step playback cleanly on timer', () => {
    vi.useFakeTimers();
    render(<App />);

    act(() => {
      vi.advanceTimersByTime(2200);
    });

    expect(screen.getAllByText(/2\/4/).length).toBeGreaterThanOrEqual(1);
    vi.useRealTimers();
  });
});

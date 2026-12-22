import { useCallback, useEffect, useState } from 'react';
import type { WorkflowScenario } from '../types/portfolio';

export interface WorkflowPlayerState {
  scenarioIndex: number;
  scenario: WorkflowScenario;
  stepIndex: number;
  isPlaying: boolean;
  speedMultiplier: 1 | 2;
  selectScenario: (index: number) => void;
  togglePlay: () => void;
  nextStep: () => void;
  prevStep: () => void;
  stepTo: (index: number) => void;
  toggleSpeed: () => void;
}

/**
 * Controls deterministic step-by-step playback and scenario switching for a
 * project's interactive workflow showcase.
 */
export function useWorkflowPlayer(
  scenarios: WorkflowScenario[],
  baseIntervalMs = 2100,
): WorkflowPlayerState {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speedMultiplier, setSpeedMultiplier] = useState<1 | 2>(1);

  const scenario = scenarios[scenarioIndex] ?? scenarios[0];
  const stepCount = scenario.steps.length;

  useEffect(() => {
    if (!isPlaying || stepCount <= 1) return;

    const intervalMs = Math.round(baseIntervalMs / speedMultiplier);
    const timer = window.setInterval(() => {
      setStepIndex((prev) => (prev + 1) % stepCount);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [isPlaying, stepCount, speedMultiplier, baseIntervalMs, scenarioIndex]);

  const selectScenario = useCallback((index: number) => {
    setScenarioIndex(index);
    setStepIndex(0);
    setIsPlaying(true);
  }, []);

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  const nextStep = useCallback(() => {
    setIsPlaying(false);
    setStepIndex((prev) => (prev + 1) % stepCount);
  }, [stepCount]);

  const prevStep = useCallback(() => {
    setIsPlaying(false);
    setStepIndex((prev) => (prev - 1 + stepCount) % stepCount);
  }, [stepCount]);

  const stepTo = useCallback(
    (index: number) => {
      if (index < 0 || index >= stepCount) return;
      setIsPlaying(false);
      setStepIndex(index);
    },
    [stepCount],
  );

  const toggleSpeed = useCallback(() => {
    setSpeedMultiplier((prev) => (prev === 1 ? 2 : 1));
  }, []);

  return {
    scenarioIndex,
    scenario,
    stepIndex,
    isPlaying,
    speedMultiplier,
    selectScenario,
    togglePlay,
    nextStep,
    prevStep,
    stepTo,
    toggleSpeed,
  };
}

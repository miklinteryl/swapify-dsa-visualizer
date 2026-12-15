import { useCallback, useEffect, useMemo, useState } from 'react';
import { ALGORITHM_STEP_GENERATORS } from '../algorithms';
import { ALGORITHMS } from '../data/algorithms';
import { createStep } from '../algorithms/utils';
import { generateScenarioArray } from '../utils/arrayGenerators';

function getDelayFromSpeed(speed) {
  return Math.max(12, Math.round(560 * Math.pow(0.962, speed)));
}

function buildStepsForAlgorithm(algoId, baseArray) {
  const generator = ALGORITHM_STEP_GENERATORS[algoId];
  if (!generator) {
    const algoName =
      ALGORITHMS.find((a) => a.id === algoId)?.name || algoId;
    return [
      createStep({
        array: baseArray,
        caption: `${algoName} is not registered.`,
      }),
    ];
  }
  return generator(baseArray);
}

/**
 * Manages array state, scenarios, single & race-mode step playback, and controls.
 */
export function useSortingPlayer(initialSize = 20, isCompareMode = false) {
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('bubble');
  const [compareAlgorithm, setCompareAlgorithm] = useState('quick');
  const [scenario, setScenario] = useState('random');
  const [arraySize, setArraySize] = useState(initialSize);
  const [speed, setSpeed] = useState(60);
  const [baseArray, setBaseArray] = useState(() =>
    generateScenarioArray('random', initialSize)
  );
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const isImplemented = Boolean(ALGORITHM_STEP_GENERATORS[selectedAlgorithm]);

  const steps = useMemo(
    () => buildStepsForAlgorithm(selectedAlgorithm, baseArray),
    [baseArray, selectedAlgorithm]
  );

  const compareSteps = useMemo(
    () => buildStepsForAlgorithm(compareAlgorithm, baseArray),
    [baseArray, compareAlgorithm]
  );

  const totalSteps = isCompareMode
    ? Math.max(steps.length, compareSteps.length)
    : steps.length;

  const currentStep = steps[Math.min(stepIndex, steps.length - 1)] || steps[0];
  const compareCurrentStep =
    compareSteps[Math.min(stepIndex, compareSteps.length - 1)] ||
    compareSteps[0];

  const canStepBack = stepIndex > 0;
  const canStepForward = isImplemented && stepIndex < totalSteps - 1;

  useEffect(() => {
    if (!isPlaying || !isImplemented) return undefined;

    if (stepIndex >= totalSteps - 1) {
      setIsPlaying(false);
      return undefined;
    }

    const timer = setTimeout(() => {
      setStepIndex((prev) => Math.min(prev + 1, totalSteps - 1));
    }, getDelayFromSpeed(speed));

    return () => clearTimeout(timer);
  }, [isPlaying, isImplemented, stepIndex, totalSteps, speed]);

  const selectAlgorithm = useCallback((algoId) => {
    setIsPlaying(false);
    setStepIndex(0);
    setSelectedAlgorithm(algoId);
  }, []);

  const selectCompareAlgorithm = useCallback((algoId) => {
    setIsPlaying(false);
    setStepIndex(0);
    setCompareAlgorithm(algoId);
  }, []);

  const applyScenario = useCallback(
    (scenarioId) => {
      setIsPlaying(false);
      setStepIndex(0);
      setScenario(scenarioId);
      setBaseArray(generateScenarioArray(scenarioId, arraySize));
    },
    [arraySize]
  );

  const generateNewArray = useCallback(() => {
    setIsPlaying(false);
    setStepIndex(0);
    setBaseArray(generateScenarioArray(scenario, arraySize));
  }, [scenario, arraySize]);

  const changeArraySize = useCallback(
    (newSize) => {
      setIsPlaying(false);
      setStepIndex(0);
      setArraySize(newSize);
      setBaseArray(generateScenarioArray(scenario, newSize));
    },
    [scenario]
  );

  const setCustomArray = useCallback((values) => {
    setIsPlaying(false);
    setStepIndex(0);
    setArraySize(values.length);
    setBaseArray(values);
  }, []);

  const togglePlay = useCallback(() => {
    if (!isImplemented) return;
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }
    if (stepIndex >= totalSteps - 1) {
      setStepIndex(0);
    }
    setIsPlaying(true);
  }, [isImplemented, isPlaying, stepIndex, totalSteps]);

  const stepForward = useCallback(() => {
    if (!isImplemented) return;
    setIsPlaying(false);
    setStepIndex((prev) => Math.min(prev + 1, totalSteps - 1));
  }, [isImplemented, totalSteps]);

  const stepBack = useCallback(() => {
    setIsPlaying(false);
    setStepIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  const reset = useCallback(() => {
    setIsPlaying(false);
    setStepIndex(0);
  }, []);

  return {
    baseArray,
    selectedAlgorithm,
    compareAlgorithm,
    scenario,
    arraySize,
    speed,
    isPlaying,
    isImplemented,
    currentStep,
    compareCurrentStep,
    leftTotalSteps: steps.length,
    rightTotalSteps: compareSteps.length,
    stepIndex,
    totalSteps,
    canStepBack,
    canStepForward,
    selectAlgorithm,
    selectCompareAlgorithm,
    applyScenario,
    generateNewArray,
    changeArraySize,
    setCustomArray,
    setSpeed,
    togglePlay,
    stepForward,
    stepBack,
    reset,
  };
}

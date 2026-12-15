import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import VisualizerStage from './components/VisualizerStage';
import PseudocodePanel from './components/PseudocodePanel';
import TraceDetailsCard from './components/TraceDetailsCard';
import CompareView from './components/CompareView';
import ControlPanel from './components/ControlPanel';
import InfoPanel from './components/InfoPanel';
import CustomArrayModal from './components/CustomArrayModal';
import StabilityModal from './components/StabilityModal';
import { useSortingPlayer } from './hooks/useSortingPlayer';

export default function App() {
  const [view, setView] = useState('home');
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
  const [stabilityAlgo, setStabilityAlgo] = useState(null);

  const isCompareMode = view === 'compare';

  const {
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
    leftTotalSteps,
    rightTotalSteps,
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
  } = useSortingPlayer(20, isCompareMode);

  const handleGoHome = () => {
    reset();
    setView('home');
  };

  const handleNavigateToAlgorithm = (algoId) => {
    selectAlgorithm(algoId);
    setView('visualizer');
  };

  const handleOpenCompare = () => {
    reset();
    setView('compare');
  };

  useEffect(() => {
    if (view !== 'visualizer' && view !== 'compare') return undefined;

    const handleKeyDown = (e) => {
      if (isCustomModalOpen || stabilityAlgo) return;
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.code === 'Space' && tag !== 'BUTTON') {
        e.preventDefault();
        togglePlay();
      } else if (e.key === 'ArrowRight' && !isPlaying && canStepForward) {
        e.preventDefault();
        stepForward();
      } else if (e.key === 'ArrowLeft' && !isPlaying && canStepBack) {
        e.preventDefault();
        stepBack();
      } else if (e.key === 'r' || e.key === 'R') {
        reset();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    view,
    isCustomModalOpen,
    stabilityAlgo,
    isPlaying,
    canStepBack,
    canStepForward,
    togglePlay,
    stepForward,
    stepBack,
    reset,
  ]);

  return (
    <div
      className="flex min-h-screen flex-col"
      style={{
        backgroundColor: 'var(--bg-page)',
        color: 'var(--text-primary)',
      }}
    >
      <Navbar
        currentView={view}
        selectedAlgorithm={selectedAlgorithm}
        scenario={scenario}
        onGoHome={handleGoHome}
        onOpenCompare={handleOpenCompare}
        onSelectAlgorithm={handleNavigateToAlgorithm}
        onChangeScenario={applyScenario}
        onGenerateArray={generateNewArray}
        onOpenCustomInput={() => setIsCustomModalOpen(true)}
        isPlaying={isPlaying}
      />

      {view === 'home' && (
        <HomePage
          onSelectAlgorithm={handleNavigateToAlgorithm}
          onStartVisualizing={() => setView('visualizer')}
          onOpenCompare={handleOpenCompare}
          onExplainStability={setStabilityAlgo}
        />
      )}

      {view === 'visualizer' && (
        <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-4 px-4 py-4 sm:px-6 sm:py-5">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <VisualizerStage
                array={currentStep.array}
                comparing={currentStep.comparing}
                swapping={currentStep.swapping}
                pivot={currentStep.pivot}
                sorted={currentStep.sorted}
                speed={speed}
                caption={currentStep.caption}
              />
            </div>
            <div className="flex flex-col gap-4 lg:col-span-4">
              <PseudocodePanel
                selectedAlgorithm={selectedAlgorithm}
                activeLine={currentStep.activeLine}
              />
              <TraceDetailsCard
                step={currentStep}
                stepIndex={stepIndex}
                totalSteps={totalSteps}
              />
            </div>
          </div>

          <ControlPanel
            isPlaying={isPlaying}
            canPlay={isImplemented}
            canStepBack={canStepBack}
            canStepForward={canStepForward}
            arraySize={arraySize}
            speed={speed}
            stepIndex={stepIndex}
            totalSteps={totalSteps}
            onTogglePlay={togglePlay}
            onStepBack={stepBack}
            onStepForward={stepForward}
            onReset={reset}
            onSizeChange={changeArraySize}
            onSpeedChange={setSpeed}
          />

          <InfoPanel
            selectedAlgorithm={selectedAlgorithm}
            comparisons={currentStep.comparisons}
            swaps={currentStep.swaps}
            onExplainStability={setStabilityAlgo}
          />
        </main>
      )}

      {view === 'compare' && (
        <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-4 px-4 py-4 sm:px-6 sm:py-5">
          <CompareView
            leftAlgorithm={selectedAlgorithm}
            rightAlgorithm={compareAlgorithm}
            onSelectLeft={selectAlgorithm}
            onSelectRight={selectCompareAlgorithm}
            leftStep={currentStep}
            rightStep={compareCurrentStep}
            stepIndex={stepIndex}
            leftTotalSteps={leftTotalSteps}
            rightTotalSteps={rightTotalSteps}
            speed={speed}
            isPlaying={isPlaying}
            onExplainStability={setStabilityAlgo}
          />

          <ControlPanel
            isPlaying={isPlaying}
            canPlay={isImplemented}
            canStepBack={canStepBack}
            canStepForward={canStepForward}
            arraySize={arraySize}
            speed={speed}
            stepIndex={stepIndex}
            totalSteps={totalSteps}
            onTogglePlay={togglePlay}
            onStepBack={stepBack}
            onStepForward={stepForward}
            onReset={reset}
            onSizeChange={changeArraySize}
            onSpeedChange={setSpeed}
          />
        </main>
      )}

      <CustomArrayModal
        isOpen={isCustomModalOpen}
        initialArray={baseArray}
        onClose={() => setIsCustomModalOpen(false)}
        onApply={setCustomArray}
      />

      <StabilityModal
        algo={stabilityAlgo}
        onClose={() => setStabilityAlgo(null)}
      />
    </div>
  );
}

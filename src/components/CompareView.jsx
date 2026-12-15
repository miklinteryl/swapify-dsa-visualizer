import { HelpCircle, Trophy } from 'lucide-react';
import { ALGORITHMS } from '../data/algorithms';
import VisualizerStage from './VisualizerStage';

function RacerCard({
  label,
  algorithmId,
  onSelectAlgorithm,
  step,
  stepIndex,
  algoTotalSteps,
  speed,
  isPlaying,
  isWinner,
  isTie,
  onExplainStability,
}) {
  const algo =
    ALGORITHMS.find((item) => item.id === algorithmId) || ALGORITHMS[0];
  const clampedStep = Math.min(stepIndex, algoTotalSteps - 1);
  const finished = stepIndex >= algoTotalSteps - 1 && algoTotalSteps > 1;

  return (
    <div className="flex flex-col gap-3">
      {/* Racer Header */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border p-3.5 shadow-sm"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: isWinner ? 'var(--bar-sorted)' : 'var(--border)',
        }}
      >
        <div className="flex items-center gap-2">
          <span
            className="rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              color: 'var(--text-muted)',
            }}
          >
            {label}
          </span>
          <select
            aria-label={`${label} algorithm`}
            disabled={isPlaying}
            value={algorithmId}
            onChange={(e) => onSelectAlgorithm(e.target.value)}
            className="rounded-lg border px-2.5 py-1 text-xs font-semibold focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
            }}
          >
            {ALGORITHMS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name} ({item.timeComplexity.average})
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => onExplainStability(algo)}
            title="Click to understand Stable vs Unstable sorting"
            className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold transition hover:scale-105"
            style={
              algo.stable
                ? {
                    backgroundColor: 'var(--stable-bg)',
                    color: 'var(--stable-text)',
                    borderColor: 'var(--stable-border)',
                  }
                : {
                    backgroundColor: 'var(--unstable-bg)',
                    color: 'var(--unstable-text)',
                    borderColor: 'var(--unstable-border)',
                  }
            }
          >
            {algo.stable ? 'Stable' : 'Unstable'}
            <HelpCircle className="h-3 w-3 opacity-80" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          {finished && (isWinner || isTie) && (
            <span
              className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold"
              style={{
                backgroundColor: 'var(--stable-bg)',
                color: 'var(--stable-text)',
                borderColor: 'var(--stable-border)',
              }}
            >
              <Trophy className="h-3 w-3" />
              {isTie ? 'Tied!' : 'Finished 1st!'}
            </span>
          )}
          <span
            className="text-xs font-semibold tabular-nums"
            style={{ color: 'var(--text-muted)' }}
          >
            {clampedStep} / {Math.max(algoTotalSteps - 1, 0)} steps
          </span>
        </div>
      </div>

      {/* Compact Stage */}
      <VisualizerStage
        array={step.array}
        comparing={step.comparing}
        swapping={step.swapping}
        pivot={step.pivot}
        sorted={step.sorted}
        speed={speed}
        caption={step.caption}
        compact
      />

      {/* Racer Metrics */}
      <div
        className="grid grid-cols-3 gap-2.5 rounded-2xl border p-3 shadow-sm"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border)',
        }}
      >
        <div
          className="rounded-xl border px-3 py-2"
          style={{
            backgroundColor: 'var(--bg-subtle)',
            borderColor: 'var(--border)',
          }}
        >
          <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
            Comparisons
          </p>
          <p
            className="text-lg font-bold tabular-nums"
            style={{ color: 'var(--bar-comparing)' }}
          >
            {step.comparisons}
          </p>
        </div>
        <div
          className="rounded-xl border px-3 py-2"
          style={{
            backgroundColor: 'var(--bg-subtle)',
            borderColor: 'var(--border)',
          }}
        >
          <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
            Swaps / Writes
          </p>
          <p
            className="text-lg font-bold tabular-nums"
            style={{ color: 'var(--bar-swapping)' }}
          >
            {step.swaps}
          </p>
        </div>
        <div
          className="rounded-xl border px-3 py-2"
          style={{
            backgroundColor: 'var(--bg-subtle)',
            borderColor: 'var(--border)',
          }}
        >
          <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
            Time (Avg)
          </p>
          <p
            className="font-mono text-sm font-bold"
            style={{ color: 'var(--text-primary)' }}
          >
            {algo.timeComplexity.average}
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Side-by-side Race Mode comparing two sorting algorithms on the exact same input array.
 */
export default function CompareView({
  leftAlgorithm,
  rightAlgorithm,
  onSelectLeft,
  onSelectRight,
  leftStep,
  rightStep,
  stepIndex,
  leftTotalSteps,
  rightTotalSteps,
  speed,
  isPlaying,
  onExplainStability,
}) {
  const leftWinner = leftTotalSteps < rightTotalSteps;
  const rightWinner = rightTotalSteps < leftTotalSteps;
  const isTie = leftTotalSteps === rightTotalSteps;

  return (
    <section className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <RacerCard
        label="Algorithm A"
        algorithmId={leftAlgorithm}
        onSelectAlgorithm={onSelectLeft}
        step={leftStep}
        stepIndex={stepIndex}
        algoTotalSteps={leftTotalSteps}
        speed={speed}
        isPlaying={isPlaying}
        isWinner={leftWinner}
        isTie={isTie}
        onExplainStability={onExplainStability}
      />
      <RacerCard
        label="Algorithm B"
        algorithmId={rightAlgorithm}
        onSelectAlgorithm={onSelectRight}
        step={rightStep}
        stepIndex={stepIndex}
        algoTotalSteps={rightTotalSteps}
        speed={speed}
        isPlaying={isPlaying}
        isWinner={rightWinner}
        isTie={isTie}
        onExplainStability={onExplainStability}
      />
    </section>
  );
}

import { HelpCircle } from 'lucide-react';
import { ALGORITHMS } from '../data/algorithms';

/**
 * Displays live sorting counters and complexity metadata for the active algorithm.
 */
export default function InfoPanel({
  selectedAlgorithm,
  comparisons = 0,
  swaps = 0,
  onExplainStability,
}) {
  const algo =
    ALGORITHMS.find((item) => item.id === selectedAlgorithm) || ALGORITHMS[0];

  return (
    <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* Live Counters */}
      <div
        className="grid grid-cols-2 gap-3 rounded-2xl border p-4 shadow-sm lg:col-span-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border)',
        }}
      >
        <div
          className="rounded-xl border p-3"
          style={{
            backgroundColor: 'var(--bg-subtle)',
            borderColor: 'var(--border)',
          }}
        >
          <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
            Comparisons
          </p>
          <p
            className="mt-1 text-2xl font-bold tabular-nums"
            style={{ color: 'var(--bar-comparing)' }}
          >
            {comparisons}
          </p>
        </div>

        <div
          className="rounded-xl border p-3"
          style={{
            backgroundColor: 'var(--bg-subtle)',
            borderColor: 'var(--border)',
          }}
        >
          <p className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>
            Swaps / Writes
          </p>
          <p
            className="mt-1 text-2xl font-bold tabular-nums"
            style={{ color: 'var(--bar-swapping)' }}
          >
            {swaps}
          </p>
        </div>
      </div>

      {/* Algorithm Info & Complexity */}
      <div
        className="flex flex-col justify-between gap-3 rounded-2xl border p-4 shadow-sm sm:flex-row sm:items-center lg:col-span-8"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border)',
        }}
      >
        <div className="max-w-xl">
          <div className="flex items-center gap-2">
            <h2
              className="text-sm font-semibold sm:text-base"
              style={{ color: 'var(--text-primary)' }}
            >
              {algo.name}
            </h2>
            <button
              type="button"
              onClick={() => onExplainStability?.(algo)}
              title="Click to understand what Stable vs Unstable means"
              className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold transition hover:scale-105"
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
          <p
            className="mt-1 text-xs leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            {algo.description}
          </p>
        </div>

        <div className="grid shrink-0 grid-cols-2 gap-2 text-xs sm:grid-cols-4">
          <div
            className="rounded-lg border px-2.5 py-2"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border)',
            }}
          >
            <p
              className="text-[10px] uppercase tracking-wide"
              style={{ color: 'var(--text-muted)' }}
            >
              Best
            </p>
            <p
              className="mt-0.5 font-mono font-semibold"
              style={{ color: 'var(--bar-sorted)' }}
            >
              {algo.timeComplexity.best}
            </p>
          </div>
          <div
            className="rounded-lg border px-2.5 py-2"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border)',
            }}
          >
            <p
              className="text-[10px] uppercase tracking-wide"
              style={{ color: 'var(--text-muted)' }}
            >
              Average
            </p>
            <p
              className="mt-0.5 font-mono font-semibold"
              style={{ color: 'var(--bar-comparing)' }}
            >
              {algo.timeComplexity.average}
            </p>
          </div>
          <div
            className="rounded-lg border px-2.5 py-2"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border)',
            }}
          >
            <p
              className="text-[10px] uppercase tracking-wide"
              style={{ color: 'var(--text-muted)' }}
            >
              Worst
            </p>
            <p
              className="mt-0.5 font-mono font-semibold"
              style={{ color: 'var(--bar-swapping)' }}
            >
              {algo.timeComplexity.worst}
            </p>
          </div>
          <div
            className="rounded-lg border px-2.5 py-2"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border)',
            }}
          >
            <p
              className="text-[10px] uppercase tracking-wide"
              style={{ color: 'var(--text-muted)' }}
            >
              Space
            </p>
            <p
              className="mt-0.5 font-mono font-semibold"
              style={{ color: 'var(--accent-ink)' }}
            >
              {algo.spaceComplexity}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

import { ArrowRight, BarChart3, Columns2, HelpCircle, Play } from 'lucide-react';
import { ALGORITHMS, LEGEND_ITEMS } from '../data/algorithms';

/**
 * Homepage providing algorithm navigation cards, clickable stability badges, and color legend.
 */
export default function HomePage({
  onSelectAlgorithm,
  onStartVisualizing,
  onOpenCompare,
  onExplainStability,
}) {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 px-4 py-8 sm:px-6 sm:py-10">
      {/* Hero Section */}
      <section
        className="relative overflow-hidden rounded-3xl border p-6 shadow-sm sm:p-10"
        style={{
          borderColor: 'var(--border)',
          background:
            'linear-gradient(135deg, var(--bg-surface) 0%, var(--bg-hero-end) 100%)',
        }}
      >
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-4">
            <h2
              className="text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: 'var(--text-primary)' }}
            >
              Visualize the Magic Behind Sorting.
            </h2>
            <p
              className="text-sm leading-relaxed sm:text-base"
              style={{ color: 'var(--text-secondary)' }}
            >
              Pick any sorting algorithm below to jump straight into the live bar
              visualizer. Watch every comparison, swap, pivot, and sorted pass
              unfold with custom arrays and frame-by-frame playback controls.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onStartVisualizing}
                className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold shadow-sm transition hover:opacity-90 active:scale-[0.98]"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-text)',
                }}
              >
                <Play className="h-4 w-4" />
                Launch Visualizer
              </button>
              <button
                type="button"
                onClick={onOpenCompare}
                className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition hover:opacity-85 active:scale-[0.98]"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <Columns2 className="h-4 w-4" />
                Compare (Race Mode)
              </button>
            </div>
          </div>

          {/* Mini Preview Bars */}
          <div
            aria-hidden="true"
            className="flex h-36 w-full max-w-xs shrink-0 items-end gap-2 self-center rounded-2xl border p-4"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border)',
            }}
          >
            {[
              { h: 40, color: 'var(--bar-sorted)' },
              { h: 65, color: 'var(--bar-sorted)' },
              { h: 85, color: 'var(--bar-comparing)' },
              { h: 52, color: 'var(--bar-swapping)' },
              { h: 95, color: 'var(--bar-pivot)' },
              { h: 72, color: 'var(--bar-default)' },
              { h: 35, color: 'var(--bar-default)' },
            ].map((bar, idx) => (
              <div
                key={idx}
                style={{ height: `${bar.h}%`, backgroundColor: bar.color }}
                className="flex-1 rounded-t-md"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Sorting Algorithm Navigation Cards */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BarChart3
              className="h-5 w-5"
              style={{ color: 'var(--accent-ink)' }}
            />
            <h3
              className="text-lg font-bold sm:text-xl"
              style={{ color: 'var(--text-primary)' }}
            >
              Choose a Sorting Algorithm
            </h3>
          </div>
          <span
            className="text-xs font-medium"
            style={{ color: 'var(--text-muted)' }}
          >
            Click{' '}
            <strong style={{ color: 'var(--text-primary)' }}>
              Stable / Unstable
            </strong>{' '}
            badges to learn what they mean
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ALGORITHMS.map((algo) => (
            <div
              key={algo.id}
              role="button"
              tabIndex={0}
              onClick={() => onSelectAlgorithm(algo.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectAlgorithm(algo.id);
                }
              }}
              className="group flex cursor-pointer flex-col justify-between rounded-2xl border p-5 text-left shadow-sm transition hover:-translate-y-0.5 focus:outline-none"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border)',
              }}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="rounded-md px-2 py-0.5 text-[11px] font-semibold"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      color: 'var(--accent-ink)',
                    }}
                  >
                    {algo.category}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onExplainStability(algo);
                    }}
                    title="Click to understand Stable vs Unstable sorting"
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

                <h4
                  className="mt-3 text-lg font-bold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {algo.name}
                </h4>
                <p
                  className="mt-1.5 text-xs leading-relaxed sm:text-sm"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {algo.description}
                </p>
              </div>

              <div
                className="mt-5 space-y-3 border-t pt-3"
                style={{ borderColor: 'var(--border)' }}
              >
                <div className="grid grid-cols-3 gap-2 text-[11px]">
                  <div
                    className="rounded-lg px-2 py-1.5"
                    style={{ backgroundColor: 'var(--bg-subtle)' }}
                  >
                    <span
                      className="block text-[10px]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Avg
                    </span>
                    <span
                      className="font-mono font-semibold"
                      style={{ color: 'var(--bar-comparing)' }}
                    >
                      {algo.timeComplexity.average}
                    </span>
                  </div>
                  <div
                    className="rounded-lg px-2 py-1.5"
                    style={{ backgroundColor: 'var(--bg-subtle)' }}
                  >
                    <span
                      className="block text-[10px]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Worst
                    </span>
                    <span
                      className="font-mono font-semibold"
                      style={{ color: 'var(--bar-swapping)' }}
                    >
                      {algo.timeComplexity.worst}
                    </span>
                  </div>
                  <div
                    className="rounded-lg px-2 py-1.5"
                    style={{ backgroundColor: 'var(--bg-subtle)' }}
                  >
                    <span
                      className="block text-[10px]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Space
                    </span>
                    <span
                      className="font-mono font-semibold"
                      style={{ color: 'var(--accent-ink)' }}
                    >
                      {algo.spaceComplexity}
                    </span>
                  </div>
                </div>

                <div
                  className="flex items-center justify-between text-xs font-semibold"
                  style={{ color: 'var(--accent-ink)' }}
                >
                  <span>Visualize {algo.name}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bar Color Guide */}
      <section
        className="rounded-2xl border p-5 shadow-sm"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border)',
        }}
      >
        <h3
          className="mb-3 text-sm font-semibold sm:text-base"
          style={{ color: 'var(--text-primary)' }}
        >
          Bar Color Guide
        </h3>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {LEGEND_ITEMS.map((item) => (
            <div
              key={item.key}
              className="flex items-start gap-2.5 rounded-xl border p-3"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border)',
              }}
            >
              <span
                className="mt-1 h-3.5 w-3.5 shrink-0 rounded"
                style={{ backgroundColor: item.cssVar }}
              />
              <div>
                <p
                  className="text-xs font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {item.colorName} — {item.label}
                </p>
                <p
                  className="mt-0.5 text-[11px]"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {item.meaning}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

import {
  BarChart3,
  Columns2,
  Home,
  Shuffle,
  SlidersHorizontal,
} from 'lucide-react';
import { ALGORITHMS } from '../data/algorithms';
import { ARRAY_SCENARIOS } from '../utils/arrayGenerators';

/**
 * Top navigation bar with home navigation, algorithm selector, race mode, and scenario controls.
 */
export default function Navbar({
  currentView = 'home',
  selectedAlgorithm,
  scenario = 'random',
  onGoHome,
  onOpenCompare,
  onSelectAlgorithm,
  onChangeScenario,
  onGenerateArray,
  onOpenCustomInput,
  isPlaying = false,
}) {
  const isVisualizerOrCompare =
    currentView === 'visualizer' || currentView === 'compare';

  return (
    <header
      className="relative z-30 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand */}
        <button
          type="button"
          onClick={onGoHome}
          className="flex items-center gap-2.5 text-left transition hover:opacity-85"
        >
          <div
            className="flex h-9 w-9 items-center justify-center rounded-lg border"
            style={{
              backgroundColor: 'var(--accent-soft)',
              borderColor: 'var(--border-strong)',
              color: 'var(--accent-ink)',
            }}
          >
            <BarChart3 className="h-5 w-5" />
          </div>
          <div>
            <h1
              className="text-base font-bold tracking-tight sm:text-lg"
              style={{ color: 'var(--text-primary)' }}
            >
              SWAPiFY
            </h1>
            <p
              className="text-[11px] font-medium"
              style={{ color: 'var(--text-muted)' }}
            >
              DSA Sorting Visualizer
            </p>
          </div>
        </button>

        {/* Home + Algorithms + Compare Mode */}
        <nav
          aria-label="Sorting navigation"
          className="flex flex-wrap items-center gap-1 rounded-xl border p-1"
          style={{
            backgroundColor: 'var(--bg-subtle)',
            borderColor: 'var(--border)',
          }}
        >
          <button
            type="button"
            onClick={onGoHome}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition sm:text-sm"
            style={
              currentView === 'home'
                ? {
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-text)',
                  }
                : { color: 'var(--text-secondary)' }
            }
          >
            <Home className="h-3.5 w-3.5" />
            Home
          </button>

          <span
            className="mx-0.5 h-4 w-px"
            style={{ backgroundColor: 'var(--border-strong)' }}
            aria-hidden="true"
          />

          {ALGORITHMS.map((algo) => {
            const active =
              currentView === 'visualizer' && algo.id === selectedAlgorithm;
            return (
              <button
                key={algo.id}
                type="button"
                disabled={isPlaying}
                onClick={() => onSelectAlgorithm(algo.id)}
                className="rounded-lg px-2.5 py-1.5 text-xs font-medium transition disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
                style={
                  active
                    ? {
                        backgroundColor: 'var(--accent)',
                        color: 'var(--accent-text)',
                      }
                    : { color: 'var(--text-secondary)' }
                }
              >
                {algo.shortName}
              </button>
            );
          })}

          <span
            className="mx-0.5 h-4 w-px"
            style={{ backgroundColor: 'var(--border-strong)' }}
            aria-hidden="true"
          />

          <button
            type="button"
            disabled={isPlaying}
            onClick={onOpenCompare}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
            style={
              currentView === 'compare'
                ? {
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-text)',
                  }
                : { color: 'var(--accent-ink)' }
            }
          >
            <Columns2 className="h-3.5 w-3.5" />
            Compare
          </button>
        </nav>

        {/* Scenario & Array Quick Actions */}
        <div className="flex flex-wrap items-center gap-2">
          {isVisualizerOrCompare ? (
            <>
              <select
                aria-label="Array preset scenario"
                disabled={isPlaying}
                value={scenario}
                onChange={(e) => onChangeScenario(e.target.value)}
                className="rounded-lg border px-2.5 py-1.5 text-xs font-medium focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                {ARRAY_SCENARIOS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>

              <button
                type="button"
                disabled={isPlaying}
                onClick={onGenerateArray}
                className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <Shuffle
                  className="h-3.5 w-3.5"
                  style={{ color: 'var(--accent-ink)' }}
                />
                New Array
              </button>

              <button
                type="button"
                disabled={isPlaying}
                onClick={onOpenCustomInput}
                className="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 sm:text-sm"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <SlidersHorizontal
                  className="h-3.5 w-3.5"
                  style={{ color: 'var(--accent-ink)' }}
                />
                Custom
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => onSelectAlgorithm(selectedAlgorithm)}
              className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition hover:opacity-90 sm:text-sm"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-text)',
              }}
            >
              Open Visualizer
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

import {
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
} from 'lucide-react';

/**
 * Playback controls and array size / speed sliders.
 */
export default function ControlPanel({
  isPlaying = false,
  canPlay = true,
  canStepBack = false,
  canStepForward = false,
  arraySize = 20,
  speed = 50,
  stepIndex = 0,
  totalSteps = 1,
  onTogglePlay,
  onStepBack,
  onStepForward,
  onReset,
  onSizeChange,
  onSpeedChange,
}) {
  return (
    <section
      className="flex flex-col justify-between gap-4 rounded-2xl border p-4 shadow-sm sm:p-5 lg:flex-row lg:items-center"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border)',
      }}
    >
      {/* Playback Buttons */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onStepBack}
          disabled={isPlaying || !canStepBack}
          title="Step Backward"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border transition hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-40"
          style={{
            backgroundColor: 'var(--bg-subtle)',
            borderColor: 'var(--border-strong)',
            color: 'var(--text-primary)',
          }}
        >
          <SkipBack className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={onTogglePlay}
          disabled={!canPlay}
          className="inline-flex h-10 items-center gap-2 rounded-xl px-5 text-sm font-semibold shadow-sm transition hover:opacity-90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
          style={{
            backgroundColor: 'var(--accent)',
            color: 'var(--accent-text)',
          }}
        >
          {isPlaying ? (
            <>
              <Pause className="h-4 w-4" />
              Pause
            </>
          ) : (
            <>
              <Play className="h-4 w-4" />
              Play
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onStepForward}
          disabled={isPlaying || !canStepForward}
          title="Step Forward"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border transition hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-40"
          style={{
            backgroundColor: 'var(--bg-subtle)',
            borderColor: 'var(--border-strong)',
            color: 'var(--text-primary)',
          }}
        >
          <SkipForward className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={onReset}
          title="Reset Array"
          className="inline-flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-sm font-medium transition hover:opacity-85"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-strong)',
            color: 'var(--text-primary)',
          }}
        >
          <RotateCcw className="h-4 w-4" />
          Reset
        </button>

        {totalSteps > 1 && (
          <span
            className="ml-1 text-xs font-medium tabular-nums"
            style={{ color: 'var(--text-muted)' }}
          >
            Step {stepIndex} / {totalSteps - 1}
          </span>
        )}
      </div>

      {/* Size & Speed Sliders */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:w-[420px]">
        <label className="flex flex-col gap-1.5">
          <div
            className="flex items-center justify-between text-xs font-medium"
            style={{ color: 'var(--text-secondary)' }}
          >
            <span>Array Size</span>
            <span
              className="font-semibold tabular-nums"
              style={{ color: 'var(--accent-ink)' }}
            >
              {arraySize} bars
            </span>
          </div>
          <input
            type="range"
            min={3}
            max={75}
            value={arraySize}
            disabled={isPlaying}
            onChange={(e) => onSizeChange(Number(e.target.value))}
            style={{
              backgroundColor: 'var(--bg-subtle)',
              accentColor: 'var(--accent)',
            }}
            className="h-1.5 w-full cursor-pointer appearance-none rounded-lg disabled:cursor-not-allowed disabled:opacity-50"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <div
            className="flex items-center justify-between text-xs font-medium"
            style={{ color: 'var(--text-secondary)' }}
          >
            <span>Speed</span>
            <span
              className="font-semibold tabular-nums"
              style={{ color: 'var(--accent-ink)' }}
            >
              {speed}%
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={100}
            value={speed}
            onChange={(e) => onSpeedChange(Number(e.target.value))}
            style={{
              backgroundColor: 'var(--bg-subtle)',
              accentColor: 'var(--accent)',
            }}
            className="h-1.5 w-full cursor-pointer appearance-none rounded-lg"
          />
        </label>
      </div>
    </section>
  );
}

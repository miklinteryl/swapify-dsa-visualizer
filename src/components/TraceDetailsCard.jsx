import { Activity, Keyboard } from 'lucide-react';

function getOperationBadge(step) {
  if (step.swapping?.length > 0) {
    return {
      label: 'Swapping / Writing',
      color: 'var(--bar-swapping)',
      bg: 'rgba(220, 38, 38, 0.1)',
    };
  }
  if (step.comparing?.length > 0) {
    return {
      label: 'Comparing',
      color: 'var(--bar-comparing)',
      bg: 'rgba(217, 119, 6, 0.12)',
    };
  }
  if (step.pivot !== null && step.pivot !== undefined) {
    return {
      label: 'Pivot Partition',
      color: 'var(--bar-pivot)',
      bg: 'rgba(124, 58, 237, 0.12)',
    };
  }
  if (step.sorted?.length > 0 && step.sorted.length === step.array?.length) {
    return {
      label: 'Completed',
      color: 'var(--bar-sorted)',
      bg: 'var(--stable-bg)',
    };
  }
  return {
    label: 'Ready',
    color: 'var(--text-secondary)',
    bg: 'var(--bg-subtle)',
  };
}

/**
 * Displays live execution progress, active indices, and keyboard shortcuts below Pseudocode.
 */
export default function TraceDetailsCard({
  step,
  stepIndex = 0,
  totalSteps = 1,
}) {
  const maxStep = Math.max(totalSteps - 1, 1);
  const progress =
    totalSteps <= 1 ? 0 : Math.round((stepIndex / maxStep) * 100);
  const op = getOperationBadge(step);

  const activeIndices = [
    ...(step.comparing || []),
    ...(step.swapping || []),
  ];
  const uniqueIndices = [...new Set(activeIndices)];
  const sortedCount = step.sorted?.length || 0;
  const totalBars = step.array?.length || 0;

  return (
    <section
      className="flex flex-1 flex-col justify-between gap-4 rounded-2xl border p-4 shadow-sm sm:p-5"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border)',
      }}
    >
      {/* Live Execution Status & Progress */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Activity
              className="h-4 w-4"
              style={{ color: 'var(--accent-ink)' }}
            />
            <h3
              className="text-sm font-bold"
              style={{ color: 'var(--text-primary)' }}
            >
              Live Trace
            </h3>
          </div>
          <span
            className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
            style={{ backgroundColor: op.bg, color: op.color }}
          >
            {op.label}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5">
          <div
            className="flex items-center justify-between text-xs font-medium"
            style={{ color: 'var(--text-secondary)' }}
          >
            <span>Progress</span>
            <span className="font-mono tabular-nums">{progress}%</span>
          </div>
          <div
            className="h-2 w-full overflow-hidden rounded-full"
            style={{ backgroundColor: 'var(--bg-subtle)' }}
          >
            <div
              className="h-full rounded-full transition-all duration-150"
              style={{
                width: `${progress}%`,
                backgroundColor:
                  progress === 100 ? 'var(--bar-sorted)' : 'var(--accent)',
              }}
            />
          </div>
        </div>

        {/* Active Indices & Sorted Count */}
        <div className="grid grid-cols-2 gap-2.5 text-xs">
          <div
            className="rounded-xl border px-3 py-2"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border)',
            }}
          >
            <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
              Active Indices
            </p>
            <p
              className="mt-0.5 font-mono font-semibold"
              style={{ color: 'var(--text-primary)' }}
            >
              {uniqueIndices.length > 0
                ? `[${uniqueIndices.join(', ')}]`
                : step.pivot !== null && step.pivot !== undefined
                ? `Pivot [${step.pivot}]`
                : '—'}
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
              Sorted Bars
            </p>
            <p
              className="mt-0.5 font-mono font-semibold tabular-nums"
              style={{ color: 'var(--bar-sorted)' }}
            >
              {sortedCount} / {totalBars}
            </p>
          </div>
        </div>
      </div>

      {/* Keyboard Shortcuts */}
      <div
        className="border-t pt-3"
        style={{ borderColor: 'var(--border)' }}
      >
        <p
          className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide"
          style={{ color: 'var(--text-muted)' }}
        >
          <Keyboard className="h-3.5 w-3.5" />
          Shortcuts
        </p>
        <div
          className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px]"
          style={{ color: 'var(--text-secondary)' }}
        >
          <span>
            <kbd
              className="rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-strong)',
              }}
            >
              Space
            </kbd>{' '}
            Play/Pause
          </span>
          <span>
            <kbd
              className="rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-strong)',
              }}
            >
              ←
            </kbd>{' '}
            <kbd
              className="rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-strong)',
              }}
            >
              →
            </kbd>{' '}
            Step
          </span>
          <span>
            <kbd
              className="rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-strong)',
              }}
            >
              R
            </kbd>{' '}
            Reset
          </span>
        </div>
      </div>
    </section>
  );
}

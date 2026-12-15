import { LEGEND_ITEMS } from '../data/algorithms';

function getBarStyle({ index, comparing, swapping, pivot, sorted }) {
  if (swapping.includes(index)) {
    return {
      backgroundColor: 'var(--bar-swapping)',
      boxShadow: '0 0 0 2px var(--bar-swapping-ring)',
    };
  }
  if (comparing.includes(index)) {
    return {
      backgroundColor: 'var(--bar-comparing)',
      boxShadow: '0 0 0 2px var(--bar-comparing-ring)',
    };
  }
  if (pivot === index) {
    return {
      backgroundColor: 'var(--bar-pivot)',
      boxShadow: '0 0 0 2px var(--bar-pivot-ring)',
    };
  }
  if (sorted.includes(index)) {
    return {
      backgroundColor: 'var(--bar-sorted)',
    };
  }
  return {
    backgroundColor: 'var(--bar-default)',
  };
}

function getActiveStates({ array, comparing, swapping, pivot, sorted }) {
  const active = new Set();
  if (swapping.length > 0) active.add('swapping');
  if (comparing.length > 0) active.add('comparing');
  if (pivot !== null && pivot !== undefined) active.add('pivot');
  if (sorted.length > 0 && sorted.length === array.length) active.add('sorted');
  return active;
}

/**
 * Main bar-chart stage displaying array values and color-coded state legend.
 */
export default function VisualizerStage({
  array = [],
  comparing = [],
  swapping = [],
  pivot = null,
  sorted = [],
  speed = 60,
  compact = false,
  caption = 'Ready to sort. Choose an algorithm and press Play.',
}) {
  const maxVal = Math.max(...array, 1);
  const isSmallArray = array.length <= 10;
  const showLabels = compact ? array.length <= 15 : array.length <= 24;
  const heightClass = compact ? 'h-56 sm:h-72' : 'h-72 sm:h-96';
  const barGapClass = isSmallArray
    ? 'gap-3 sm:gap-5'
    : array.length > 40
    ? 'gap-px sm:gap-0.5'
    : array.length <= 24
    ? 'gap-1.5 sm:gap-2.5'
    : 'gap-1 sm:gap-1.5';
  const columnWidthClass = isSmallArray
    ? 'flex-1 max-w-20'
    : array.length <= 24
    ? 'flex-1 max-w-14'
    : 'flex-1 min-w-[2px]';
  const barRadiusClass = isSmallArray
    ? 'rounded-t-lg'
    : array.length > 40
    ? 'rounded-t-sm'
    : 'rounded-t-md';
  const transitionClass =
    speed >= 85
      ? 'transition-none'
      : speed >= 60
      ? 'transition-all duration-75'
      : 'transition-all duration-150';

  const activeStates = getActiveStates({
    array,
    comparing,
    swapping,
    pivot,
    sorted,
  });

  return (
    <section
      className="flex h-full flex-col justify-between rounded-2xl border p-4 shadow-sm sm:p-6"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border)',
      }}
    >
      {/* Status Caption & Explicit Color Legend */}
      <div
        className={`mb-4 flex flex-col gap-3 border-b pb-3 ${
          compact ? '' : 'lg:flex-row lg:items-center lg:justify-between'
        }`}
        style={{ borderColor: 'var(--border)' }}
      >
        <p
          className="text-xs font-medium sm:text-sm"
          style={{ color: 'var(--text-primary)' }}
        >
          {caption}
        </p>

        {!compact && (
          <div className="flex flex-wrap items-center gap-2">
            {LEGEND_ITEMS.map((item) => {
              const isActive = activeStates.has(item.key);
              return (
                <div
                  key={item.key}
                  title={item.meaning}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[11px] font-medium transition ${
                    isActive ? 'scale-[1.03] shadow-sm' : ''
                  }`}
                  style={{
                    backgroundColor: isActive
                      ? 'var(--accent-soft)'
                      : 'var(--bg-subtle)',
                    borderColor: isActive
                      ? 'var(--border-strong)'
                      : 'var(--border)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-sm"
                    style={{ backgroundColor: item.cssVar }}
                  />
                  <span>
                    <strong style={{ color: 'var(--text-primary)' }}>
                      {item.colorName}
                    </strong>
                    : {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Explicit-height Bar Chart Canvas */}
      <div
        className={`flex ${heightClass} w-full items-end justify-center rounded-xl border px-2 pb-2 pt-6 sm:px-4 ${barGapClass}`}
        style={{
          backgroundColor: 'var(--bg-subtle)',
          borderColor: 'var(--border)',
        }}
      >
        {array.map((value, index) => {
          const heightPercent = Math.max((value / maxVal) * 100, 5);
          const barStyle = getBarStyle({
            index,
            comparing,
            swapping,
            pivot,
            sorted,
          });

          return (
            <div
              key={index}
              className={`flex h-full flex-col items-center justify-end ${columnWidthClass}`}
            >
              {showLabels && (
                <span
                  className={`mb-1.5 select-none font-semibold tabular-nums ${
                    isSmallArray ? 'text-xs sm:text-sm' : 'text-[10px] sm:text-xs'
                  }`}
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {value}
                </span>
              )}
              <div className="relative w-full flex-1">
                <div
                  style={{ height: `${heightPercent}%`, ...barStyle }}
                  className={`absolute inset-x-0 bottom-0 min-h-[8px] w-full ${barRadiusClass} ${transitionClass}`}
                  title={`Index ${index}: ${value}`}
                />
              </div>
              {isSmallArray && (
                <span
                  className="mt-1.5 select-none font-mono text-[11px]"
                  style={{ color: 'var(--text-muted)' }}
                >
                  [{index}]
                </span>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

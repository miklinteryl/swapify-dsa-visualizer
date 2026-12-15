import { Code2 } from 'lucide-react';
import { ALGORITHMS } from '../data/algorithms';

/**
 * Displays live algorithm pseudocode with the currently executing line highlighted.
 */
export default function PseudocodePanel({
  selectedAlgorithm,
  activeLine = null,
}) {
  const algo =
    ALGORITHMS.find((item) => item.id === selectedAlgorithm) || ALGORITHMS[0];
  const lines = algo.pseudocode || [];

  return (
    <aside
      className="flex flex-col rounded-2xl border p-4 shadow-sm sm:p-5"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border)',
      }}
    >
      <div
        className="mb-3 flex items-center justify-between border-b pb-3"
        style={{ borderColor: 'var(--border)' }}
      >
        <div className="flex items-center gap-2">
          <Code2 className="h-4 w-4" style={{ color: 'var(--accent-ink)' }} />
          <h3
            className="text-sm font-bold"
            style={{ color: 'var(--text-primary)' }}
          >
            Pseudocode
          </h3>
        </div>
        <span
          className="rounded-md px-2 py-0.5 text-[11px] font-semibold"
          style={{
            backgroundColor: 'var(--bg-subtle)',
            color: 'var(--text-secondary)',
          }}
        >
          {algo.shortName}
        </span>
      </div>

      <div
        className="space-y-1 overflow-x-auto rounded-xl border p-2.5 font-mono text-[11px] sm:text-xs"
        style={{
          backgroundColor: 'var(--bg-subtle)',
          borderColor: 'var(--border)',
        }}
      >
        {lines.map((line, index) => {
          const isActive = activeLine === index;
          return (
            <div
              key={index}
              className="flex items-center gap-2 rounded-md px-2 py-1 transition-colors"
              style={{
                backgroundColor: isActive ? 'var(--accent)' : 'transparent',
                color: isActive
                  ? 'var(--accent-text)'
                  : 'var(--text-secondary)',
              }}
            >
              <span className="w-4 shrink-0 select-none text-right text-[10px] opacity-60">
                {index + 1}
              </span>
              <pre className="whitespace-pre font-mono leading-snug">{line}</pre>
            </div>
          );
        })}
      </div>
    </aside>
  );
}

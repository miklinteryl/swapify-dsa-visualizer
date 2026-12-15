import { useEffect } from 'react';
import { CheckCircle2, Info, Shuffle, X } from 'lucide-react';

/**
 * Interactive explainer modal clarifying what Stable vs Unstable sorting means.
 */
export default function StabilityModal({ algo, onClose }) {
  useEffect(() => {
    if (!algo) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [algo, onClose]);

  if (!algo) return null;

  const isStable = algo.stable;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="stability-modal-title"
        className="w-full max-w-lg rounded-2xl border p-5 shadow-2xl sm:p-6"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-strong)',
          color: 'var(--text-primary)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="flex items-start justify-between gap-3 border-b pb-3"
          style={{ borderColor: 'var(--border)' }}
        >
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2
                id="stability-modal-title"
                className="text-base font-bold sm:text-lg"
              >
                {algo.name}
              </h2>
              <span
                className="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold"
                style={
                  isStable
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
                {isStable ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : (
                  <Shuffle className="h-3.5 w-3.5" />
                )}
                {isStable ? 'Stable Sort' : 'Unstable Sort'}
              </span>
            </div>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              What does sorting stability mean?
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 transition hover:opacity-75"
            style={{ color: 'var(--text-muted)' }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div
          className="mt-4 space-y-4 text-xs leading-relaxed sm:text-sm"
          style={{ color: 'var(--text-secondary)' }}
        >
          <p>
            {isStable ? (
              <>
                A <strong style={{ color: 'var(--stable-text)' }}>Stable</strong>{' '}
                sort <strong>preserves the original relative order</strong> of
                elements that have equal values.
              </>
            ) : (
              <>
                An{' '}
                <strong style={{ color: 'var(--unstable-text)' }}>
                  Unstable
                </strong>{' '}
                sort <strong>may change the relative order</strong> of elements
                that have equal values when swapping across the array.
              </>
            )}
          </p>

          {/* Visual Duplicate Example */}
          <div
            className="space-y-2.5 rounded-xl border p-3.5"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border)',
            }}
          >
            <p
              className="text-[11px] font-semibold uppercase tracking-wide"
              style={{ color: 'var(--text-muted)' }}
            >
              Visual Example with Duplicates
            </p>

            <div className="flex flex-wrap items-center gap-2">
              <span
                className="w-14 text-[11px] font-medium"
                style={{ color: 'var(--text-muted)' }}
              >
                Input:
              </span>
              <span
                className="rounded-md border px-2 py-0.5 font-mono text-xs font-semibold"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--accent-ink)',
                }}
              >
                5ₐ
              </span>
              <span
                className="rounded-md border px-2 py-0.5 font-mono text-xs font-semibold"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border)',
                  color: 'var(--text-primary)',
                }}
              >
                3
              </span>
              <span
                className="rounded-md border px-2 py-0.5 font-mono text-xs font-semibold"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--bar-default)',
                  color: 'var(--text-primary)',
                }}
              >
                5ᵦ
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span
                className="w-14 text-[11px] font-medium"
                style={{ color: 'var(--text-muted)' }}
              >
                Output:
              </span>
              <span
                className="rounded-md border px-2 py-0.5 font-mono text-xs font-semibold"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border)',
                  color: 'var(--text-primary)',
                }}
              >
                3
              </span>
              {isStable ? (
                <>
                  <span
                    className="rounded-md border px-2 py-0.5 font-mono text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--accent-ink)',
                    }}
                  >
                    5ₐ
                  </span>
                  <span
                    className="rounded-md border px-2 py-0.5 font-mono text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--bar-default)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    5ᵦ
                  </span>
                  <span
                    className="text-[11px] font-medium"
                    style={{ color: 'var(--stable-text)' }}
                  >
                    (5ₐ stays before 5ᵦ)
                  </span>
                </>
              ) : (
                <>
                  <span
                    className="rounded-md border px-2 py-0.5 font-mono text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--bar-default)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    5ᵦ
                  </span>
                  <span
                    className="rounded-md border px-2 py-0.5 font-mono text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--accent-ink)',
                    }}
                  >
                    5ₐ
                  </span>
                  <span
                    className="text-[11px] font-medium"
                    style={{ color: 'var(--unstable-text)' }}
                  >
                    (5ᵦ can jump ahead of 5ₐ)
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Algorithm-Specific Reason */}
          <div
            className="rounded-xl border p-3.5"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border)',
            }}
          >
            <p
              className="mb-1 flex items-center gap-1.5 text-xs font-semibold"
              style={{ color: 'var(--text-primary)' }}
            >
              <Info className="h-3.5 w-3.5" style={{ color: 'var(--accent-ink)' }} />
              Why {algo.name} is {isStable ? 'Stable' : 'Unstable'}
            </p>
            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
              {algo.stabilityReason}
            </p>
          </div>

          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            <strong style={{ color: 'var(--text-primary)' }}>
              Why it matters:
            </strong>{' '}
            When sorting records by multiple fields (e.g., sort students by
            Name, then by Grade), a stable algorithm keeps tied grades in
            alphabetical order.
          </p>
        </div>

        <div
          className="mt-5 flex justify-end border-t pt-3"
          style={{ borderColor: 'var(--border)' }}
        >
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl px-4 py-2 text-xs font-semibold transition hover:opacity-90 sm:text-sm"
            style={{
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-text)',
            }}
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}

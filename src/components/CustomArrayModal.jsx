import { useEffect, useState } from 'react';
import { Shuffle, X } from 'lucide-react';
import {
  ARRAY_SCENARIOS,
  generateRandomArray,
  generateScenarioArray,
} from '../utils/arrayGenerators';

const PRESET_TYPES = ARRAY_SCENARIOS.filter((s) => s.id !== 'random');

function parseArrayInput(raw) {
  const tokens = raw
    .split(/[\s,]+/)
    .map((t) => t.trim())
    .filter(Boolean);

  if (tokens.length < 3 || tokens.length > 75) {
    return { error: 'Enter between 3 and 75 numbers.' };
  }

  const parsed = [];
  for (const token of tokens) {
    if (!/^\d+$/.test(token)) {
      return { error: `Invalid value "${token}". Use positive integers only.` };
    }
    const num = Number(token);
    if (num < 1 || num > 999) {
      return { error: 'Each number must be between 1 and 999.' };
    }
    parsed.push(num);
  }

  return { values: parsed };
}

/**
 * Modal for entering a custom array or generating an array of an exact specified size.
 */
export default function CustomArrayModal({
  isOpen,
  initialArray = [],
  onClose,
  onApply,
}) {
  const [targetSize, setTargetSize] = useState(initialArray.length || 20);
  const [input, setInput] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      const size = Math.min(75, Math.max(3, initialArray.length || 20));
      setTargetSize(size);
      setInput(initialArray.join(', '));
      setError('');
    }
  }, [isOpen, initialArray]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentCount = input
    .split(/[\s,]+/)
    .map((t) => t.trim())
    .filter(Boolean).length;

  const getValidatedTargetSize = () => {
    const parsedSize = Number(targetSize);
    if (!Number.isInteger(parsedSize) || parsedSize < 3 || parsedSize > 75) {
      setError('Specify an array size between 3 and 75 to generate.');
      return null;
    }
    return parsedSize;
  };

  const handleGenerateBySize = () => {
    const size = getValidatedTargetSize();
    if (!size) return;
    const generated = generateRandomArray(size, 10, 99);
    setInput(generated.join(', '));
    setError('');
  };

  const handleApplyPreset = (presetId) => {
    const size = getValidatedTargetSize();
    if (!size) return;
    const presetValues = generateScenarioArray(presetId, size);
    setInput(presetValues.join(', '));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = parseArrayInput(input);
    if (result.error) {
      setError(result.error);
      return;
    }
    onApply(result.values);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="custom-array-title"
        className="w-full max-w-lg rounded-2xl border p-5 shadow-2xl sm:p-6"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-strong)',
          color: 'var(--text-primary)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center justify-between border-b pb-3"
          style={{ borderColor: 'var(--border)' }}
        >
          <div>
            <h2 id="custom-array-title" className="text-base font-semibold">
              Custom Array Input
            </h2>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Generate an exact size or enter 3–75 positive integers (1–999).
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

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div
            className="rounded-xl border p-3"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              borderColor: 'var(--border)',
            }}
          >
            <label
              htmlFor="custom-target-size"
              className="mb-2 block text-xs font-medium"
              style={{ color: 'var(--text-secondary)' }}
            >
              Generate Array of Exact Size (3–75)
            </label>
            <div className="flex items-center gap-2">
              <input
                id="custom-target-size"
                type="number"
                min={3}
                max={75}
                value={targetSize}
                onChange={(e) => {
                  setTargetSize(e.target.value);
                  if (error) setError('');
                }}
                className="w-24 rounded-lg border px-3 py-1.5 text-sm font-semibold tabular-nums focus:outline-none"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--accent-ink)',
                }}
              />
              <button
                type="button"
                onClick={handleGenerateBySize}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition hover:opacity-85 sm:text-sm"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--accent-ink)',
                }}
              >
                <Shuffle className="h-3.5 w-3.5" />
                Generate{' '}
                {Number(targetSize) >= 3 && Number(targetSize) <= 75
                  ? `${targetSize} Numbers`
                  : 'Array'}
              </button>
            </div>
          </div>

          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs font-medium">
              <label
                htmlFor="custom-array-textarea"
                style={{ color: 'var(--text-secondary)' }}
              >
                Array Values
              </label>
              <span
                className="tabular-nums"
                style={{ color: 'var(--text-muted)' }}
              >
                {currentCount} {currentCount === 1 ? 'item' : 'items'}
              </span>
            </div>
            <textarea
              id="custom-array-textarea"
              rows={3}
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                if (error) setError('');
              }}
              placeholder="e.g. 42, 18, 75, 29, 63, 12"
              className="w-full rounded-xl border px-3 py-2.5 font-mono text-sm focus:outline-none"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            />
            {error && (
              <p
                className="mt-1.5 text-xs font-medium"
                style={{ color: 'var(--bar-swapping)' }}
              >
                {error}
              </p>
            )}
          </div>

          <div>
            <p
              className="mb-2 text-xs font-medium"
              style={{ color: 'var(--text-muted)' }}
            >
              Presets (uses specified size above)
            </p>
            <div className="flex flex-wrap gap-2">
              {PRESET_TYPES.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleApplyPreset(preset.id)}
                  className="rounded-lg border px-2.5 py-1 text-xs font-medium transition hover:opacity-85"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div
            className="flex justify-end gap-2 border-t pt-4"
            style={{ borderColor: 'var(--border)' }}
          >
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border px-4 py-2 text-xs font-medium transition hover:opacity-85 sm:text-sm"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl px-4 py-2 text-xs font-semibold shadow-sm transition hover:opacity-90 sm:text-sm"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-text)',
              }}
            >
              Apply Array
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

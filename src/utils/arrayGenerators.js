export const ARRAY_SCENARIOS = [
  { id: 'random', label: 'Random' },
  { id: 'reversed', label: 'Reversed' },
  { id: 'sorted', label: 'Already Sorted' },
  { id: 'nearly', label: 'Nearly Sorted' },
  { id: 'duplicates', label: 'Duplicates' },
];

export function generateRandomArray(size, min = 10, max = 99) {
  return Array.from({ length: size }, () =>
    Math.floor(Math.random() * (max - min + 1)) + min
  );
}

/**
 * Generates an array of exact `size` matching the chosen DSA scenario.
 */
export function generateScenarioArray(scenarioId, size) {
  const count = Math.min(75, Math.max(3, size));

  if (scenarioId === 'sorted') {
    return Array.from({ length: count }, (_, i) =>
      Math.round(10 + (i * 85) / Math.max(count - 1, 1))
    );
  }

  if (scenarioId === 'reversed') {
    return Array.from({ length: count }, (_, i) =>
      Math.round(95 - (i * 85) / Math.max(count - 1, 1))
    );
  }

  if (scenarioId === 'nearly') {
    const arr = Array.from({ length: count }, (_, i) =>
      Math.round(12 + (i * 82) / Math.max(count - 1, 1))
    );
    for (let i = 1; i < count; i += 3) {
      [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]];
    }
    return arr;
  }

  if (scenarioId === 'duplicates') {
    const palette = [20, 40, 60, 80, 95];
    return Array.from(
      { length: count },
      () => palette[Math.floor(Math.random() * palette.length)]
    );
  }

  return generateRandomArray(count, 10, 99);
}

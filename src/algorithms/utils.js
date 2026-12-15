/**
 * Creates a uniform animation frame for the visualizer.
 */
export function createStep({
  array,
  comparing = [],
  swapping = [],
  pivot = null,
  sorted = [],
  comparisons = 0,
  swaps = 0,
  activeLine = null,
  caption = '',
}) {
  return {
    array: [...array],
    comparing: [...comparing],
    swapping: [...swapping],
    pivot,
    sorted: [...sorted],
    comparisons,
    swaps,
    activeLine,
    caption,
  };
}

/**
 * Appends a quick completion sweep across all indices.
 */
export function appendCompletionSweep(steps, array, comparisons, swaps) {
  const sorted = [];
  for (let i = 0; i < array.length; i += 1) {
    sorted.push(i);
    steps.push(
      createStep({
        array,
        sorted,
        comparisons,
        swaps,
        activeLine: null,
        caption:
          i === array.length - 1
            ? `Sorted! Completed in ${comparisons} comparisons and ${swaps} swaps/writes.`
            : 'Verifying sorted array...',
      })
    );
  }
}

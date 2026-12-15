import { appendCompletionSweep, createStep } from './utils.js';

/**
 * Generates step-by-step frames for Heap Sort.
 */
export function getHeapSortSteps(inputArray) {
  const arr = [...inputArray];
  const n = arr.length;
  const sorted = [];
  let comparisons = 0;
  let swaps = 0;

  const steps = [
    createStep({
      array: arr,
      caption: 'Ready to run Heap Sort. Press Play or Step Forward.',
    }),
  ];

  function heapify(heapSize, root) {
    let largest = root;
    const left = 2 * root + 1;
    const right = 2 * root + 2;

    if (left < heapSize) {
      comparisons += 1;
      steps.push(
        createStep({
          array: arr,
          comparing: [left, largest],
          sorted,
          comparisons,
          swaps,
          activeLine: 4,
          caption: `Comparing left child index ${left} (${arr[left]}) with node ${largest} (${arr[largest]})`,
        })
      );
      if (arr[left] > arr[largest]) {
        largest = left;
      }
    }

    if (right < heapSize) {
      comparisons += 1;
      steps.push(
        createStep({
          array: arr,
          comparing: [right, largest],
          sorted,
          comparisons,
          swaps,
          activeLine: 5,
          caption: `Comparing right child index ${right} (${arr[right]}) with largest ${largest} (${arr[largest]})`,
        })
      );
      if (arr[right] > arr[largest]) {
        largest = right;
      }
    }

    if (largest !== root) {
      [arr[root], arr[largest]] = [arr[largest], arr[root]];
      swaps += 1;
      steps.push(
        createStep({
          array: arr,
          swapping: [root, largest],
          sorted,
          comparisons,
          swaps,
          activeLine: 6,
          caption: `Sifting down: swapping ${arr[largest]} and ${arr[root]}`,
        })
      );
      heapify(heapSize, largest);
    }
  }

  for (let i = Math.floor(n / 2) - 1; i >= 0; i -= 1) {
    heapify(n, i);
  }

  for (let end = n - 1; end > 0; end -= 1) {
    [arr[0], arr[end]] = [arr[end], arr[0]];
    swaps += 1;
    steps.push(
      createStep({
        array: arr,
        swapping: [0, end],
        sorted,
        comparisons,
        swaps,
        activeLine: 2,
        caption: `Moving max element ${arr[end]} to sorted index ${end}`,
      })
    );

    sorted.push(end);
    heapify(end, 0);
  }

  if (n > 0 && !sorted.includes(0)) {
    sorted.push(0);
  }

  appendCompletionSweep(steps, arr, comparisons, swaps);
  return steps;
}

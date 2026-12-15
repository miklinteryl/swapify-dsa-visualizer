import { appendCompletionSweep, createStep } from './utils.js';

/**
 * Generates step-by-step frames for Selection Sort.
 */
export function getSelectionSortSteps(inputArray) {
  const arr = [...inputArray];
  const n = arr.length;
  const sorted = [];
  let comparisons = 0;
  let swaps = 0;

  const steps = [
    createStep({
      array: arr,
      caption: 'Ready to run Selection Sort. Press Play or Step Forward.',
    }),
  ];

  for (let i = 0; i < n - 1; i += 1) {
    let minIndex = i;

    for (let j = i + 1; j < n; j += 1) {
      comparisons += 1;
      steps.push(
        createStep({
          array: arr,
          comparing: [minIndex, j],
          sorted,
          comparisons,
          swaps,
          activeLine: 3,
          caption: `Comparing current min (${arr[minIndex]} at index ${minIndex}) with index ${j} (${arr[j]})`,
        })
      );

      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }

    if (minIndex !== i) {
      [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
      swaps += 1;
      steps.push(
        createStep({
          array: arr,
          swapping: [i, minIndex],
          sorted,
          comparisons,
          swaps,
          activeLine: 5,
          caption: `Swapping new minimum ${arr[i]} into index ${i}`,
        })
      );
    }

    sorted.push(i);
    steps.push(
      createStep({
        array: arr,
        sorted,
        comparisons,
        swaps,
        activeLine: 0,
        caption: `Index ${i} (${arr[i]}) is now locked in sorted order.`,
      })
    );
  }

  if (n > 0 && !sorted.includes(n - 1)) {
    sorted.push(n - 1);
  }

  appendCompletionSweep(steps, arr, comparisons, swaps);
  return steps;
}

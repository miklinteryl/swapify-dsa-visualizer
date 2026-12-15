import { appendCompletionSweep, createStep } from './utils.js';

/**
 * Generates step-by-step frames for Quick Sort (Lomuto partition).
 */
export function getQuickSortSteps(inputArray) {
  const arr = [...inputArray];
  const n = arr.length;
  const sorted = [];
  let comparisons = 0;
  let swaps = 0;

  const steps = [
    createStep({
      array: arr,
      caption: 'Ready to run Quick Sort. Press Play or Step Forward.',
    }),
  ];

  function partition(low, high) {
    const pivotValue = arr[high];
    let i = low - 1;

    steps.push(
      createStep({
        array: arr,
        pivot: high,
        sorted,
        comparisons,
        swaps,
        activeLine: 1,
        caption: `Selected pivot ${pivotValue} at index ${high} for range [${low}..${high}]`,
      })
    );

    for (let j = low; j < high; j += 1) {
      comparisons += 1;
      steps.push(
        createStep({
          array: arr,
          comparing: [j],
          pivot: high,
          sorted,
          comparisons,
          swaps,
          activeLine: 3,
          caption: `Comparing index ${j} (${arr[j]}) with pivot ${pivotValue}`,
        })
      );

      if (arr[j] < pivotValue) {
        i += 1;
        if (i !== j) {
          [arr[i], arr[j]] = [arr[j], arr[i]];
          swaps += 1;
          steps.push(
            createStep({
              array: arr,
              swapping: [i, j],
              pivot: high,
              sorted,
              comparisons,
              swaps,
              activeLine: 4,
              caption: `Swapping ${arr[j]} and ${arr[i]} around pivot ${pivotValue}`,
            })
          );
        }
      }
    }

    const pivotTarget = i + 1;
    if (pivotTarget !== high) {
      [arr[pivotTarget], arr[high]] = [arr[high], arr[pivotTarget]];
      swaps += 1;
      steps.push(
        createStep({
          array: arr,
          swapping: [pivotTarget, high],
          pivot: pivotTarget,
          sorted,
          comparisons,
          swaps,
          activeLine: 5,
          caption: `Moving pivot ${pivotValue} to its final index ${pivotTarget}`,
        })
      );
    }

    if (!sorted.includes(pivotTarget)) {
      sorted.push(pivotTarget);
    }

    steps.push(
      createStep({
        array: arr,
        pivot: pivotTarget,
        sorted,
        comparisons,
        swaps,
        activeLine: 6,
        caption: `Pivot ${pivotValue} locked at index ${pivotTarget}`,
      })
    );

    return pivotTarget;
  }

  function sort(low, high) {
    if (low > high) return;
    if (low === high) {
      if (!sorted.includes(low)) {
        sorted.push(low);
      }
      return;
    }

    const pivotIndex = partition(low, high);
    sort(low, pivotIndex - 1);
    sort(pivotIndex + 1, high);
  }

  if (n > 0) {
    sort(0, n - 1);
  }

  appendCompletionSweep(steps, arr, comparisons, swaps);
  return steps;
}

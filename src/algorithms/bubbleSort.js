import { appendCompletionSweep, createStep } from './utils.js';

/**
 * Generates step-by-step frames for Bubble Sort.
 */
export function getBubbleSortSteps(inputArray) {
  const arr = [...inputArray];
  const n = arr.length;
  const sorted = [];
  let comparisons = 0;
  let swaps = 0;

  const steps = [
    createStep({
      array: arr,
      caption: 'Ready to run Bubble Sort. Press Play or Step Forward.',
    }),
  ];

  for (let i = 0; i < n - 1; i += 1) {
    let swappedInPass = false;

    for (let j = 0; j < n - i - 1; j += 1) {
      comparisons += 1;
      steps.push(
        createStep({
          array: arr,
          comparing: [j, j + 1],
          sorted,
          comparisons,
          swaps,
          activeLine: 3,
          caption: `Comparing index ${j} (${arr[j]}) and index ${j + 1} (${arr[j + 1]})`,
        })
      );

      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swaps += 1;
        swappedInPass = true;

        steps.push(
          createStep({
            array: arr,
            swapping: [j, j + 1],
            sorted,
            comparisons,
            swaps,
            activeLine: 4,
            caption: `Swapping ${arr[j + 1]} and ${arr[j]}`,
          })
        );
      }
    }

    sorted.push(n - i - 1);
    steps.push(
      createStep({
        array: arr,
        sorted,
        comparisons,
        swaps,
        activeLine: swappedInPass ? 0 : 5,
        caption: `Index ${n - i - 1} (${arr[n - i - 1]}) is now in its final position.`,
      })
    );

    if (!swappedInPass) {
      for (let k = n - i - 2; k >= 0; k -= 1) {
        sorted.push(k);
      }
      break;
    }
  }

  if (n > 0 && !sorted.includes(0)) {
    sorted.push(0);
  }

  appendCompletionSweep(steps, arr, comparisons, swaps);
  return steps;
}

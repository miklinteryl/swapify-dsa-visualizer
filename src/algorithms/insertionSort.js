import { appendCompletionSweep, createStep } from './utils.js';

/**
 * Generates step-by-step frames for Insertion Sort.
 */
export function getInsertionSortSteps(inputArray) {
  const arr = [...inputArray];
  const n = arr.length;
  const sorted = n > 0 ? [0] : [];
  let comparisons = 0;
  let swaps = 0;

  const steps = [
    createStep({
      array: arr,
      caption: 'Ready to run Insertion Sort. Press Play or Step Forward.',
    }),
  ];

  for (let i = 1; i < n; i += 1) {
    const key = arr[i];
    let j = i - 1;

    while (j >= 0) {
      comparisons += 1;
      steps.push(
        createStep({
          array: arr,
          comparing: [j, j + 1],
          sorted,
          comparisons,
          swaps,
          activeLine: 2,
          caption: `Comparing ${key} against index ${j} (${arr[j]})`,
        })
      );

      if (arr[j] > key) {
        arr[j + 1] = arr[j];
        swaps += 1;
        steps.push(
          createStep({
            array: arr,
            swapping: [j, j + 1],
            sorted,
            comparisons,
            swaps,
            activeLine: 3,
            caption: `Shifting ${arr[j]} right to index ${j + 1}`,
          })
        );
        j -= 1;
      } else {
        break;
      }
    }

    if (j + 1 !== i) {
      arr[j + 1] = key;
      swaps += 1;
      steps.push(
        createStep({
          array: arr,
          swapping: [j + 1],
          sorted,
          comparisons,
          swaps,
          activeLine: 4,
          caption: `Inserted ${key} at index ${j + 1}`,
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
        activeLine: 5,
        caption: `Prefix 0..${i} is now sorted.`,
      })
    );
  }

  appendCompletionSweep(steps, arr, comparisons, swaps);
  return steps;
}

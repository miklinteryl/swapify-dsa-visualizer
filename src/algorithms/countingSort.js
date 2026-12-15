import { appendCompletionSweep, createStep } from './utils.js';

/**
 * Generates step-by-step frames for Counting Sort (non-comparison).
 */
export function getCountingSortSteps(inputArray) {
  const arr = [...inputArray];
  const n = arr.length;
  const comparisons = 0;
  let swaps = 0;

  const steps = [
    createStep({
      array: arr,
      caption: 'Ready to run Counting Sort. Press Play or Step Forward.',
    }),
  ];

  if (n <= 1) {
    appendCompletionSweep(steps, arr, comparisons, swaps);
    return steps;
  }

  const minVal = Math.min(...arr);
  const maxVal = Math.max(...arr);
  const counts = new Array(maxVal - minVal + 1).fill(0);

  for (let i = 0; i < n; i += 1) {
    counts[arr[i] - minVal] += 1;
    steps.push(
      createStep({
        array: arr,
        comparing: [i],
        comparisons,
        swaps,
        activeLine: 2,
        caption: `Counting occurrence of ${arr[i]} at index ${i} (count = ${counts[arr[i] - minVal]})`,
      })
    );
  }

  let writeIdx = 0;
  const sorted = [];
  for (let offset = 0; offset < counts.length; offset += 1) {
    const value = offset + minVal;
    while (counts[offset] > 0) {
      arr[writeIdx] = value;
      swaps += 1;
      sorted.push(writeIdx);
      steps.push(
        createStep({
          array: arr,
          swapping: [writeIdx],
          sorted,
          comparisons,
          swaps,
          activeLine: 5,
          caption: `Writing value ${value} into sorted index ${writeIdx}`,
        })
      );
      counts[offset] -= 1;
      writeIdx += 1;
    }
  }

  appendCompletionSweep(steps, arr, comparisons, swaps);
  return steps;
}

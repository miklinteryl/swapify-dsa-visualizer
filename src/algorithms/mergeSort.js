import { appendCompletionSweep, createStep } from './utils.js';

/**
 * Generates step-by-step frames for Merge Sort.
 */
export function getMergeSortSteps(inputArray) {
  const arr = [...inputArray];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;

  const steps = [
    createStep({
      array: arr,
      caption: 'Ready to run Merge Sort. Press Play or Step Forward.',
    }),
  ];

  function merge(left, mid, right) {
    const leftPart = arr.slice(left, mid + 1);
    const rightPart = arr.slice(mid + 1, right + 1);
    let i = 0;
    let j = 0;
    let k = left;

    while (i < leftPart.length && j < rightPart.length) {
      comparisons += 1;
      steps.push(
        createStep({
          array: arr,
          comparing: [left + i, mid + 1 + j],
          comparisons,
          swaps,
          activeLine: 3,
          caption: `Comparing ${leftPart[i]} and ${rightPart[j]} while merging [${left}..${right}]`,
        })
      );

      let tookLeft = false;
      if (leftPart[i] <= rightPart[j]) {
        arr[k] = leftPart[i];
        i += 1;
        tookLeft = true;
      } else {
        arr[k] = rightPart[j];
        j += 1;
      }

      swaps += 1;
      steps.push(
        createStep({
          array: arr,
          swapping: [k],
          comparisons,
          swaps,
          activeLine: tookLeft ? 4 : 5,
          caption: `Writing ${arr[k]} into index ${k}`,
        })
      );
      k += 1;
    }

    while (i < leftPart.length) {
      arr[k] = leftPart[i];
      swaps += 1;
      steps.push(
        createStep({
          array: arr,
          swapping: [k],
          comparisons,
          swaps,
          activeLine: 6,
          caption: `Copying remaining ${arr[k]} into index ${k}`,
        })
      );
      i += 1;
      k += 1;
    }

    while (j < rightPart.length) {
      arr[k] = rightPart[j];
      swaps += 1;
      steps.push(
        createStep({
          array: arr,
          swapping: [k],
          comparisons,
          swaps,
          activeLine: 6,
          caption: `Copying remaining ${arr[k]} into index ${k}`,
        })
      );
      j += 1;
      k += 1;
    }
  }

  function sort(left, right) {
    if (left >= right) return;
    const mid = Math.floor((left + right) / 2);
    sort(left, mid);
    sort(mid + 1, right);
    merge(left, mid, right);
  }

  if (n > 1) {
    sort(0, n - 1);
  }

  appendCompletionSweep(steps, arr, comparisons, swaps);
  return steps;
}

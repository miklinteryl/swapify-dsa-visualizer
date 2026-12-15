import { getBubbleSortSteps } from './bubbleSort.js';
import { getCountingSortSteps } from './countingSort.js';
import { getHeapSortSteps } from './heapSort.js';
import { getInsertionSortSteps } from './insertionSort.js';
import { getMergeSortSteps } from './mergeSort.js';
import { getQuickSortSteps } from './quickSort.js';
import { getSelectionSortSteps } from './selectionSort.js';

export const ALGORITHM_STEP_GENERATORS = {
  bubble: getBubbleSortSteps,
  selection: getSelectionSortSteps,
  insertion: getInsertionSortSteps,
  merge: getMergeSortSteps,
  quick: getQuickSortSteps,
  heap: getHeapSortSteps,
  counting: getCountingSortSteps,
};

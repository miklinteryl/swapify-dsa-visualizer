export const ALGORITHMS = [
  {
    id: 'bubble',
    name: 'Bubble Sort',
    shortName: 'Bubble',
    category: 'Exchange Sort',
    timeComplexity: {
      best: 'O(n)',
      average: 'O(n²)',
      worst: 'O(n²)',
    },
    spaceComplexity: 'O(1)',
    stable: true,
    description:
      'Repeatedly steps through the list, compares adjacent elements, and swaps them if they are in the wrong order.',
    stabilityReason:
      'Bubble Sort only swaps adjacent elements when the left value is strictly greater than the right value (a > b), so equal elements never cross each other.',
    pseudocode: [
      'for i = 0 to n - 2:',
      '  swapped = false',
      '  for j = 0 to n - i - 2:',
      '    if arr[j] > arr[j + 1]:',
      '      swap(arr[j], arr[j + 1])',
      '  if not swapped: break',
    ],
  },
  {
    id: 'selection',
    name: 'Selection Sort',
    shortName: 'Selection',
    category: 'Selection Sort',
    timeComplexity: {
      best: 'O(n²)',
      average: 'O(n²)',
      worst: 'O(n²)',
    },
    spaceComplexity: 'O(1)',
    stable: false,
    description:
      'Finds the minimum element from the unsorted portion and places it at the beginning of each pass.',
    stabilityReason:
      'Selection Sort swaps the minimum element directly with the front of the unsorted region, which can jump an equal element past its duplicate.',
    pseudocode: [
      'for i = 0 to n - 2:',
      '  minIdx = i',
      '  for j = i + 1 to n - 1:',
      '    if arr[j] < arr[minIdx]: minIdx = j',
      '  if minIdx != i:',
      '    swap(arr[i], arr[minIdx])',
    ],
  },
  {
    id: 'insertion',
    name: 'Insertion Sort',
    shortName: 'Insertion',
    category: 'Insertion Sort',
    timeComplexity: {
      best: 'O(n)',
      average: 'O(n²)',
      worst: 'O(n²)',
    },
    spaceComplexity: 'O(1)',
    stable: true,
    description:
      'Builds the sorted array one item at a time by shifting larger elements right to insert the current value.',
    stabilityReason:
      'Insertion Sort only shifts elements strictly greater than the current key, stopping as soon as it reaches an equal element.',
    pseudocode: [
      'for i = 1 to n - 1:',
      '  key = arr[i], j = i - 1',
      '  while j >= 0 and arr[j] > key:',
      '    arr[j + 1] = arr[j]; j = j - 1',
      '  arr[j + 1] = key',
      '  mark prefix 0..i sorted',
    ],
  },
  {
    id: 'merge',
    name: 'Merge Sort',
    shortName: 'Merge',
    category: 'Divide & Conquer',
    timeComplexity: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n log n)',
    },
    spaceComplexity: 'O(n)',
    stable: true,
    description:
      'Divides the array into halves, recursively sorts them, and merges the sorted subarrays back together.',
    stabilityReason:
      'During the merge step, ties pick from the left subarray first (left <= right), preserving original relative order.',
    pseudocode: [
      'function mergeSort(l, r):',
      '  mid = floor((l + r) / 2)',
      '  mergeSort(l, mid); mergeSort(mid + 1, r)',
      '  while left and right have items:',
      '    if left[i] <= right[j]: write left[i]',
      '    else: write right[j]',
      '  copy remaining items into arr',
    ],
  },
  {
    id: 'quick',
    name: 'Quick Sort',
    shortName: 'Quick',
    category: 'Divide & Conquer',
    timeComplexity: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n²)',
    },
    spaceComplexity: 'O(log n)',
    stable: false,
    description:
      'Picks a pivot element and partitions the array into elements smaller and larger than the pivot.',
    stabilityReason:
      'Partitioning swaps elements across wide gaps around the pivot, which can reverse the original order of duplicate values.',
    pseudocode: [
      'function quickSort(low, high):',
      '  pivot = arr[high]',
      '  for j = low to high - 1:',
      '    if arr[j] < pivot:',
      '      i++; swap(arr[i], arr[j])',
      '  swap(arr[i + 1], arr[high])',
      '  recurse left & right of pivot',
    ],
  },
  {
    id: 'heap',
    name: 'Heap Sort',
    shortName: 'Heap',
    category: 'Heap / Selection',
    timeComplexity: {
      best: 'O(n log n)',
      average: 'O(n log n)',
      worst: 'O(n log n)',
    },
    spaceComplexity: 'O(1)',
    stable: false,
    description:
      'Builds a max-heap in place and repeatedly extracts the largest root element to the end of the array.',
    stabilityReason:
      'Heapify sifts elements across tree levels and swaps the root with the end, which does not preserve duplicate order.',
    pseudocode: [
      'build max-heap from array',
      'for end = n - 1 down to 1:',
      '  swap(arr[0], arr[end])',
      '  heapify(end, root = 0):',
      '    compare left child with largest',
      '    compare right child with largest',
      '    if largest != root: swap & sift down',
    ],
  },
  {
    id: 'counting',
    name: 'Counting Sort',
    shortName: 'Counting',
    category: 'Non-Comparison',
    timeComplexity: {
      best: 'O(n + k)',
      average: 'O(n + k)',
      worst: 'O(n + k)',
    },
    spaceComplexity: 'O(n + k)',
    stable: true,
    description:
      'Counts how many times each value appears and writes elements back in sorted order without pairwise comparisons.',
    stabilityReason:
      'Counting Sort processes values in order using frequency buckets (and prefix offsets for records), preserving equal-key order.',
    pseudocode: [
      'find min and max values',
      'for each value in arr:',
      '  count[value - min] += 1',
      'writeIdx = 0',
      'for each value from min to max:',
      '  while count[value] > 0: arr[writeIdx++] = value',
    ],
  },
];

export const LEGEND_ITEMS = [
  {
    key: 'default',
    label: 'Unsorted',
    colorName: 'Charcoal Gray',
    meaning: 'Default bar waiting to be processed',
    cssVar: 'var(--bar-default)',
  },
  {
    key: 'comparing',
    label: 'Comparing',
    colorName: 'Amber',
    meaning: 'Bars currently being compared',
    cssVar: 'var(--bar-comparing)',
  },
  {
    key: 'swapping',
    label: 'Swapping / Writing',
    colorName: 'Crimson',
    meaning: 'Bars being swapped, shifted, or overwritten',
    cssVar: 'var(--bar-swapping)',
  },
  {
    key: 'pivot',
    label: 'Pivot',
    colorName: 'Violet',
    meaning: 'Active pivot element (Quick Sort)',
    cssVar: 'var(--bar-pivot)',
  },
  {
    key: 'sorted',
    label: 'Sorted',
    colorName: 'Emerald',
    meaning: 'Bars locked in their final sorted position',
    cssVar: 'var(--bar-sorted)',
  },
];

# SWAPiFY – DSA Sorting Visualizer

An interactive sorting algorithm visualizer built with **React**, **Vite**, **Tailwind CSS**, and **JavaScript**. Designed with a clean **Swiss Light** editorial UI to help students and developers explore how classic sorting algorithms work step by step.

---

## Features

- **Homepage Algorithm Navigator** — Overview cards for all 7 sorting algorithms showing category, stability, time/space complexities, and direct launch links.
- **7 Sorting Algorithms** — Bubble Sort, Selection Sort, Insertion Sort, Merge Sort, Quick Sort, Heap Sort, and Counting Sort.
- **Live Pseudocode Highlighter** — Real-time line-by-line pseudocode highlighting synced with every step of the animation.
- **Side-by-Side Compare (Race Mode)** — Run any two sorting algorithms simultaneously on the exact same input array with live step counts, comparisons, swaps/writes, and a winner badge.
- **Frame-by-Frame Playback Controls** — Play, Pause, Step Forward, Step Backward, Reset, Speed slider (`1–100%`), and Array Size slider (`3–75` bars).
- **One-Click Array Scenarios** — Switch instantly between `Random`, `Reversed`, `Already Sorted`, `Nearly Sorted`, and `Duplicates` inputs from the toolbar.
- **Custom Array Modal** — Enter custom comma/space-separated integers (`1–999`, `3–75` items) or generate an array of an exact specified size.
- **Interactive Stability Explainer** — Click any `Stable` or `Unstable` badge to view a visual duplicate example (`5ₐ, 3, 5ᵦ`) and learn why that algorithm is stable or unstable.
- **Keyboard Shortcuts** — Control playback without leaving the keyboard.

---

## Algorithms & Complexities

| Algorithm | Category | Best | Average | Worst | Space | Stable |
| --- | --- | --- | --- | --- | --- | --- |
| **Bubble Sort** | Exchange Sort | `O(n)` | `O(n²)` | `O(n²)` | `O(1)` | Yes |
| **Selection Sort** | Selection Sort | `O(n²)` | `O(n²)` | `O(n²)` | `O(1)` | No |
| **Insertion Sort** | Insertion Sort | `O(n)` | `O(n²)` | `O(n²)` | `O(1)` | Yes |
| **Merge Sort** | Divide & Conquer | `O(n log n)` | `O(n log n)` | `O(n log n)` | `O(n)` | Yes |
| **Quick Sort** | Divide & Conquer | `O(n log n)` | `O(n log n)` | `O(n²)` | `O(log n)` | No |
| **Heap Sort** | Heap / Selection | `O(n log n)` | `O(n log n)` | `O(n log n)` | `O(1)` | No |
| **Counting Sort** | Non-Comparison | `O(n + k)` | `O(n + k)` | `O(n + k)` | `O(n + k)` | Yes |

---

## Bar Color Guide

- **Charcoal Gray** — Unsorted bar waiting to be processed
- **Amber** — Bars currently being compared
- **Crimson** — Bars being swapped, shifted, or written
- **Violet** — Active pivot element (Quick Sort)
- **Emerald** — Bars locked in their final sorted position

---

## Keyboard Shortcuts

Available in **Visualizer** and **Compare** views (when modals are closed):

| Key | Action |
| --- | --- |
| `Space` | Play / Pause |
| `←` (`ArrowLeft`) | Step Backward (while paused) |
| `→` (`ArrowRight`) | Step Forward (while paused) |
| `R` | Reset array to step `0` |

---

## Tech Stack

- **React 19** (`react`, `react-dom`)
- **Vite 6** (`vite`, `@vitejs/plugin-react`)
- **Tailwind CSS 4** (`tailwindcss`, `@tailwindcss/vite`)
- **Lucide React** (`lucide-react`)
- **Fonts:** Space Grotesk, Plus Jakarta Sans, JetBrains Mono

---

## Project Structure

```text
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── index.css
    ├── main.jsx
    ├── algorithms/
    │   ├── bubbleSort.js
    │   ├── countingSort.js
    │   ├── heapSort.js
    │   ├── index.js
    │   ├── insertionSort.js
    │   ├── mergeSort.js
    │   ├── quickSort.js
    │   ├── selectionSort.js
    │   └── utils.js
    ├── components/
    │   ├── CompareView.jsx
    │   ├── ControlPanel.jsx
    │   ├── CustomArrayModal.jsx
    │   ├── HomePage.jsx
    │   ├── InfoPanel.jsx
    │   ├── Navbar.jsx
    │   ├── PseudocodePanel.jsx
    │   ├── StabilityModal.jsx
    │   └── VisualizerStage.jsx
    ├── data/
    │   └── algorithms.js
    ├── hooks/
    │   └── useSortingPlayer.js
    └── utils/
        └── arrayGenerators.js
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

# Preview the production build locally
npm run preview
```

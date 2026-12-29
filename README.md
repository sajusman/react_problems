# React Problems & Internals

A clean, runnable playground of React fundamentals rebuilt from scratch and practical frontend engineering exercises.

## Structure

The codebase is organized into two clear hierarchies:

```text
src/
├── react-internals/                     # Hierarchy 1: React primitives from scratch
│   ├── hooks/
│   │   ├── depsEqual.ts                 # Object.is shallow dependency comparison
│   │   ├── useEffect.ts                 # useEffect built without React's useEffect
│   │   ├── useMemo.ts                   # useMemo built on useRef
│   │   ├── useCallback.ts               # useCallback built on useRef
│   │   └── index.ts
│   └── CustomHooksDemo.tsx              # Interactive playground with live execution log
└── problems/                            # Hierarchy 2: Frontend problems
    ├── interactive-shape-grid/          # Sequential matrix selection & FIFO unwind
    ├── live-stock-ticker/               # Per-row Zustand selector optimization
    ├── file-explorer/                   # Recursive directory tree
    ├── undo-redo-canvas/                # Immutable undo/redo history stacks
    └── binary-search-tree/              # Recursive BST insertion visualizer
```

## Write-Ups

| Topic | Hierarchy | Tags | Source | Blog Post |
| --- | --- | --- | --- | --- |
| Custom `useEffect` From Scratch | React Internals | `React Basics`, `Hooks` | [`useEffect.ts`](src/react-internals/hooks/useEffect.ts) | [Building useEffect without using useEffect](https://usmansajjad.com/blog/building-useeffect-without-useeffect) |
| Custom `useCallback` From Scratch | React Internals | `React Basics`, `Hooks` | [`useCallback.ts`](src/react-internals/hooks/useCallback.ts) | [Building useCallback without using useCallback](https://usmansajjad.com/blog/building-usecallback-without-usecallback) |
| Custom `useMemo` From Scratch | React Internals | `React Basics`, `Hooks` | [`useMemo.ts`](src/react-internals/hooks/useMemo.ts) | [Building useMemo without using useMemo](https://usmansajjad.com/blog/building-usememo-without-usememo) |
| Interactive Shape Grid | Problems | `React`, `State Management`, `Data Structures` | [`InteractiveShapeGrid.tsx`](src/problems/interactive-shape-grid/InteractiveShapeGrid.tsx) | [Solving the interactive shape grid problem in React](https://usmansajjad.com/blog/interactive-shape-grid-in-react) |

## Running Locally

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev`: Start the Vite dev server with Tailwind CSS via PostCSS.
- `npm run build`: Typecheck with `tsc` and produce a production bundle.
- `npm run lint`: Run ESLint with strict zero-warning enforcement.

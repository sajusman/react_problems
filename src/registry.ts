import type { ComponentType } from "react";
import { CustomHooksDemo } from "./react-internals";
import {
  BinarySearchTree,
  FileExplorer,
  InteractiveShapeGrid,
  LiveStockTicker,
  UndoRedoCanvas,
} from "./problems";

export type SectionHierarchy = "react-internals" | "interview-problems";

export interface ProblemDefinition {
  id: string;
  title: string;
  hierarchy: SectionHierarchy;
  tags: string[];
  description: string;
  sourcePath: string;
  blogUrl?: string;
  component: ComponentType;
}

export const HIERARCHY_LABELS: Record<
  SectionHierarchy,
  { title: string; subtitle: string }
> = {
  "react-internals": {
    title: "React Internals",
    subtitle: "Core hooks rebuilt from primitives",
  },
  "interview-problems": {
    title: "Interview Problems",
    subtitle: "UI architecture, state, and rendering challenges",
  },
};

export const REGISTRY: ProblemDefinition[] = [
  {
    id: "custom-hooks",
    title: "Custom Hooks From Scratch",
    hierarchy: "react-internals",
    tags: ["React Basics", "useEffect", "useMemo", "useCallback"],
    description:
      "Implementing useEffect, useMemo, and useCallback in separate modules using only useRef, Object.is dependency comparison, and post-paint scheduling.",
    sourcePath: "src/react-internals/hooks/",
    blogUrl: "https://usmansajjad.com/blog/building-useeffect-without-useeffect",
    component: CustomHooksDemo,
  },
  {
    id: "interactive-shape-grid",
    title: "Interactive Shape Grid",
    hierarchy: "interview-problems",
    tags: ["React", "State Management", "Data Structures"],
    description:
      "Render a binary 2D matrix, track click order in a Set for O(1) lookup, and automatically unwind selections in FIFO order once full while locking input.",
    sourcePath: "src/problems/interactive-shape-grid/InteractiveShapeGrid.tsx",
    blogUrl: "https://usmansajjad.com/blog/interactive-shape-grid-in-react",
    component: InteractiveShapeGrid,
  },
  {
    id: "live-stock-ticker",
    title: "Live Stock Ticker",
    hierarchy: "interview-problems",
    tags: ["Performance", "Zustand", "Rendering"],
    description:
      "High-frequency stock price feed using normalized Zustand selectors and React.memo so ticks only re-render the affected rows.",
    sourcePath: "src/problems/live-stock-ticker/LiveStockTicker.tsx",
    component: LiveStockTicker,
  },
  {
    id: "file-explorer",
    title: "File Explorer",
    hierarchy: "interview-problems",
    tags: ["Recursion", "Trees", "UI State"],
    description:
      "Recursive folder and file tree with immutable path-based expansion state and disabled empty folders.",
    sourcePath: "src/problems/file-explorer/FileExplorer.tsx",
    component: FileExplorer,
  },
  {
    id: "undo-redo-canvas",
    title: "Undo / Redo Canvas",
    hierarchy: "interview-problems",
    tags: ["Stacks", "Immutable State", "Events"],
    description:
      "Click-to-plot canvas with immutable undo and redo history stacks and keyboard shortcuts.",
    sourcePath: "src/problems/undo-redo-canvas/UndoRedoCanvas.tsx",
    component: UndoRedoCanvas,
  },
  {
    id: "binary-search-tree",
    title: "Binary Search Tree",
    hierarchy: "interview-problems",
    tags: ["Data Structures", "Recursion"],
    description:
      "Immutable binary search tree insertion rendered recursively as a live visual hierarchy.",
    sourcePath: "src/problems/binary-search-tree/BinarySearchTree.tsx",
    component: BinarySearchTree,
  },
];

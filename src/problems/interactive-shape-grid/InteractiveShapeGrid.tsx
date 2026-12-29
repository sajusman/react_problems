import { useEffect, useRef, useState } from "react";

const SHAPE_MATRIX: readonly (readonly (0 | 1)[])[] = [
  [0, 1, 1, 1, 1, 0],
  [1, 1, 0, 1, 0, 1],
  [0, 0, 1, 0, 0, 1],
];

const DESELECT_INTERVAL_MS = 500;

function countActiveCells(matrix: readonly (readonly (0 | 1)[])[]): number {
  let count = 0;
  for (const row of matrix) {
    for (const cell of row) {
      if (cell === 1) count += 1;
    }
  }
  return count;
}

function toCellKey(row: number, col: number): string {
  return `${row}:${col}`;
}

const TOTAL_ACTIVE_CELLS = countActiveCells(SHAPE_MATRIX);

/**
 * Interactive Shape Grid.
 *
 * Clicking active cells highlights them and records their insertion order in a
 * `Set` for O(1) lookup. Once every active cell is selected, the grid locks
 * input and deselects cells one by one in FIFO order with clean timer teardown
 * on unmount.
 */
export function InteractiveShapeGrid() {
  const [selected, setSelected] = useState<Set<string>>(() => new Set());
  const [isUnwinding, setIsUnwinding] = useState(false);
  const timerRef = useRef<number | null>(null);

  const clearPendingTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    if (selected.size !== TOTAL_ACTIVE_CELLS || isUnwinding) return;

    setIsUnwinding(true);
    const queue = Array.from(selected);
    let step = 0;

    const dequeueNext = () => {
      if (step >= queue.length) {
        setIsUnwinding(false);
        timerRef.current = null;
        return;
      }

      const keyToRemove = queue[step];
      step += 1;

      setSelected((prev) => {
        const next = new Set(prev);
        next.delete(keyToRemove);
        return next;
      });

      timerRef.current = window.setTimeout(dequeueNext, DESELECT_INTERVAL_MS);
    };

    timerRef.current = window.setTimeout(dequeueNext, DESELECT_INTERVAL_MS);
  }, [selected, isUnwinding]);

  useEffect(() => clearPendingTimer, []);

  const handleSelect = (row: number, col: number) => {
    if (isUnwinding) return;
    const key = toCellKey(row, col);

    setSelected((prev) => {
      if (prev.has(key)) return prev;
      const next = new Set(prev);
      next.add(key);
      return next;
    });
  };

  const handleReset = () => {
    clearPendingTimer();
    setIsUnwinding(false);
    setSelected(new Set());
  };

  const orderList = Array.from(selected);

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-center gap-4 font-mono text-xs text-zinc-400">
        <span>
          Selected:{" "}
          <strong className="text-zinc-100">
            {selected.size} / {TOTAL_ACTIVE_CELLS}
          </strong>
        </span>
        <span>·</span>
        <span>
          {isUnwinding ? "Unwinding in FIFO order..." : "Click cells to fill"}
        </span>
        <button
          type="button"
          onClick={handleReset}
          className="rounded-md border border-zinc-700 bg-zinc-900 px-2.5 py-1 text-zinc-200 transition hover:bg-zinc-800"
        >
          Reset
        </button>
      </div>

      <div className="flex flex-col gap-2 rounded-xl border border-zinc-800 bg-zinc-900/70 p-6">
        {SHAPE_MATRIX.map((row, rowIndex) => (
          <div key={rowIndex} className="flex gap-2">
            {row.map((cell, colIndex) => {
              const key = toCellKey(rowIndex, colIndex);
              if (cell === 0) {
                return (
                  <div key={key} aria-hidden="true" className="h-12 w-12" />
                );
              }

              const active = selected.has(key);
              const selectionOrder = active ? orderList.indexOf(key) + 1 : null;

              return (
                <button
                  key={key}
                  type="button"
                  disabled={isUnwinding}
                  aria-pressed={active}
                  aria-label={`Row ${rowIndex + 1}, Column ${colIndex + 1}`}
                  onClick={() => handleSelect(rowIndex, colIndex)}
                  className={`flex h-12 w-12 items-center justify-center rounded-lg border font-mono text-xs font-medium transition-all ${
                    active
                      ? "border-emerald-400 bg-emerald-500 text-zinc-950 shadow-sm"
                      : "border-zinc-700 bg-zinc-950 text-zinc-500 hover:border-zinc-500"
                  } ${isUnwinding ? "cursor-not-allowed" : "cursor-pointer"}`}
                >
                  {selectionOrder}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

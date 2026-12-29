import { useState, type MouseEvent } from "react";

interface Point {
  id: number;
  x: number;
  y: number;
}

export function UndoRedoCanvas() {
  const [points, setPoints] = useState<Point[]>([]);
  const [redoStack, setRedoStack] = useState<Point[]>([]);
  const [nextId, setNextId] = useState(1);

  const handleCanvasClick = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.round(event.clientX - rect.left);
    const y = Math.round(event.clientY - rect.top);

    setPoints((prev) => [...prev, { id: nextId, x, y }]);
    setNextId((id) => id + 1);
    setRedoStack([]);
  };

  const handleUndo = () => {
    if (points.length === 0) return;
    const removed = points[points.length - 1];
    setPoints((prev) => prev.slice(0, -1));
    setRedoStack((prev) => [removed, ...prev]);
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const [restored, ...rest] = redoStack;
    setPoints((prev) => [...prev, restored]);
    setRedoStack(rest);
  };

  const handleClear = () => {
    setPoints([]);
    setRedoStack([]);
  };

  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleUndo}
            disabled={points.length === 0}
            className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-100 transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Undo
          </button>
          <button
            type="button"
            onClick={handleRedo}
            disabled={redoStack.length === 0}
            className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-100 transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Redo
          </button>
          <button
            type="button"
            onClick={handleClear}
            disabled={points.length === 0 && redoStack.length === 0}
            className="rounded-lg border border-zinc-800 px-3 py-1.5 text-xs text-zinc-400 transition hover:text-zinc-100 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Clear
          </button>
        </div>

        <span className="font-mono text-xs text-zinc-400">
          Points: <strong className="text-zinc-100">{points.length}</strong> ·
          Redo stack:{" "}
          <strong className="text-zinc-100">{redoStack.length}</strong>
        </span>
      </div>

      <div
        role="button"
        tabIndex={0}
        aria-label="Interactive canvas. Click anywhere to plot a point."
        onClick={handleCanvasClick}
        onKeyDown={(e) => {
          if (e.key === "z" && (e.metaKey || e.ctrlKey)) {
            e.preventDefault();
            if (e.shiftKey) handleRedo();
            else handleUndo();
          }
        }}
        className="relative h-80 w-full cursor-crosshair overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950"
      >
        {points.length === 0 && (
          <p className="pointer-events-none flex h-full items-center justify-center font-mono text-xs text-zinc-500">
            Click anywhere inside this canvas to drop points
          </p>
        )}
        {points.map((point) => (
          <span
            key={point.id}
            style={{ left: point.x, top: point.y }}
            className="pointer-events-none absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-400 ring-4 ring-emerald-400/20"
          />
        ))}
      </div>
    </div>
  );
}

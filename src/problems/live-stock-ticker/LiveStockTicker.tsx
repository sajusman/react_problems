import { useState } from "react";
import { StockRow } from "./StockRow";
import { useStocksStore } from "./stocksStore";
import { useMockSocket } from "./useMockSocket";

export function LiveStockTicker() {
  const [paused, setPaused] = useState(false);
  useMockSocket(paused);

  // Subscribes only to the list of symbol keys so price ticks never re-render
  // the parent list container.
  const order = useStocksStore((s) => s.order);
  const isLoading = useStocksStore((s) => s.isLoading);
  const error = useStocksStore((s) => s.error);

  return (
    <div className="flex w-full max-w-2xl flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="font-mono text-xs text-zinc-400">
          Per-row Zustand selectors isolate re-renders to ticked symbols only.
        </p>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:bg-zinc-800"
        >
          {paused ? "Resume feed" : "Pause feed"}
        </button>
      </div>

      {isLoading && order.length === 0 ? (
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 text-center font-mono text-xs text-zinc-400">
          Loading quotes...
        </div>
      ) : error ? (
        <div className="rounded-xl border border-rose-900/60 bg-rose-950/30 p-4 text-xs text-rose-300">
          {error}
        </div>
      ) : (
        <div className="flex max-h-[460px] flex-col gap-1.5 overflow-y-auto pr-1">
          {order.map((symbol) => (
            <StockRow key={symbol} symbol={symbol} />
          ))}
        </div>
      )}
    </div>
  );
}

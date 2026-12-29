import { memo, useRef } from "react";
import { useStocksStore } from "./stocksStore";

function StockRowInner({ symbol }: { symbol: string }) {
  const stock = useStocksStore((s) => s.bySymbol[symbol]);
  const renderCount = useRef(0);
  renderCount.current += 1;

  if (!stock) return null;

  const isPositive = stock.change >= 0;

  return (
    <div className="flex items-center justify-between gap-4 rounded-lg border border-zinc-800 bg-zinc-900/70 px-4 py-2.5">
      <div className="flex items-baseline gap-2">
        <span className="font-mono text-xs font-semibold text-zinc-100">
          {stock.symbol}
        </span>
        <span className="text-xs text-zinc-400">{stock.name}</span>
      </div>

      <div className="flex items-center gap-4 font-mono text-xs tabular-nums">
        <span className="text-zinc-100">${stock.price.toFixed(2)}</span>
        <span
          className={
            isPositive
              ? "w-16 text-right text-emerald-400"
              : "w-16 text-right text-rose-400"
          }
        >
          {isPositive ? "+" : ""}
          {stock.change.toFixed(2)}%
        </span>
        <span
          title="Row render count"
          className="w-16 text-right text-[11px] text-zinc-500"
        >
          {renderCount.current}x
        </span>
      </div>
    </div>
  );
}

export const StockRow = memo(StockRowInner);

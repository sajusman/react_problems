import { useEffect } from "react";
import type { StockQuote } from "./stocks.types";
import { useStocksStore } from "./stocksStore";

const TICK_INTERVAL_MS = 300;

function pickRandomSymbols(symbols: string[], count: number): string[] {
  const picks = new Set<string>();
  const target = Math.min(count, symbols.length);
  while (picks.size < target) {
    picks.add(symbols[Math.floor(Math.random() * symbols.length)]);
  }
  return [...picks];
}

function nextTick(prev: StockQuote): StockQuote {
  const delta = (Math.random() - 0.5) * 2;
  const nextPrice = Math.max(0.01, +(prev.price + delta).toFixed(2));
  const changeDelta = (delta / prev.price) * 100;
  const nextChange = +(prev.change + changeDelta).toFixed(2);
  return { ...prev, price: nextPrice, change: nextChange };
}

export function useMockSocket(paused: boolean) {
  useEffect(() => {
    let cancelled = false;
    let interval: number | null = null;

    const { hydrate, applyTick, setLoading, setError } =
      useStocksStore.getState();

    const startTicks = () => {
      if (paused) return;
      interval = window.setInterval(() => {
        const { order, bySymbol } = useStocksStore.getState();
        if (order.length === 0) return;

        // 5 or 6 random symbols per tick to simulate a bursty feed.
        const count = 5 + Math.floor(Math.random() * 2);
        for (const symbol of pickRandomSymbols(order, count)) {
          applyTick(nextTick(bySymbol[symbol]));
        }
      }, TICK_INTERVAL_MS);
    };

    if (useStocksStore.getState().order.length > 0) {
      startTicks();
    } else {
      setLoading(true);
      setError(null);

      fetch(new URL("../../assets/stocks.json", import.meta.url))
        .then((res) => {
          if (!res.ok) throw new Error("Failed to fetch stocks");
          return res.json() as Promise<StockQuote[]>;
        })
        .then((data) => {
          if (cancelled) return;
          hydrate(data);
          setLoading(false);
          startTicks();
        })
        .catch((err: Error) => {
          if (cancelled) return;
          setError(err.message);
          setLoading(false);
        });
    }

    return () => {
      cancelled = true;
      if (interval !== null) window.clearInterval(interval);
    };
  }, [paused]);
}

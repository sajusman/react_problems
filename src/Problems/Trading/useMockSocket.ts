import { useEffect } from "react";
import { TStock } from "./stocks.type";
import { useStocksStore } from "./stocksStore";

const TICK_INTERVAL_MS = 300;

const pickRandomSymbols = (symbols: string[], count: number): string[] => {
  const picks = new Set<string>();
  const target = Math.min(count, symbols.length);
  while (picks.size < target) {
    picks.add(symbols[Math.floor(Math.random() * symbols.length)]);
  }
  return [...picks];
};

const nextTick = (prev: TStock): TStock => {
  // Random walk: small price delta, change drifts in the same direction.
  const delta = (Math.random() - 0.5) * 2;
  const nextPrice = Math.max(0.01, +(prev.price + delta).toFixed(2));
  const changeDelta = (delta / prev.price) * 100;
  const nextChange = +(prev.change + changeDelta).toFixed(2);
  return { ...prev, price: nextPrice, change: nextChange };
};

export const useMockSocket = () => {
  useEffect(() => {
    let cancelled = false;
    let interval: ReturnType<typeof setInterval> | null = null;

    const { hydrate, applyTick, setLoading, setError } =
      useStocksStore.getState();

    setLoading(true);
    setError(null);

    fetch(new URL("../../assets/stocks.json", import.meta.url))
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch stocks");
        return res.json() as Promise<TStock[]>;
      })
      .then((data) => {
        if (cancelled) return;
        hydrate(data);
        setLoading(false);

        interval = setInterval(() => {
          const { order, bySymbol } = useStocksStore.getState();
          if (order.length === 0) return;

          // 5 or 6 random symbols per tick — simulates a burst from a socket.
          const count = 5 + Math.floor(Math.random() * 2);
          for (const symbol of pickRandomSymbols(order, count)) {
            applyTick(nextTick(bySymbol[symbol]));
          }
        }, TICK_INTERVAL_MS);
      })
      .catch((err: Error) => {
        if (cancelled) return;
        setError(err.message);
        setLoading(false);
      });

    return () => {
      cancelled = true;
      if (interval) clearInterval(interval);
    };
  }, []);
};

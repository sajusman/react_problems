import { create } from "zustand";
import type { StockQuote } from "./stocks.types";

interface StocksState {
  bySymbol: Record<string, StockQuote>;
  order: string[];
  isLoading: boolean;
  error: string | null;

  hydrate: (stocks: StockQuote[]) => void;
  applyTick: (stock: StockQuote) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useStocksStore = create<StocksState>((set) => ({
  bySymbol: {},
  order: [],
  isLoading: false,
  error: null,

  hydrate: (stocks) =>
    set(() => ({
      bySymbol: Object.fromEntries(stocks.map((s) => [s.symbol, s])),
      order: stocks.map((s) => s.symbol),
    })),

  // Replace only the ticked symbol so unchanged rows preserve reference
  // equality and per-row selectors bail out of re-rendering.
  applyTick: (stock) =>
    set((state) => ({
      bySymbol: { ...state.bySymbol, [stock.symbol]: stock },
    })),

  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
}));

import { create } from "zustand";
import { TStock } from "./stocks.type";

type StocksState = {
  bySymbol: Record<string, TStock>;
  order: string[];
  isLoading: boolean;
  error: string | null;

  hydrate: (stocks: TStock[]) => void;
  applyTick: (stock: TStock) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
};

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

  // Replace the entry by symbol so unchanged rows keep their reference
  // and per-row selectors bail out of re-rendering.
  applyTick: (stock) =>
    set((state) => ({
      bySymbol: { ...state.bySymbol, [stock.symbol]: stock },
    })),

  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
}));

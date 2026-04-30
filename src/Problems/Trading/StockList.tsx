import { Stock } from "./Stock";
import { useStocksStore } from "./stocksStore";
import { useMockSocket } from "./useMockSocket";

export const StockList = () => {
  useMockSocket();

  // Each selector returns a primitive/array reference; the parent only
  // re-renders when the *set* of symbols changes, not on price ticks.
  const order = useStocksStore((s) => s.order);
  const isLoading = useStocksStore((s) => s.isLoading);
  const error = useStocksStore((s) => s.error);

  if (isLoading && order.length === 0) {
    return <div>Loading...</div>;
  }
  if (error) {
    return <div>Please try again later</div>;
  }
  return (
    <div className="flex flex-col gap-2 w-full">
      {order.map((symbol) => (
        <Stock key={symbol} symbol={symbol} />
      ))}
    </div>
  );
};

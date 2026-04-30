import { StockList } from "./StockList";

export const TradingScreen = () => {
  return (
    <div className="flex flex-col items-start w-full px-4">
      <h4>Stocks Live</h4>
      <StockList />
    </div>
  );
};

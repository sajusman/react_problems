import { memo } from "react";
import { useStocksStore } from "./stocksStore";

type Props = { symbol: string };

const StockRow = ({ symbol }: Props) => {
  const stock = useStocksStore((s) => s.bySymbol[symbol]);

  if (!stock) return null;

  console.log("-- StockRow rendered: ", stock.name);

  const isPositive = stock.change >= 0;

  return (
    <div className="flex gap-2 p-2 border rounded border-gray-50 items-center">
      <h5>
        {stock.name} ({stock.symbol})
      </h5>
      <div className="flex flex-row gap-2 ml-auto">
        <p>Price: ${stock.price.toFixed(2)}</p>
        <p className={isPositive ? "text-green-600" : "text-red-600"}>
          Change: {isPositive ? "+" : ""}
          {stock.change.toFixed(2)}%
        </p>
      </div>
    </div>
  );
};

export const Stock = memo(StockRow);

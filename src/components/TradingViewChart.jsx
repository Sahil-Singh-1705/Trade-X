import React, { Suspense } from "react";
import { AdvancedRealTimeChart } from "react-ts-tradingview-widgets";

const TradingViewChart = React.memo(({ 
  symbol = "BINANCE:BTCUSDT", 
  interval = "D", 
  theme = "dark",
  height = "610px"
}) => (
  <div
    className="w-full rounded-2xl border border-gray-700 overflow-hidden shadow-md"
    style={{ height }}
  >
    <Suspense
      fallback={
        <div className="flex items-center justify-center h-full text-gray-400">
          Loading chart...
        </div>
      }
    >
      <AdvancedRealTimeChart
        widgetProps={{
          symbol,
          theme,
          interval,
          autosize: true,
          hide_side_toolbar: false,
          allow_symbol_change: true,
        }}
      />
    </Suspense>
  </div>
));

export default TradingViewChart;

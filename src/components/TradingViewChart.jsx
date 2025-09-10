import React from "react";
import { AdvancedRealTimeChart } from "react-ts-tradingview-widgets";

const TradingViewChart = ({ symbol = "BINANCE:BTCUSDT" }) => (
  <div className="w-full h-[400px] md:h-[600px] rounded-xl border border-gray-700 overflow-hidden shadow">
    <AdvancedRealTimeChart
      widgetProps={{
        symbol,
        theme: "dark",       
        interval: "D",       
        autosize: true,
        hide_side_toolbar: false, 
        allow_symbol_change: true 
      }}
    />
  </div>
);

export default TradingViewChart;

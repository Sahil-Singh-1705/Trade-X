import React, { useState } from "react";
import TradingViewChart from "../components/TradingViewChart";
import { TrendingUp, DollarSign, BarChart3 } from "lucide-react";

const Market = () => {
  const [activeSymbol, setActiveSymbol] = useState("BINANCE:BTCUSDT");

  const assets = [
    { symbol: "BINANCE:BTCUSDT", name: "Bitcoin (BTC)", price: 45200, change: "+2.3%", volume: "34B" },
    { symbol: "BINANCE:ETHUSDT", name: "Ethereum (ETH)", price: 3150, change: "-1.1%", volume: "20B" },
    { symbol: "BINANCE:SOLUSDT", name: "Solana (SOL)", price: 175, change: "+5.6%", volume: "5B" },
  ];

  return (
    <div className="space-y-10">
      <h1 className="text-4xl font-extrabold text-gray-100">Market Overview</h1>

      <div className="grid md:grid-cols-3 gap-6">
        {assets.map((asset) => (
          <div
            key={asset.symbol}
            onClick={() => setActiveSymbol(asset.symbol)}
            className={`cursor-pointer p-6 rounded-xl shadow-lg transition transform hover:scale-105 ${
              activeSymbol === asset.symbol
                ? "bg-gradient-to-r from-[#00C853] to-[#009624] text-white"
                : "bg-[#2B2F3A] text-gray-100"
            }`}
          >
            <h2 className="text-lg font-semibold">{asset.name}</h2>
            <p className="text-2xl font-bold flex items-center gap-2">
              <DollarSign className="w-5 h-5" />
              {asset.price.toLocaleString()}
            </p>
            <p
              className={`font-semibold ${
                asset.change.startsWith("-") ? "text-red-500" : "text-green-400"
              }`}
            >
              {asset.change}
            </p>
            <p className="text-sm text-yellow-400 flex items-center gap-2">
              <BarChart3 className="w-4 h-4" /> Volume: {asset.volume}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-xl shadow-lg overflow-hidden border border-gray-700">
        <TradingViewChart symbol={activeSymbol} />
      </div>

      <div className="flex gap-6">
        <button className="flex-1 bg-gradient-to-r from-[#00C853] to-[#009624] text-white font-semibold py-3 rounded-lg shadow hover:from-[#00e676] hover:to-[#00c853] transition cursor-pointer active:scale-90">
          Buy
        </button>
        <button className="flex-1 bg-gradient-to-r from-[#FF3B30] to-[#D32F2F] text-white font-semibold py-3 rounded-lg shadow hover:from-[#ff5252] hover:to-[#ff1744] transition cursor-pointer active:scale-90">
          Sell
        </button>
      </div>

      <div className="bg-[#2B2F3A] shadow rounded-xl p-6 space-y-4">
        <h2 className="text-2xl font-bold flex items-center gap-2 text-gray-200">
          <TrendingUp className="w-6 h-6 text-[#00C853]" />
          Market News & Updates
        </h2>
        <ul className="space-y-2 text-gray-100">
          <li>📢 Bitcoin reaches a new monthly high with increased trading activity.</li>
          <li>📢 Ethereum staking continues to grow as institutions show interest.</li>
          <li>📢 Solana surges after major ecosystem development announcements.</li>
        </ul>
      </div>
    </div>
  );
};

export default Market;

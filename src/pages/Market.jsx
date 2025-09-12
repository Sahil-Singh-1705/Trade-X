import React, { useState } from "react";
import TradingViewChart from "../components/TradingViewChart";
import { TrendingUp, DollarSign, BarChart3, ArrowUp, ArrowDown, Newspaper } from "lucide-react";

const Market = () => {
  const [activeSymbol, setActiveSymbol] = useState("BINANCE:BTCUSDT");

  const assets = [
    { symbol: "BINANCE:BTCUSDT", name: "Bitcoin (BTC)", price: 45200, change: "+2.3%", volume: "34B" },
    { symbol: "BINANCE:ETHUSDT", name: "Ethereum (ETH)", price: 3150, change: "-1.1%", volume: "20B" },
    { symbol: "BINANCE:SOLUSDT", name: "Solana (SOL)", price: 175, change: "+5.6%", volume: "5B" },
  ];

  const news = [
    { title: "Bitcoin hits new monthly high", time: "2h ago" },
    { title: "Ethereum staking surges with institutional adoption", time: "5h ago" },
    { title: "Solana ecosystem sees record developer activity", time: "8h ago" },
  ];

  return (
    <div className="space-y-10">
      <h1 className="text-5xl font-extrabold text-gray-100 text-center mt-10">
        Market <span className="text-[#00C853]">Overview</span>
      </h1>

      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {assets.map((asset) => {
          const isActive = activeSymbol === asset.symbol;
          const isNegative = asset.change.startsWith("-");
          return (
            <div
              key={asset.symbol}
              onClick={() => setActiveSymbol(asset.symbol)}
              className={`cursor-pointer p-6 rounded-2xl shadow-md border transition 
              ${
                isActive
                  ? "bg-green-700 text-white border-none"
                  : "bg-[#2B2F3A] text-gray-100 border border-gray-700 hover:border-gray-500 hover:shadow-lg"
              }`}
            >
              <h2 className="text-lg font-bold">{asset.name}</h2>

              <p className="text-3xl font-extrabold flex items-center gap-2 mt-2">
                <DollarSign className="w-5 h-5" />
                {asset.price.toLocaleString()}
              </p>

              <p
                className={`mt-1 inline-flex items-center gap-1 text-sm font-semibold px-2 py-1 rounded-full ${
                  isNegative ? "bg-red-500/20 text-red-400" : "bg-green-500/20 text-green-400"
                }`}
              >
                {isNegative ? <ArrowDown className="w-4 h-4" /> : <ArrowUp className="w-4 h-4" />}
                {asset.change}
              </p>

              <p className="text-sm text-yellow-400 flex items-center gap-2 mt-3">
                <BarChart3 className="w-4 h-4" /> Volume: {asset.volume}
              </p>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl shadow-lg overflow-hidden border border-gray-700">
        <TradingViewChart symbol={activeSymbol} />
      </div>

      <div className="flex gap-2">
        <button className="flex-1 bg-gradient-to-r from-[#00C853] to-[#009624] text-white font-semibold py-3 rounded-xl shadow-md active:scale-90 transition cursor-pointer">
          Buy
        </button>
        <button className="flex-1 bg-gradient-to-r from-[#FF3B30] to-[#D32F2F] text-white font-semibold py-3 rounded-xl shadow-md active:scale-90 transition cursor-pointer">
          Sell
        </button>
      </div>

      <div className="bg-[#2B2F3A] shadow-md rounded-2xl p-6 space-y-4 border border-gray-700 mb-10">
        <h2 className="text-2xl font-bold flex items-center gap-2 text-gray-100">
          <Newspaper className="w-6 h-6 text-[#00C853]" />
          Market News <span className="text-[#00C853]">& Updates :</span>
        </h2>

        <ul className="space-y-3">
          {news.map((item, index) => (
            <li
              key={index}
              className="flex justify-between items-center p-3 rounded-xl bg-[#1E1F26] hover:bg-[#25262d] transition"
            >
              <span className="text-gray-200">{item.title}</span>
              <span className="text-xs text-gray-400">{item.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Market;

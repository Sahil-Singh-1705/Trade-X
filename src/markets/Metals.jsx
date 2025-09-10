import React from "react";
import { BarChart3, ShieldCheck, Zap, TrendingUp } from "lucide-react";

const Metals = () => {
  return (
    <section className="bg-[#0a0a0a] min-h-screen py-20 px-6">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Metals <span className="text-[#00C853]">Trading</span>
        </h1>
        <p className="text-gray-400 max-w-3xl mx-auto text-lg">
          Trade-X provides secure and professional trading in gold, silver,
          platinum, and other precious metals. Access real-time market data,
          advanced charting tools, and fast execution to maximize your trading
          opportunities.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <div className="bg-[#111111] p-6 rounded-2xl border border-gray-800 hover:border-[#00C853] transition">
          <BarChart3 className="w-8 h-8 text-[#00C853] mb-3" />
          <h3 className="text-white text-xl font-semibold mb-2">
            Live Market Charts
          </h3>
          <p className="text-gray-400 text-sm">
            Track gold, silver, and other metals with precise real-time charts.
          </p>
        </div>

        <div className="bg-[#111111] p-6 rounded-2xl border border-gray-800 hover:border-[#00C853] transition">
          <ShieldCheck className="w-8 h-8 text-[#00C853] mb-3" />
          <h3 className="text-white text-xl font-semibold mb-2">
            Safe Trading
          </h3>
          <p className="text-gray-400 text-sm">
            Secure metal trades with encrypted transactions and reliable
            execution.
          </p>
        </div>

        <div className="bg-[#111111] p-6 rounded-2xl border border-gray-800 hover:border-[#00C853] transition">
          <Zap className="w-8 h-8 text-[#00C853] mb-3" />
          <h3 className="text-white text-xl font-semibold mb-2">
            Fast Execution
          </h3>
          <p className="text-gray-400 text-sm">
            Enter and exit positions quickly with our high-performance trading
            engine.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto mt-16 text-center">
        <h2 className="text-3xl text-white font-bold mb-4">
          Why Trade Metals with Trade-X?
        </h2>
        <p className="text-gray-400 text-lg leading-relaxed">
          Access major metals like{" "}
          <span className="text-white font-semibold">
            Gold, Silver, Platinum
          </span>{" "}
          and diversify your trading portfolio. Use our advanced analysis tools,
          portfolio tracking, and secure platform to trade with confidence.
          Trade-X ensures a professional trading experience for both beginners
          and experts in metal markets.
        </p>
      </div>

      <div className="max-w-4xl mx-auto mt-16 grid md:grid-cols-3 gap-6 text-center">
        <div className="bg-[#111111] p-6 rounded-xl border border-gray-800 hover:border-[#00C853] transition">
          <TrendingUp className="w-10 h-10 text-[#00C853] mx-auto mb-3" />
          <h4 className="text-white font-semibold mb-2">Price Trends</h4>
          <p className="text-gray-400 text-sm">
            Track historical and current trends in metals markets.
          </p>
        </div>
        <div className="bg-[#111111] p-6 rounded-xl border border-gray-800 hover:border-[#00C853] transition">
          <ShieldCheck className="w-10 h-10 text-[#00C853] mx-auto mb-3" />
          <h4 className="text-white font-semibold mb-2">Secure Transactions</h4>
          <p className="text-gray-400 text-sm">
            Trade with confidence using our safe and reliable platform.
          </p>
        </div>
        <div className="bg-[#111111] p-6 rounded-xl border border-gray-800 hover:border-[#00C853] transition">
          <Zap className="w-10 h-10 text-[#00C853] mx-auto mb-3" />
          <h4 className="text-white font-semibold mb-2">Fast Execution</h4>
          <p className="text-gray-400 text-sm">
            Enjoy lightning-fast order execution for metals trading.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Metals;

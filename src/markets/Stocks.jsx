import React from "react";
import { BarChart3, ShieldCheck, Zap, TrendingUp } from "lucide-react";

const Stocks = () => {
  return (
    <section className="bg-[#0a0a0a] min-h-screen py-20 px-6">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Stocks <span className="text-[#00C853]">Trading</span>
        </h1>
        <p className="text-gray-400 max-w-3xl mx-auto text-lg leading-relaxed">
          Trade-X provides access to global stock markets, including NASDAQ,
          NYSE, and FTSE. Our platform delivers real-time data, advanced
          charting tools, and fast execution to help you make informed decisions
          and grow your portfolio.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <div className="bg-[#111111] p-6 rounded-2xl border border-gray-800 hover:border-[#00C853] transition">
          <BarChart3 className="w-8 h-8 text-[#00C853] mb-3" />
          <h3 className="text-white text-xl font-semibold mb-2">
            Real-Time Market Charts
          </h3>
          <p className="text-gray-400 text-sm">
            Analyze stock prices with professional-grade, real-time charts.
          </p>
        </div>

        <div className="bg-[#111111] p-6 rounded-2xl border border-gray-800 hover:border-[#00C853] transition">
          <ShieldCheck className="w-8 h-8 text-[#00C853] mb-3" />
          <h3 className="text-white text-xl font-semibold mb-2">
            Secure Trading
          </h3>
          <p className="text-gray-400 text-sm">
            Trade with confidence using secure transactions and reliable
            execution.
          </p>
        </div>

        <div className="bg-[#111111] p-6 rounded-2xl border border-gray-800 hover:border-[#00C853] transition">
          <Zap className="w-8 h-8 text-[#00C853] mb-3" />
          <h3 className="text-white text-xl font-semibold mb-2">
            Fast Execution
          </h3>
          <p className="text-gray-400 text-sm">
            Execute stock trades instantly with our optimized trading engine.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto mt-16 text-center">
        <h2 className="text-3xl text-white font-bold mb-4">
          Why Trade Stocks with Trade-X?
        </h2>
        <p className="text-gray-400 text-lg leading-relaxed">
          Access a wide range of global stocks, including tech, energy, finance,
          and healthcare sectors. Use{" "}
          <span className="text-white font-semibold">Trade-X</span>’s advanced
          portfolio tools, market insights, and secure platform to grow your
          investments strategically. Trade stocks with confidence using fast
          execution, detailed analytics, and reliable support designed for both
          beginners and professional traders.
        </p>
      </div>

      <div className="max-w-4xl mx-auto mt-16 grid md:grid-cols-3 gap-6 text-center">
        <div className="bg-[#111111] p-6 rounded-xl border border-gray-800 hover:border-[#00C853] transition">
          <TrendingUp className="w-10 h-10 text-[#00C853] mx-auto mb-3" />
          <h4 className="text-white font-semibold mb-2">Market Insights</h4>
          <p className="text-gray-400 text-sm">
            Stay informed with stock trends, historical data, and news updates.
          </p>
        </div>
        <div className="bg-[#111111] p-6 rounded-xl border border-gray-800 hover:border-[#00C853] transition">
          <ShieldCheck className="w-10 h-10 text-[#00C853] mx-auto mb-3" />
          <h4 className="text-white font-semibold mb-2">Safe & Secure</h4>
          <p className="text-gray-400 text-sm">
            Trade safely using encrypted technology and secure execution.
          </p>
        </div>
        <div className="bg-[#111111] p-6 rounded-xl border border-gray-800 hover:border-[#00C853] transition">
          <Zap className="w-10 h-10 text-[#00C853] mx-auto mb-3" />
          <h4 className="text-white font-semibold mb-2">Fast Execution</h4>
          <p className="text-gray-400 text-sm">
            Execute trades instantly to take advantage of market movements.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Stocks;

import React from "react";
import { BarChart3, ShieldCheck, Zap, TrendingUp } from "lucide-react";

const Commodities = () => {
  return (
    <section className="bg-[#0a0a0a] min-h-screen py-20 px-6">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Commodities <span className="text-[#00C853]">Trading</span>
        </h1>
        <p className="text-gray-400 max-w-3xl mx-auto text-lg">
          Trade-X offers a professional platform for commodities like oil,
          natural gas, coffee, and agricultural products. Access market
          insights, advanced charting, and fast execution to make informed
          trading decisions.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <div className="bg-[#111111] p-6 rounded-2xl border border-gray-800 hover:border-[#00C853] transition">
          <BarChart3 className="w-8 h-8 text-[#00C853] mb-3" />
          <h3 className="text-white text-xl font-semibold mb-2">
            Market Analysis
          </h3>
          <p className="text-gray-400 text-sm">
            Get detailed insights and live data for commodities markets.
          </p>
        </div>

        <div className="bg-[#111111] p-6 rounded-2xl border border-gray-800 hover:border-[#00C853] transition">
          <ShieldCheck className="w-8 h-8 text-[#00C853] mb-3" />
          <h3 className="text-white text-xl font-semibold mb-2">
            Safe Trading
          </h3>
          <p className="text-gray-400 text-sm">
            Trade commodities securely with encrypted transactions and reliable
            execution.
          </p>
        </div>

        <div className="bg-[#111111] p-6 rounded-2xl border border-gray-800 hover:border-[#00C853] transition">
          <Zap className="w-8 h-8 text-[#00C853] mb-3" />
          <h3 className="text-white text-xl font-semibold mb-2">
            Fast Execution
          </h3>
          <p className="text-gray-400 text-sm">
            Enter and exit positions instantly in the commodities markets.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto mt-16 text-center">
        <h2 className="text-3xl text-white font-bold mb-4">
          Why Trade Commodities with Trade-X?
        </h2>
        <p className="text-gray-400 text-lg leading-relaxed">
          Gain access to essential commodities like{" "}
          <span className="text-white font-semibold">
            Oil, Natural Gas, Coffee, and Wheat
          </span>
          . Use Trade-X’s advanced trading tools, portfolio management, and
          secure platform to make informed decisions and grow your investments
          safely. Our platform caters to both beginner and professional traders
          in the commodities market.
        </p>
      </div>

      <div className="max-w-4xl mx-auto mt-16 grid md:grid-cols-3 gap-6 text-center">
        <div className="bg-[#111111] p-6 rounded-xl border border-gray-800 hover:border-[#00C853] transition">
          <TrendingUp className="w-10 h-10 text-[#00C853] mx-auto mb-3" />
          <h4 className="text-white font-semibold mb-2">Market Insights</h4>
          <p className="text-gray-400 text-sm">
            Stay updated with live commodity price trends and analytics.
          </p>
        </div>
        <div className="bg-[#111111] p-6 rounded-xl border border-gray-800 hover:border-[#00C853] transition">
          <ShieldCheck className="w-10 h-10 text-[#00C853] mx-auto mb-3" />
          <h4 className="text-white font-semibold mb-2">Secure Transactions</h4>
          <p className="text-gray-400 text-sm">
            Trade safely using encrypted technology and verified execution.
          </p>
        </div>
        <div className="bg-[#111111] p-6 rounded-xl border border-gray-800 hover:border-[#00C853] transition">
          <Zap className="w-10 h-10 text-[#00C853] mx-auto mb-3" />
          <h4 className="text-white font-semibold mb-2">Fast Execution</h4>
          <p className="text-gray-400 text-sm">
            Execute trades instantly to maximize your profit opportunities.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Commodities;

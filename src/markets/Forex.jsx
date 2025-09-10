import React from "react";
import {
  BarChart3,
  ShieldCheck,
  Zap,
  Globe,
  LineChart,
  Users,
} from "lucide-react";

const Forex = () => {
  return (
    <section className="bg-[#0a0a0a] min-h-screen py-20 px-6">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Forex <span className="text-[#00C853]">Trading</span>
        </h1>
        <p className="text-gray-400 max-w-3xl mx-auto text-lg">
          Trade-X provides access to the global Forex market, the largest and
          most liquid market in the world. Benefit from real-time data, advanced
          tools, and secure trading to make smarter trading decisions.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <div className="bg-[#111111] p-6 rounded-2xl border border-gray-800 hover:border-[#00C853] transition">
          <BarChart3 className="w-8 h-8 text-[#00C853] mb-3" />
          <h3 className="text-white text-xl font-semibold mb-2">
            Real-Time Charts
          </h3>
          <p className="text-gray-400 text-sm">
            Analyze currency pairs with professional-grade charts updated in
            real-time.
          </p>
        </div>

        <div className="bg-[#111111] p-6 rounded-2xl border border-gray-800 hover:border-[#00C853] transition">
          <ShieldCheck className="w-8 h-8 text-[#00C853] mb-3" />
          <h3 className="text-white text-xl font-semibold mb-2">
            Secure Trading
          </h3>
          <p className="text-gray-400 text-sm">
            Execute trades with confidence using encrypted transactions and
            robust risk management tools.
          </p>
        </div>

        <div className="bg-[#111111] p-6 rounded-2xl border border-gray-800 hover:border-[#00C853] transition">
          <Zap className="w-8 h-8 text-[#00C853] mb-3" />
          <h3 className="text-white text-xl font-semibold mb-2">
            Lightning-Fast Execution
          </h3>
          <p className="text-gray-400 text-sm">
            Experience low-latency execution, ensuring your trades happen
            instantly in volatile markets.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto mt-16 text-center">
        <h2 className="text-3xl text-white font-bold mb-4">
          Why Trade Forex with Trade-X?
        </h2>
        <p className="text-gray-400 text-lg leading-relaxed">
          Our Forex platform gives you access to major, minor, and exotic
          currency pairs. Use advanced analysis tools, monitor live news, and
          manage your trades from a single secure interface. Whether you’re a
          beginner or professional trader, Trade-X provides all the features you
          need to succeed in Forex trading.
        </p>
      </div>

      <div className="max-w-4xl mx-auto mt-16 grid md:grid-cols-3 gap-6 text-center">
        <div className="bg-[#111111] p-6 rounded-xl border border-gray-800 hover:border-[#00C853] transition">
          <Globe className="w-10 h-10 text-[#00C853] mx-auto mb-3" />
          <h4 className="text-white font-semibold mb-2">
            Global Market Access
          </h4>
          <p className="text-gray-400 text-sm">
            Trade major, minor, and exotic pairs 24/5 with global liquidity.
          </p>
        </div>
        <div className="bg-[#111111] p-6 rounded-xl border border-gray-800 hover:border-[#00C853] transition">
          <LineChart className="w-10 h-10 text-[#00C853] mx-auto mb-3" />
          <h4 className="text-white font-semibold mb-2">Advanced Analytics</h4>
          <p className="text-gray-400 text-sm">
            Leverage indicators, trend tools, and live analysis for smarter
            trading.
          </p>
        </div>
        <div className="bg-[#111111] p-6 rounded-xl border border-gray-800 hover:border-[#00C853] transition">
          <Users className="w-10 h-10 text-[#00C853] mx-auto mb-3" />
          <h4 className="text-white font-semibold mb-2">For Every Trader</h4>
          <p className="text-gray-400 text-sm">
            From beginners to professionals, Trade-X Forex tools empower
            everyone.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Forex;

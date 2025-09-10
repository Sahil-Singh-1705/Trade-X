import React from "react";
import { Bitcoin, ShieldCheck, BarChart3, Zap } from "lucide-react";

const Crypto = () => {
  return (
    <section className="bg-[#0a0a0a] min-h-screen py-20 px-6">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Crypto <span className="text-[#00C853]">Trading</span>
        </h1>
        <p className="text-gray-400 max-w-3xl mx-auto text-lg">
          Trade-X empowers you to trade top cryptocurrencies with real-time
          data, advanced charting, and secure transactions. Stay ahead in the
          fast-paced crypto markets with our user-friendly and professional
          platform.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <div className="bg-[#111111] p-6 rounded-2xl border border-gray-800 hover:border-[#00C853] transition">
          <BarChart3 className="w-8 h-8 text-[#00C853] mb-3" />
          <h3 className="text-white text-xl font-semibold mb-2">
            Real-Time Charts
          </h3>
          <p className="text-gray-400 text-sm">
            Monitor Bitcoin, Ethereum, and altcoins with advanced charting and
            live updates.
          </p>
        </div>

        <div className="bg-[#111111] p-6 rounded-2xl border border-gray-800 hover:border-[#00C853] transition">
          <ShieldCheck className="w-8 h-8 text-[#00C853] mb-3" />
          <h3 className="text-white text-xl font-semibold mb-2">
            Secure Trading
          </h3>
          <p className="text-gray-400 text-sm">
            Execute crypto trades safely with encrypted transactions and
            reliable execution.
          </p>
        </div>

        <div className="bg-[#111111] p-6 rounded-2xl border border-gray-800 hover:border-[#00C853] transition">
          <Zap className="w-8 h-8 text-[#00C853] mb-3" />
          <h3 className="text-white text-xl font-semibold mb-2">
            Lightning-Fast Execution
          </h3>
          <p className="text-gray-400 text-sm">
            Enter and exit trades instantly in the volatile crypto markets.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto mt-16 text-center">
        <h2 className="text-3xl text-white font-bold mb-4">
          Why Trade Crypto with Trade-X?
        </h2>
        <p className="text-gray-400 text-lg leading-relaxed">
          Our platform gives you access to major cryptocurrencies including
          <span className="text-white font-semibold">
            {" "}
            Bitcoin, Ethereum, Ripple, and more
          </span>
          . Track market trends, use advanced technical analysis tools, and
          manage your portfolio securely. Trade-X ensures a seamless trading
          experience for beginners and professional crypto traders alike.
        </p>
      </div>

      <div className="max-w-4xl mx-auto mt-16 grid md:grid-cols-3 gap-6 text-center">
        <div className="bg-[#111111] p-6 rounded-xl border border-gray-800 hover:border-[#00C853] transition">
          <Bitcoin className="w-10 h-10 text-[#00C853] mx-auto mb-3" />
          <h4 className="text-white font-semibold mb-2">Multiple Coins</h4>
          <p className="text-gray-400 text-sm">
            Trade a wide range of cryptocurrencies with deep liquidity and low
            spreads.
          </p>
        </div>
        <div className="bg-[#111111] p-6 rounded-xl border border-gray-800 hover:border-[#00C853] transition">
          <ShieldCheck className="w-10 h-10 text-[#00C853] mx-auto mb-3" />
          <h4 className="text-white font-semibold mb-2">Secure Wallets</h4>
          <p className="text-gray-400 text-sm">
            Keep your funds safe with encrypted wallets and 2FA security.
          </p>
        </div>
        <div className="bg-[#111111] p-6 rounded-xl border border-gray-800 hover:border-[#00C853] transition">
          <Zap className="w-10 h-10 text-[#00C853] mx-auto mb-3" />
          <h4 className="text-white font-semibold mb-2">Fast Transactions</h4>
          <p className="text-gray-400 text-sm">
            Enjoy instant deposits, withdrawals, and trade execution.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Crypto;

import React, { useState } from "react";
import { Calculator } from "lucide-react";

const PipCalculator = () => {
  const [currencyPair, setCurrencyPair] = useState("EUR/USD");
  const [lotSize, setLotSize] = useState(1);
  const [pipValue, setPipValue] = useState(0);

  const calculatePip = () => {
    let pip = currencyPair.includes("JPY") ? 0.01 : 0.0001;
    let value = pip * lotSize * 100000;
    setPipValue(value.toFixed(2));
  };

  return (
    <section className="max-w-4xl mx-auto py-20 px-6">
      <div className="text-center mb-12">
        <div className="flex justify-center items-center gap-3 mb-4">
          <Calculator className="w-10 h-10 text-[#00C853]" />
          <h1 className="text-4xl font-bold text-white">
            Pip <span className="text-[#00C853]">Calculator</span>
          </h1>
        </div>

        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Quickly calculate pip values for different currency pairs and lot
          sizes to manage your risk effectively.
        </p>
      </div>

      <div className="bg-[#111111] p-8 rounded-2xl border border-gray-800 shadow-lg max-w-md mx-auto">
        <div className="space-y-6">
          <div>
            <label className="block text-gray-400 mb-2">Currency Pair</label>
            <select
              className="w-full p-3 rounded-lg bg-[#1a1a1a] border border-gray-700 text-white"
              value={currencyPair}
              onChange={(e) => setCurrencyPair(e.target.value)}
            >
              <option value="EUR/USD">EUR/USD</option>
              <option value="GBP/USD">GBP/USD</option>
              <option value="USD/JPY">USD/JPY</option>
              <option value="AUD/USD">AUD/USD</option>
              <option value="USD/CAD">USD/CAD</option>
            </select>
          </div>

          <div>
            <label className="block text-gray-400 mb-2">Lot Size</label>
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={lotSize}
              onChange={(e) => setLotSize(e.target.value)}
              className="w-full p-3 rounded-lg bg-[#1a1a1a] border border-gray-700 text-white"
            />
          </div>

          <button
            onClick={calculatePip}
            className="w-full bg-[#00C853] text-black py-3 rounded-lg font-semibold hover:bg-[#00a844] transition cursor-pointer active:scale-90"
          >
            Calculate
          </button>

          {pipValue > 0 && (
            <div className="bg-[#1a1a1a] p-4 rounded-lg border border-gray-700 text-white text-center mt-4">
              <p className="text-gray-400 mb-2">
                Pip Value for {currencyPair}:
              </p>
              <p className="text-2xl font-semibold">{pipValue} USD</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default PipCalculator;

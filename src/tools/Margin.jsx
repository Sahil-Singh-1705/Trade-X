import React, { useMemo, useState } from "react";
import { Calculator, RefreshCcw } from "lucide-react";

const lotTypes = [
  { id: "standard", label: "Standard (100,000)", contractSize: 100000 },
  { id: "mini", label: "Mini (10,000)", contractSize: 10000 },
  { id: "micro", label: "Micro (1,000)", contractSize: 1000 },
  { id: "custom", label: "Custom", contractSize: 0 },
];

const Margin = () => {
  const [lotType, setLotType] = useState("standard");
  const [lots, setLots] = useState(1);
  const [customContractSize, setCustomContractSize] = useState(100000);
  const [price, setPrice] = useState("");
  const [leverage, setLeverage] = useState(100);
  const [balance, setBalance] = useState("");
  const [pair, setPair] = useState("EUR/USD");
  const [showDetails, setShowDetails] = useState(true);

  const contractSize = useMemo(() => {
    const lt = lotTypes.find((l) => l.id === lotType);
    if (!lt) return 100000;
    return lt.id === "custom"
      ? Number(customContractSize || 0)
      : lt.contractSize;
  }, [lotType, customContractSize]);

  const marginRequired = useMemo(() => {
    const numericLots = Number(lots) || 0;
    const numericPrice = Number(price) || 0;
    const numericLeverage = Number(leverage) || 1;
    if (
      numericLots <= 0 ||
      numericPrice <= 0 ||
      numericLeverage <= 0 ||
      contractSize <= 0
    ) {
      return 0;
    }
    return (numericLots * contractSize * numericPrice) / numericLeverage;
  }, [lots, price, leverage, contractSize]);

  const marginPercentOfBalance = useMemo(() => {
    const bal = Number(balance) || 0;
    if (bal <= 0) return 0;
    return (marginRequired / bal) * 100;
  }, [marginRequired, balance]);

  const reset = () => {
    setLotType("standard");
    setLots(1);
    setCustomContractSize(100000);
    setPrice("");
    setLeverage(100);
    setBalance("");
    setPair("EUR/USD");
  };

  return (
    <section className="bg-[#0a0a0a] min-h-screen py-16 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-4 mb-10 flex-wrap">
          <div className="bg-[#111111] p-3 rounded-lg">
            <Calculator className="text-[#00C853]" size={36} />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
              Margin <span className="text-[#00C853]">Calculator</span>
            </h1>
            <p className="text-gray-400 mt-1 text-sm sm:text-base">
              Calculate required margin for Forex positions. Adjust lots, price
              and leverage to estimate required capital.
            </p>
          </div>
        </div>

        <div className="bg-[#111111] p-4 sm:p-6 rounded-2xl border border-gray-800 shadow-lg">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-400">Currency Pair</label>
                <input
                  type="text"
                  value={pair}
                  onChange={(e) => setPair(e.target.value.toUpperCase())}
                  className="mt-2 w-full p-3 rounded-lg bg-[#0f0f0f] border border-gray-700 text-white text-sm sm:text-base"
                />
              </div>

              {/* Lot Type */}
              <div>
                <label className="text-sm text-gray-400">Lot Type</label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {lotTypes.map((lt) => (
                    <button
                      key={lt.id}
                      onClick={() => setLotType(lt.id)}
                      className={`px-3 py-2 rounded-lg text-xs sm:text-sm border flex-1 sm:flex-none text-center ${
                        lotType === lt.id
                          ? "bg-[#00C853] text-black border-[#00C853]"
                          : "bg-[#0f0f0f] text-gray-300 border-gray-700 hover:border-[#00C853]"
                      } transition`}
                    >
                      {lt.label}
                    </button>
                  ))}
                </div>
                {lotType === "custom" && (
                  <input
                    type="number"
                    min="1"
                    value={customContractSize}
                    onChange={(e) => setCustomContractSize(e.target.value)}
                    className="mt-3 w-full p-3 rounded-lg bg-[#0f0f0f] border border-gray-700 text-white text-sm sm:text-base"
                    placeholder="Enter contract size"
                  />
                )}
              </div>

              <div>
                <label className="text-sm text-gray-400">Lots</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={lots}
                  onChange={(e) => setLots(e.target.value)}
                  className="mt-2 w-full p-3 rounded-lg bg-[#0f0f0f] border border-gray-700 text-white text-sm sm:text-base"
                />
              </div>

              <div>
                <label className="text-sm text-gray-400">Market / Entry Price</label>
                <input
                  type="number"
                  min="0"
                  step="0.0001"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="mt-2 w-full p-3 rounded-lg bg-[#0f0f0f] border border-gray-700 text-white text-sm sm:text-base"
                  placeholder="e.g. 1.1050"
                />
              </div>

              <div>
                <label className="text-sm text-gray-400">Leverage</label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {[10, 25, 50, 100, 200, 500].map((l) => (
                    <button
                      key={l}
                      onClick={() => setLeverage(l)}
                      className={`px-3 py-2 rounded-lg text-xs sm:text-sm border flex-1 sm:flex-none ${
                        Number(leverage) === l
                          ? "bg-[#00C853] text-black border-[#00C853]"
                          : "bg-[#0f0f0f] text-gray-300 border-gray-700 hover:border-[#00C853]"
                      } transition`}
                    >
                      1:{l}
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  min="1"
                  value={leverage}
                  onChange={(e) => setLeverage(e.target.value)}
                  className="mt-2 w-full p-3 rounded-lg bg-[#0f0f0f] border border-gray-700 text-white text-sm sm:text-base"
                />
              </div>

              <div>
                <label className="text-sm text-gray-400">Account Balance (optional)</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={balance}
                  onChange={(e) => setBalance(e.target.value)}
                  className="mt-2 w-full p-3 rounded-lg bg-[#0f0f0f] border border-gray-700 text-white text-sm sm:text-base"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 mt-3">
                <button className="flex-1 bg-[#00C853] text-black font-semibold py-3 rounded-lg hover:bg-[#00a844] transition text-sm sm:text-base">
                  Calculate
                </button>
                <button
                  onClick={reset}
                  className="sm:w-12 flex items-center justify-center bg-[#0f0f0f] border border-gray-700 rounded-lg hover:border-[#00C853] transition py-3"
                  title="Reset"
                >
                  <RefreshCcw className="w-5 h-5 text-gray-300" />
                </button>
                <button
                  onClick={() => setShowDetails(!showDetails)}
                  className="px-4 py-3 rounded-lg border border-gray-700 text-gray-300 hover:border-[#00C853] transition text-sm sm:text-base"
                >
                  {showDetails ? "Hide info" : "Show info"}
                </button>
              </div>
            </div>

            <div className="bg-[#0f0f0f] p-4 sm:p-6 rounded-xl border border-gray-800">
              <h3 className="text-lg font-semibold text-white mb-3">
                Estimated Margin
              </h3>

              <div className="mb-4">
                <div className="text-sm text-gray-400">Pair</div>
                <div className="text-white font-medium">{pair}</div>
              </div>

              <div className="mb-4">
                <div className="text-sm text-gray-400">Contract Size (per lot)</div>
                <div className="text-white font-medium">
                  {contractSize.toLocaleString()}
                </div>
              </div>

              <div className="mb-4">
                <div className="text-sm text-gray-400">Margin Required</div>
                <div className="text-2xl font-bold text-white">
                  {marginRequired > 0
                    ? marginRequired.toLocaleString(undefined, {
                        maximumFractionDigits: 2,
                      })
                    : "—"}{" "}
                  <span className="text-sm text-gray-400">(account currency)</span>
                </div>
              </div>

              <div className="mb-4">
                <div className="text-sm text-gray-400">Margin % of Balance</div>
                <div className="text-white font-medium">
                  {balance
                    ? `${marginPercentOfBalance.toFixed(2)}%`
                    : "Enter balance to calculate"}
                </div>
              </div>
            </div>
          </div>

          {showDetails && (
            <div className="mt-6 text-xs sm:text-sm text-gray-400 leading-relaxed">
              <strong>How margin is calculated:</strong> Margin = (Lots × ContractSize × Price) ÷ Leverage.
              <br />
              Example: 1 lot (100,000) at 1.1000 with 1:100 → (100,000 × 1.1000) ÷ 100 = 1,100.
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Margin;

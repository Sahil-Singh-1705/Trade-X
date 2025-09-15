import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  LineChart,
  Briefcase,
  Globe,
  Rocket,
  ArrowRight,
  DollarSign,
  TrendingUp,
  Gem,
  ChevronDown,
  Crown,
  Star,
  Check,
} from "lucide-react";

const Home = () => {
  const [openIndex, setOpenIndex] = useState(null);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-market-overview.js";
    script.async = true;
    script.innerHTML = JSON.stringify({
      colorTheme: "dark",
      dateRange: "12M",
      showChart: true,
      locale: "en",
      largeChartUrl: "",
      isTransparent: false,
      width: "100%",
      height: "500",
      tabs: [
        {
          title: "Forex",
          symbols: [
            { s: "FX:EURUSD", d: "EUR/USD" },
            { s: "FX:GBPUSD", d: "GBP/USD" },
            { s: "FX:USDJPY", d: "USD/JPY" },
            { s: "FX:USDCHF", d: "USD/CHF" },
            { s: "FX:AUDUSD", d: "AUD/USD" },
          ],
        },
        {
          title: "Crypto",
          symbols: [
            { s: "BINANCE:BTCUSDT", d: "Bitcoin" },
            { s: "BINANCE:ETHUSDT", d: "Ethereum" },
            { s: "BINANCE:BNBUSDT", d: "BNB" },
            { s: "BINANCE:SOLUSDT", d: "Solana" },
            { s: "BINANCE:XRPUSDT", d: "XRP" },
          ],
        },
        {
          title: "Indices",
          symbols: [
            { s: "FOREXCOM:SPXUSD", d: "S&P 500" },
            { s: "FOREXCOM:NSXUSD", d: "Nasdaq 100" },
            { s: "FOREXCOM:DJI", d: "Dow 30" },
            { s: "INDEX:NKY", d: "Nikkei 225" },
            { s: "INDEX:DAX", d: "DAX" },
          ],
        },
        {
          title: "Commodities",
          symbols: [
            { s: "TVC:GOLD", d: "Gold" },
            { s: "TVC:SILVER", d: "Silver" },
            { s: "TVC:USOIL", d: "Crude Oil" },
            { s: "TVC:NGAS", d: "Natural Gas" },
          ],
        },
      ],
    });

    const container = document.getElementById("tradingview-widget");
    container.appendChild(script);

    return () => {
      container.innerHTML = "";
    };
  }, []);

  return (
    <div className="text-center space-y-16">
      <section className="relative w-full">
        <img
          src="/Images/trade-5.jpg"
          alt="Trading background"
          className="w-full h-[90vh] object-cover"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center space-y-6 text-center px-4 bg-black/50">
          <h1 className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg">
            Trade Smarter with <span className="text-[#00C853]">Trade-X</span>
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Real-time charts, portfolio management, and demo trading — all in
            one platform.
          </p>
          <Link
            to="/market"
            className="bg-gradient-to-r from-[#00C853] to-[#009624] text-white font-bold px-5 py-3 rounded-2xl shadow hover:from-[#00e676] hover:to-[#00c853] transition text-xl flex items-center gap-1 active:scale-90"
          >
            Get Started
            <ArrowRight strokeWidth={2.5} size={25} />
          </Link>
        </div>
      </section>

      <section className="bg-[#0a0a0a] text-gray-200 py-20 -mt-16 px-6 text-center w-full">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
          About <span className="text-[#00C853]">Trade-X</span>
        </h2>

        <p className="text-lg max-w-3xl mx-auto mb-10 text-gray-400">
          At <span className="text-[#00C853] font-semibold">Trade-X</span>,
          we’re on a mission to make trading smarter, simpler, and more
          accessible for everyone. With powerful tools, real-time data, and a
          secure platform, we help traders of all levels make confident
          decisions in the markets.
        </p>

        <Link
          to="/about"
          className="inline-flex items-center gap-1 bg-gradient-to-r from-[#00C853] to-[#009624] text-white font-bold px-5 py-3 rounded-2xl shadow text-xl hover:from-[#00e676] hover:to-[#00c853] transition active:scale-90"
        >
          Know More <ArrowRight size={25} strokeWidth={2.5} />
        </Link>
      </section>

      <section className="max-w-6xl mx-auto mt-16 px-4">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-extrabold text-white">
            What We <span className="text-[#00C853]">Provide</span>
          </h2>
          <p className="text-gray-400 mt-3 max-w-2xl mx-auto">
            Trade-X offers everything you need to trade smarter, track assets,
            and grow your portfolio — all in one place.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          <div className="bg-[#111111] border border-gray-700 p-6 rounded-xl shadow-md hover:border-[#00C853] hover:shadow-green-400/30 transition transform hover:scale-105 space-y-3">
            <LineChart className="w-10 h-10 text-[#00C853] mx-auto" />
            <h3 className="text-xl font-bold text-[#00C853] text-center">
              Real-Time Charts
            </h3>
            <p className="text-gray-400 text-sm text-center">
              View advanced TradingView charts with live data and multiple
              timeframes.
            </p>
          </div>

          <div className="bg-[#111111] border border-gray-700 p-6 rounded-xl shadow-md hover:border-[#00C853] hover:shadow-green-400/30 transition transform hover:scale-105 space-y-3">
            <Briefcase className="w-10 h-10 text-[#00C853] mx-auto" />
            <h3 className="text-xl font-bold text-[#00C853] text-center">
              Portfolio Tracking
            </h3>
            <p className="text-gray-400 text-sm text-center">
              Keep an eye on your assets, track profits, and manage your
              holdings easily.
            </p>
          </div>

          <div className="bg-[#111111] border border-gray-700 p-6 rounded-xl shadow-md hover:border-[#00C853] hover:shadow-green-400/30 transition transform hover:scale-105 space-y-3">
            <Globe className="w-10 h-10 text-[#00C853] mx-auto" />
            <h3 className="text-xl font-bold text-[#00C853] text-center">
              Market Overview
            </h3>
            <p className="text-gray-400 text-sm text-center">
              Stay updated with crypto, stocks, and forex data in one dashboard.
            </p>
          </div>

          <div className="bg-[#111111] border border-gray-700 p-6 rounded-xl shadow-md hover:border-[#00C853] hover:shadow-green-400/30 transition transform hover:scale-105 space-y-3">
            <DollarSign className="w-10 h-10 text-[#00C853] mx-auto" />
            <h3 className="text-xl font-bold text-[#00C853] text-center">
              Secure Wallet
            </h3>
            <p className="text-gray-400 text-sm text-center">
              Manage funds safely with encrypted wallets and instant balance
              updates.
            </p>
          </div>

          <div className="bg-[#111111] border border-gray-700 p-6 rounded-xl shadow-md hover:border-[#00C853] hover:shadow-green-400/30 transition transform hover:scale-105 space-y-3">
            <TrendingUp className="w-10 h-10 text-[#00C853] mx-auto" />
            <h3 className="text-xl font-bold text-[#00C853] text-center">
              Live Market News
            </h3>
            <p className="text-gray-400 text-sm text-center">
              Get the latest updates, price movements, and market trends
              instantly.
            </p>
          </div>

          <div className="bg-[#111111] border border-gray-700 p-6 rounded-xl shadow-md hover:border-[#00C853] hover:shadow-green-400/30 transition transform hover:scale-105 space-y-3">
            <Rocket className="w-10 h-10 text-[#00C853] mx-auto" />
            <h3 className="text-xl font-bold text-[#00C853] text-center">
              Fast Execution
            </h3>
            <p className="text-gray-400 text-sm text-center">
              Place buy/sell orders with lightning speed and minimal delay.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-[#0a0a0a]">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-5xl font-extrabold text-white mb-4">
            Deposits & <span className="text-[#00C853]">Withdrawals</span>
          </h2>
          <p className="text-gray-400 mb-12 max-w-2xl mx-auto">
            Fund your account easily and withdraw securely using multiple
            trusted payment methods.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-15 items-center">
            <img
              src="/Images/visa.webp"
              alt="Visa"
              className="w-30 mx-auto hover:scale-110 transition cursor-pointer"
            />
            <img
              src="/Images/mc.png"
              alt="MasterCard"
              className="w-30 mx-auto hover:scale-110 transition cursor-pointer"
            />
            <img
              src="/Images/PayPal.png"
              alt="PayPal"
              className="w-40 mx-auto hover:scale-110 transition cursor-pointer"
            />
            <img
              src="/Images/Skrill.png"
              alt="Skrill"
              className="w-28 mx-auto hover:scale-110 transition cursor-pointer"
            />
            <img
              src="/Images/neteller.png"
              alt="Neteller"
              className="w-36 mx-auto hover:scale-110 transition cursor-pointer"
            />
            <img
              src="/Images/Venmo-2.png"
              alt="Venmo"
              className="w-35 mx-auto hover:scale-110 transition cursor-pointer"
            />
            <img
              src="/Images/up.png"
              alt="Union pay"
              className="w-28 mx-auto hover:scale-110 transition cursor-pointer"
            />
            <img
              src="/Images/stripe.png"
              alt="Stripe"
              className="w-30 mx-auto hover:scale-110 transition cursor-pointer"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#000000] text-gray-200 px-6 w-full">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-5xl font-extrabold mb-4">
            Live <span className="text-[#00C853]">Market Overview</span>
          </h2>
      
          <p className="text-lg text-gray-400 max-w-3xl mx-auto mb-10">
            Stay updated with the latest price movements across <span className="text-gray-100 font-semibold">Forex, Crypto,
            Indices, and Commodities</span> — all in real time. This dashboard helps you
            track global markets at a glance so you never miss an opportunity.
          </p>
      
          <div
            id="tradingview-widget"
            className="rounded-xl overflow-hidden shadow border border-gray-700"
          ></div>
        </div>
      </section>

      <section className="bg-[#0a0a0a] py-20 px-6">
        <div className="max-w-6xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Choose Your <span className="text-[#00C853]">Account</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Whether you’re just starting or an experienced trader,
            <span className="text-white font-medium"> Trade-X</span> has an
            account type designed to match your needs and goals.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="p-8 bg-[#111111] rounded-2xl border border-gray-800 hover:border-[#00C853] hover:shadow-lg hover:shadow-[#00C853]/10 transition group">
            <Star className="w-10 h-10 text-[#00C853] mx-auto mb-4 group-hover:scale-110 transition" />
            <h3 className="text-2xl font-semibold text-white mb-3">Standard</h3>
            <p className="text-gray-400 text-sm mb-6">
              A great starting point for new traders with access to all
              essential tools and markets.
            </p>
            <ul className="space-y-3 text-sm text-gray-300 mb-6">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#00C853]" /> Access to Forex &
                Crypto
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#00C853]" /> Basic portfolio
                tools
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#00C853]" /> Secure deposits &
                withdrawals
              </li>
            </ul>
            <button className="w-full py-3 bg-[#00C853] text-black font-semibold rounded-lg hover:bg-[#00a844] transition cursor-pointer active:scale-90">
              Get Started
            </button>
          </div>

          <div className="p-8 bg-[#111111] rounded-2xl border border-[#00C853] shadow-lg shadow-[#00C853]/20 scale-105">
            <Crown className="w-10 h-10 text-[#FFD700] mx-auto mb-4" />
            <h3 className="text-2xl font-semibold text-white mb-3">Premium</h3>
            <p className="text-gray-400 text-sm mb-6">
              Perfect for active traders looking for tighter spreads, more
              features, and priority support.
            </p>
            <ul className="space-y-3 text-sm text-gray-300 mb-6">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#00C853]" /> All Standard
                features
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#00C853]" /> Advanced charting
                tools
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#00C853]" /> Lower trading fees
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#00C853]" /> Priority support
              </li>
            </ul>
            <button className="w-full py-3 bg-[#00C853] text-black font-semibold rounded-lg hover:bg-[#00a844] transition cursor-pointer active:scale-90">
              Upgrade Now
            </button>
          </div>

          <div className="p-8 bg-[#111111] rounded-2xl border border-gray-800 hover:border-[#00C853] hover:shadow-lg hover:shadow-[#00C853]/10 transition group">
            <Gem className="w-10 h-10 text-[#00C853] mx-auto mb-4 group-hover:scale-110 transition" />
            <h3 className="text-2xl font-semibold text-white mb-3">Elite</h3>
            <p className="text-gray-400 text-sm mb-6">
              Designed for professional traders and institutions with full
              access to all Trade-X features.
            </p>
            <ul className="space-y-3 text-sm text-gray-300 mb-6">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#00C853]" /> All Premium
                features
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#00C853]" /> Personalized
                account manager
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#00C853]" /> Institutional-grade
                tools
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-[#00C853]" /> Exclusive market
                insights
              </li>
            </ul>
            <button className="w-full py-3 bg-[#00C853] text-black font-semibold rounded-lg hover:bg-[#00a844] transition cursor-pointer active:scale-90">
              Join Elite
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto mt-25 px-4">
        <h2 className="text-5xl font-extrabold text-white text-center mb-4">
          Market <span className="text-[#00C853]">News</span>
        </h2>
        <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
          Stay informed with the latest updates from the crypto and financial
          markets. News, insights, and trends to help you trade smarter every
          day.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-[#111111] border border-gray-700 rounded-xl overflow-hidden hover:border-[#00C853] transition hover:scale-105">
            <img
              src="/Images/bitcoin-5.jpg"
              alt="Bitcoin News"
              className="w-full h-60 object-cover"
            />
            <div className="p-5 space-y-3">
              <h3 className="text-lg font-bold text-white">
                Bitcoin hits new monthly high
              </h3>
              <p className="text-gray-400 text-sm">
                Increased trading activity pushes Bitcoin to fresh highs this
                month.
              </p>
              <button className="text-[#00C853] font-semibold underline underline-offset-3 cursor-pointer hover:scale-105">
                Read More
                <span className="inline-block transform transition-transform group-hover:translate-x-1 underline underline-offset-3 hover:scale-105">
                  →
                </span>
              </button>
            </div>
          </div>

          <div className="bg-[#111111] border border-gray-700 rounded-xl overflow-hidden hover:border-[#00C853] transition hover:scale-105">
            <img
              src="/Images/ethereum-2.webp"
              alt="Ethereum News"
              className="w-full h-60 object-cover"
            />
            <div className="p-5 space-y-3">
              <h3 className="text-lg font-bold text-white">
                Ethereum staking continues to grow
              </h3>
              <p className="text-gray-400 text-sm">
                Institutions are showing strong interest in ETH staking
                opportunities.
              </p>
              <button className="text-[#00C853] font-semibold underline underline-offset-3 cursor-pointer hover:scale-105">
                Read More
                <span className="inline-block transform transition-transform group-hover:translate-x-1 underline underline-offset-3 hover:scale-105">
                  →
                </span>
              </button>
            </div>
          </div>

          <div className="bg-[#111111] border border-gray-700 rounded-xl overflow-hidden hover:border-[#00C853] transition hover:scale-105">
            <img
              src="/Images/solana-10.jpeg"
              alt="Solana News"
              className="w-full h-60 object-cover"
            />
            <div className="p-5 space-y-3">
              <h3 className="text-lg font-bold text-white">
                Solana ecosystem expands
              </h3>
              <p className="text-gray-400 text-sm">
                New projects and developers are driving strong Solana adoption.
              </p>
              <button className="text-[#00C853] font-semibold underline underline-offset-3 cursor-pointer hover:scale-105">
                Read More
                <span className="inline-block transform transition-transform group-hover:translate-x-1 underline underline-offset-3 hover:scale-105">
                  →
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 px-6 bg-black text-white">
        <div className="max-w-4xl mx-auto text-center mb-8">
          <h2 className="text-4xl md:text-5xl font-bold">FAQs</h2>
          <p className="text-gray-400 mt-3">
            Answers to the most common questions about trading with Trade-X.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {[
            {
              question: "What is Trade-X?",
              answer:
                "Trade-X is a modern forex trading platform that provides fast execution, tight spreads, and advanced tools for traders worldwide.",
            },
            {
              question: "How do I deposit and withdraw funds?",
              answer:
                "You can deposit and withdraw funds easily using bank transfers, credit/debit cards, or popular e-wallets. Trade-X ensures quick processing and secure transactions.",
            },
            {
              question: "Is my money safe with Trade-X?",
              answer:
                "Yes. Trade-X uses bank-level security, encrypted transactions, and regulated practices to safeguard your funds and data.",
            },
            {
              question: "Can I trade on mobile?",
              answer:
                "Absolutely! Trade-X offers a fully responsive web platform and mobile app so you can trade anytime, anywhere.",
            },
          ].map((faq, i) => (
            <div key={i}>
              <div
                className={`bg-[#1a1a1a] p-5 cursor-pointer rounded-t-xl border border-[#222] ${
                  openIndex === i ? "" : "rounded-b-xl"
                }`}
                onClick={() => setOpenIndex(i === openIndex ? null : i)}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-white">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    className={`text-[#00C853] transition-transform duration-300 ${
                      openIndex === i ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </div>

              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="bg-[#0f0f0f] text-gray-300 text-sm p-5 border-t border-[#222] rounded-b-xl">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      <section
        className="relative py-30 px-6 text-center w-full mt-10 shadow-lg overflow-hidden border-t border-gray-700"
        style={{
          backgroundImage: "url('/Images/trade-6.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Ready to Start Your Trading Journey?
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
            Our team is here to guide you every step of the way. Get in touch
            with us today.
          </p>

          <Link
            to="/contact"
            className="bg-gradient-to-r from-[#00C853] to-[#009624] text-white font-bold px-5 py-3 rounded-2xl shadow hover:from-[#00e676] hover:to-[#00c853] transition text-xl inline-flex items-center gap-1 active:scale-90"
          >
            Contact Us
            <ArrowRight strokeWidth={2.5} size={22} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;

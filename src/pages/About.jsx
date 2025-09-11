import React from "react";
import {
  Shield,
  Zap,
  BarChart3,
  Headphones,
  Target,
  HeartHandshake,
  ShieldCheck,
  Lightbulb,
  Users,
  TrendingUp,
  Bitcoin,
  LineChart,
  Gem,
  Package,
  ToolCase,
  Building2,
  User,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="text-white">
      <section
        className="relative w-full h-[90vh] flex items-center justify-center text-center"
        style={{
          backgroundImage: "url('/Images/trade-5.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 px-6">
          <h1 className="text-5xl md:text-6xl font-extrabold">
            About <span className="text-[#00C853]">Trade-X</span>
          </h1>
          <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
            Empowering traders worldwide with cutting-edge tools, security, and
            real-time market insights.
          </p>
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What <span className="text-[#00C853]">We Do</span>
          </h2>
          <p className="text-gray-400 max-w-3xl mx-auto text-lg">
            At <span className="text-white font-semibold">Trade-X</span>, we
            simplify global trading by delivering cutting-edge tools, secure
            infrastructure, and expert insights — empowering traders of all
            levels to succeed with confidence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
            <p>
            <span className="text-green-400 text-xl -ml-6 mr-1">→</span> 
             We connect traders to the world’s most liquid markets, giving you
              access to{" "}
              <span className="text-white font-medium">
                Forex, Cryptocurrencies, Commodities, Metals, and Global Stocks
              </span>
              .
            </p>
            <p>
            <span className="text-green-400 text-xl -ml-6 mr-1">→</span> 
            Whether you’re a beginner or a professional, our platform combines
              <span className="text-white font-medium">
                {" "}
                speed, transparency, and advanced tools
              </span>
              to help you trade smarter.
            </p>
            <p>
            <span className="text-green-400 text-xl -ml-6 mr-1">→</span> 
             With powerful{" "}
              <span className="text-white font-medium">
                portfolio management features
              </span>
              and real-time analytics, you can monitor, optimize, and grow your
              investments seamlessly.
            </p>
            <p>
            <span className="text-green-400 text-xl -ml-6 mr-1">→</span> 
             Security and trust are at the core of everything we do — so you
              can focus on trading with confidence.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="bg-[#111111] p-6 rounded-xl border border-gray-800 hover:border-[#00C853] transition">
              <TrendingUp className="w-8 h-8 text-[#00C853] mb-3" />
              <h4 className="text-white font-semibold mb-2">Forex</h4>
              <p className="text-sm text-gray-400">
                Trade major, minor, and exotic currency pairs with precision.
              </p>
            </div>

            <div className="bg-[#111111] p-6 rounded-xl border border-gray-800 hover:border-[#00C853] transition">
              <Bitcoin className="w-8 h-8 text-[#00C853] mb-3" />
              <h4 className="text-white font-semibold mb-2">
                Cryptocurrencies
              </h4>
              <p className="text-sm text-gray-400">
                Access leading digital assets like Bitcoin, Ethereum, Solana,
                and more.
              </p>
            </div>

            <div className="bg-[#111111] p-6 rounded-xl border border-gray-800 hover:border-[#00C853] transition">
              <LineChart className="w-8 h-8 text-[#00C853] mb-3" />
              <h4 className="text-white font-semibold mb-2">Stocks</h4>
              <p className="text-sm text-gray-400">
                Trade global equities and diversify your investment portfolio.
              </p>
            </div>

            <div className="bg-[#111111] p-6 rounded-xl border border-gray-800 hover:border-[#00C853] transition">
              <Gem className="w-8 h-8 text-[#00C853] mb-3" />
              <h4 className="text-white font-semibold mb-2">Metals</h4>
              <p className="text-sm text-gray-400">
                Invest in safe-haven assets like Gold, Silver, and Platinum.
              </p>
            </div>

            <div className="bg-[#111111] p-6 rounded-xl border border-gray-800 hover:border-[#00C853] transition">
              <Package className="w-8 h-8 text-[#00C853] mb-3" />
              <h4 className="text-white font-semibold mb-2">Commodities</h4>
              <p className="text-sm text-gray-400">
                Trade energy, agriculture, and other global commodities markets.
              </p>
            </div>

            <div className="bg-[#111111] p-6 rounded-xl border border-gray-800 hover:border-[#00C853] transition">
              <ToolCase className="w-8 h-8 text-[#00C853] mb-3" />
              <h4 className="text-white font-semibold mb-2">Trading Tools</h4>
              <p className="text-sm text-gray-400">
                Use advanced charting, signals, and risk-management tools to
                make smarter trades.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 bg-[#0a0a0a] text-white">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our Mission <span className="text-[#00C853]">& Values</span>
          </h2>
          <p className="text-gray-400 text-lg">
            At <span className="font-semibold text-white">Trade-X</span>, we
            empower traders with the tools, knowledge, and support they need to
            thrive in global financial markets.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 max-w-6xl mx-auto">
          <div className="bg-[#111111] rounded-2xl shadow-lg p-8 border border-gray-800 hover:border-[#00C853] transition">
            <div className="flex items-center gap-3 mb-5">
              <div className="bg-[#00C853]/20 p-3 rounded-xl">
                <Target className="text-[#00C853]" size={30} />
              </div>
              <h3 className="text-3xl font-semibold">Our Mission :</h3>
            </div>
            <p className="text-gray-300 leading-relaxed text-lg border-l-4 border-[#00C853] pl-4 ml-4 italic">
              Simplifying{" "}
              <span className="text-[#00C853] font-medium">trading</span> and
              making it accessible for everyone — from beginners to
              professionals. We provide a secure platform, advanced tools, and
              dedicated
              <span className="text-[#00C853] font-medium">
                {" "}
                customer support
              </span>{" "}
              to help you succeed in global markets.
            </p>
          </div>

          <div className="bg-[#111111] rounded-2xl shadow-lg p-8 border border-gray-800 hover:border-[#00C853] transition">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-[#00C853]/20 p-3 rounded-xl">
                <HeartHandshake className="text-[#00C853]" size={30} />
              </div>
              <h3 className="text-3xl font-semibold text-white">
                Our Values :
              </h3>
            </div>

            <ul className="space-y-4 text-gray-300 text-lg leading-relaxed pl-3">
              <li className="flex items-center gap-3 hover:text-[#00C853] transition">
                <ShieldCheck className="w-6 h-6 text-[#00C853]" /> Transparency
                in every trade
              </li>
              <li className="flex items-center gap-3 hover:text-[#00C853] transition">
                <Lightbulb className="w-6 h-6 text-[#00C853]" /> Innovation to
                stay ahead
              </li>
              <li className="flex items-center gap-3 hover:text-[#00C853] transition">
                <Users className="w-6 h-6 text-[#00C853]" /> Customer-first
                approach
              </li>
              <li className="flex items-center gap-3 hover:text-[#00C853] transition">
                <HeartHandshake className="w-6 h-6 text-[#00C853]" /> Integrity
                at our core
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto mt-15 px-4 text-center">
        <h2 className="text-5xl font-extrabold text-white mb-4">
          Why <span className="text-[#00C853]">Choose Us</span>
        </h2>
        <p className="text-gray-400 mb-12 max-w-2xl mx-auto">
          At Trade-X, we prioritize security, speed, and transparency. Here’s
          why thousands of traders trust us for smarter trading.
        </p>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          <div className="bg-[#111111] border border-gray-700 p-6 rounded-xl shadow-md hover:border-[#00C853] hover:shadow-green-400/30 transition space-y-3 hover:scale-105">
            <Shield className="w-10 h-10 text-[#00C853] mx-auto" />
            <h3 className="text-lg font-semibold text-[#00C853]">
              Secure Trading
            </h3>
            <p className="text-gray-400 text-sm mt-2">
              Your funds and data are protected with advanced security
              protocols.
            </p>
          </div>

          <div className="bg-[#111111] border border-gray-700 p-6 rounded-xl shadow-md hover:border-[#00C853] hover:shadow-green-400/30 transition space-y-3 hover:scale-105">
            <Zap className="w-10 h-10 text-[#00C853] mx-auto" />
            <h3 className="text-lg font-semibold text-[#00C853]">
              Lightning Fast
            </h3>
            <p className="text-gray-400 text-sm mt-2">
              Trade execution happens in milliseconds with minimal slippage.
            </p>
          </div>

          <div className="bg-[#111111] border border-gray-700 p-6 rounded-xl shadow-md hover:border-[#00C853] hover:shadow-green-400/30 transition space-y-3 hover:scale-105">
            <BarChart3 className="w-10 h-10 text-[#00C853] mx-auto" />
            <h3 className="text-lg font-semibold text-[#00C853]">
              Real-Time Data
            </h3>
            <p className="text-gray-400 text-sm mt-2">
              Access real-time market data and charts to make informed
              decisions.
            </p>
          </div>

          <div className="bg-[#111111] border border-gray-700 p-6 rounded-xl shadow-md hover:border-[#00C853] hover:shadow-green-400/30 transition space-y-3 hover:scale-105">
            <Headphones className="w-10 h-10 text-[#00C853] mx-auto" />
            <h3 className="text-lg font-semibold text-[#00C853]">
              24/7 Support
            </h3>
            <p className="text-gray-400 text-sm mt-2">
              Our expert support team is available round the clock to assist
              you.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#0a0a0a] py-20 px-6 mt-15">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Who <span className="text-[#00C853]">We Serve</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg mb-12">
            Trade-X empowers a diverse community — from individuals just
            starting their trading journey to large institutions requiring
            advanced solutions.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-5 bg-[#1a1a1a] rounded-2xl border border-gray-800 hover:border-[#00C853] hover:shadow-lg hover:shadow-[#00C853]/10 transition group">
              <User className="w-10 h-10 text-[#00C853] mx-auto mb-4 group-hover:scale-110 transition" />
              <h3 className="text-2xl font-semibold text-white mb-3">
                Individual Traders
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                From{" "}
                <span className="text-white font-medium">
                  beginners to professionals
                </span>
                , Trade-X equips traders with the right tools to achieve
                financial independence confidently.
              </p>
            </div>

            <div className="p-5 bg-[#1a1a1a] rounded-2xl border border-gray-800 hover:border-[#00C853] hover:shadow-lg hover:shadow-[#00C853]/10 transition group">
              <TrendingUp className="w-10 h-10 text-[#00C853] mx-auto mb-4 group-hover:scale-110 transition" />
              <h3 className="text-2xl font-semibold text-white mb-3">
                Investors
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Grow and manage your wealth with a{" "}
                <span className="text-white font-medium">
                  secure, transparent, and reliable
                </span>{" "}
                trading environment designed for long-term success.
              </p>
            </div>

            <div className="p-5 bg-[#1a1a1a] rounded-2xl border border-gray-800 hover:border-[#00C853] hover:shadow-lg hover:shadow-[#00C853]/10 transition group">
              <Building2 className="w-10 h-10 text-[#00C853] mx-auto mb-4 group-hover:scale-110 transition" />
              <h3 className="text-2xl font-semibold text-white mb-3">
                Institutions
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Access{" "}
                <span className="text-white font-medium">
                  liquidity, execution speed, and enterprise-grade tools
                </span>{" "}
                with tailored institutional solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        className="relative py-30 px-6 text-center w-full shadow-lg overflow-hidden border-t border-gray-700"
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
            href="/contact"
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

export default About;

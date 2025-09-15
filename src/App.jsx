import { useState, useEffect } from "react";
import { Routes, Route, NavLink, Link, useLocation } from "react-router-dom";
import {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Menu,
  X,
  Mail,
  Phone,
  MoveRight,
} from "lucide-react";
import Home from "./pages/Home";
import About from "./pages/About";
import Market from "./pages/Market";
import Contact from "./pages/Contact";
import Stocks from "./markets/Stocks";
import Forex from "./markets/Forex";
import Metals from "./markets/Metals";
import Crypto from "./markets/Crypto";
import Commodities from "./markets/Commodities";
import PipCalculator from "./tools/Calculator";
import EcoCalendar from "./tools/Calendar";
import Margin from "./tools/Margin";

const App = () => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const location = useLocation();

  const toggleDropdown = (menu) => {
    setOpenDropdown(openDropdown === menu ? null : menu);
  };

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="flex flex-col min-h-screen bg-[#000000] text-gray-300">
      <header className="sticky top-0 z-50 bg-[#000000]/95 border-b border-gray-700 backdrop-blur-md shadow-md">
        <nav className="container mx-auto flex justify-between items-center p-4">
          <div className="text-3xl font-bold flex items-center gap-2">
            <Link to="/" className="flex items-center gap-1">
              <img
                src="/Images/trade-x.jpg"
                alt="Logo"
                className="w-11 h-11 object-cover"
              />
              <span className="text-[#00C853]">
                Trade-<span className="text-white">X</span>
              </span>
            </Link>
          </div>
      
          <div className="hidden md:flex gap-8 relative ml-20">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `relative text-lg transition duration-300 ${
                  isActive
                    ? "text-[#00C853] font-semibold after:block after:h-[2px] after:w-full after:bg-[#00C853] after:mt-1"
                    : "text-gray-200 hover:text-[#00C853]"
                }`
              }
            >
              Home
            </NavLink>
      
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `relative text-lg transition duration-300 ${
                  isActive
                    ? "text-[#00C853] font-semibold after:block after:h-[2px] after:w-full after:bg-[#00C853] after:mt-1"
                    : "text-gray-200 hover:text-[#00C853]"
                }`
              }
            >
              About
            </NavLink>
      
            
            <div className="relative">
              <button
                onClick={() => toggleDropdown("markets")}
                className={`text-lg transition duration-300 cursor-pointer ${
                  openDropdown === "markets"
                    ? "text-[#00C853] font-semibold"
                    : "text-gray-200 hover:text-[#00C853]"
                }`}
              >
                Markets ▾
              </button>
              {openDropdown === "markets" && (
                <div className="absolute left-0 top-full mt-2 w-48 bg-[#111111] border border-gray-700 rounded-lg shadow-lg">
                  <ul className="flex flex-col text-sm text-gray-200">
                    {["forex", "crypto", "stocks", "metals", "commodities"].map(
                      (item) => (
                        <li key={item}>
                          <NavLink
                            to={`/markets/${item}`}
                            className="block px-4 py-2 hover:bg-[#00C853]/20 hover:text-[#00C853]"
                            onClick={() => setOpenDropdown(null)}
                          >
                            {item.charAt(0).toUpperCase() + item.slice(1)}
                          </NavLink>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              )}
            </div>
      
            <div className="relative">
              <button
                onClick={() => toggleDropdown("tools")}
                className={`text-lg transition duration-300 cursor-pointer ${
                  openDropdown === "tools"
                    ? "text-[#00C853] font-semibold"
                    : "text-gray-200 hover:text-[#00C853]"
                }`}
              >
                Tools ▾
              </button>
              {openDropdown === "tools" && (
                <div className="absolute left-0 top-full mt-2 w-48 bg-[#111111] border border-gray-700 rounded-lg shadow-lg">
                  <ul className="flex flex-col text-sm text-gray-200">
                    <li>
                      <NavLink
                        to="/tools/calculator"
                        className="block px-4 py-2 hover:bg-[#00C853]/20 hover:text-[#00C853]"
                        onClick={() => setOpenDropdown(null)}
                      >
                        Pip Calculator
                      </NavLink>
                    </li>
                    <li>
                      <NavLink
                        to="/tools/calendar"
                        className="block px-4 py-2 hover:bg-[#00C853]/20 hover:text-[#00C853]"
                        onClick={() => setOpenDropdown(null)}
                      >
                        Economic Calendar
                      </NavLink>
                    </li>
                    <li>
                      <NavLink
                        to="/tools/margin"
                        className="block px-4 py-2 hover:bg-[#00C853]/20 hover:text-[#00C853]"
                        onClick={() => setOpenDropdown(null)}
                      >
                        Margin Calculator
                      </NavLink>
                    </li>
                  </ul>
                </div>
              )}
            </div>
      
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `relative text-lg transition duration-300 ${
                  isActive
                    ? "text-[#00C853] font-semibold after:block after:h-[2px] after:w-full after:bg-[#00C853] after:mt-1"
                    : "text-gray-200 hover:text-[#00C853]"
                }`
              }
            >
              Contact
            </NavLink>
          </div>
      
          <div className="hidden md:flex gap-2">
          <button
            type="button"
            className="border-2 border-[#00C853] text-[#00C853] px-4 py-2 rounded-xl flex items-center gap-1 hover:bg-[#00C853] hover:text-white transition font-semibold cursor-pointer active:scale-90"
          >
            Login
            <MoveRight size={16} strokeWidth={2.5} />
          </button>
          
          <button
            type="button"
            className="bg-gradient-to-r from-[#00C853] to-[#009624] text-white px-4 py-2 rounded-xl shadow flex items-center gap-1 hover:from-[#00e676] hover:to-[#00c853] transition font-semibold cursor-pointer active:scale-90"
          >
            Signup
            <MoveRight size={16} strokeWidth={2.5} />
          </button>
          </div>

          <button
            className="md:hidden text-gray-200 hover:text-[#00C853]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>
  
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#111111] border-t border-gray-700">
            <ul className="flex flex-col p-4 space-y-3 text-gray-200 text-lg">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive ? "text-[#00C853] font-semibold" : ""
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </NavLink>

              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive ? "text-[#00C853] font-semibold" : ""
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                About
              </NavLink>

              <details className="group">
                <summary className="cursor-pointer">Markets</summary>
                <ul className="ml-4 mt-2 space-y-2 text-sm text-gray-300">
                  {["forex", "crypto", "stocks", "metals", "commodities"].map(
                    (item) => (
                      <li key={item}>
                        <NavLink
                          to={`/markets/${item}`}
                          className={({ isActive }) =>
                            isActive ? "text-[#00C853] font-semibold" : ""
                          }
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {item.charAt(0).toUpperCase() + item.slice(1)}
                        </NavLink>
                      </li>
                    )
                  )}
                </ul>
              </details>

              <details className="group">
                <summary className="cursor-pointer">Tools</summary>
                <ul className="ml-4 mt-2 space-y-2 text-sm text-gray-300">
                  <li>
                    <NavLink
                      to="/tools/calculator"
                      className={({ isActive }) =>
                        isActive ? "text-[#00C853] font-semibold" : ""
                      }
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Pip Calculator
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/tools/calendar"
                      className={({ isActive }) =>
                        isActive ? "text-[#00C853] font-semibold" : ""
                      }
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Economic Calendar
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/tools/margin"
                      className={({ isActive }) =>
                        isActive ? "text-[#00C853] font-semibold" : ""
                      }
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      Margin Calculator
                    </NavLink>
                  </li>
                </ul>
              </details>

              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  isActive ? "text-[#00C853] font-semibold" : ""
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </NavLink>
            </ul>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/market" element={<Market />} />
          <Route path="/contact" element={<Contact />} />

          <Route path="/markets/forex" element={<Forex />} />
          <Route path="/markets/crypto" element={<Crypto />} />
          <Route path="/markets/stocks" element={<Stocks />} />
          <Route path="/markets/metals" element={<Metals />} />
          <Route path="/markets/commodities" element={<Commodities />} />

          <Route path="/tools/calculator" element={<PipCalculator />} />
          <Route path="/tools/calendar" element={<EcoCalendar />} />
          <Route path="/tools/margin" element={<Margin />} />
        </Routes>
      </main>

      <footer className="bg-[#111111] border-t border-gray-700">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 md:grid-cols-4 gap-8 px-6 py-12">
          <div>
            <h3 className="text-white font-bold text-lg mb-3">Trade-X</h3>
            <p className="text-gray-400 text-sm">
              Smarter trading with real-time charts, portfolio tracking, and
              secure transactions.
            </p>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <NavLink to="/" className="hover:text-[#00C853] transition">
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/about"
                  className="hover:text-[#00C853] transition"
                >
                  About
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/contact"
                  className="hover:text-[#00C853] transition"
                >
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-3">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-center gap-2 hover:text-[#00C853] transition cursor-pointer">
                <Mail className="text-[#00C853]" size={16} />
                <span>support@tradex.com</span>
              </li>
              <li className="flex items-center gap-2 hover:text-[#00C853] transition cursor-pointer mt-3">
                <Phone className="text-[#00C853]" size={16} />
                <span>+91 93742 56348</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold text-lg mb-3">Follow Us</h3>
            <div className="flex gap-4 text-gray-400 text-2xl">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#00C853] transition"
              >
                <Facebook />
              </a>
              <a
                href="https://x.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#00C853] transition"
              >
                <Twitter />
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#00C853] transition"
              >
                <Instagram />
              </a>
              <a
                href="https://in.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#00C853] transition"
              >
                <Linkedin />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 py-4 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()}{" "}
          <span className="text-[#00C853] font-semibold">Trade-X</span>. All
          rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default App;

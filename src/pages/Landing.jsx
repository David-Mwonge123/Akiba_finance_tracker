import { Link } from "react-router-dom";
import {
  Wallet,
  Star,
  Check,
  Lock,
  CreditCard,
  ArrowDown,
  ArrowUp,
  ShoppingCart,
  CarTaxiFront,
  Receipt,
  Banknote,
  Phone,
  Upload,
  Tags,
  Bell,
  TriangleAlert,
  ShoppingBag,
  Landmark,
  ShieldCheck,
} from "lucide-react";

const Landing = () => {
  return (
    <div className="min-h-screen bg-[#f7f9fb] font-sans text-gray-900">
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
        <div className="h-16 max-w-7xl mx-auto px-4 lg:px-8 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white">
              <Wallet size={22} />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-bold text-xl">Akiba</span>
              <span className="text-[11px] text-green-700 font-semibold uppercase tracking-wider">
                Kenya
              </span>
            </div>
          </Link>
          <nav className="hidden md:flex items-center gap-2 text-sm text-gray-600">
            <Link
              to="/"
              className="px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg"
            >
              Home
            </Link>
            <Link to="/features" className="px-2 py-1 hover:text-black">
              Features
            </Link>
            <Link to="/how-it-works" className="px-2 py-1 hover:text-black">
              How It Works
            </Link>
            <Link to="/about" className="px-2 py-1 hover:text-black">
              About
            </Link>
            <Link to="/contact" className="px-2 py-1 hover:text-black">
              Contact
            </Link>
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/login" className="hidden sm:block text-sm font-medium">
              Login
            </Link>
            <Link
              to="/signup"
              className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>
      <main className="pt-24 lg:pt-28">
        <section className="max-w-7xl mx-auto px-4 lg:px-8 pt-4 pb-12 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white shadow-sm text-sm font-semibold">
              <span className="w-5 h-3.5 rounded-sm bg-black text-white text-[8px] flex items-center justify-center font-bold">
                KE
              </span>
              Kenya's #1 M-Pesa Personal Finance Tracker
            </div>
            <h1 className="text-4xl lg:text-[44px] leading-[52px] font-bold tracking-tight">
              Know Where Your{" "}
              <span className="text-blue-600">M-Pesa Money</span>
              Goes.
            </h1>
            <p className="text-gray-600 text-lg max-w-xl">
              Import your M-Pesa statement and see exactly where your money goes
              — Food, Transport, Airtime, and more. No more wondering why you're
              broke before end-month.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700"
              >
                Get Started
              </Link>
              <Link
                to="/features"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white font-semibold shadow-sm"
              >
                Explore Features
              </Link>
            </div>
            <p className="text-xs text-gray-500 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-1">
                <Check size={14} className="text-blue-600" /> Free forever
              </span>
              <span className="inline-flex items-center gap-1">
                <Check size={14} className="text-blue-600" /> No M-Pesa PIN
                needed
              </span>
              <span className="inline-flex items-center gap-1">
                <Check size={14} className="text-blue-600" /> Works with
                Safaricom CSV
              </span>
            </p>
            <div className="p-3 rounded-xl bg-white shadow-sm flex items-center gap-3">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-xs font-bold">
                  WK
                </div>
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-xs font-bold">
                  OM
                </div>
                <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-xs font-bold">
                  AK
                </div>
              </div>
              <div>
                <p className="flex text-blue-600">
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                </p>
                <p className="text-xs text-gray-500">
                  Trusted by 25,000+ Kenyans nationwide
                </p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6 bg-white rounded-2xl shadow-xl p-6 flex flex-col gap-4">
            <div className="flex justify-between">
              <p className="font-bold">
                Monthly Overview{" "}
                <span className="block text-xs font-normal text-gray-500">
                  March 2026 | Nairobi, KE
                </span>
              </p>
              <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold">
                Live Sync
              </span>
            </div>
            <div className="p-4 rounded-xl bg-gray-50">
              <p className="text-xs uppercase text-gray-500">
                Estimated Net Position
              </p>
              <p className="text-3xl font-extrabold">KSh 82,400</p>
              <div className="grid grid-cols-2 gap-3 mt-3">
                <div className="bg-white p-3 rounded-lg">
                  <p className="text-xs text-green-600 flex items-center gap-1">
                    <ArrowDown size={14} /> Monthly Inflow
                  </p>
                  <p className="font-bold text-green-600">KSh 105,000</p>
                </div>
                <div className="bg-white p-3 rounded-lg">
                  <p className="text-xs text-red-600 flex items-center gap-1">
                    <ArrowUp size={14} /> Monthly Outflow
                  </p>
                  <p className="font-bold text-red-600">KSh 22,600</p>
                </div>
              </div>
            </div>
            <div>
              <p className="font-semibold text-sm mb-2">
                Spending Distribution
              </p>
              <div className="w-full h-3 rounded-full overflow-hidden flex">
                <div className="bg-blue-600" style={{ width: "38%" }}></div>
                <div className="bg-green-600" style={{ width: "24%" }}></div>
                <div className="bg-red-500" style={{ width: "18%" }}></div>
                <div className="bg-gray-300" style={{ width: "12%" }}></div>
                <div className="bg-gray-400" style={{ width: "8%" }}></div>
              </div>
              <p className="text-xs mt-2 text-gray-600 flex gap-3">
                <span className="inline-flex items-center gap-1">
                  <ShoppingBag size={12} /> Food 38% (KSh 8,588)
                </span>
                <span className="inline-flex items-center gap-1">
                  <CarTaxiFront size={12} /> Transport 24%
                </span>
                <span className="inline-flex items-center gap-1">
                  <Receipt size={12} /> Bills 18%
                </span>
              </p>
            </div>
            <div className="flex flex-col gap-2 text-sm">
              <div className="flex justify-between bg-gray-50 p-2 rounded-lg">
                <span className="inline-flex items-center gap-2">
                  <ShoppingCart size={16} /> Naivas Supermarket | Food
                </span>
                <b className="text-red-500">-KSh 4,850</b>
              </div>
              <div className="flex justify-between bg-gray-50 p-2 rounded-lg">
                <span className="inline-flex items-center gap-2">
                  <CarTaxiFront size={16} /> Bolt Kenya | Transport
                </span>
                <b className="text-red-500">-KSh 1,200</b>
              </div>
              <div className="flex justify-between bg-green-50 p-2 rounded-lg">
                <span className="inline-flex items-center gap-2">
                  <Banknote size={16} /> Monthly Salary
                </span>
                <b className="text-green-600">+KSh 85,000</b>
              </div>
              <div className="flex justify-between bg-gray-50 p-2 rounded-lg">
                <span className="inline-flex items-center gap-2">
                  <Phone size={16} /> Safaricom Airtime
                </span>
                <b className="text-red-500">-KSh 500</b>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="max-w-7xl mx-auto px-4 lg:px-8 py-16">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl font-bold">
              Designed for How Kenyans Actually Spend
            </h2>
            <p className="text-gray-600 mt-2">
              No generic US bank syncing. Akiba handles real life in Nairobi,
              Mombasa, Kisumu and beyond.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <Upload size={32} className="text-blue-600" />
              <h3 className="font-bold text-xl mt-3">
                Import M-Pesa Statement (CSV)
              </h3>
              <p className="text-gray-600 mt-2 text-sm">
                Upload your monthly Safaricom statement PDF/CSV. Instant parsing
                in seconds.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <Tags size={32} className="text-blue-600" />
              <h3 className="font-bold text-xl mt-3">
                Smart Auto-Categorization
              </h3>
              <p className="text-gray-600 mt-2 text-sm">
                Auto-recognizes Naivas, Quickmart, KPLC Tokens, Bolt, Java and
                local Paybills.
              </p>
              <p className="mt-4 text-xs">KPLC | Quickmart | Nairobi Water</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <Bell size={32} className="text-red-500" />
              <h3 className="font-bold text-xl mt-3">
                Budget Alerts That Actually Help
              </h3>
              <p className="text-gray-600 mt-2 text-sm">
                Set limits for dining, transport, leisure. Get alerts before you
                blow your budget before payday.
              </p>
              <p className="mt-4 bg-gray-50 p-2 rounded-lg text-xs flex items-center gap-2">
                <TriangleAlert size={14} className="text-red-500" /> Dining
                Alert: 85% reached | KSh 1,400 left for 9 days
              </p>
            </div>
          </div>
        </section>

        <section id="how" className="bg-gray-100 py-16">
          <div className="max-w-7xl mx-auto px-4 lg:px-8">
            <h2 className="text-3xl font-bold text-center">How It Works</h2>
            <p className="text-center text-gray-600 mt-2">
              From Safaricom statement to clear breakdown in under 2 minutes.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="bg-white p-6 rounded-2xl">
                <span className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold">
                  1
                </span>
                <h3 className="font-bold mt-3">Download M-Pesa Statement</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Request via M-Pesa App or *334# USSD.
                </p>
              </div>
              <div className="bg-white p-6 rounded-2xl">
                <span className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold">
                  2
                </span>
                <h3 className="font-bold mt-3">Upload CSV or PDF</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Drag & drop into Akiba. Parsed on your device. No M-Pesa PIN
                  required.
                </p>
              </div>
              <div className="bg-white p-6 rounded-2xl">
                <span className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold">
                  3
                </span>
                <h3 className="font-bold mt-3">Get Instant Insights</h3>
                <p className="text-sm text-gray-600 mt-1">
                  See true savings, top merchants, and make smarter decisions
                  next month.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 lg:px-8 pb-16 pt-8">
          <div className="rounded-3xl bg-blue-600 text-white p-10 lg:p-16 text-center shadow-2xl">
            <h2 className="text-3xl lg:text-4xl font-extrabold">
              Start Understanding Your Money Today
            </h2>
            <p className="mt-3 text-blue-100">
              Join 25,000+ Kenyans. Free, no credit card, no M-Pesa PIN.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-6">
              <Link
                to="/signup"
                className="px-6 py-3 bg-white text-blue-600 font-bold rounded-lg"
              >
                Create Free Account
              </Link>
              <Link to="/features" className="px-6 py-3 bg-white/10 rounded-lg">
                Explore Features
              </Link>
            </div>
            <p className="text-xs mt-6 text-blue-100 flex flex-wrap justify-center gap-4">
              <span className="inline-flex items-center gap-1">
                <Lock size={14} /> Encrypted
              </span>
              <span className="inline-flex items-center gap-1">
                <CreditCard size={14} /> No Credit Card
              </span>
              <span className="inline-flex items-center gap-1">
                <ShieldCheck size={14} /> Kenyan Support
              </span>
            </p>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-10 grid md:grid-cols-4 gap-8">
          <div>
            <p className="font-bold text-xl flex items-center gap-2">
              <Wallet size={20} /> Akiba
            </p>
            <p className="text-sm text-gray-600 mt-2">
              Built for M-Pesa, No Bank Required.
            </p>
          </div>
          <div>
            <h4 className="font-bold">Product</h4>
            <ul className="text-sm text-gray-600 space-y-1 mt-2">
              <li>
                <Link to="/features">Features</Link>
              </li>
              <li>
                <Link to="/how-it-works">How It Works</Link>
              </li>
              <li className="flex items-center gap-1">
                <Landmark size={14} /> M-Pesa Ledger
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold">Company</h4>
            <ul className="text-sm text-gray-600 space-y-1 mt-2">
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>Contact</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold">Legal</h4>
            <ul className="text-sm text-gray-600 space-y-1 mt-2">
              <li>FAQ</li>
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
            </ul>
          </div>
        </div>
        <p className="text-center text-xs text-gray-500 pb-6">
          © 2026 Akiba - Made with pride in Kenya
        </p>
      </footer>
    </div>
  );
};

export default Landing;

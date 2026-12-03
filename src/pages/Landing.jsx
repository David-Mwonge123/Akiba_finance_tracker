import { Link } from "react-router-dom";
import { useState } from "react";
import {
  Wallet,
  Play,
  Star,
  Check,
  Lock,
  CreditCard,
  ArrowRight,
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
  X,
  ShoppingBag,
  Landmark,
  ShieldCheck,
} from "lucide-react";

const Landing = () => {
  const [showDemo, setShowDemo] = useState(false);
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
            <a href="#features" className="px-2 py-1 hover:text-black">
              Features
            </a>
            <a href="#how" className="px-2 py-1 hover:text-black">
              How It Works
            </a>
            <a href="#stories" className="px-2 py-1 hover:text-black">
              Stories
            </a>
            <a href="#faq" className="px-2 py-1 hover:text-black">
              FAQ
            </a>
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
      <main className="pt -16">
        <section className="max-w-7xl mx-auto px-4 lg:px-8 pt-8 pb-12 grid lg:grid-cols-12 gap-8 items-center">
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
              <button
                onClick={() => setShowDemo(true)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white font-semibold shadow-sm"
              >
                <Play size={18} className="text-blue-600" /> See Live Demo
              </button>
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
        </section>
      </main>
    </div>
  );
};

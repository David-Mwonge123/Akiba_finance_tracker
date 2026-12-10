import { Link } from "react-router-dom";
import {
  Wallet,
  ShieldCheck,
  BookOpen,
  Check,
  X,
  Smartphone,
  EyeOff,
  Users,
  MapPin,
  Languages,
  Lock,
  Home,
  Receipt,
  UsersRound,
  TrendingDown,
  Landmark,
  Flag,
} from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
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
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white shadow-sm text-xs font-semibold tracking-wider text-blue-600 uppercase">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
              Our Story
            </span>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mt-4">
              Built in Nairobi,
              <span className="text-blue-600">for Kenya.</span>
            </h1>
            <p className="text-gray-600 text-lg mt-4 max-w-2xl leading-relaxed">
              We were tired of finance apps built for US checking accounts that
              don't know what a Paybill, Till number, Fuliza, or Chama is. So we
              built the tracker Kenyans deserve.
            </p>
            <div className="flex flex-wrap gap-3 mt-6">
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700"
              >
                Experience KSh Native Tracking
              </Link>
              <span className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-white shadow-sm font-semibold text-sm">
                <ShieldCheck size={20} className="text-blue-600" /> Private to
                You — We Never Ask for Your PIN
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white p-5 rounded-2xl shadow-xl">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500 font-medium">
                  Example — Monthly Inflow & Outflow
                </span>
                <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-600 text-xs font-semibold">
                  CSV Import
                </span>
              </div>
              <div className="flex items-baseline gap-2 mt-3">
                <span className="text-sm text-gray-500">KSh</span>
                <span className="text-3xl font-bold">84,320.00</span>
              </div>
              <div className="space-y-2 text-sm mt-4">
                <div className="flex justify-between bg-gray-50 px-3 py-2 rounded-lg">
                  <span>Naivas Till 48291</span>
                  <span className="text-red-600 font-semibold">-KSh 3,450</span>
                </div>
                <div className="flex justify-between bg-gray-50 px-3 py-2 rounded-lg">
                  <span>Chama Monthly Share (Example)</span>
                  <span className="text-red-600 font-semibold">
                    -KSh 10,000
                  </span>
                </div>
                <div className="flex justify-between bg-gray-50 px-3 py-2 rounded-lg">
                  <span>Consulting Paybill</span>
                  <span className="text-blue-600 font-semibold">
                    +KSh 45,000
                  </span>
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-3 text-center">
                Example data for illustration — not a live account.
              </p>
            </div>
          </div>
        </section>
        {/* WHY WE STARTED */}
        <section className="bg-white py-14">
          <div className="max-w-7xl mx-auto px-4 lg:px-8 grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7">
              <p className="flex items-center gap-2 text-blue-600 text-xs font-bold uppercase tracking-wider">
                <BookOpen size={16} /> The Problem
              </p>
              <h2 className="text-3xl font-bold mt-2">Why We Started Akiba</h2>
              <p className="text-gray-600 text-lg mt-4 leading-relaxed">
                Every end-month, millions of Kenyans ask:
                <em className="text-gray-900 font-medium">
                  “Where did all my money go?”
                </em>
                You scroll through hundreds of M-Pesa SMS — Till numbers,
                Paybills, Fuliza prompts — but get zero big picture.
              </p>
              <p className="text-gray-600 mt-3 leading-relaxed">
                Foreign apps want Chase or Bank of America. Kenyan bank apps
                ignore the fact that
                <strong> most daily life happens via M-Pesa</strong>. Kenya
                deserves the best personal finance intelligence tool.
              </p>
            </div>

            <div className="lg:col-span-5 grid gap-4">
              <div className="p-5 rounded-xl bg-gray-50">
                <span className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center text-red-600">
                  <X size={18} />
                </span>
                <p className="font-semibold mt-3">Foreign Budget Apps</p>
                <p className="text-sm text-gray-600 mt-1">
                  USD, credit scores, routing numbers. Zero M-Pesa logic.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-gray-50">
                <span className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                  <Check size={18} />
                </span>
                <p className="font-semibold mt-3">Akiba Kenya</p>
                <p className="text-sm text-gray-600 mt-1">
                  Keyword-based categorization for Paybills, Tills, and common
                  Kenyan merchants — Naivas, KPLC, Bolt, Safaricom — from your
                  CSV statement.
                </p>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 lg:px-8 grid sm:grid-cols-3 gap-4 mt-10">
            <div className="bg-gray-50 p-5 rounded-xl flex gap-4">
              <Smartphone size={28} className="text-blue-600 shrink-0" />
              <div>
                <span className="text-2xl font-bold block">M-Pesa First</span>
                <span className="text-sm text-gray-600">
                  Built around M-Pesa CSV statements, Paybills and Till numbers
                  — not foreign bank accounts.
                </span>
              </div>
            </div>
            <div className="bg-gray-50 p-5 rounded-xl flex gap-4">
              <EyeOff size={28} className="text-red-600 shrink-0" />
              <div>
                <span className="text-2xl font-bold block">No PIN Ever</span>
                <span className="text-sm text-gray-600">
                  Akiba never asks for your M-Pesa PIN, OTP, or bank password.
                  If someone does, it's a scam.
                </span>
              </div>
            </div>
            <div className="bg-gray-50 p-5 rounded-xl flex gap-4">
              <Users size={28} className="text-blue-600 shrink-0" />
              <div>
                <span className="text-2xl font-bold block">Built for You</span>
                <span className="text-sm text-gray-600">
                  Monthly budgets, savings goals, Reports, and an AI Assistant
                  that answers from your real data.
                </span>
              </div>
            </div>
          </div>
        </section>
        {/* MISSION */}
        <section className="max-w-7xl mx-auto px-4 lg:px-8 py-14">
          <div className="p-8 lg:p-12 rounded-2xl bg-blue-600 text-white shadow-xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold uppercase tracking-widest">
              <Flag size={16} /> Our Mission
            </span>
            <blockquote className="text-2xl lg:text-4xl font-bold tracking-tight mt-4 max-w-4xl leading-snug">
              “To help every Kenyan understand their money, beat inflation,
              build generational wealth, and make confident financial decisions
              every day.”
            </blockquote>
            <div className="flex items-center gap-3 mt-6">
              <div className="w-12 h-12 rounded-full bg-white text-blue-600 flex items-center justify-center font-bold">
                AK
              </div>
              <div>
                <p className="font-semibold">The Akiba Team</p>
                <p className="text-blue-100 text-sm">
                  Nairobi, Kenya | Serving all 47 Counties
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* VALUES */}
        <section className="bg-gray-100 py-14">
          <div className="max-w-7xl mx-auto px-4 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <h2 className="text-3xl font-bold">Core Values</h2>
              <p className="text-gray-600 mt-2">
                Peace of mind, not a headache. That's what guides every feature.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <Languages size={32} className="text-blue-600" />
                <p className="text-xs font-bold text-blue-600 uppercase mt-3">
                  Principle 01
                </p>
                <h3 className="font-bold text-xl mt-1">Simple & Jargon-Free</h3>
                <p className="text-sm text-gray-600 mt-2">
                  Clear KSh numbers, no Wall Street acronyms. Plain Swahili &
                  English insights anyone can act on.
                </p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <Lock size={32} className="text-blue-600" />
                <p className="text-xs font-bold text-blue-600 uppercase mt-3">
                  Principle 02
                </p>
                <h3 className="font-bold text-xl mt-1">Honest & Transparent</h3>
                <p className="text-sm text-gray-600 mt-2">
                  No hidden subscriptions, no selling your data, no moving your
                  money. We never ask for your M-Pesa PIN.
                </p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <Home size={32} className="text-red-600" />
                <p className="text-xs font-bold text-red-600 uppercase mt-3">
                  Principle 03
                </p>
                <h3 className="font-bold text-xl mt-1">
                  Local-First & Kenyan-Built
                </h3>
                <p className="text-sm text-gray-600 mt-2">
                  Built in Nairobi for M-Pesa, SACCOs, Chamas, Paybills, and KRA
                  season. Your data is private to your Firebase account.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="max-w-5xl mx-auto px-4 lg:px-8 py-14">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold">What Makes Us Truly Kenyan?</h3>
            <p className="text-gray-600 mt-1">
              Features for our local financial culture.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-xl shadow-sm">
              <Receipt size={20} className="text-blue-600" />
              <p className="font-semibold mt-2">Till vs. Paybill</p>
              <p className="text-sm text-gray-600 mt-1">
                Buy Goods (Till) vs Paybill transactions are parsed from your
                CSV and categorised — Naivas, KPLC, Bolt, and more.
              </p>
            </div>
            <div className="bg-white p-5 rounded-xl shadow-sm">
              <UsersRound size={20} className="text-green-600" />
              <p className="font-semibold mt-2">Chama & Payday Settings</p>
              <p className="text-sm text-gray-600 mt-1">
                Save your payday (20th / 25th / 28th / 1st) and Chama reminder
                toggle in Settings. Full Chama split tracking is coming soon.
              </p>
            </div>
            <div className="bg-white p-5 rounded-xl shadow-sm">
              <TrendingDown size={20} className="text-red-600" />
              <p className="font-semibold mt-2">Fuliza Toggle & Budgets</p>
              <p className="text-sm text-gray-600 mt-1">
                Fuliza alert toggle in Settings, plus monthly budgets with Over
                Budget warnings so fees don't sneak up on you.
              </p>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-white border-t">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-10 grid md:grid-cols-3 gap-8">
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
            </ul>
          </div>
          <div>
            <h4 className="font-bold">Company</h4>
            <ul className="text-sm text-gray-600 space-y-1 mt-2">
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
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

export default About;

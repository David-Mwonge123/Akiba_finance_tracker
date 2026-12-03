import { Link } from "react-router-dom";
import {
  Wallet,
  Menu,
  User,
  SlidersHorizontal,
  RefreshCcw,
  Check,
  Upload,
  CheckCircle2,
  Sparkles,
  BadgeCheck,
  ShoppingCart,
  Zap,
  CarTaxiFront,
  UtensilsCrossed,
  Network,
  Gauge,
  AlertTriangle,
  PiggyBank,
  Flag,
  Calculator,
  Store,
  Users,
  Map,
  ArrowRight,
} from "lucide-react";

const Features = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 z-50">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center">
              <Wallet size={20} className="text-white" />
            </div>
            <div className="leading-none">
              <span className="font-bold text-lg block">Akiba</span>
              <span className="text-[10px] font-bold text-green-600 tracking-widest">
                KENYA
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1 text-sm">
            <Link
              to="/"
              className="px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg"
            >
              Home
            </Link>
            <Link
              to="/features"
              className="px-3 py-2 bg-gray-100 text-blue-600 font-semibold rounded-lg"
            >
              Features
            </Link>
            <Link
              to="/how-it-works"
              className="px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg"
            >
              How It Works
            </Link>
            <Link
              to="/about"
              className="px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg"
            >
              About
            </Link>
            <Link
              to="/faq"
              className="px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg"
            >
              FAQ
            </Link>
            <Link
              to="/contact"
              className="px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg"
            >
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="hidden sm:block text-sm text-gray-600 hover:text-gray-900"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="hidden sm:inline-flex bg-blue-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Get Started
            </Link>
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white">
              <User size={16} />
            </div>
            <button className="md:hidden p-1">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </header>
      <main className="pt-24 lg:pt-28">
        <section className="max-w-7xl mx-auto px-4 lg:px-8 pt-4 pb-12 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-blue-600 text-xs font-semibold tracking-wide shadow-sm">
            <SlidersHorizontal size={16} /> PRODUCT CAPABILITIES
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mt-4">
            Everything You Need, <br className="hidden sm:block" />
            <span className="text-blue-600">Nothing You Don't</span>
          </h1>
          <p className="mt-4 max-w-2xl text-gray-600 text-lg leading-relaxed">
            No complicated Wall Street charts or American checking accounts.
            Built ground-up for Kenyan transactions, M-Pesa Paybills, Tills, and
            local spending habits.
          </p>
        </section>
      </main>
    </div>
  );
};

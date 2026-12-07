import { Link } from "react-router-dom";
import {
  Wallet,
  User,
  Menu,
  ArrowRight,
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
  Zap,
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
                <ShieldCheck size={20} className="text-blue-600" /> 100%
                Privacy-First & Read-Only
              </span>
            </div>
          </div>

          
          <div className="lg:col-span-5">
            <div className="bg-white p-5 rounded-2xl shadow-xl">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500 font-medium">
                  Daily Inflow & Outflow
                </span>
                <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-600 text-xs font-semibold">
                  Live M-Pesa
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
                  <span>Chama Monthly Share</span>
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
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

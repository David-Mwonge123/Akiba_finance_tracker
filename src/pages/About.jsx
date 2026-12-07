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
    </div>
  );
};

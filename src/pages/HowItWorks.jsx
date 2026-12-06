import { Link } from "react-router-dom";
import {
  Wallet,
  User,
  Menu,
  BadgeCheck,
  CheckCircle2,
  Zap,
  Lock,
  Download,
  Paperclip,
  Check,
  CloudUpload,
  FileText,
  ShieldCheck,
  TrendingUp,
  PieChart,
  ShoppingCart,
  CarTaxiFront,
  PiggyBank,
  RefreshCcw,
  KeyRound,
  Laptop,
  Trash2,
  X,
  TriangleAlert,
  CircleHelp,
  Upload,
  ArrowRight,
  Info,
} from "lucide-react";

const HowItWorks = () => {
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
    </div>
  );
};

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
        </div>
      </header>
    </div>
  );
};

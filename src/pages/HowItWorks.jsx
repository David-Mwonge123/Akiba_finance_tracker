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

      <main>
        <section className="max-w-7xl mx-auto px-4 lg:px-8 pt-4 pb-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-blue-600 text-xs font-semibold tracking-wide shadow-sm">
            <BadgeCheck size={18} /> SIMPLE 3-STEP PROCESS
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mt-4">
            How Akiba Works
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-gray-600 text-lg">
            From raw Safaricom statement to crystal-clear financial clarity in
            less than 2 minutes.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <span className="flex items-center gap-2 bg-white shadow-sm px-4 py-2 rounded-full text-sm">
              <CheckCircle2 size={18} className="text-blue-600" /> Zero
              Credential Access
            </span>
            <span className="flex items-center gap-2 bg-white shadow-sm px-4 py-2 rounded-full text-sm">
              <Zap size={18} className="text-blue-600" /> Instant Parsing
            </span>
            <span className="flex items-center gap-2 bg-white shadow-sm px-4 py-2 rounded-full text-sm">
              <Lock size={18} className="text-blue-600" /> Strict Local Privacy
            </span>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 lg:px-8 py-12 flex flex-col gap-8">
          <div className="grid lg:grid-cols-12 gap-8 items-center bg-white p-8 rounded-2xl shadow-sm">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
                  01
                </span>
                <span className="text-sm uppercase tracking-wider text-blue-600 font-semibold">
                  Step One
                </span>
              </div>
              <h2 className="text-2xl font-bold">
                Download M-Pesa Statement from Safaricom App
              </h2>
              <p className="text-gray-600">
                Safaricom provides full ledger history right from your phone.
                You can export months of detailed M-Pesa transactions directly
                as an official password-protected PDF or raw CSV.
              </p>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <CheckCircle2
                    size={20}
                    className="text-blue-600 shrink-0 mt-0.5"
                  />
                  <span>
                    Open your Safaricom App, dial <strong>*334#</strong>, or
                    launch mySafaricom.
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2
                    size={20}
                    className="text-blue-600 shrink-0 mt-0.5"
                  />
                  <span>
                    Navigate to <strong>M-Pesa Statements</strong> and request a
                    1, 3, or 6-month statement.
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2
                    size={20}
                    className="text-blue-600 shrink-0 mt-0.5"
                  />
                  <span>
                    Receive the file immediately in your email or phone
                    downloads directory.
                  </span>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-7 flex justify-center">
              <div className="w-full max-w-lg bg-gray-100 rounded-xl p-6 shadow-md flex flex-col gap-4">
                <div className="bg-white p-4 rounded-lg flex flex-col gap-3 shadow-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500">
                      Selected Period
                    </span>
                    <span className="font-semibold text-blue-600">
                      6 Months (Full Detailed)
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="p-2 text-center rounded bg-gray-100 text-xs text-gray-500">
                      1 Month
                    </div>
                    <div className="p-2 text-center rounded bg-gray-100 text-xs text-gray-500">
                      3 Months
                    </div>
                    <div className="p-2 text-center rounded bg-blue-600 text-white text-xs shadow-sm">
                      6 Months
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500">Export Format</span>
                    <span className="font-semibold text-blue-600">
                      CSV Spreadsheet (.csv)
                    </span>
                  </div>
                  <div className="w-full bg-blue-600 text-white p-3 rounded-lg flex items-center justify-center gap-2 shadow-sm">
                    <Download size={20} />
                    <span className="font-semibold text-sm">
                      Generate Statement File
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between bg-white p-3 rounded-lg shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                      <Paperclip size={20} />
                    </div>
                    <div>
                      <span className="font-semibold block text-sm">
                        MPESA_Statement_2026.csv
                      </span>
                      <span className="text-xs text-gray-500">
                        842 KB | Just now in Downloads
                      </span>
                    </div>
                  </div>
                  <Check size={20} className="text-blue-600" />
                </div>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-center bg-white p-8 rounded-2xl shadow-sm">
            <div className="lg:col-span-7 order-2 lg:order-1 flex justify-center">
              <div className="w-full max-w-lg bg-gray-100 rounded-xl p-6 shadow-sm flex flex-col gap-4">
                <div className="bg-white rounded-xl p-6 flex flex-col items-center text-center shadow-sm">
                  <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mb-3">
                    <CloudUpload size={32} />
                  </div>
                  <span className="font-semibold text-lg">
                    Drop your statement file here
                  </span>
                  <p className="text-sm text-gray-500 mt-1 max-w-xs">
                    Supports M-Pesa CSV or encrypted PDF statements from
                    Safaricom
                  </p>
                  <div className="w-full bg-gray-50 mt-4 p-3 rounded-lg flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FileText size={20} className="text-blue-600" />
                      <span className="text-sm truncate max-w-[180px]">
                        MPESA_Export_Oct2025.csv
                      </span>
                    </div>
                    <span className="text-xs text-blue-600 bg-blue-100 px-2 py-0.5 rounded">
                      Client Parsed
                    </span>
                  </div>
                  <div className="w-full bg-white mt-3 p-3 rounded-lg text-left shadow-sm">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-gray-500">
                        National ID / Passport (If protected)
                      </span>
                      <span className="text-xs text-blue-600 flex items-center gap-1">
                        <Lock size={14} /> Stays in Browser
                      </span>
                    </div>
                    <div className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded">
                      <span className="text-sm tracking-widest font-mono">
                        *****
                      </span>
                      <span className="text-xs text-blue-600 font-semibold">
                        Unlocked Locally
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
                  02
                </span>
                <span className="text-sm uppercase tracking-wider text-blue-600 font-semibold">
                  Step Two
                </span>
              </div>
              <h2 className="text-2xl font-bold">Upload CSV to Akiba</h2>
              <p className="text-gray-600">
                Simply drag the CSV file into your browser. If your Safaricom
                document is password-protected with your ID number, our engine
                handles extraction in your browser without sending secrets
                across the internet.
              </p>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <CheckCircle2
                    size={20}
                    className="text-blue-600 shrink-0 mt-0.5"
                  />
                  <span>
                    Instant drag-and-drop ingestion with zero upload wait time.
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2
                    size={20}
                    className="text-blue-600 shrink-0 mt-0.5"
                  />
                  <span>
                    Client-side WebAssembly unlocks encrypted statements right
                    on your machine.
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2
                    size={20}
                    className="text-blue-600 shrink-0 mt-0.5"
                  />
                  <span>
                    Automated reduplication prevents repeated statement lines
                    from counting continuously.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

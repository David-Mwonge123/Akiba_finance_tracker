import { Link } from "react-router-dom";
import {
  Wallet,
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
              <CheckCircle2 size={18} className="text-blue-600" /> No Bank Login
              Needed
            </span>
            <span className="flex items-center gap-2 bg-white shadow-sm px-4 py-2 rounded-full text-sm">
              <Zap size={18} className="text-blue-600" /> Instant CSV Parsing
            </span>
            <span className="flex items-center gap-2 bg-white shadow-sm px-4 py-2 rounded-full text-sm">
              <Lock size={18} className="text-blue-600" /> Private Firebase Sync
              — Only You See It
            </span>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 lg:px-8 py-12 flex flex-col gap-8">
          {/* STEP 1 - CSV ONLY */}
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
                Download M-Pesa Statement as CSV
              </h2>
              <p className="text-gray-600">
                Safaricom lets you export your M-Pesa history right from your
                phone. Choose <strong>CSV format</strong> — Akiba supports CSV
                only. PDF statements are not supported yet.
              </p>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <CheckCircle2
                    size={20}
                    className="text-blue-600 shrink-0 mt-0.5"
                  />
                  <span>
                    Open your M-Pesa App, dial <strong>*334#</strong>, or launch
                    mySafaricom.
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
                    Choose <strong>CSV</strong> format and save the file to your
                    phone / Downloads. Akiba reads CSV files only.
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
                      CSV Spreadsheet (.csv) Only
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
                        Example file — CSV only
                      </span>
                    </div>
                  </div>
                  <Check size={20} className="text-blue-600" />
                </div>
              </div>
            </div>
          </div>

          {/* STEP 2 - REAL FLOW: Reports -> Import CSV -> Preview -> Import */}
          <div className="grid lg:grid-cols-12 gap-8 items-center bg-white p-8 rounded-2xl shadow-sm">
            <div className="lg:col-span-7 order-2 lg:order-1 flex justify-center">
              <div className="w-full max-w-lg bg-gray-100 rounded-xl p-6 shadow-sm flex flex-col gap-4">
                <div className="bg-white rounded-xl p-6 flex flex-col items-center text-center shadow-sm">
                  <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 mb-3">
                    <CloudUpload size={32} />
                  </div>
                  <span className="font-semibold text-lg">
                    Import CSV in Reports
                  </span>
                  <p className="text-sm text-gray-500 mt-1 max-w-xs">
                    Go to Reports → Import CSV, pick your Safaricom CSV file,
                    review the preview, then Import.
                  </p>
                  <div className="w-full bg-gray-50 mt-4 p-3 rounded-lg flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FileText size={20} className="text-blue-600" />
                      <span className="text-sm truncate max-w-[180px]">
                        MPESA_Statement_2026.csv
                      </span>
                    </div>
                    <span className="text-xs text-blue-600 bg-blue-100 px-2 py-0.5 rounded">
                      Preview Ready
                    </span>
                  </div>
                  <div className="w-full bg-white mt-3 p-3 rounded-lg text-left shadow-sm">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-gray-500">
                        Import Preview
                      </span>
                      <span className="text-xs text-blue-600 flex items-center gap-1">
                        <ShieldCheck size={14} /> Duplicates Skipped
                      </span>
                    </div>
                    <div className="flex items-center justify-between bg-gray-50 px-3 py-2 rounded">
                      <span className="text-sm">
                        42 new • 3 duplicates skipped
                      </span>
                      <span className="text-xs text-blue-600 font-semibold">
                        By Receipt Number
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
                Go to <strong>Reports → Import CSV</strong> and pick your
                Safaricom CSV file. Akiba reads it instantly, auto-categorises
                it, and shows you a preview before anything is saved. Your data
                syncs to your private Firebase account — only you can see it.
              </p>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <CheckCircle2
                    size={20}
                    className="text-blue-600 shrink-0 mt-0.5"
                  />
                  <span>
                    Preview before import — you see exactly what will be added.
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2
                    size={20}
                    className="text-blue-600 shrink-0 mt-0.5"
                  />
                  <span>
                    Duplicates are skipped by receipt number, so re-importing
                    the same statement never double-counts.
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2
                    size={20}
                    className="text-blue-600 shrink-0 mt-0.5"
                  />
                  <span>
                    Auto-categorised: Naivas → Food, KPLC → Rent/Utilities,
                    Bolt/Uber → Transport, Salary → Salary.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* STEP 3 - MONTHLY BUDGETS */}
          <div className="grid lg:grid-cols-12 gap-8 items-center bg-white p-8 rounded-2xl shadow-sm">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
                  03
                </span>
                <span className="text-sm uppercase tracking-wider text-blue-600 font-semibold">
                  Step Three
                </span>
              </div>
              <h2 className="text-2xl font-bold">
                Get Insights, Set Budgets & Save More
              </h2>
              <p className="text-gray-600">
                All your work made easier. Track your budgets and spendings.
                Smart categorization helps identify expenses: Naivas, QuickMart,
                KPLC tokens, Bolt rides, and Fuliza charges.
              </p>
              <ul className="space-y-3">
                <li className="flex gap-3">
                  <CheckCircle2
                    size={20}
                    className="text-blue-600 shrink-0 mt-0.5"
                  />
                  <span>
                    <strong>Instant Cash Flow:</strong> Track total Inflows &
                    Outflows.
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2
                    size={20}
                    className="text-blue-600 shrink-0 mt-0.5"
                  />
                  <span>
                    <strong>Smart Categorization:</strong> All your spendings
                    and expenses are smartly categorized in their specific
                    categories to eliminate vagueness.
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2
                    size={20}
                    className="text-blue-600 shrink-0 mt-0.5"
                  />
                  <span>
                    <strong>Monthly Budgets:</strong> Set a monthly budget per
                    category and get Over Budget / Warning alerts.
                  </span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2
                    size={20}
                    className="text-blue-600 shrink-0 mt-0.5"
                  />
                  <span>
                    <strong>AI Assistant:</strong> Ask “Which budget is over?”
                    or “How much left for Food?” — it answers from your real
                    data.
                  </span>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-7 flex justify-center">
              <div className="w-full max-w-lg bg-gray-100 rounded-xl p-6 shadow-md flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <span className="text-xs text-gray-500 uppercase">
                      Monthly Inflow
                    </span>
                    <div className="font-bold text-xl text-green-600 mt-1">
                      KSh 142,850
                    </div>
                    <div className="flex items-center gap-1 text-green-600 text-xs mt-1">
                      <TrendingUp size={14} /> +8.4% from last month
                    </div>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm">
                    <span className="text-xs text-gray-500 uppercase">
                      Monthly Outflow
                    </span>
                    <div className="font-bold text-xl text-red-600 mt-1">
                      KSh 88,400
                    </div>
                    <div className="flex items-center gap-1 text-gray-500 text-xs mt-1">
                      <PieChart size={14} /> 62% of monthly target
                    </div>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold">
                      Top Expenses Breakdown
                    </span>
                    <span className="text-xs text-blue-600 font-semibold">
                      View All
                    </span>
                  </div>
                  <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden flex mt-3">
                    <div
                      className="h-full bg-blue-600"
                      style={{ width: "42%" }}
                    />
                    <div
                      className="h-full bg-green-600"
                      style={{ width: "28%" }}
                    />
                    <div
                      className="h-full bg-blue-400"
                      style={{ width: "18%" }}
                    />
                    <div
                      className="h-full bg-gray-300"
                      style={{ width: "12%" }}
                    />
                  </div>
                  <div className="flex flex-col gap-2 pt-3 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-md bg-blue-100 flex items-center justify-center text-blue-600">
                          <ShoppingCart size={16} />
                        </span>{" "}
                        Naivas Supermarket (Till 89412)
                      </span>
                      <span className="font-mono text-red-600">
                        - KSh 14,320
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-md bg-green-100 flex items-center justify-center text-green-600">
                          <Zap size={16} />
                        </span>{" "}
                        Kenya Power Prepaid (888880)
                      </span>
                      <span className="font-mono text-red-600">
                        - KSh 3,500
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-md bg-gray-100 flex items-center justify-center text-blue-600">
                          <CarTaxiFront size={16} />
                        </span>{" "}
                        Bolt Kenya Trips
                      </span>
                      <span className="font-mono text-red-600">
                        - KSh 4,850
                      </span>
                    </div>
                  </div>
                </div>
                <div className="bg-blue-50 p-3 rounded-lg flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-blue-600 font-medium">
                      Example Savings Goal: <strong>81% Achieved</strong>
                    </span>
                  </div>
                </div>
              </div>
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

export default HowItWorks;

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

        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12 flex flex-col gap-24">
          <section className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <p className="flex items-center gap-2 text-blue-600 text-xs font-semibold uppercase tracking-wider">
                <RefreshCcw size={18} /> Device-Side Ingestion
              </p>
              <h2 className="text-3xl font-bold mt-2">
                1. 1-Click M-Pesa CSV & PDF Statement Import
              </h2>
              <p className="text-gray-600 text-lg mt-4 leading-relaxed">
                Download your standard monthly statement from Safaricom M-Pesa
                app and drag-and-drop. Our local engine decrypts
                password-protected statements locally in your browser — your
                data never leaves your device unencrypted.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Instant statement parsing in under 3 seconds",
                  "Full password decryption on device without sending your password to servers",
                  "Deduplicates recurring entries and M-Pesa reversal transactions automatically",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={16} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-6">
              <div className="bg-white p-6 rounded-2xl shadow-md">
                <div className="flex items-center justify-between pb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center text-blue-600">
                      <Upload size={20} />
                    </div>
                    <div>
                      <span className="font-semibold block leading-tight">
                        M-Pesa File Parser
                      </span>
                      <span className="text-xs text-gray-500">
                        Safaricom e-Green Statement Format
                      </span>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-600 text-xs font-semibold flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-blue-600" /> AKIBA
                    Local
                  </span>
                </div>
                <div className="p-6 bg-gray-50 rounded-xl flex flex-col items-center text-center gap-3">
                  <div className="w-14 h-14 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                    <CheckCircle2 size={32} />
                  </div>
                  <div>
                    <div className="font-semibold">
                      statement_march_2026.csv
                    </div>
                    <div className="text-sm text-blue-600 font-medium">
                      Uploaded | 142 transactions parsed
                    </div>
                  </div>
                  <div className="w-full max-w-sm">
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span>Decryption & Mapping</span>
                      <span className="font-semibold text-blue-600">100%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="bg-blue-600 h-full rounded-full w-full" />
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3 pt-3 text-center">
                  <div className="p-3 rounded-lg bg-gray-50">
                    <div className="text-xs text-gray-500">Income</div>
                    <div className="font-bold text-blue-600">KSh 128,400</div>
                  </div>
                  <div className="p-3 rounded-lg bg-gray-50">
                    <div className="text-xs text-gray-500">Expense</div>
                    <div className="font-bold text-red-600">KSh 84,210</div>
                  </div>
                  <div className="p-3 rounded-lg bg-gray-50">
                    <div className="text-xs text-gray-500">Charges</div>
                    <div className="font-bold">KSh 945</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="bg-white p-6 rounded-2xl shadow-md">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-blue-600 text-white flex items-center justify-center">
                      <Sparkles size={20} />
                    </div>
                    <span className="font-semibold">
                      Auto-Categorization Feed
                    </span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold flex items-center gap-1">
                    <BadgeCheck size={16} /> 99.4% Accuracy
                  </span>
                </div>
                <div className="space-y-2">
                  {[
                    {
                      icon: ShoppingCart,
                      bg: "bg-green-100 text-green-700",
                      title: "Naivas Westlands Till 448201",
                      sub: "Today • M-Pesa Buy Goods",
                      amt: "-KSh 3,450",
                      tag: "Food & Groceries",
                      tagClass: "bg-green-100 text-green-800",
                    },
                    {
                      icon: Zap,
                      bg: "bg-blue-100 text-blue-600",
                      title: "KPLC Prepaid 888880",
                      sub: "Yesterday • Paybill Stima Token",
                      amt: "-KSh 2,000",
                      tag: "Utilities & Power",
                      tagClass: "bg-blue-100 text-blue-800",
                    },
                    {
                      icon: CarTaxiFront,
                      bg: "bg-gray-100 text-gray-700",
                      title: "Uber B.V. Nairobi",
                      sub: "14 Mar • M-Pesa Merchant",
                      amt: "-KSh 840",
                      tag: "Transport",
                      tagClass: "bg-gray-100 text-gray-800",
                    },
                    {
                      icon: UtensilsCrossed,
                      bg: "bg-red-100 text-red-600",
                      title: "Mama Oliech Restaurant",
                      sub: "User Custom Paybill Rule #12",
                      amt: "-KSh 1,600",
                      tag: "Dining Out",
                      tagClass: "bg-blue-50 text-blue-600",
                    },
                  ].map((row) => (
                    <div
                      key={row.title}
                      className="p-3 bg-gray-50 rounded-lg flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-lg ${row.bg} flex items-center justify-center shrink-0`}
                        >
                          <row.icon size={20} />
                        </div>
                        <div>
                          <div className="font-semibold text-sm">
                            {row.title}
                          </div>
                          <div className="text-xs text-gray-500">{row.sub}</div>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="font-semibold text-sm">{row.amt}</span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-xs ${row.tagClass}`}
                        >
                          {row.tag}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="lg:col-span-6 order-1 lg:order-2">
              <p className="flex items-center gap-2 text-blue-600 text-xs font-semibold uppercase tracking-wider">
                <Network size={18} /> Hyper-Local Taxonomy
              </p>
              <h2 className="text-3xl font-bold mt-2">
                2. Kenyan Smart Auto-Categorization
              </h2>
              <p className="text-gray-600 text-lg mt-4 leading-relaxed">
                Tired of finance apps marking everything as “Miscellaneous”? Our
                app rules know over 10,000 Kenyan businesses, government
                Paybills, and supermarkets.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Recognizes Naivas, Quickmart, Carrefour, Chandarana as Food & Groceries",
                  "Categorizes KPLC Prepaid/Postpaid, Nairobi Water, Zuku, and Safaricom Home Fibre as Utilities",
                  "Tags Bolt, Uber, Little Cab, and Rubis/Total fueling as Transport",
                  "Create your own custom Paybill & Till mapping rules anytime",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={16} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <p className="flex items-center gap-2 text-blue-600 text-xs font-semibold uppercase tracking-wider">
                <Gauge size={18} /> Cashflow Guidance
              </p>
              <h2 className="text-3xl font-bold mt-2">
                3. Budget Progress with Safe Daily Allowance
              </h2>
              <p className="text-gray-600 text-lg mt-4 leading-relaxed">
                Budgets shouldn't feel like punishment. Set your monthly targets
                and let Akiba calculate how much you can comfortably spend per
                day to make your salary last until the 25th.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Dynamic Daily Safe Spend calculation (e.g. “You can spend KSh 1,450 today”)",
                  "Weekend vs Weekday burn rate warnings to keep enjoyment under control",
                  "Salary cycle alignment: set payday to 25th or end of month",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={16} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-6">
              <div className="bg-white p-6 rounded-2xl shadow-md">
                <div className="flex items-center justify-between pb-4">
                  <div>
                    <span className="font-semibold block">
                      Cycle: 25 Feb - 24 Mar
                    </span>
                    <span className="text-xs text-gray-500">
                      9 days left until Payday
                    </span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-600 text-xs font-semibold">
                    On Track
                  </span>
                </div>
                <div className="p-6 bg-gray-50 rounded-xl flex items-center justify-between">
                  <div>
                    <div className="text-xs text-gray-500 font-medium">
                      Daily Safe Spend
                    </div>
                    <div className="text-3xl text-blue-600 font-bold mt-1">
                      KSh 1,850
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      Remaining budget: KSh 16,650
                    </div>
                  </div>
                  <div className="relative w-24 h-24 flex items-center justify-center">
                    <svg className="w-24 h-24 -rotate-90" viewBox="0 0 36 36">
                      <path
                        className="text-gray-200"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.5"
                      />
                      <path
                        className="text-blue-600"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="currentColor"
                        strokeDasharray="64, 100"
                        strokeLinecap="round"
                        strokeWidth="3.5"
                      />
                    </svg>
                    <div className="absolute flex flex-col items-center">
                      <span className="text-sm font-bold">64%</span>
                      <span className="text-[10px] text-gray-500 uppercase">
                        Used
                      </span>
                    </div>
                  </div>
                </div>
                <div className="space-y-3 pt-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium">
                        Food & Groceries (KSh 17,000 / 25,000)
                      </span>
                      <span className="text-gray-500 font-medium">
                        68% used
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="bg-blue-600 h-full rounded-full"
                        style={{ width: "68%" }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium flex items-center gap-1">
                        Entertainment & Dining{" "}
                        <AlertTriangle size={14} className="text-red-600" />
                      </span>
                      <span className="text-red-600 font-semibold">
                        85% alert
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="bg-red-500 h-full rounded-full"
                        style={{ width: "85%" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="bg-white p-6 rounded-2xl shadow-md">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                      <PiggyBank size={22} />
                    </div>
                    <div>
                      <span className="font-semibold block">
                        Kitengela Land & Emergency Fund
                      </span>
                      <span className="text-xs text-gray-500">
                        Target: KSh 150,000 | Due Dec 2026
                      </span>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-600 text-xs font-semibold">
                    75% Hit
                  </span>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <div className="flex justify-between items-baseline mb-2">
                    <span className="text-xl font-bold">KSh 112,500</span>
                    <span className="text-xs text-gray-500">
                      KSh 37,500 left
                    </span>
                  </div>
                  <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="bg-blue-600 h-full rounded-full"
                      style={{ width: "75%" }}
                    />
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-blue-50 flex items-center gap-3 mt-4">
                  <Calculator size={20} className="text-blue-600 shrink-0" />
                  <span className="text-sm">
                    Save just <strong>KSh 150/day</strong> through auto-sweep
                    and collect <strong>KSh 54,000</strong> over 12 months.
                  </span>
                </div>
              </div>
            </div>
            <div className="lg:col-span-6 order-1 lg:order-2">
              <p className="flex items-center gap-2 text-blue-600 text-xs font-semibold uppercase tracking-wider">
                <Flag size={18} /> Long-Term Vision
              </p>
              <h2 className="text-3xl font-bold mt-2">4. Savings Goals!</h2>
              <p className="text-gray-600 text-lg mt-4 leading-relaxed">
                Whether you're saving for a piece of land in Kitengela, an
                emergency fund, December holiday in Diani, or a new laptop,
                track your progress visually!
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Goal milestone targets with estimated completion dates",
                  "M-Pesa Auto-Save calculator: shows how saving KSh 150/day adds up to KSh 54,000/year",
                  "Celebratory visual checkpoints when you hit 50%, 75%, and 100%",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={16} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        <section className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
          <div className="bg-white p-8 rounded-2xl shadow-sm">
            <div className="max-w-2xl mb-8">
              <span className="text-xs uppercase font-semibold text-blue-600 tracking-wider">
                Built for everyday Nairobi
              </span>
              <h3 className="text-2xl font-bold mt-1">
                Designed around Kenyan spending habits
              </h3>
              <p className="text-gray-600 mt-2">
                From quick kibanda lunches, matatu fares, and KPLC tokens to
                Chama contributions and weekend getaways in Naivasha.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <div className="h-32 rounded-lg bg-green-50 flex items-center justify-center">
                  <Store size={48} className="text-green-600" />
                </div>
                <div className="font-semibold mt-3">
                  Groceries & Small Vendors
                </div>
                <p className="text-sm text-gray-500">
                  Instant recognition for small Till numbers and neighborhood
                  green grocers without manual entry friction.
                </p>
              </div>
              <div>
                <div className="h-32 rounded-lg bg-blue-50 flex items-center justify-center">
                  <Users size={48} className="text-blue-600" />
                </div>
                <div className="font-semibold mt-3">Chama & Sacco Tracking</div>
                <p className="text-sm text-gray-500">
                  Keep joint group payouts, monthly contributions, and welfare
                  shares distinct from daily pocket money.
                </p>
              </div>
              <div>
                <div className="h-32 rounded-lg bg-amber-50 flex items-center justify-center">
                  <Map size={48} className="text-amber-600" />
                </div>
                <div className="font-semibold mt-3">
                  Weekend Getaways & Road Trips
                </div>
                <p className="text-sm text-gray-500">
                  Track toll stations, fueling stops at Rubis or Total, and
                  dining during trips without breaking your monthly baseline.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 lg:px-8 pb-16">
          <div className="bg-blue-600 text-white rounded-2xl p-8 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
            <div className="max-w-xl">
              <h3 className="text-3xl font-bold">
                Experience smarter Kenyan budgeting today. Free to start.
              </h3>
              <p className="text-blue-100 mt-2">
                Join over 15,000 Kenyans taking full charge of their M-Pesa
                statements and daily cashflow in Kenyan Shillings.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
              <Link
                to="/register"
                className="px-6 py-3 rounded-lg bg-white text-blue-600 font-semibold hover:bg-gray-100 flex items-center gap-2"
              >
                Get Started
              </Link>
              <Link
                to="/how-it-works"
                className="px-4 py-3 rounded-lg text-white hover:bg-white/10 font-medium"
              >
                See How It Works
              </Link>
            </div>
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
                <a href="#features">Features</a>
              </li>
              <li>
                <a href="#how">How It Works</a>
              </li>
              <li className="flex items-center gap-1">
                <Landmark size={14} /> M-Pesa Ledger
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold">Company</h4>
            <ul className="text-sm text-gray-600 space-y-1 mt-2">
              <li>About Us</li>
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

export default Features;

import { useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import AiChat from "../components/AiChat.jsx";
import {
  LayoutDashboard,
  Receipt,
  Wallet,
  Flag,
  BarChart3,
  Settings as SettingsIcon,
  ShieldCheck,
  Lightbulb,
  Sun,
  Moon,
  TrendingUp,
  ArrowDown,
  ArrowUp,
  PiggyBank,
  PieChart,
  BadgeCheck,
  Home,
  Briefcase,
  ShoppingCart,
  Car,
  Laptop,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Upload,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const COLORS = [
  "#004ac6",
  "#006e2d",
  "#2563eb",
  "#d52022",
  "#62df7d",
  "#737686",
];

const CATEGORY_ICON = {
  Salary: Briefcase,
  Rent: Home,
  Food: ShoppingCart,
  Transport: Car,
  Business: Laptop,
  default: Receipt,
};

const toMonthKey = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
const monthLabelFor = (key) => {
  if (!key) return "";
  const [y, m] = key.split("-");
  return new Date(Number(y), Number(m) - 1, 1).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
  });
};
const shiftMonthKey = (key, delta) => {
  const [y, m] = key.split("-").map(Number);
  const d = new Date(y, m - 1 + delta, 1);
  return toMonthKey(d);
};

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const transactions = useSelector((s) => s.transactions.list);
  const budgets = useSelector((s) => s.budgets.list);
  const goals = useSelector((s) => s.goals.list);

  const [dark, setDark] = useState(
    () => localStorage.getItem("akiba_dark") === "true",
  );
  const toggleDark = () => {
    const v = !dark;
    setDark(v);
    localStorage.setItem("akiba_dark", String(v));
  };

  const _syncDark = dark;

  const currentMonthKey = toMonthKey(new Date());
  const [selectedMonth, setSelectedMonth] = useState(currentMonthKey);
  const isCurrentMonth = selectedMonth === currentMonthKey;
  const goPrevMonth = () => setSelectedMonth((m) => shiftMonthKey(m, -1));
  const goNextMonth = () => {
    const next = shiftMonthKey(selectedMonth, 1);
    if (next <= currentMonthKey) setSelectedMonth(next);
  };
  const handleMonthPicker = (e) => {
    const v = e.target.value;
    if (!v) return;
    if (v > currentMonthKey) return;
    setSelectedMonth(v);
  };
  const monthLabel = monthLabelFor(selectedMonth);

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const displayName =
    user?.displayName?.split(" ")[0] ||
    user?.name?.split(" ")[0] ||
    user?.email?.split("@")[0] ||
    "there";

  const monthTransactions = transactions.filter((t) =>
    (t.date || "").startsWith(selectedMonth),
  );

  const monthBudgets = budgets.filter((b) => b.month === selectedMonth);

  const income = monthTransactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + Number(t.amount), 0);
  const expenses = monthTransactions
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + Number(t.amount), 0);
  const balance = income - expenses;
  const savingsRate = income > 0 ? ((income - expenses) / income) * 100 : 0;
  const expensePct = income > 0 ? (expenses / income) * 100 : 0;
  const byCat = {};
  monthTransactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      byCat[t.category] = (byCat[t.category] || 0) + Number(t.amount);
    });
  const catEntries = Object.entries(byCat).sort((a, b) => b[1] - a[1]);
  const totalCat = expenses || 1;

  let offset = 0;
  const C = 2 * Math.PI * 38;
  const donut = catEntries.map(([cat, amt], i) => {
    const dash = (amt / totalCat) * C;
    const seg = { cat, amt, color: COLORS[i % COLORS.length], dash, offset };
    offset -= dash;
    return seg;
  });

  const last6 = [];
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
    last6.push({
      label: d.toLocaleString("en", { month: "short" }),
      inc: transactions
        .filter((t) => t.type === "income" && t.date?.startsWith(key))
        .reduce((s, t) => s + Number(t.amount), 0),
      exp: transactions
        .filter((t) => t.type === "expense" && t.date?.startsWith(key))
        .reduce((s, t) => s + Number(t.amount), 0),
    });
  }
  const maxMonth = Math.max(1, ...last6.flatMap((m) => [m.inc, m.exp]));

  const recent = [...monthTransactions]
    .sort((a, b) => (b.date || "").localeCompare(a.date || ""))
    .slice(0, 5);
  const topCat = catEntries[0]?.[0] || "N/A";

  const bg = dark ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900";
  const card = dark ? "bg-gray-800 text-white" : "bg-white text-gray-900";
  const muted = dark ? "text-gray-400" : "text-gray-500";
  const input = dark
    ? "bg-gray-700 border-gray-600 text-white"
    : "bg-white border-gray-200 text-gray-900";
  const chip = dark ? "bg-gray-700 text-gray-300" : "bg-gray-100 text-gray-600";
  const hoverRow = dark ? "hover:bg-gray-700" : "hover:bg-gray-50";
  const divider = dark ? "bg-gray-700" : "bg-gray-100";
  const inner = dark ? "bg-gray-700" : "bg-gray-50";
  const innerTrack = dark ? "bg-gray-700" : "bg-gray-100";
  const blueBox = dark ? "bg-blue-900/30" : "bg-blue-50";

  const NavLink = ({ to, icon: Icon, label, active }) => (
    <Link
      to={to}
      className={`flex items-center px-4 py-3 rounded-lg transition-all ${active ? "bg-blue-600 text-white font-bold" : dark ? "text-gray-300 hover:bg-gray-800 text-sm font-medium" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 text-sm font-medium"}`}
    >
      <Icon size={20} className="mr-3" /> {label}
    </Link>
  );

  return (
    <div className={`min-h-screen ${bg}`}>
      <aside
        className={`hidden lg:flex fixed left-0 top-0 h-full w-64 z-50 flex-col justify-between py-6 shadow-sm border-r ${dark ? "bg-gray-800 border-gray-700" : "bg-white border-slate-200"}`}
      >
        <div>
          <div className="px-6 mb-8 flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
              <Wallet size={20} />
            </div>
            <span className="font-bold text-lg">Akiba</span>
          </div>
          <nav className="px-4 space-y-1">
            <NavLink
              to="/dashboard"
              icon={LayoutDashboard}
              label="Dashboard"
              active
            />
            <NavLink to="/transactions" icon={Receipt} label="Transactions" />
            <NavLink to="/budgets" icon={Wallet} label="Budgets" />
            <NavLink to="/goals" icon={Flag} label="Goals" />
            <NavLink to="/reports" icon={BarChart3} label="Reports" />
            <NavLink to="/settings" icon={SettingsIcon} label="Settings" />
            {user?.email === "mwongedave75@gmail.com" && (
              <NavLink
                to="/admin"
                icon={ShieldCheck}
                label="Admin"
                dark={dark}
              />
            )}
          </nav>
        </div>
        <div className="mx-4 p-4 rounded-xl bg-blue-100 text-blue-900">
          <div className="flex items-center gap-2 mb-1">
            <Lightbulb size={18} className="text-blue-600" />
            <span className="text-[11px] font-bold uppercase text-blue-600">
              Smart Tip
            </span>
          </div>
          <p className="text-xs text-blue-900">
            Save 20% of your M-Pesa inflows automatically
          </p>
        </div>
        <div className="mx-4 mt-4">
          <button
            onClick={handleLogout}
            className="w-full flex items-center px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 font-medium text-sm"
          >
            <LogOut size={20} className="mr-3" />
            Log Out
          </button>
        </div>
      </aside>
      <div className="lg:pl-64">
        <header
          className={`fixed top-0 left-0 lg:left-64 right-0 h-16 backdrop-blur-xl shadow-sm z-40 ${dark ? "bg-gray-900/80" : "bg-white/80"}`}
        >
          <div className="h-16 w-full px-4 lg:px-8 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white lg:hidden">
                <Wallet size={20} />
              </div>
              <span className="font-semibold">Welcome back, {displayName}</span>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={toggleDark}
                className="w-9 h-9 rounded-full bg-gray-100 border flex items-center justify-center"
                title="Toggle dark mode"
              >
                {dark ? (
                  <Moon size={18} className="text-blue-600" />
                ) : (
                  <Sun size={18} className="text-blue-600" />
                )}
              </button>
              <div className="text-right hidden sm:block">
                <span className={`block text-[11px] ${muted}`}>
                  {monthLabel} Balance
                </span>
                <span className="font-semibold tabular-nums">
                  KSh {balance.toLocaleString()}
                </span>
              </div>
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
                {displayName.charAt(0).toUpperCase()}
              </div>
            </div>
          </div>
        </header>

        <main className={`pt-16 pb-20 lg:pb-8 px-4 lg:px-8 ${bg}`}>
          <div className="flex flex-col gap-6 py-6">
            <div
              className={`${card} rounded-xl p-4 shadow-sm flex items-center justify-between gap-3 flex-wrap`}
            >
              <div className="flex items-center gap-2">
                <button
                  onClick={goPrevMonth}
                  className={`w-9 h-9 rounded-lg flex items-center justify-center ${dark ? "bg-gray-700" : "bg-gray-100"}`}
                  title="Previous month"
                >
                  <ChevronLeft size={20} />
                </button>
                <div>
                  <p className="font-bold text-lg leading-tight">
                    {monthLabel}
                  </p>
                  <p className={`text-xs ${muted}`}>
                    {monthTransactions.length} transactions in this month
                  </p>
                </div>
                <button
                  onClick={goNextMonth}
                  disabled={isCurrentMonth}
                  className={`w-9 h-9 rounded-lg flex items-center justify-center disabled:opacity-40 ${dark ? "bg-gray-700" : "bg-gray-100"}`}
                  title={
                    isCurrentMonth
                      ? "You are on the current month"
                      : "Next month"
                  }
                >
                  <ChevronRight size={20} />
                </button>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-blue-600" />
                <input
                  type="month"
                  value={selectedMonth}
                  max={currentMonthKey}
                  onChange={handleMonthPicker}
                  className={`border rounded-lg px-3 py-2 ${input}`}
                />
                <Link
                  to="/reports"
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm"
                >
                  <Upload size={18} />
                  Import CSV
                </Link>
                {!isCurrentMonth && (
                  <button
                    onClick={() => setSelectedMonth(currentMonthKey)}
                    className="px-3 py-2 rounded-lg bg-blue-50 text-blue-700 text-sm font-medium"
                  >
                    Back to this month
                  </button>
                )}
              </div>
            </div>

            <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              <div className={`${card} rounded-xl p-6 shadow-sm`}>
                <div className="flex justify-between mb-4">
                  <span className={`text-xs ${muted} uppercase tracking-wider`}>
                    {monthLabel} Balance
                  </span>
                  <div className="w-10 h-10 rounded-lg bg-green-100 text-green-700 flex items-center justify-center">
                    <Wallet size={20} />
                  </div>
                </div>
                <div className="text-3xl font-bold tabular-nums mb-2">
                  KSh {balance.toLocaleString()}
                </div>
                <div className="flex items-center gap-1.5 text-green-600 text-xs font-medium">
                  <TrendingUp size={16} />
                  <span>
                    {monthTransactions.length === 0
                      ? `No transactions in ${monthLabel}`
                      : `${monthTransactions.length} transactions in ${monthLabel}`}
                  </span>
                </div>
              </div>
              <div className={`${card} rounded-xl p-6 shadow-sm`}>
                <div className="flex justify-between mb-4">
                  <span className={`text-xs ${muted} uppercase tracking-wider`}>
                    {monthLabel} Income
                  </span>
                  <div className="w-10 h-10 rounded-lg bg-green-100 text-green-700 flex items-center justify-center">
                    <ArrowDown size={20} />
                  </div>
                </div>
                <div className="text-3xl font-bold tabular-nums mb-2">
                  KSh {income.toLocaleString()}
                </div>
                <div className="flex items-center gap-1.5 text-green-600 text-xs font-medium">
                  <Receipt size={16} />
                  <span>Salary & Business inflows</span>
                </div>
              </div>
              <div className={`${card} rounded-xl p-6 shadow-sm`}>
                <div className="flex justify-between mb-4">
                  <span className={`text-xs ${muted} uppercase tracking-wider`}>
                    {monthLabel} Expenses
                  </span>
                  <div className="w-10 h-10 rounded-lg bg-red-100 text-red-600 flex items-center justify-center">
                    <ArrowUp size={20} />
                  </div>
                </div>
                <div className="text-3xl font-bold tabular-nums mb-2">
                  KSh {expenses.toLocaleString()}
                </div>
                <div className="flex items-center gap-1.5 text-red-600 text-xs font-medium">
                  <PieChart size={16} />
                  <span>
                    {expensePct.toFixed(0)}% of {monthLabel} income
                  </span>
                </div>
              </div>
              <div className={`${card} rounded-xl p-6 shadow-sm`}>
                <div className="flex justify-between mb-4">
                  <span className={`text-xs ${muted} uppercase tracking-wider`}>
                    Savings Rate — {monthLabel}
                  </span>
                  <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                    <PiggyBank size={20} />
                  </div>
                </div>
                <div className="text-3xl font-bold tabular-nums mb-2">
                  {savingsRate.toFixed(1)}%
                </div>
                <div className="flex items-center gap-1.5 text-blue-600 text-xs font-medium">
                  <BadgeCheck size={16} />
                  <span>
                    KSh {(income - expenses).toLocaleString()} saved in{" "}
                    {monthLabel}
                  </span>
                </div>
              </div>
            </section>

            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div
                className={`lg:col-span-5 ${card} rounded-xl p-6 shadow-sm flex flex-col`}
              >
                <div className="flex justify-between mb-6">
                  <div>
                    <h2 className="font-bold text-lg">Spending by Category</h2>
                    <p className={`text-xs ${muted}`}>{monthLabel} breakdown</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs h-fit ${chip}`}
                  >
                    {catEntries.length} Categories
                  </span>
                </div>
                {catEntries.length === 0 ? (
                  <div className="flex-1 flex flex-col items-center justify-center text-center py-10">
                    <PieChart size={40} className="text-gray-300" />
                    <p className={`text-sm ${muted} mt-3`}>
                      No expenses in {monthLabel}.
                    </p>
                    <Link
                      to="/transactions"
                      className="text-sm text-blue-600 font-semibold mt-1"
                    >
                      Add your first transaction
                    </Link>
                  </div>
                ) : (
                  <div className="flex flex-col gap-5 my-auto">
                    <div className="relative w-44 h-44 mx-auto shrink-0 flex items-center justify-center">
                      <svg
                        className="w-full h-full -rotate-90"
                        viewBox="0 0 100 100"
                      >
                        <circle
                          cx="50"
                          cy="50"
                          r="38"
                          fill="transparent"
                          stroke={dark ? "#374151" : "#e5e7eb"}
                          strokeWidth="14"
                        />
                        {donut.map((s) => (
                          <circle
                            key={s.cat}
                            cx="50"
                            cy="50"
                            r="38"
                            fill="transparent"
                            stroke={s.color}
                            strokeWidth="14"
                            strokeDasharray={`${s.dash} ${C - s.dash}`}
                            strokeDashoffset={s.offset}
                          />
                        ))}
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className={`text-xs uppercase ${muted}`}>
                          Total
                        </span>
                        <span className="font-bold tabular-nums">
                          KSh {(expenses / 1000).toFixed(1)}k
                        </span>
                      </div>
                    </div>
                    <div className="w-full grid gap-3">
                      {donut.map((s) => (
                        <div
                          key={s.cat}
                          className="flex items-center justify-between gap-3"
                        >
                          <span className="flex items-center gap-2 text-sm min-w-0">
                            <span
                              className="w-3 h-3 rounded-full shrink-0"
                              style={{ background: s.color }}
                            />
                            <span className="truncate">{s.cat}</span>
                          </span>
                          <span className="text-sm font-semibold tabular-nums shrink-0 ml-3">
                            KSh {s.amt.toLocaleString()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className={`lg:col-span-7 ${card} rounded-xl p-6 shadow-sm`}>
                <div className="flex justify-between mb-6">
                  <div>
                    <h2 className="font-bold text-lg">Income vs Expenses</h2>
                    <p className={`text-xs ${muted}`}>
                      Last 6 months cashflow (KSh)
                    </p>
                  </div>
                  <div className="flex gap-4 text-xs">
                    <span className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-sm bg-green-600" />{" "}
                      Income
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-sm bg-red-500" />{" "}
                      Expenses
                    </span>
                  </div>
                </div>
                <div className="relative h-60 flex flex-col justify-end">
                  <div className="absolute inset-0 flex flex-col justify-between pb-8 pointer-events-none">
                    {[0, 1, 2, 3].map((i) => (
                      <div key={i} className={`w-full h-px ${divider}`} />
                    ))}
                  </div>
                  <div className="relative z-10 grid grid-cols-6 gap-3 sm:gap-6 items-end h-full pb-8">
                    {last6.map((m) => (
                      <div
                        key={m.label}
                        className="flex items-end gap-1.5 h-full justify-center"
                      >
                        <div
                          className="w-3.5 sm:w-5 bg-green-600 rounded-t-sm"
                          style={{
                            height: `${Math.max(4, (m.inc / maxMonth) * 100)}%`,
                          }}
                          title={`Income: KSh ${m.inc.toLocaleString()}`}
                        />
                        <div
                          className="w-3.5 sm:w-5 bg-red-500 rounded-t-sm"
                          style={{
                            height: `${Math.max(4, (m.exp / maxMonth) * 100)}%`,
                          }}
                          title={`Expenses: KSh ${m.exp.toLocaleString()}`}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-6 gap-3 sm:gap-6 text-center -mt-6">
                    {last6.map((m, i) => (
                      <span
                        key={m.label}
                        className={`text-xs ${i === 5 ? "text-blue-600 font-bold" : muted}`}
                      >
                        {m.label}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className={`lg:col-span-7 ${card} rounded-xl p-6 shadow-sm`}>
                <div className="flex justify-between mb-5">
                  <div>
                    <h2 className="font-bold text-lg">Recent Transactions</h2>
                    <p className={`text-xs ${muted}`}>
                      {monthLabel} — Latest M-Pesa & Bank activity
                    </p>
                  </div>
                  <Link
                    to="/transactions"
                    className={`px-3.5 py-1.5 rounded-lg text-blue-600 text-xs font-medium h-fit ${dark ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-100 hover:bg-gray-200"}`}
                  >
                    View All
                  </Link>
                </div>
                {recent.length === 0 ? (
                  <div className="text-center py-10">
                    <p className={`text-sm ${muted}`}>
                      No transactions in {monthLabel}.
                    </p>
                    <Link
                      to="/transactions"
                      className="text-sm text-blue-600 font-semibold"
                    >
                      Add one or import CSV
                    </Link>
                  </div>
                ) : (
                  <div className="flex flex-col gap-2">
                    {recent.map((t) => {
                      const Icon =
                        CATEGORY_ICON[t.category] || CATEGORY_ICON.default;
                      return (
                        <div
                          key={t.id}
                          className={`flex justify-between p-3.5 rounded-xl ${hoverRow}`}
                        >
                          <div className="flex gap-3.5 min-w-0">
                            <div
                              className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${t.type === "income" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-600"}`}
                            >
                              <Icon size={20} />
                            </div>
                            <div className="min-w-0">
                              <p className="font-semibold truncate">
                                {t.title}
                              </p>
                              <div className="flex gap-2 mt-0.5">
                                <span
                                  className={`px-2 py-0.5 rounded-full text-[11px] ${chip}`}
                                >
                                  {t.category}
                                </span>
                                <span className={`text-xs ${muted}`}>
                                  {t.date}
                                </span>
                              </div>
                            </div>
                          </div>
                          <span
                            className={`font-semibold tabular-nums shrink-0 ml-3 ${t.type === "income" ? "text-green-600" : "text-red-500"}`}
                          >
                            {t.type === "income" ? "+" : "-"}KSh{" "}
                            {Number(t.amount).toLocaleString()}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 flex flex-col gap-6">
                <div className={`${card} rounded-xl p-6 shadow-sm`}>
                  <div className="flex justify-between mb-5">
                    <h2 className="font-bold text-lg">Budget Progress</h2>
                    <span className={`text-xs ${muted}`}>{monthLabel}</span>
                  </div>
                  {monthBudgets.length === 0 ? (
                    <p className={`text-sm ${muted}`}>
                      No budgets in {monthLabel}.{" "}
                      <Link
                        to="/budgets"
                        className="text-blue-600 font-semibold"
                      >
                        Create one
                      </Link>
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {monthBudgets.slice(0, 3).map((b) => {
                        const spent = monthTransactions
                          .filter(
                            (t) =>
                              t.type === "expense" && t.category === b.category,
                          )
                          .reduce((s, t) => s + Number(t.amount), 0);
                        const pct = Math.min(
                          100,
                          (spent / Number(b.limit)) * 100,
                        );
                        return (
                          <div key={b.id}>
                            <div className="flex justify-between mb-1.5">
                              <span className="text-sm font-medium">
                                {b.category}
                              </span>
                              <span
                                className={`text-xs font-bold ${pct >= 100 ? "text-red-600" : pct >= 80 ? "text-yellow-600" : "text-blue-600"}`}
                              >
                                {pct.toFixed(0)}%
                              </span>
                            </div>
                            <div
                              className={`w-full h-2.5 rounded-full overflow-hidden ${innerTrack}`}
                            >
                              <div
                                className={`h-full rounded-full ${pct >= 100 ? "bg-red-500" : pct >= 80 ? "bg-yellow-500" : "bg-blue-600"}`}
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className={`${card} rounded-xl p-6 shadow-sm flex-1`}>
                  <div className="flex justify-between mb-4">
                    <h2 className="font-bold text-lg">Savings Goals</h2>
                    <Flag size={20} className="text-blue-600" />
                  </div>
                  {goals.length === 0 ? (
                    <p className={`text-sm ${muted}`}>
                      No goals yet.{" "}
                      <Link to="/goals" className="text-blue-600 font-semibold">
                        Create one
                      </Link>
                    </p>
                  ) : (
                    <div className="grid gap-4">
                      {goals.slice(0, 2).map((g) => {
                        const pct = Math.min(
                          100,
                          (Number(g.saved) / Number(g.target)) * 100,
                        );
                        return (
                          <div key={g.id} className={`p-4 rounded-xl ${inner}`}>
                            <div className="flex justify-between mb-2">
                              <span className="font-semibold">{g.title}</span>
                              <span className="text-sm font-bold text-green-600">
                                {pct.toFixed(0)}%
                              </span>
                            </div>
                            <div
                              className={`w-full h-2 rounded-full overflow-hidden ${dark ? "bg-gray-600" : "bg-gray-200"}`}
                            >
                              <div
                                className="h-full bg-green-500 rounded-full"
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className={`${blueBox} rounded-xl p-5`}>
                  <p className="text-sm font-bold flex items-center gap-2">
                    <Lightbulb size={16} className="text-amber-500" /> Smart
                    Insight
                  </p>
                  <p
                    className={`text-sm mt-1 ${dark ? "text-gray-300" : "text-gray-600"}`}
                  >
                    {expenses === 0
                      ? `No expenses in ${monthLabel}. Import your M-Pesa statement to get your first insight.`
                      : `In ${monthLabel}, your top spending category is ${topCat}. Check Transactions to see where you can save.`}
                  </p>
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>

      <div
        className={`lg:hidden fixed bottom-0 left-0 right-0 h-16 shadow z-50 ${dark ? "bg-gray-800" : "bg-white"}`}
      >
        <nav className="h-full flex items-center justify-around px-2">
          <Link
            to="/dashboard"
            className="flex flex-col items-center text-blue-600 font-bold"
          >
            <Home size={22} />
            <span className="text-[11px]">Home</span>
          </Link>
          <Link
            to="/transactions"
            className={`flex flex-col items-center ${dark ? "text-gray-400" : "text-gray-500"}`}
          >
            <Receipt size={22} />
            <span className="text-[11px]">Money</span>
          </Link>
          <Link
            to="/budgets"
            className={`flex flex-col items-center ${dark ? "text-gray-400" : "text-gray-500"}`}
          >
            <Wallet size={22} />
            <span className="text-[11px]">Budgets</span>
          </Link>
          <Link
            to="/goals"
            className={`flex flex-col items-center ${dark ? "text-gray-400" : "text-gray-500"}`}
          >
            <Flag size={22} />
            <span className="text-[11px]">Goals</span>
          </Link>
          <Link
            to="/reports"
            className={`flex flex-col items-center ${dark ? "text-gray-400" : "text-gray-500"}`}
          >
            <BarChart3 size={22} />
            <span className="text-[11px]">Reports</span>
          </Link>
        </nav>
      </div>

      <AiChat page="dashboard" dark={dark} />
    </div>
  );
};

export default Dashboard;

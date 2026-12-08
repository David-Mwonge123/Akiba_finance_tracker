import { useState, useMemo, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { addTransaction } from "../store/transactionsSlice.js";
import {
  LayoutDashboard,
  Receipt,
  Wallet,
  Flag,
  BarChart3,
  Lightbulb,
  Sun,
  Moon,
  Home,
  Bot,
  LogOut,
  X,
  Send,
  Download,
  Upload,
  TrendingUp,
  TrendingDown,
  ArrowDown,
  ArrowUp,
  PiggyBank,
  Calendar,
  Search,
  CheckCircle2,
  Minus,
} from "lucide-react";
const NavLink = ({ to, icon: Icon, label, active, dark }) => (
  <Link
    to={to}
    className={`flex items-center px-4 py-3 rounded-lg ${active ? "bg-blue-600 text-white font-bold" : dark ? "text-gray-300 hover:bg-gray-800 text-sm font-medium" : "text-gray-600 hover:bg-gray-100 text-sm font-medium"}`}
  >
    <Icon size={20} className="mr-3" />
    {label}
  </Link>
);
const RANGES = [
  { id: "6m", label: "Last 6 Months" },
  { id: "3m", label: "Last 3 Months" },
  { id: "12m", label: "Last 12 Months" },
  { id: "month", label: "This Month" },
  { id: "all", label: "All Time" },
];
const guessCategory = (details = "") => {
  const d = details.toLowerCase();
  if (
    d.includes("naivas") ||
    d.includes("carrefour") ||
    d.includes("quickmart") ||
    d.includes("chandarana") ||
    d.includes("food") ||
    d.includes("restaurant") ||
    d.includes("kfc") ||
    d.includes("java")
  )
    return "Food";
  if (
    d.includes("kplc") ||
    d.includes("kenya power") ||
    d.includes("rent") ||
    d.includes("landlord") ||
    d.includes("water")
  )
    return "Rent";
  if (
    d.includes("uber") ||
    d.includes("bolt") ||
    d.includes("matatu") ||
    d.includes("fuel") ||
    d.includes("shell") ||
    d.includes("total")
  )
    return "Transport";
  if (d.includes("safaricom") || d.includes("airtime") || d.includes("bundles"))
    return "Transport";
  if (d.includes("salary") || d.includes("payroll")) return "Salary";
  if (d.includes("business") || d.includes("till") || d.includes("paybill"))
    return "Business";
  return "Other";
};
const fmtMonth = (yyyyMm) => {
  const [y, m] = yyyyMm.split("-");
  return new Date(Number(y), Number(m) - 1, 1).toLocaleDateString("en-GB", {
    month: "short",
    year: "numeric",
  });
};

const Reports = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const transactions = useSelector((s) => s.transactions?.list || []);
  const budgets = useSelector((s) => s.budgets?.list || []);
  const goals = useSelector((s) => s.goals?.list || []);

  const [dark, setDark] = useState(
    () => localStorage.getItem("akiba_dark") === "true",
  );
  const toggleDark = () => {
    const v = !dark;
    setDark(v);
    localStorage.setItem("akiba_dark", String(v));
  };
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([
    {
      from: "bot",
      text: "Hi! Ask me: total income, biggest expense category, savings rate, or best month.",
    },
  ]);
  const [range, setRange] = useState("6m");
  const [showRangeMenu, setShowRangeMenu] = useState(false);
  const [categorySearch, setCategorySearch] = useState("");
  const [hoverMonth, setHoverMonth] = useState(null);
  const [toast, setToast] = useState("");
  const [importPreview, setImportPreview] = useState(null);
  const [importError, setImportError] = useState("");
  const fileRef = useRef(null);

  const incomeAll = transactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + Number(t.amount), 0);
  const expensesAll = transactions
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + Number(t.amount), 0);
  const balance = incomeAll - expensesAll;
  const displayName =
    user?.displayName?.split(" ")[0] || user?.email?.split("@")[0] || "Wanjiku";
  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3000);
  };
  const filtered = useMemo(() => {
    if (range === "all") return transactions;
    const now = new Date();
    let from = new Date();
    if (range === "month")
      from = new Date(now.getFullYear(), now.getMonth(), 1);
    if (range === "3m")
      from = new Date(now.getFullYear(), now.getMonth() - 2, 1);
    if (range === "6m")
      from = new Date(now.getFullYear(), now.getMonth() - 5, 1);
    if (range === "12m")
      from = new Date(now.getFullYear(), now.getMonth() - 11, 1);
    const fromStr = from.toISOString().slice(0, 10);
    return transactions.filter((t) => t.date >= fromStr);
  }, [transactions, range]);

  const totalIncome = filtered
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + Number(t.amount), 0);
  const totalExpenses = filtered
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + Number(t.amount), 0);
  const netSavings = totalIncome - totalExpenses;
  const savingsRate =
    totalIncome > 0 ? ((netSavings / totalIncome) * 100).toFixed(1) : "0.0";
  const prevTotal = useMemo(() => {
    const prev = transactions.filter((t) => !filtered.includes(t));
    return {
      income: prev
        .filter((t) => t.type === "income")
        .reduce((s, t) => s + Number(t.amount), 0),
      expenses: prev
        .filter((t) => t.type === "expense")
        .reduce((s, t) => s + Number(t.amount), 0),
    };
  }, [transactions, filtered]);
  const incomeTrend =
    prevTotal.income > 0
      ? (((totalIncome - prevTotal.income) / prevTotal.income) * 100).toFixed(1)
      : "0.0";
  const expenseTrend =
    prevTotal.expenses > 0
      ? (
          ((totalExpenses - prevTotal.expenses) / prevTotal.expenses) *
          100
        ).toFixed(1)
      : "0.0";
  const monthly = useMemo(() => {
    const map = {};
    filtered.forEach((t) => {
      const key = (t.date || "").slice(0, 7);
      if (!key) return;
      if (!map[key]) map[key] = { month: key, income: 0, expenses: 0 };
      if (t.type === "income") map[key].income += Number(t.amount);
      else map[key].expenses += Number(t.amount);
    });
    return Object.values(map)
      .sort((a, b) => a.month.localeCompare(b.month))
      .map((m) => ({ ...m, savings: m.income - m.expenses }));
  }, [filtered]);

  const maxChart = Math.max(
    1,
    ...monthly.map((m) => Math.max(m.income, m.expenses)),
  );
  const bestMonth = monthly.length
    ? [...monthly].sort((a, b) => b.savings - a.savings)[0]
    : null;
  const categoryRows = useMemo(() => {
    const map = {};
    filtered.forEach((t) => {
      const c = t.category || "Other";
      if (!map[c])
        map[c] = { category: c, count: 0, income: 0, expenses: 0, total: 0 };
      map[c].count += 1;
      if (t.type === "income") {
        map[c].income += Number(t.amount);
        map[c].total += Number(t.amount);
      } else {
        map[c].expenses += Number(t.amount);
        map[c].total -= Number(t.amount);
      }
    });
    const totalAbs =
      Object.values(map).reduce((s, r) => s + Math.abs(r.total), 0) || 1;
    return Object.values(map)
      .map((r) => ({
        ...r,
        pct: ((Math.abs(r.total) / totalAbs) * 100).toFixed(1),
        isIncome: r.income >= r.expenses,
      }))
      .sort((a, b) => Math.abs(b.total) - Math.abs(a.total))
      .filter((r) =>
        r.category.toLowerCase().includes(categorySearch.toLowerCase()),
      );
  }, [filtered, categorySearch]);

  const topExpenseCat = categoryRows
    .filter((r) => !r.isIncome)
    .sort((a, b) => Math.abs(b.total) - Math.abs(a.total))[0];
  const exportCSV = () => {
    const header = "Date,Title,Category,Method,Type,Amount,Note\n";
    const rows = filtered
      .map(
        (t) =>
          `${t.date},"${(t.title || "").replace(/"/g, "")}",${t.category},${t.method},${t.type},${t.amount},"${(t.note || "").replace(/"/g, "")}"`,
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `akiba-report-${range}.csv`;
    a.click();
    showToast(`Exported ${filtered.length} transactions to CSV.`);
  };
  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError("");
    try {
      const text = await file.text();
      const lines = text.split(/\r?\n/).filter((l) => l.trim());
      if (lines.length < 2) throw new Error("File is empty or has no rows.");
      const header = lines[0].toLowerCase();
      const isSafaricom =
        header.includes("receipt") ||
        header.includes("completion time") ||
        header.includes("paid in");
      const parsed = [];
      for (let i = 1; i < lines.length; i++) {
        const cols =
          lines[i]
            .match(/(".*?"|[^",]+)(?=\s*,|\s*$)/g)
            ?.map((c) => c.replace(/^"|"$/g, "").trim()) || [];
        if (isSafaricom) {
          // Safaricom: Receipt, Completion Time, Details, Status, Paid In, Withdrawn, Balance
          const [receipt, completionTime, details, , paidIn, withdrawn] = cols;
          if (!completionTime || !details) continue;
          const date = completionTime.slice(0, 10);
          const paid = Number((paidIn || "0").replace(/,/g, "")) || 0;
          const wd = Number((withdrawn || "0").replace(/,/g, "")) || 0;
          if (paid === 0 && wd === 0) continue;
          const isIncome = paid > 0;
          parsed.push({
            title: details,
            amount: isIncome ? paid : wd,
            type: isIncome ? "income" : "expense",
            category: guessCategory(details),
            method: "Mpesa",
            date,
            note: `M-Pesa ${receipt || ""}`.trim(),
            receipt: receipt || "",
          });
        } else {
          // Akiba: Date, Title, Category, Method, Type, Amount, Note
          const [date, title, category, method, type, amount, note] = cols;
          if (!date || !title || !amount) continue;
          parsed.push({
            title,
            amount: Number(amount),
            type: type || "expense",
            category: category || "Other",
            method: method || "Mpesa",
            date,
            note: note || "",
            receipt: "",
          });
        }
      }
      // Dedupe: skip if same receipt OR same date+title+amount already exists
      const existingReceipts = new Set(
        transactions.map((t) => (t.note || "").replace("M-Pesa ", "")),
      );
      const newOnes = parsed.filter((p) => {
        if (p.receipt && existingReceipts.has(p.receipt)) return false;
        return !transactions.some(
          (t) =>
            t.date === p.date &&
            t.title === p.title &&
            Number(t.amount) === Number(p.amount),
        );
      });
      setImportPreview({
        all: parsed,
        toImport: newOnes,
        skipped: parsed.length - newOnes.length,
        isSafaricom,
      });
    } catch (err) {
      setImportError(
        "Could not read this file. Try a Safaricom M-Pesa CSV or an Akiba export CSV.",
      );
    }
    e.target.value = "";
  };
  const confirmImport = () => {
    importPreview.toImport.forEach((t) => {
      dispatch(
        addTransaction({
          ...t,
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          note: t.note,
        }),
      );
    });
    showToast(
      `Imported ${importPreview.toImport.length} transactions. ${importPreview.skipped} duplicates skipped.`,
    );
    setImportPreview(null);
  };
  const handleChatSend = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const q = chatInput.toLowerCase();
    let reply =
      "Try: 'total income', 'biggest expense', 'savings rate', or 'best month'.";
    if (q.includes("income"))
      reply = `Total income in this period: KSh ${totalIncome.toLocaleString()} from ${filtered.filter((t) => t.type === "income").length} transactions.`;
    else if (q.includes("expense") || q.includes("spend"))
      reply = topExpenseCat
        ? `Your biggest expense category is ${topExpenseCat.category} — KSh ${Math.abs(topExpenseCat.total).toLocaleString()} (${topExpenseCat.pct}% of total).`
        : "No expenses in this period yet.";
    else if (q.includes("saving") || q.includes("rate"))
      reply = `Net savings: KSh ${netSavings.toLocaleString()}. Savings rate: ${savingsRate}%. ${Number(savingsRate) >= 20 ? "Excellent — above the 20% rule!" : "Try to push it toward 20% by cutting your top expense."}`;
    else if (q.includes("best") || q.includes("month"))
      reply = bestMonth
        ? `Best month was ${fmtMonth(bestMonth.month)} — you saved KSh ${bestMonth.savings.toLocaleString()}.`
        : "Add some transactions and I'll find your best month.";
    else if (q.includes("balance"))
      reply = `Total balance: KSh ${balance.toLocaleString()}. This period: Income KSh ${totalIncome.toLocaleString()}, Expenses KSh ${totalExpenses.toLocaleString()}.`;
    setChatMessages([
      ...chatMessages,
      { from: "you", text: chatInput },
      { from: "bot", text: reply },
    ]);
    setChatInput("");
  };
  const bg = dark ? "bg-gray-900 text-white" : "bg-[#f7f9fb] text-gray-900";
  const card = dark ? "bg-gray-800 text-white" : "bg-white text-gray-900";
  const input = dark
    ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
    : "bg-white border-gray-200 text-gray-900";
  const muted = dark ? "text-gray-400" : "text-gray-500";
  const W = 720,
    H = 260,
    BASE = 226,
    MAX_H = 190;
  const barW = monthly.length
    ? Math.min(22, (W - 80) / (monthly.length * 2.5))
    : 22;
  return (
    <div className={`min-h-screen ${bg}`}>
      <aside
        className={`hidden lg:flex fixed left-0 top-0 h-full w-64 z-50 flex-col justify-between py-6 shadow-sm ${dark ? "bg-gray-800" : "bg-white"}`}
      >
        <div>
          <div className="px-6 mb-8 flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
              A
            </div>
            <span className="font-bold text-lg">Akiba</span>
          </div>
          <nav className="px-4 space-y-1">
            <NavLink
              to="/dashboard"
              icon={LayoutDashboard}
              label="Dashboard"
              dark={dark}
            />
            <NavLink
              to="/transactions"
              icon={Receipt}
              label="Transactions"
              dark={dark}
            />
            <NavLink to="/budgets" icon={Wallet} label="Budgets" dark={dark} />
            <NavLink to="/goals" icon={Flag} label="Goals" dark={dark} />
            <NavLink
              to="/reports"
              icon={BarChart3}
              label="Reports"
              active
              dark={dark}
            />
          </nav>
        </div>
        <div className="mx-4 p-4 rounded-xl bg-blue-100 text-blue-900">
          <div className="flex items-center gap-2 mb-1">
            <Lightbulb size={18} />
            <span className="text-[11px] font-bold uppercase">Smart Tip</span>
          </div>
          <p className="text-xs">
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
              <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white lg:hidden font-bold">
                A
              </div>
              <span className="font-semibold">Welcome back, {displayName}</span>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={toggleDark}
                className="w-9 h-9 rounded-full bg-gray-100 border flex items-center justify-center"
              >
                {dark ? (
                  <Moon size={18} className="text-blue-600" />
                ) : (
                  <Sun size={18} className="text-blue-600" />
                )}
              </button>
              <div className="text-right hidden sm:block">
                <span className={`block text-[11px] ${muted}`}>
                  Total Balance
                </span>
                <span className="font-semibold">
                  KSh {balance.toLocaleString()}
                </span>
              </div>
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
                {displayName.charAt(0).toUpperCase()}
              </div>
            </div>
          </div>
        </header>
        <main className="pt-16 pb-20 lg:pb-8 px-4 lg:px-8">
          <div className="flex flex-col w-full gap-6">
            {/* Top bar */}
            <div
              className={`${card} rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-6`}
            >
              <div className="flex flex-wrap items-center gap-4">
                <div className="relative">
                  <button
                    onClick={() => setShowRangeMenu(!showRangeMenu)}
                    className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 px-4 py-2.5 rounded-lg font-medium"
                  >
                    <Calendar size={20} className="text-blue-600" />
                    <span>{RANGES.find((r) => r.id === range)?.label}</span>
                    <span className="text-xs">▼</span>
                  </button>
                  {showRangeMenu && (
                    <div
                      className={`${card} absolute left-0 mt-2 w-72 rounded-xl shadow-xl p-2 z-30 border`}
                    >
                      {RANGES.map((r) => (
                        <button
                          key={r.id}
                          onClick={() => {
                            setRange(r.id);
                            setShowRangeMenu(false);
                          }}
                          className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between ${range === r.id ? "bg-blue-50 text-blue-700 font-medium" : "hover:bg-gray-100 dark:hover:bg-gray-700"}`}
                        >
                          <span>{r.label}</span>
                          {range === r.id && (
                            <span className="text-blue-600">✓</span>
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-[11px] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-600" /> KSh
                  Currency
                </span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  ref={fileRef}
                  type="file"
                  accept=".csv"
                  className="hidden"
                  onChange={handleFile}
                />
                <button
                  onClick={() => fileRef.current?.click()}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 font-medium"
                >
                  <Upload size={18} />
                  <span>Import CSV</span>
                </button>
                <button
                  onClick={exportCSV}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-sm"
                >
                  <Download size={18} />
                  <span>Export CSV</span>
                </button>
              </div>
            </div>
            {importError && (
              <p className="bg-red-50 text-red-600 text-sm px-3 py-2 rounded-lg">
                {importError}
              </p>
            )}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div
                className={`${card} rounded-2xl p-6 shadow-sm flex items-center justify-between`}
              >
                <div>
                  <span className={`block text-[11px] ${muted} uppercase`}>
                    Total {RANGES.find((r) => r.id === range)?.label} Income
                  </span>
                  <span className="block mt-1 text-2xl font-semibold tabular-nums">
                    KSh {totalIncome.toLocaleString()}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 mt-2 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${Number(incomeTrend) >= 0 ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600"}`}
                  >
                    {Number(incomeTrend) >= 0 ? (
                      <TrendingUp size={14} />
                    ) : (
                      <TrendingDown size={14} />
                    )}{" "}
                    {Number(incomeTrend) >= 0 ? "+" : ""}
                    {incomeTrend}% vs prev
                  </span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <ArrowDown size={24} />
                </div>
              </div>
              <div
                className={`${card} rounded-2xl p-6 shadow-sm flex items-center justify-between`}
              >
                <div>
                  <span className={`block text-[11px] ${muted} uppercase`}>
                    Total {RANGES.find((r) => r.id === range)?.label} Expenses
                  </span>
                  <span className="block mt-1 text-2xl font-semibold tabular-nums">
                    KSh {totalExpenses.toLocaleString()}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 mt-2 px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${Number(expenseTrend) <= 0 ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600"}`}
                  >
                    {Number(expenseTrend) <= 0 ? (
                      <TrendingDown size={14} />
                    ) : (
                      <TrendingUp size={14} />
                    )}{" "}
                    {Number(expenseTrend) >= 0 ? "+" : ""}
                    {expenseTrend}% vs prev
                  </span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                  <ArrowUp size={24} />
                </div>
              </div>
              <div
                className={`${card} rounded-2xl p-6 shadow-sm flex items-center justify-between`}
              >
                <div>
                  <span className={`block text-[11px] ${muted} uppercase`}>
                    Net Savings
                  </span>
                  <span className="block mt-1 text-2xl font-semibold text-blue-600 tabular-nums">
                    KSh {netSavings.toLocaleString()}
                  </span>
                  <span className="inline-flex items-center gap-1 mt-2 px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[11px] font-semibold">
                    {savingsRate}% Savings Rate
                  </span>
                </div>
                <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                  <PiggyBank size={24} />
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

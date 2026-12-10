import { useState, useMemo, useRef } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { addTransactionToFirebase } from "../services/transactionsService.js";
import {
  LayoutDashboard,
  Receipt,
  Wallet,
  Flag,
  BarChart3,
  Settings as SettingsIcon,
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
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const uid = user?.uid;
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
  const [importing, setImporting] = useState(false);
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

  const confirmImport = async () => {
    if (!uid) return;
    if (!importPreview?.toImport?.length) {
      setImportPreview(null);
      return;
    }
    setImporting(true);
    try {
      for (const t of importPreview.toImport) {
        await addTransactionToFirebase(uid, {
          title: t.title,
          amount: Number(t.amount),
          type: t.type,
          category: t.category,
          method: t.method,
          date: t.date,
          note: t.note,
        });
      }
      showToast(
        `Imported ${importPreview.toImport.length} transactions to Firebase. ${importPreview.skipped} duplicates skipped.`,
      );
      setImportPreview(null);
    } catch (err) {
      console.error(err);
      showToast("Could not import. Check internet and try again.");
    } finally {
      setImporting(false);
    }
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
            <NavLink
              to="/settings"
              icon={SettingsIcon}
              label="Settings"
              dark={dark}
            />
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
            <div
              className={`${card} rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-6`}
            >
              <div className="flex flex-wrap items-center gap-4">
                <div className="relative">
                  <button
                    onClick={() => setShowRangeMenu(!showRangeMenu)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium ${dark ? "bg-gray-700" : "bg-gray-100"}`}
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
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium ${dark ? "bg-gray-700 hover:bg-gray-600" : "bg-gray-100 hover:bg-gray-200"}`}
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
                <div className="w-12 h-12 rounded-xl bg-green-100 text-green-700 flex items-center justify-center shrink-0">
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
            <section className={`${card} rounded-2xl p-6 shadow-sm`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <span className="text-[11px] text-blue-600 uppercase font-semibold">
                    01 / Cash Flow Overview
                  </span>
                  <h2 className="text-xl font-semibold mt-0.5">
                    Monthly Summary Chart
                  </h2>
                </div>
                <div className="flex items-center gap-4 text-xs">
                  <span className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-sm bg-green-600" /> Income
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-sm bg-red-500" /> Expenses
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-3 h-0.5 bg-blue-600 rounded-full" /> Net
                    Savings
                  </span>
                </div>
              </div>
              {monthly.length === 0 ? (
                <p className={`text-center py-12 ${muted}`}>
                  No transactions in this period. Add some, or import a
                  Safaricom CSV above.
                </p>
              ) : (
                <div className="relative w-full overflow-x-auto">
                  <svg
                    className="w-full h-64 min-w-[560px] overflow-visible"
                    viewBox={`0 0 ${W} ${H}`}
                  >
                    {[100, 75, 50, 25, 0].map((v, i) => (
                      <g key={v}>
                        <text
                          x="8"
                          y={30 + i * 50}
                          fontSize="11"
                          fill={dark ? "#9ca3af" : "#6b7280"}
                        >
                          {Math.round((maxChart * v) / 100 / 1000)}k
                        </text>
                        <line
                          x1="48"
                          x2="700"
                          y1={26 + i * 50}
                          y2={26 + i * 50}
                          stroke={dark ? "#374151" : "#e5e7eb"}
                          strokeDasharray="4 4"
                        />
                      </g>
                    ))}
                    {monthly.map((m, i) => {
                      const cx =
                        80 + i * ((W - 120) / Math.max(1, monthly.length));
                      const incH = (m.income / maxChart) * MAX_H;
                      const expH = (m.expenses / maxChart) * MAX_H;
                      const savY = BASE - (m.savings / maxChart) * MAX_H;
                      return (
                        <g
                          key={m.month}
                          onMouseEnter={() => setHoverMonth(m)}
                          onMouseLeave={() => setHoverMonth(null)}
                          className="cursor-pointer"
                        >
                          <rect
                            x={cx}
                            y={BASE - incH}
                            width={barW}
                            height={incH}
                            rx="4"
                            fill="#059669"
                          />
                          <rect
                            x={cx + barW + 4}
                            y={BASE - expH}
                            width={barW}
                            height={expH}
                            rx="4"
                            fill="#ef4444"
                          />
                          <circle
                            cx={cx + barW}
                            cy={Math.max(26, Math.min(BASE, savY))}
                            r="5"
                            fill="#2563eb"
                            stroke="white"
                            strokeWidth="2"
                          />
                          <text
                            x={cx + barW}
                            y={248}
                            fontSize="12"
                            textAnchor="middle"
                            fill={dark ? "#9ca3af" : "#6b7280"}
                          >
                            {new Date(m.month + "-01").toLocaleDateString(
                              "en-GB",
                              { month: "short" },
                            )}
                          </text>
                        </g>
                      );
                    })}
                    <polyline
                      points={monthly
                        .map((m, i) => {
                          const cx =
                            80 + i * ((W - 120) / Math.max(1, monthly.length));
                          return `${cx + barW},${Math.max(26, Math.min(BASE, BASE - (m.savings / maxChart) * MAX_H))}`;
                        })
                        .join(" ")}
                      fill="none"
                      stroke="#2563eb"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {hoverMonth && (
                    <div className="absolute top-2 right-2 bg-gray-900 text-white px-3.5 py-2.5 rounded-xl shadow-lg z-20 min-w-[190px]">
                      <div className="text-[11px] uppercase text-blue-300 mb-1">
                        {fmtMonth(hoverMonth.month)}
                      </div>
                      <div className="flex justify-between gap-4 text-sm">
                        <span>Income:</span>
                        <span className="font-medium tabular-nums">
                          KSh {hoverMonth.income.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4 text-sm">
                        <span>Expenses:</span>
                        <span className="font-medium tabular-nums">
                          KSh {hoverMonth.expenses.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between gap-4 text-sm mt-1 pt-1 border-t border-white/20">
                        <span>Net:</span>
                        <span className="font-medium tabular-nums text-green-300">
                          KSh {hoverMonth.savings.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </section>
            <section className={`${card} rounded-2xl p-6 shadow-sm`}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <span className="text-[11px] text-blue-600 uppercase font-semibold">
                    02 / Detailed Ledger
                  </span>
                  <h2 className="text-xl font-semibold mt-0.5">
                    Category Breakdown
                  </h2>
                </div>
                <div
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg ${dark ? "bg-gray-700" : "bg-gray-100"}`}
                >
                  <Search size={18} className={muted} />
                  <input
                    value={categorySearch}
                    onChange={(e) => setCategorySearch(e.target.value)}
                    placeholder="Filter categories..."
                    className="bg-transparent outline-none text-sm w-44"
                  />
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className={`text-[11px] uppercase ${muted}`}>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4 text-right">Count</th>
                      <th className="py-3 px-4 text-right">Total (KSh)</th>
                      <th className="py-3 px-4 text-right">% of Total</th>
                      <th className="py-3 px-4 text-right">Type</th>
                    </tr>
                  </thead>
                  <tbody>
                    {categoryRows.length === 0 && (
                      <tr>
                        <td colSpan="5" className={`py-8 text-center ${muted}`}>
                          No categories in this period.
                        </td>
                      </tr>
                    )}
                    {categoryRows.map((r) => (
                      <tr
                        key={r.category}
                        className="border-t border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50"
                      >
                        <td className="py-3.5 px-4">
                          <span className="font-semibold">{r.category}</span>
                          <span className={`block text-xs ${muted}`}>
                            {r.isIncome ? "Income" : "Expense"}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right tabular-nums">
                          {r.count}
                        </td>
                        <td
                          className={`py-3.5 px-4 text-right tabular-nums font-semibold ${r.isIncome ? "text-green-600" : "text-red-500"}`}
                        >
                          {r.isIncome ? "+" : "-"}KSh{" "}
                          {Math.abs(r.total).toLocaleString()}
                        </td>
                        <td className="py-3.5 px-4 text-right tabular-nums">
                          {r.pct}%
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold ${r.isIncome ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"}`}
                          >
                            {r.isIncome ? (
                              <TrendingUp size={14} />
                            ) : (
                              <TrendingDown size={14} />
                            )}{" "}
                            {r.isIncome ? "Income" : "Expense"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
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
            className="flex flex-col items-center text-gray-500"
          >
            <Home size={22} />
            <span className="text-[11px]">Home</span>
          </Link>
          <Link
            to="/transactions"
            className="flex flex-col items-center text-gray-500"
          >
            <Receipt size={22} />
            <span className="text-[11px]">Money</span>
          </Link>
          <Link
            to="/budgets"
            className="flex flex-col items-center text-gray-500"
          >
            <Wallet size={22} />
            <span className="text-[11px]">Budgets</span>
          </Link>
          <Link
            to="/goals"
            className="flex flex-col items-center text-gray-500"
          >
            <Flag size={22} />
            <span className="text-[11px]">Goals</span>
          </Link>
          <Link
            to="/reports"
            className="flex flex-col items-center text-blue-600 font-bold"
          >
            <BarChart3 size={22} />
            <span className="text-[11px]">Reports</span>
          </Link>
        </nav>
      </div>
      {importPreview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div
            className={`${card} rounded-2xl shadow-xl w-full max-w-lg p-6 max-h-[85vh] overflow-y-auto`}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">
                Import Preview —{" "}
                {importPreview.isSafaricom ? "Safaricom M-Pesa" : "Akiba"} CSV
              </h3>
              <button
                onClick={() => setImportPreview(null)}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
              >
                <X size={18} />
              </button>
            </div>
            <p className={`text-sm ${muted} mb-3`}>
              Found {importPreview.all.length} rows.{" "}
              <span className="text-green-600 font-medium">
                {importPreview.toImport.length} new
              </span>{" "}
              •{" "}
              <span className="text-red-500 font-medium">
                {importPreview.skipped} duplicates skipped
              </span>
            </p>
            <div className="space-y-2 mb-4 max-h-64 overflow-y-auto">
              {importPreview.toImport.slice(0, 20).map((t, i) => (
                <div
                  key={i}
                  className="flex justify-between text-sm border-b pb-2"
                >
                  <span className="truncate mr-2">
                    {t.title} • {t.date}
                  </span>
                  <span
                    className={`font-semibold shrink-0 ${t.type === "income" ? "text-green-600" : "text-red-500"}`}
                  >
                    {t.type === "income" ? "+" : "-"}KSh{" "}
                    {Number(t.amount).toLocaleString()}{" "}
                    <span className={`text-xs ${muted}`}>[{t.category}]</span>
                  </span>
                </div>
              ))}
              {importPreview.toImport.length > 20 && (
                <p className={`text-xs ${muted}`}>
                  + {importPreview.toImport.length - 20} more...
                </p>
              )}
            </div>
            <p className={`text-xs ${muted} mb-4`}>
              Categories are auto-guessed from Details. You can fix any wrong
              ones in Transactions after import.
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setImportPreview(null)}
                className="px-4 py-2 rounded-lg bg-gray-100"
              >
                Cancel
              </button>
              <button
                onClick={confirmImport}
                disabled={importing}
                className="px-5 py-2 rounded-lg bg-blue-600 text-white font-medium disabled:opacity-50"
              >
                {importing
                  ? "Importing..."
                  : `Import ${importPreview.toImport.length} Transactions`}
              </button>
            </div>
          </div>
        </div>
      )}
      {toast && (
        <div className="fixed bottom-20 lg:bottom-6 right-6 bg-gray-900 text-white px-4 py-3 rounded-xl shadow-xl flex items-center gap-3 z-50">
          <CheckCircle2 size={20} className="text-green-400" />
          <span className="text-sm">{toast}</span>
        </div>
      )}
      {chatOpen && (
        <div
          className={`fixed bottom-24 right-6 z-50 w-[320px] max-w-[90vw] rounded-2xl shadow-2xl overflow-hidden ${dark ? "bg-gray-800" : "bg-white"}`}
        >
          <div className="bg-blue-600 text-white p-4 flex justify-between items-center">
            <span className="font-bold flex items-center gap-2">
              <Bot size={20} /> Akiba Assistant
            </span>
            <button onClick={() => setChatOpen(false)}>
              <X size={20} />
            </button>
          </div>
          <div className="h-64 overflow-y-auto p-3 space-y-2">
            {chatMessages.map((m, i) => (
              <div
                key={i}
                className={`p-2 rounded-lg text-sm max-w-[85%] ${m.from === "bot" ? "bg-gray-100 text-gray-800" : "bg-blue-600 text-white ml-auto"}`}
              >
                {m.text}
              </div>
            ))}
          </div>
          <form onSubmit={handleChatSend} className="flex p-2 gap-2 border-t">
            <input
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask about reports..."
              className={`flex-1 border rounded-lg px-3 py-2 text-sm ${input}`}
            />
            <button className="bg-blue-600 text-white p-2 rounded-lg">
              <Send size={18} />
            </button>
          </form>
        </div>
      )}
      <div className="fixed bottom-20 lg:bottom-8 right-6 z-50">
        <button
          onClick={() => setChatOpen(!chatOpen)}
          className="w-14 h-14 rounded-full bg-blue-600 text-white shadow-lg flex items-center justify-center"
        >
          <Bot size={24} />
        </button>
      </div>
    </div>
  );
};
export default Reports;

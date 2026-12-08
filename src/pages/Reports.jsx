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
};

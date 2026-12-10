import { useState, useMemo } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import {
  addTransactionToFirebase,
  updateTransactionInFirebase,
  deleteTransactionFromFirebase,
} from "../services/transactionsService.js";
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
  ArrowDown,
  ArrowUp,
  PiggyBank,
  Home,
  Bot,
  LogOut,
  X,
  Send,
  Download,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Calendar,
} from "lucide-react";

const BASE_CATEGORIES = ["Salary", "Rent", "Food", "Transport", "Business"];
const METHODS = ["Mpesa", "Cash", "Bank", "Card"];
const NavLink = ({ to, icon: Icon, label, active, dark }) => (
  <Link
    to={to}
    className={`flex items-center px-4 py-3 rounded-lg ${active ? "bg-blue-600 text-white font-bold" : dark ? "text-gray-300 hover:bg-gray-800 text-sm font-medium" : "text-gray-600 hover:bg-gray-100 text-sm font-medium"}`}
  >
    <Icon size={20} className="mr-3" />
    {label}
  </Link>
);

const toMonthKey = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
const monthLabel = (key) => {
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

const Transactions = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const uid = user?.uid;
  const transactions = useSelector((s) => s.transactions.list);
  const loaded = useSelector((s) => s.transactions.loaded);
  const customCategories = useSelector(
    (s) => s.transactions.customCategories || [],
  );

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
      text: "Hi! Ask me: balance, income, spending on Food, or tips to save. I use your real data.",
    },
  ]);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("Food");
  const [customCategory, setCustomCategory] = useState("");
  const [method, setMethod] = useState("Mpesa");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [note, setNote] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterMethod, setFilterMethod] = useState("all");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [sortBy, setSortBy] = useState("newest");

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

  const ALL_CATEGORIES = [...BASE_CATEGORIES, ...customCategories, "Other"];

  const monthTransactions = useMemo(
    () => transactions.filter((t) => (t.date || "").startsWith(selectedMonth)),
    [transactions, selectedMonth],
  );

  const income = monthTransactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + Number(t.amount), 0);
  const expenses = monthTransactions
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + Number(t.amount), 0);
  const balance = income - expenses;

  const displayName =
    user?.displayName?.split(" ")[0] || user?.email?.split("@")[0] || "there";

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const filtered = useMemo(() => {
    let list = monthTransactions.filter((t) => {
      if (
        search &&
        !t.title.toLowerCase().includes(search.toLowerCase()) &&
        !(t.note || "").toLowerCase().includes(search.toLowerCase())
      )
        return false;
      if (filterType !== "all" && t.type !== filterType) return false;
      if (filterCategory !== "all" && t.category !== filterCategory)
        return false;
      if (filterMethod !== "all" && t.method !== filterMethod) return false;
      if (fromDate && t.date < fromDate) return false;
      if (toDate && t.date > toDate) return false;
      return true;
    });
    if (sortBy === "newest") list.sort((a, b) => b.date.localeCompare(a.date));
    if (sortBy === "oldest") list.sort((a, b) => a.date.localeCompare(b.date));
    if (sortBy === "highest")
      list.sort((a, b) => Number(b.amount) - Number(a.amount));
    if (sortBy === "lowest")
      list.sort((a, b) => Number(a.amount) - Number(b.amount));
    return list;
  }, [
    monthTransactions,
    search,
    filterType,
    filterCategory,
    filterMethod,
    fromDate,
    toDate,
    sortBy,
  ]);

  const resetForm = () => {
    setTitle("");
    setAmount("");
    setType("expense");
    setCategory("Food");
    setCustomCategory("");
    setMethod("Mpesa");
    setNote("");
    setDate(new Date().toISOString().slice(0, 10));
    setEditingId(null);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!uid) return setError("You must be logged in.");
    if (!title.trim()) return setError("Please enter a title.");
    if (!amount || Number(amount) <= 0)
      return setError("Amount must be greater than 0.");
    if (!date) return setError("Please pick a date.");
    if (date > new Date().toISOString().slice(0, 10))
      return setError("Date cannot be in the future.");

    let finalCategory = category;
    if (category === "Other") {
      if (!customCategory.trim())
        return setError(
          "You chose Other — please type your category (e.g. Church, School Fees).",
        );
      finalCategory = customCategory.trim();
    }
    const data = {
      title: title.trim(),
      amount: Number(amount),
      type,
      category: finalCategory,
      method,
      date,
      note: note.trim(),
    };
    setSaving(true);
    try {
      if (editingId) await updateTransactionInFirebase(uid, editingId, data);
      else await addTransactionToFirebase(uid, data);
      resetForm();
      setSelectedMonth((date || "").slice(0, 7));
    } catch (err) {
      console.error(err);
      setError(
        "Could not save to Firebase. Check your internet and try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (t) => {
    setEditingId(t.id);
    setTitle(t.title);
    setAmount(t.amount);
    setType(t.type);
    if (
      BASE_CATEGORIES.includes(t.category) ||
      customCategories.includes(t.category)
    ) {
      setCategory(t.category);
      setCustomCategory("");
    } else {
      setCategory("Other");
      setCustomCategory(t.category);
    }
    setMethod(t.method || "Mpesa");
    setDate(t.date);
    setNote(t.note || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!uid) return;
    if (window.confirm("Delete this transaction? This cannot be undone.")) {
      try {
        await deleteTransactionFromFirebase(uid, id);
      } catch (err) {
        console.error(err);
        alert("Could not delete. Try again.");
      }
    }
  };

  const exportCSV = () => {
    const header = "Date,Title,Category,Method,Type,Amount,Note\n";
    const rows = filtered
      .map(
        (t) =>
          `${t.date},"${t.title}",${t.category},${t.method},${t.type},${t.amount},"${(t.note || "").replace(/"/g, "")}"`,
      )
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `akiba-transactions-${selectedMonth}.csv`;
    a.click();
  };

  const handleChatSend = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const q = chatInput.toLowerCase();
    let reply =
      "Try: 'balance', 'income', 'spending on Food', 'top expense', or 'how to save'.";
    if (q.includes("balance"))
      reply = `Your balance for ${monthLabel(selectedMonth)} is KSh ${balance.toLocaleString()}. Income KSh ${income.toLocaleString()}, Expenses KSh ${expenses.toLocaleString()}.`;
    else if (q.includes("income"))
      reply = `Total income in ${monthLabel(selectedMonth)}: KSh ${income.toLocaleString()} from ${monthTransactions.filter((t) => t.type === "income").length} transactions.`;
    else if (q.includes("top") || q.includes("biggest")) {
      const top = [...monthTransactions].sort(
        (a, b) => Number(b.amount) - Number(a.amount),
      )[0];
      reply = top
        ? `Your biggest transaction in ${monthLabel(selectedMonth)} is ${top.title} — KSh ${Number(top.amount).toLocaleString()} (${top.category}).`
        : `No transactions in ${monthLabel(selectedMonth)} yet.`;
    } else if (q.includes("spend") || q.includes("expense")) {
      const cat = ALL_CATEGORIES.find((c) => q.includes(c.toLowerCase()));
      if (cat) {
        const tot = monthTransactions
          .filter((t) => t.type === "expense" && t.category === cat)
          .reduce((s, t) => s + Number(t.amount), 0);
        reply = `You spent KSh ${tot.toLocaleString()} on ${cat} in ${monthLabel(selectedMonth)}.`;
      } else
        reply = `Total expenses in ${monthLabel(selectedMonth)}: KSh ${expenses.toLocaleString()}.`;
    } else if (q.includes("save") || q.includes("tip")) {
      const topCat = [
        ...new Set(
          monthTransactions
            .filter((t) => t.type === "expense")
            .map((t) => t.category),
        ),
      ]
        .map((c) => ({
          c,
          tot: monthTransactions
            .filter((t) => t.type === "expense" && t.category === c)
            .reduce((s, t) => s + Number(t.amount), 0),
        }))
        .sort((a, b) => b.tot - a.tot)[0];
      reply = topCat
        ? `Your biggest expense in ${monthLabel(selectedMonth)} is ${topCat.c} (KSh ${topCat.tot.toLocaleString()}). Try cutting it by 10% — you'd save KSh ${Math.round(topCat.tot * 0.1).toLocaleString()} this month.`
        : "Add some expenses and I'll find where you can save.";
    }
    setChatMessages([
      ...chatMessages,
      { from: "you", text: chatInput },
      { from: "bot", text: reply },
    ]);
    setChatInput("");
  };

  const bg = dark ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900";
  const card = dark ? "bg-gray-800 text-white" : "bg-white text-gray-900";
  const input = dark
    ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
    : "bg-white border-gray-200 text-gray-900";
  const muted = dark ? "text-gray-400" : "text-gray-500";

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
              active
              dark={dark}
            />
            <NavLink to="/budgets" icon={Wallet} label="Budgets" dark={dark} />
            <NavLink to="/goals" icon={Flag} label="Goals" dark={dark} />
            <NavLink
              to="/reports"
              icon={BarChart3}
              label="Reports"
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
          <p className="text-xs text-slate-700">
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
              <span className="font-semibold">
                Transactions — Welcome back, {displayName}
              </span>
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
                  {monthLabel(selectedMonth)} Balance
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
          <div className="flex flex-col gap-6 py-6">
            {!loaded && (
              <p
                className={`${card} p-4 rounded-xl text-center text-sm ${muted}`}
              >
                Loading your transactions from Firebase...
              </p>
            )}
            <div
              className={`${card} rounded-xl p-4 shadow-sm flex items-center justify-between gap-3 flex-wrap`}
            >
              <div className="flex items-center gap-2">
                <button
                  onClick={goPrevMonth}
                  className="w-9 h-9 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center"
                  title="Previous month"
                >
                  <ChevronLeft size={20} />
                </button>
                <div>
                  <p className="font-bold text-lg leading-tight">
                    {monthLabel(selectedMonth)}
                  </p>
                  <p className={`text-xs ${muted}`}>
                    {monthTransactions.length} transactions in this month
                  </p>
                </div>
                <button
                  onClick={goNextMonth}
                  disabled={isCurrentMonth}
                  className="w-9 h-9 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center disabled:opacity-40"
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

            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className={`${card} rounded-xl p-6 shadow-sm`}>
                <div className="flex justify-between mb-4">
                  <span className={`text-xs ${muted} uppercase`}>
                    {monthLabel(selectedMonth)} Income
                  </span>
                  <div className="w-10 h-10 rounded-lg bg-green-100 text-green-700 flex items-center justify-center">
                    <ArrowDown size={20} />
                  </div>
                </div>
                <div className="text-3xl font-bold">
                  KSh {income.toLocaleString()}
                </div>
                <p className="text-xs text-green-600 mt-2">
                  Salary & Business inflows
                </p>
              </div>
              <div className={`${card} rounded-xl p-6 shadow-sm`}>
                <div className="flex justify-between mb-4">
                  <span className={`text-xs ${muted} uppercase`}>
                    {monthLabel(selectedMonth)} Expenses
                  </span>
                  <div className="w-10 h-10 rounded-lg bg-red-100 text-red-600 flex items-center justify-center">
                    <ArrowUp size={20} />
                  </div>
                </div>
                <div className="text-3xl font-bold">
                  KSh {expenses.toLocaleString()}
                </div>
                <p className="text-xs text-red-600 mt-2">
                  {filtered.length} shown / {monthTransactions.length} in{" "}
                  {monthLabel(selectedMonth)}
                </p>
              </div>
              <div className={`${card} rounded-xl p-6 shadow-sm`}>
                <div className="flex justify-between mb-4">
                  <span className={`text-xs ${muted} uppercase`}>
                    Balance — {monthLabel(selectedMonth)}
                  </span>
                  <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                    <PiggyBank size={20} />
                  </div>
                </div>
                <div className="text-3xl font-bold">
                  KSh {balance.toLocaleString()}
                </div>
                <p className="text-xs text-blue-600 mt-2">
                  {income > 0
                    ? `${((balance / income) * 100).toFixed(1)}% saved in ${monthLabel(selectedMonth)}`
                    : "Add income"}
                </p>
              </div>
            </section>

            <form
              onSubmit={handleSubmit}
              className={`${card} p-4 rounded-xl shadow-sm grid grid-cols-1 md:grid-cols-3 gap-3`}
            >
              {error && (
                <p className="md:col-span-3 bg-red-50 text-red-600 text-sm px-3 py-2 rounded-lg">
                  {error}
                </p>
              )}
              {editingId && (
                <p className="md:col-span-3 bg-blue-50 text-blue-700 text-sm px-3 py-2 rounded-lg">
                  Editing — click Save Changes or Cancel
                </p>
              )}
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="What? e.g. Lunch"
                className={`border rounded-lg px-3 py-2 ${input}`}
              />
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Amount KSh"
                className={`border rounded-lg px-3 py-2 ${input}`}
              />
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className={`border rounded-lg px-3 py-2 ${input}`}
              >
                <option value="income">Income +</option>
                <option value="expense">Expense -</option>
              </select>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className={`border rounded-lg px-3 py-2 ${input}`}
              >
                {ALL_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              {category === "Other" && (
                <input
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value)}
                  placeholder="Type your category... e.g. Church, School Fees"
                  className={`border-2 border-blue-500 rounded-lg px-3 py-2 ${input} md:col-span-1`}
                  autoFocus
                />
              )}
              <select
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                className={`border rounded-lg px-3 py-2 ${input}`}
              >
                {METHODS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                max={new Date().toISOString().slice(0, 10)}
                className={`border rounded-lg px-3 py-2 ${input}`}
              />
              <input
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Note (optional)"
                className={`border rounded-lg px-3 py-2 ${input} md:col-span-2`}
              />
              <button
                type="submit"
                disabled={saving}
                className="bg-blue-600 text-white rounded-lg px-4 py-2 font-semibold disabled:opacity-50"
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Save Changes"
                    : "+ Add Transaction"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="bg-gray-100 text-gray-700 rounded-lg px-4 py-2"
                >
                  Cancel
                </button>
              )}
            </form>

            <div
              className={`${card} p-4 rounded-xl shadow-sm grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-3`}
            >
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search title"
                className={`border rounded-lg px-3 py-2 ${input}`}
              />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className={`border rounded-lg px-3 py-2 ${input}`}
              >
                <option value="all">All types</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className={`border rounded-lg px-3 py-2 ${input}`}
              >
                <option value="all">All categories</option>
                {[...BASE_CATEGORIES, ...customCategories].map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <select
                value={filterMethod}
                onChange={(e) => setFilterMethod(e.target.value)}
                className={`border rounded-lg px-3 py-2 ${input}`}
              >
                <option value="all">All methods</option>
                {METHODS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className={`border rounded-lg px-3 py-2 ${input}`}
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="highest">Highest amount</option>
                <option value="lowest">Lowest amount</option>
              </select>
              <button
                onClick={exportCSV}
                className="flex items-center justify-center gap-2 bg-blue-600 text-white rounded-lg px-3 py-2 font-medium"
              >
                <Download size={16} /> Export CSV
              </button>
              <div className="md:col-span-3 lg:col-span-6 flex gap-3 items-center flex-wrap">
                <label className={`text-xs ${muted}`}>From:</label>
                <input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className={`border rounded-lg px-2 py-1 ${input}`}
                />
                <label className={`text-xs ${muted}`}>To:</label>
                <input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className={`border rounded-lg px-2 py-1 ${input}`}
                />
                <button
                  onClick={() => {
                    setSearch("");
                    setFilterType("all");
                    setFilterCategory("all");
                    setFilterMethod("all");
                    setFromDate("");
                    setToDate("");
                  }}
                  className="text-sm text-blue-600 underline"
                >
                  Clear all filters
                </button>
                <span className={`text-xs ${muted} ml-auto`}>
                  Showing {filtered.length} of {monthTransactions.length} in{" "}
                  {monthLabel(selectedMonth)}
                </span>
              </div>
            </div>

            <div className={`${card} rounded-xl shadow-sm`}>
              {filtered.length === 0 ? (
                <p className={`p-8 text-center ${muted}`}>
                  {loaded
                    ? `No transactions in ${monthLabel(selectedMonth)}. Try another month or clear filters.`
                    : "Loading..."}
                </p>
              ) : (
                filtered.map((t) => (
                  <div
                    key={t.id}
                    className="flex justify-between items-center p-4 border-b last:border-0"
                  >
                    <div>
                      <p className="font-semibold">{t.title}</p>
                      <p className={`text-xs ${muted}`}>
                        {t.category} | {t.method} | {t.date}{" "}
                        {t.note ? `| ${t.note}` : ""}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-bold ${t.type === "income" ? "text-green-600" : "text-red-500"}`}
                      >
                        {t.type === "income" ? "+" : "-"}KSh{" "}
                        {Number(t.amount).toLocaleString()}
                      </span>
                      <button
                        onClick={() => handleEdit(t)}
                        className="p-2 bg-blue-50 text-blue-600 rounded-lg"
                        title="Edit"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(t.id)}
                        className="p-2 bg-red-50 text-red-500 rounded-lg"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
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
            className="flex flex-col items-center text-blue-600 font-bold"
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
            className="flex flex-col items-center text-gray-500"
          >
            <BarChart3 size={22} />
            <span className="text-[11px]">Reports</span>
          </Link>
        </nav>
      </div>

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
              placeholder="Ask about your money..."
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
export default Transactions;

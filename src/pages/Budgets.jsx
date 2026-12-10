import { useState, useMemo } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { getBudgetStatus } from "../store/budgetsSlice.js";
import {
  addBudgetToFirebase,
  updateBudgetInFirebase,
  deleteBudgetFromFirebase,
} from "../services/budgetsService.js";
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
  Pencil,
  Trash2,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Calendar,
} from "lucide-react";

const BASE_CATEGORIES = [
  "Food",
  "Transport",
  "Airtime",
  "Entertainment",
  "Shopping",
  "Rent",
  "Salary",
  "Business",
];
const COLORS = [
  "#f97316",
  "#3b82f6",
  "#a855f7",
  "#ec4899",
  "#22c55e",
  "#eab308",
  "#ef4444",
  "#14b8a6",
];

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

const Budgets = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const uid = user?.uid;
  const budgets = useSelector((s) => s.budgets.list);
  const transactions = useSelector((s) => s.transactions.list);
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
      text: "Hi! Ask me: 'which budget is over?', 'how much left for Food?', or 'tips to stay on budget'.",
    },
  ]);
  const [category, setCategory] = useState("Food");
  const [customCategory, setCustomCategory] = useState("");
  const [limit, setLimit] = useState("");
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const [color, setColor] = useState("#f97316");
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const currentMonthKey = toMonthKey(new Date());
  const [viewMonth, setViewMonth] = useState(currentMonthKey);
  const isCurrentMonth = viewMonth === currentMonthKey;
  const goPrevMonth = () => setViewMonth((m) => shiftMonthKey(m, -1));
  const goNextMonth = () => {
    const next = shiftMonthKey(viewMonth, 1);
    if (next <= currentMonthKey) setViewMonth(next);
  };
  const handleMonthPicker = (e) => {
    const v = e.target.value;
    if (!v) return;
    if (v > currentMonthKey) return;
    setViewMonth(v);
  };

  const ALL_CATEGORIES = [...BASE_CATEGORIES, ...customCategories, "Other"];
  const displayName =
    user?.displayName?.split(" ")[0] || user?.email?.split("@")[0] || "there";
  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const enriched = useMemo(() => {
    return budgets
      .filter((b) => b.month === viewMonth)
      .map((b) => {
        const spent = transactions
          .filter(
            (t) =>
              t.type === "expense" &&
              t.category === b.category &&
              t.date &&
              t.date.startsWith(b.month),
          )
          .reduce((s, t) => s + Number(t.amount), 0);
        const status = getBudgetStatus(spent, Number(b.limit));
        const remaining = Number(b.limit) - spent;
        return { ...b, spent, status, remaining };
      });
  }, [budgets, transactions, viewMonth]);

  const totalLimit = enriched.reduce((s, b) => s + Number(b.limit), 0);
  const totalSpent = enriched.reduce((s, b) => s + b.spent, 0);
  const totalRemaining = totalLimit - totalSpent;
  const overBudgets = enriched.filter((b) => b.status.label === "Over Budget");
  const warningBudgets = enriched.filter((b) => b.status.label === "Warning");

  const resetForm = () => {
    setCategory("Food");
    setCustomCategory("");
    setLimit("");
    setColor("#f97316");
    setEditingId(null);
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!uid) return setError("You must be logged in.");
    if (!limit || Number(limit) <= 0)
      return setError("Limit must be greater than 0.");
    if (!month) return setError("Please pick a month.");
    if (month > currentMonthKey)
      return setError("You cannot create a budget for a future month.");
    let finalCategory = category;
    if (category === "Other") {
      if (!customCategory.trim())
        return setError(
          "You chose Other — please type your category (e.g. Church, School Fees).",
        );
      finalCategory = customCategory.trim();
    }

    const duplicate = budgets.find(
      (b) =>
        b.category === finalCategory && b.month === month && b.id !== editingId,
    );
    if (duplicate)
      return setError(
        `You already have a ${finalCategory} budget for ${monthLabel(month)}. Edit that one instead.`,
      );
    const data = {
      category: finalCategory,
      limit: Number(limit),
      month,
      color,
    };
    setSaving(true);
    try {
      if (editingId) await updateBudgetInFirebase(uid, editingId, data);
      else await addBudgetToFirebase(uid, data);
      setViewMonth(month);
      resetForm();
    } catch (err) {
      console.error(err);
      setError("Could not save to Firebase. Check internet and try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (b) => {
    setEditingId(b.id);
    if (
      BASE_CATEGORIES.includes(b.category) ||
      customCategories.includes(b.category)
    ) {
      setCategory(b.category);
      setCustomCategory("");
    } else {
      setCategory("Other");
      setCustomCategory(b.category);
    }
    setLimit(b.limit);
    setMonth(b.month);
    setColor(b.color);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!uid) return;
    if (window.confirm("Delete this budget?")) {
      try {
        await deleteBudgetFromFirebase(uid, id);
      } catch (err) {
        console.error(err);
        alert("Could not delete. Try again.");
      }
    }
  };

  const handleChatSend = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const q = chatInput.toLowerCase();
    let reply =
      "Try: 'which budget is over?', 'how much left for Food?', or 'how to stay on budget'.";
    if (q.includes("over"))
      reply = overBudgets.length
        ? `Over budget in ${monthLabel(viewMonth)}: ${overBudgets.map((b) => `${b.category} (KSh ${b.spent.toLocaleString()} / ${Number(b.limit).toLocaleString()})`).join(", ")}.`
        : `Good news — no budget is over in ${monthLabel(viewMonth)}!`;
    else if (q.includes("left") || q.includes("remaining")) {
      const cat = ALL_CATEGORIES.find((c) => q.includes(c.toLowerCase()));
      if (cat) {
        const b = enriched.find((x) => x.category === cat);
        reply = b
          ? `For ${cat} in ${monthLabel(viewMonth)}: KSh ${b.remaining.toLocaleString()} left of KSh ${Number(b.limit).toLocaleString()} (${b.status.percent.toFixed(0)}% used).`
          : `No ${cat} budget for ${monthLabel(viewMonth)}.`;
      } else
        reply = `Total remaining across all budgets in ${monthLabel(viewMonth)}: KSh ${totalRemaining.toLocaleString()}.`;
    } else if (q.includes("tip") || q.includes("save"))
      reply = overBudgets.length
        ? `Cut ${overBudgets[0].category} first — it's over by KSh ${Math.abs(overBudgets[0].remaining).toLocaleString()}.`
        : "You're on track! Keep logging every M-Pesa expense so budgets stay accurate.";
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
              dark={dark}
            />
            <NavLink
              to="/budgets"
              icon={Wallet}
              label="Budgets"
              active
              dark={dark}
            />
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
                Budgets — Welcome back, {displayName}
              </span>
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
                  {monthLabel(viewMonth)} Remaining
                </span>
                <span className="font-semibold">
                  KSh {totalRemaining.toLocaleString()}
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
            <div
              className={`${card} rounded-xl p-4 shadow-sm flex items-center justify-between gap-3 flex-wrap`}
            >
              <div className="flex items-center gap-2">
                <button
                  onClick={goPrevMonth}
                  className="w-9 h-9 rounded-lg bg-gray-100 dark:bg-gray-200 flex items-center justify-center"
                  title="Previous month"
                >
                  <ChevronLeft size={20} />
                </button>
                <div>
                  <p className="font-bold text-lg leading-tight">
                    {monthLabel(viewMonth)}
                  </p>
                  <p className={`text-xs ${muted}`}>
                    {enriched.length} budgets in this month
                  </p>
                </div>
                <button
                  onClick={goNextMonth}
                  disabled={isCurrentMonth}
                  className="w-9 h-9 rounded-lg bg-gray-100 dark:bg-gray-200 flex items-center justify-center disabled:opacity-40"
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
                  value={viewMonth}
                  max={currentMonthKey}
                  onChange={handleMonthPicker}
                  className={`border rounded-lg px-3 py-2 ${input}`}
                />
                {!isCurrentMonth && (
                  <button
                    onClick={() => setViewMonth(currentMonthKey)}
                    className="px-3 py-2 rounded-lg bg-blue-50 text-blue-700 text-sm font-medium"
                  >
                    Back to this month
                  </button>
                )}
              </div>
            </div>

            {overBudgets.length > 0 && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl flex gap-3">
                <AlertTriangle size={20} className="shrink-0" />
                <div>
                  <p className="font-bold">Over Budget!</p>
                  <p className="text-sm">
                    {overBudgets
                      .map(
                        (b) =>
                          `${b.category} is over by KSh ${Math.abs(b.remaining).toLocaleString()}`,
                      )
                      .join(" | ")}
                  </p>
                </div>
              </div>
            )}
            {overBudgets.length === 0 && warningBudgets.length > 0 && (
              <div className="bg-yellow-50 border border-yellow-200 text-yellow-700 p-4 rounded-xl flex gap-3">
                <AlertTriangle size={20} className="shrink-0" />
                <div>
                  <p className="font-bold">Warning</p>
                  <p className="text-sm">
                    {warningBudgets
                      .map(
                        (b) =>
                          `${b.category} is at ${b.status.percent.toFixed(0)}%`,
                      )
                      .join(" | ")}
                  </p>
                </div>
              </div>
            )}

            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className={`${card} rounded-xl p-6 shadow-sm`}>
                <p className={`text-xs ${muted} uppercase`}>
                  {monthLabel(viewMonth)} Budgeted
                </p>
                <p className="text-3xl font-bold mt-2">
                  KSh {totalLimit.toLocaleString()}
                </p>
                <p className="text-xs text-blue-600 mt-2">
                  {enriched.length} budgets in {monthLabel(viewMonth)}
                </p>
              </div>
              <div className={`${card} rounded-xl p-6 shadow-sm`}>
                <p className={`text-xs ${muted} uppercase`}>
                  {monthLabel(viewMonth)} Spent
                </p>
                <p className="text-3xl font-bold mt-2">
                  KSh {totalSpent.toLocaleString()}
                </p>
                <p className="text-xs text-red-600 mt-2">
                  {totalLimit > 0
                    ? `${((totalSpent / totalLimit) * 100).toFixed(1)}% of budget used`
                    : "No budgets"}
                </p>
              </div>
              <div className={`${card} rounded-xl p-6 shadow-sm`}>
                <p className={`text-xs ${muted} uppercase`}>
                  {monthLabel(viewMonth)} Remaining
                </p>
                <p className="text-3xl font-bold mt-2">
                  KSh {totalRemaining.toLocaleString()}
                </p>
                <p className="text-xs text-green-600 mt-2">
                  {totalRemaining < 0
                    ? "You're over overall!"
                    : "You're still within budget"}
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
                  Editing — Save Changes or Cancel
                </p>
              )}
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
                  placeholder="e.g. Church"
                  className={`border-2 border-blue-500 rounded-lg px-3 py-2 ${input}`}
                  autoFocus
                />
              )}
              <input
                type="number"
                value={limit}
                onChange={(e) => setLimit(e.target.value)}
                placeholder="Monthly limit KSh"
                className={`border rounded-lg px-3 py-2 ${input}`}
              />
              <input
                type="month"
                value={month}
                max={currentMonthKey}
                onChange={(e) => {
                  if (e.target.value > currentMonthKey) return;
                  setMonth(e.target.value);
                }}
                className={`border rounded-lg px-3 py-2 ${input}`}
              />
              <div className="flex gap-2 items-center md:col-span-2">
                <span className={`text-sm ${muted}`}>Colour:</span>
                {COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    className={`w-7 h-7 rounded-full ${color === c ? "ring-2 ring-offset-2 ring-blue-600" : ""}`}
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
              <button
                type="submit"
                disabled={saving}
                className="bg-blue-600 text-white rounded-lg px-4 py-2 font-semibold disabled:opacity-50"
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Save Changes"
                    : "+ Add Budget"}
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

            {enriched.length === 0 ? (
              <p className={`${card} p-8 text-center ${muted} rounded-xl`}>
                No budgets for {monthLabel(viewMonth)}. Add one above or change
                the month.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {enriched.map((b) => (
                  <div
                    key={b.id}
                    className={`${card} rounded-xl p-5 shadow-sm`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold"
                          style={{ backgroundColor: b.color }}
                        >
                          {b.category.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold">{b.category}</p>
                          <p className={`text-xs ${muted}`}>
                            {monthLabel(b.month)}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-1">
                        <button
                          onClick={() => handleEdit(b)}
                          className="p-2 bg-blue-50 text-blue-600 rounded-lg"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(b.id)}
                          className="p-2 bg-red-50 text-red-500 rounded-lg"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className={muted}>
                        Spent KSh {b.spent.toLocaleString()} of KSh{" "}
                        {Number(b.limit).toLocaleString()}
                      </span>
                      <span className={`font-bold ${b.status.textColor}`}>
                        {b.status.percent.toFixed(0)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                      <div
                        className={`h-3 rounded-full ${b.status.color}`}
                        style={{ width: `${Math.min(b.status.percent, 100)}%` }}
                      />
                    </div>
                    <div className="flex justify-between mt-3 text-sm">
                      <span
                        className={`font-medium px-2 py-1 rounded-full ${b.status.bg} ${b.status.textColor}`}
                      >
                        {b.status.label}
                      </span>
                      <span
                        className={
                          b.remaining < 0
                            ? "text-red-600 font-bold"
                            : "text-green-600 font-bold"
                        }
                      >
                        {b.remaining < 0
                          ? `Over by KSh ${Math.abs(b.remaining).toLocaleString()}`
                          : `KSh ${b.remaining.toLocaleString()} left`}
                      </span>
                    </div>
                    {b.remaining < 0 && (
                      <p className="text-xs text-red-500 mt-2">
                        Tip: Move money from a budget with leftover, or increase
                        this limit.
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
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
            className="flex flex-col items-center text-blue-600 font-bold"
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
              placeholder="Ask about budgets..."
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
export default Budgets;

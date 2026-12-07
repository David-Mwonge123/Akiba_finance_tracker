import { useState, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { addBudget, deleteBudget, editBudget } from "../store/budgetsSlice.js";
import { addCustomCategory } from "../store/transactionsSlice.js";
import {
  selectSpentForCategory,
  getBudgetStatus,
} from "../store/budgetsSlice.js";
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
  Pencil,
  Trash2,
  AlertTriangle,
  CheckCircle2,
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

const Budgets = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const budgets = useSelector((s) => s.budgets.list);
  const transactions = useSelector((s) => s.transactions.list);
  const customCategories = useSelector(
    (s) => s.transactions.customCategories || [],
  );
};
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
const [viewMonth, setViewMonth] = useState(
  new Date().toISOString().slice(0, 7),
);

const ALL_CATEGORIES = [...BASE_CATEGORIES, ...customCategories, "Other"];

const displayName =
  user?.displayName?.split(" ")[0] || user?.email?.split("@")[0] || "there";
const handleLogout = async () => {
  await logout();
  navigate("/login");
};
const enriched = useMemo(() => {
  return Budgets.filter((b) => b.month === viewMonth).map((b) => {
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
}, [Budgets, transactions, viewMonth]);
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

const handleSubmit = (e) => {
  e.preventDefault();
  setError("");
  if (!limit || Number(limit) <= 0)
    return setError("Limit must be greater than 0.");
  if (!month) return setError("Please pick a month.");
  let finalCategory = category;
  if (category === "Other") {
    if (!customCategory.trim())
      return setError(
        "You chose Other — please type your category (e.g. Church, School Fees).",
      );
    finalCategory = customCategory.trim();
    dispatch(addCustomCategory(finalCategory));
  }
  const duplicate = Budgets.find(
    (b) =>
      b.category === finalCategory && b.month === month && b.id !== editingId,
  );
  if (duplicate)
    return setError(
      `You already have a ${finalCategory} budget for ${month}. Edit that one instead.`,
    );
  const data = { category: finalCategory, limit: Number(limit), month, color };
  if (editingId) dispatch(editBudget({ ...data, id: editingId }));
  else dispatch(addBudget({ ...data, id: Date.now().toString() }));
  resetForm();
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
const handleDelete = (id) => {
  if (window.confirm("Delete this budget?")) dispatch(deleteBudget(id));
};

const handleChatSend = (e) => {
  e.preventDefault();
  if (!chatInput.trim()) return;
  const q = chatInput.toLowerCase();
  let reply =
    "Try: 'which budget is over?', 'how much left for Food?', or 'how to stay on budget'.";
  if (q.includes("over"))
    reply = overBudgets.length
      ? `Over budget: ${overBudgets.map((b) => `${b.category} (KSh ${b.spent.toLocaleString()} / ${Number(b.limit).toLocaleString()})`).join(", ")}.`
      : "Good news — no budget is over this month!";
  else if (q.includes("left") || q.includes("remaining")) {
    const cat = ALL_CATEGORIES.find((c) => q.includes(c.toLowerCase()));
    if (cat) {
      const b = enriched.find((x) => x.category === cat);
      reply = b
        ? `For ${cat}: KSh ${b.remaining.toLocaleString()} left of KSh ${Number(b.limit).toLocaleString()} (${b.status.percent.toFixed(0)}% used).`
        : `No ${cat} budget for ${viewMonth}.`;
    } else
      reply = `Total remaining across all budgets: KSh ${totalRemaining.toLocaleString()}.`;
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

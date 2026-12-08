import { useState, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import {
  addGoal,
  deleteGoal,
  editGoal,
  addMoneyToGoal,
  withdrawFromGoal,
  getGoalProgress,
  getGoalStatus,
} from "../store/goalsSlice.js";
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
  Plus,
  Shield,
  Laptop,
  Umbrella,
  Landmark,
  Car,
  TrendingUp,
  Calendar,
  PiggyBank,
  Target,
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
const GOAL_ICONS = {
  shield: Shield,
  laptop: Laptop,
  beach: Umbrella,
  land: Landmark,
  car: Car,
  default: Target,
  piggy: PiggyBank,
};
const iconForTitle = (title = "") => {
  const t = title.toLowerCase();
  if (t.includes("laptop") || t.includes("macbook") || t.includes("phone"))
    return "laptop";
  if (t.includes("emergency") || t.includes("shield")) return "shield";
  if (
    t.includes("trip") ||
    t.includes("mombasa") ||
    t.includes("diani") ||
    t.includes("beach") ||
    t.includes("travel")
  )
    return "beach";
  if (t.includes("land") || t.includes("house") || t.includes("plot"))
    return "land";
  if (t.includes("car")) return "car";
  return "piggy";
};
const Goals = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const goals = useSelector((s) => s.goals?.list || []);
  const transactions = useSelector((s) => s.transactions?.list || []);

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
      text: "Hi! Ask me: which goal is closest, how much left for Emergency Fund, or how to save faster.",
    },
  ]);
};
const [showCreate, setShowCreate] = useState(false);
const [showAddMoney, setShowAddMoney] = useState(null);
const [showWithdraw, setShowWithdraw] = useState(null);
const [topUpAmount, setTopUpAmount] = useState("");
const [withdrawAmount, setWithdrawAmount] = useState("");

const [title, setTitle] = useState("");
const [target, setTarget] = useState("");
const [saved, setSaved] = useState("");
const [deadline, setDeadline] = useState("");
const [color, setColor] = useState("#2563eb");
const [editingId, setEditingId] = useState(null);
const [error, setError] = useState("");
const income = transactions
  .filter((t) => t.type === "income")
  .reduce((s, t) => s + Number(t.amount), 0);
const expenses = transactions
  .filter((t) => t.type === "expense")
  .reduce((s, t) => s + Number(t.amount), 0);
const balance = income - expenses;
const displayName =
  user?.displayName?.split(" ")[0] || user?.email?.split("@")[0] || "Wanjiku";
const handleLogout = async () => {
  await logout();
  navigate("/login");
};

const totalSaved = goals.reduce((s, g) => s + Number(g.saved || 0), 0);
const totalTarget = goals.reduce((s, g) => s + Number(g.target || 0), 0);
const overallPct =
  totalTarget > 0
    ? Math.min(100, Math.round((totalSaved / totalTarget) * 100))
    : 0;
const enriched = useMemo(
  () =>
    goals.map((g) => {
      const pct = getGoalProgress(g);
      const remaining = Math.max(0, Number(g.target) - Number(g.saved));
      const status = getGoalStatus(g);
      return { ...g, pct, remaining, status };
    }),
  [goals],
);

const nextMilestone = useMemo(() => {
  const incomplete = enriched.filter((g) => g.remaining > 0);
  if (!incomplete.length) return null;
  return incomplete.sort((a, b) => a.remaining - b.remaining)[0];
}, [enriched]);
const getProgressColor = (pct) => {
  if (pct >= 70) return "bg-emerald-600";
  if (pct >= 40) return "bg-blue-600";
  return "bg-red-500";
};
const getBadgeColor = (pct) => {
  if (pct >= 70) return "bg-emerald-50 text-emerald-700";
  if (pct >= 40) return "bg-blue-50 text-blue-700";
  return "bg-red-50 text-red-600";
};
const getIconBg = (pct) => {
  if (pct >= 70) return "bg-emerald-100 text-emerald-700";
  if (pct >= 40) return "bg-blue-100 text-blue-700";
  return "bg-red-100 text-red-600";
};
const COLORS = [
  "#2563eb",
  "#059669",
  "#dc2626",
  "#f97316",
  "#a855f7",
  "#eab308",
];
const openCreate = () => {
  setEditingId(null);
  setTitle("");
  setTarget("");
  setSaved("");
  setDeadline("");
  setColor("#2563eb");
  setError("");
  setShowCreate(true);
};
const openEdit = (g) => {
  setEditingId(g.id);
  setTitle(g.title);
  setTarget(g.target);
  setSaved(g.saved || 0);
  setDeadline(g.deadline || "");
  setColor(g.color || "#2563eb");
  setError("");
  setShowCreate(true);
};
const handleCreateSubmit = (e) => {
  e.preventDefault();
  setError("");
  if (!title.trim()) return setError("Give your goal a name.");
  if (!target || Number(target) <= 0)
    return setError("Target must be greater than 0.");
  if (!deadline) return setError("Pick a deadline.");
  const data = {
    title: title.trim(),
    target: Number(target),
    saved: Number(saved || 0),
    deadline,
    color,
  };
  if (editingId !== null) dispatch(editGoal({ ...data, id: editingId }));
  else dispatch(addGoal(data));
  setShowCreate(false);
};

const handleAddMoney = (e) => {
  e.preventDefault();
  const amt = Number(topUpAmount);
  if (!amt || amt <= 0) return;

  dispatch(addMoneyToGoal({ id: showAddMoney.id, amount: amt }));
  setShowAddMoney(null);
  setTopUpAmount("");
};

const handleWithdraw = (e) => {
  e.preventDefault();
  const amt = Number(withdrawAmount);
  if (!amt || amt <= 0) return;
  dispatch(withdrawFromGoal({ id: showWithdraw.id, amount: amt }));
  setShowWithdraw(null);
  setWithdrawAmount("");
};

const handleDelete = (id) => {
  if (window.confirm("Delete this goal?")) dispatch(deleteGoal(id));
};
const handleChatSend = (e) => {
  e.preventDefault();
  if (!chatInput.trim()) return;
  const q = chatInput.toLowerCase();
  let reply =
    "Try: 'which goal is closest?', 'how much left for Emergency Fund?', or 'how to save faster'.";
  if (q.includes("closest") || q.includes("next"))
    reply = nextMilestone
      ? `${nextMilestone.title} is closest — only KSh ${nextMilestone.remaining.toLocaleString()} left!`
      : "All goals reached! Create a new one.";
  else if (q.includes("left") || q.includes("remaining")) {
    const g = enriched.find((x) =>
      q.includes((x.title || "").toLowerCase().split(" ")[0]),
    );
    reply = g
      ? `For ${g.title}: KSh ${g.remaining.toLocaleString()} left of KSh ${Number(g.target).toLocaleString()} (${g.pct}% done).`
      : `Total remaining across all goals: KSh ${(totalTarget - totalSaved).toLocaleString()}.`;
  } else if (q.includes("save") || q.includes("tip"))
    reply = `You're at ${overallPct}% overall. Try auto-saving 10% of every M-Pesa income — you'd hit ${nextMilestone?.title || "your next goal"} faster.`;
  else if (q.includes("balance"))
    reply = `Your balance is KSh ${balance.toLocaleString()}. You have KSh ${totalSaved.toLocaleString()} saved across ${goals.length} goals.`;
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
const CIRC = 213.6;
const ringOffset = CIRC - (overallPct / 100) * CIRC;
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
          <NavLink to="/goals" icon={Flag} label="Goals" active dark={dark} />
          <NavLink to="/reports" icon={BarChart3} label="Reports" dark={dark} />
        </nav>
      </div>
      <div className="mx-4 p-4 rounded-xl bg-blue-100 text-blue-900">
        <div className="flex items-center gap-2 mb-1">
          <Lightbulb size={18} />
          <span className="text-[11px] font-bold uppercase">Smart Tip</span>
        </div>
        <p className="text-xs">Save 20% of your M-Pesa inflows automatically</p>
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
    </div>
  </div>
);

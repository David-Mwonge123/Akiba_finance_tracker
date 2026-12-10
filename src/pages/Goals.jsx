import { useState, useMemo } from "react";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { getGoalProgress, getGoalStatus } from "../store/goalsSlice.js";
import {
  addGoalToFirebase,
  updateGoalInFirebase,
  deleteGoalFromFirebase,
} from "../services/goalsService.js";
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
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const uid = user?.uid;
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
  const [saving, setSaving] = useState(false);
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
  const handleCreateSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!uid) return setError("You must be logged in.");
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
    setSaving(true);
    try {
      if (editingId !== null) await updateGoalInFirebase(uid, editingId, data);
      else await addGoalToFirebase(uid, data);
      setShowCreate(false);
    } catch (err) {
      console.error(err);
      setError("Could not save to Firebase. Check internet and try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleAddMoney = async (e) => {
    e.preventDefault();
    const amt = Number(topUpAmount);
    if (!amt || amt <= 0) return;
    if (!uid) return;
    try {
      const newSaved = Number(showAddMoney.saved || 0) + amt;
      await updateGoalInFirebase(uid, showAddMoney.id, {
        title: showAddMoney.title,
        target: showAddMoney.target,
        saved: newSaved,
        deadline: showAddMoney.deadline,
        color: showAddMoney.color,
      });
      setShowAddMoney(null);
      setTopUpAmount("");
    } catch (err) {
      console.error(err);
      alert("Could not add money. Try again.");
    }
  };

  const handleWithdraw = async (e) => {
    e.preventDefault();
    const amt = Number(withdrawAmount);
    if (!amt || amt <= 0) return;
    if (!uid) return;
    try {
      const newSaved = Math.max(0, Number(showWithdraw.saved || 0) - amt);
      await updateGoalInFirebase(uid, showWithdraw.id, {
        title: showWithdraw.title,
        target: showWithdraw.target,
        saved: newSaved,
        deadline: showWithdraw.deadline,
        color: showWithdraw.color,
      });
      setShowWithdraw(null);
      setWithdrawAmount("");
    } catch (err) {
      console.error(err);
      alert("Could not withdraw. Try again.");
    }
  };

  const handleDelete = async (id) => {
    if (!uid) return;
    if (window.confirm("Delete this goal?")) {
      try {
        await deleteGoalFromFirebase(uid, id);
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
            <NavLink to="/goals" icon={Flag} label="Goals" active dark={dark} />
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
          <div className="flex flex-col w-full">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 mt-6">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-600 block mb-1">
                  04 / Wealth & Targets
                </span>
                <h1 className="text-3xl font-bold">Savings Goals</h1>
              </div>
              <button
                onClick={openCreate}
                className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white font-medium px-5 py-2.5 rounded-lg shadow-sm hover:bg-blue-700 self-start sm:self-auto"
              >
                <Plus size={20} />
                <span>Create New Goal</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
              <div
                className={`${card} lg:col-span-8 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6`}
              >
                <div className="flex items-center gap-5">
                  <div className="relative w-20 h-20 flex-shrink-0 flex items-center justify-center">
                    <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
                      <circle
                        cx="40"
                        cy="40"
                        fill="none"
                        r="34"
                        stroke="#e6e8ea"
                        strokeWidth="8"
                      />
                      <circle
                        cx="40"
                        cy="40"
                        fill="none"
                        r="34"
                        stroke={overallPct >= 70 ? "#059669" : "#2563eb"}
                        strokeDasharray={CIRC}
                        strokeDashoffset={ringOffset}
                        strokeLinecap="round"
                        strokeWidth="8"
                      />
                    </svg>
                    <span className="absolute font-semibold tabular-nums">
                      {overallPct}%
                    </span>
                  </div>
                  <div>
                    <span className={`text-xs ${muted} block mb-1`}>
                      Total Saved Across {goals.length} Goals
                    </span>
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="text-2xl font-semibold tabular-nums">
                        KSh {totalSaved.toLocaleString()}
                      </span>
                      <span className={`text-sm ${muted} tabular-nums`}>
                        of KSh {totalTarget.toLocaleString()} target
                      </span>
                    </div>
                    <div
                      className={`mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold ${overallPct >= 70 ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : overallPct >= 40 ? "bg-blue-50 text-blue-700 border border-blue-200" : "bg-red-50 text-red-600 border border-red-200"}`}
                    >
                      <TrendingUp size={14} />
                      <span>
                        {overallPct >= 70
                          ? "On track"
                          : overallPct >= 40
                            ? "Making progress"
                            : "Needs attention"}{" "}
                        • {goals.length} active goals
                      </span>
                    </div>
                  </div>
                </div>
                {nextMilestone && (
                  <div className="hidden sm:flex flex-col items-end text-right">
                    <span className={`text-[11px] ${muted} uppercase mb-1`}>
                      Next Milestone
                    </span>
                    <span className="font-semibold">{nextMilestone.title}</span>
                    <span className="text-xs text-blue-600 tabular-nums">
                      KSh {nextMilestone.remaining.toLocaleString()} remaining
                    </span>
                  </div>
                )}
              </div>
            </div>

            {enriched.length === 0 ? (
              <div className={`${card} p-10 text-center rounded-2xl`}>
                <Target size={32} className="mx-auto text-blue-600 mb-3" />
                <p className="font-semibold">No goals yet</p>
                <p className={`text-sm ${muted} mt-1`}>
                  Create your first goal — Emergency Fund is a great start.
                </p>
                <button
                  onClick={openCreate}
                  className="mt-4 bg-blue-600 text-white px-5 py-2 rounded-lg font-medium"
                >
                  Create Goal
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {enriched.map((g) => {
                  const IconComp =
                    GOAL_ICONS[iconForTitle(g.title)] || GOAL_ICONS.default;
                  return (
                    <div
                      key={g.id}
                      className={`${card} rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3 mb-5">
                          <div className="flex items-center gap-3 min-w-0">
                            <div
                              className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${getIconBg(g.pct)}`}
                            >
                              <IconComp size={22} />
                            </div>
                            <div className="min-w-0">
                              <h3 className="text-lg font-semibold truncate">
                                {g.title}
                              </h3>
                              <span
                                className={`text-xs ${muted} flex items-center gap-1 mt-0.5`}
                              >
                                <Calendar size={14} /> Deadline:{" "}
                                {g.deadline
                                  ? new Date(g.deadline).toLocaleDateString(
                                      "en-GB",
                                      {
                                        day: "numeric",
                                        month: "short",
                                        year: "numeric",
                                      },
                                    )
                                  : "No deadline"}
                              </span>
                              <span
                                className={`text-[11px] font-medium ${g.status.color}`}
                              >
                                {g.status.label}
                              </span>
                            </div>
                          </div>
                          <span
                            className={`text-[11px] font-semibold px-2.5 py-1 rounded-full tabular-nums flex-shrink-0 ${getBadgeColor(g.pct)}`}
                          >
                            {g.pct}%
                          </span>
                        </div>
                        <div className="mb-4">
                          <div className="flex items-baseline justify-between gap-2 mb-2">
                            <div>
                              <span className={`text-[11px] ${muted} block`}>
                                Saved
                              </span>
                              <span className="text-xl font-semibold tabular-nums">
                                KSh {Number(g.saved || 0).toLocaleString()}
                              </span>
                            </div>
                            <div className="text-right">
                              <span className={`text-[11px] ${muted} block`}>
                                Target
                              </span>
                              <span
                                className={`font-semibold ${muted} tabular-nums`}
                              >
                                KSh {Number(g.target).toLocaleString()}
                              </span>
                            </div>
                          </div>
                          <div className="w-full h-2.5 rounded-full overflow-hidden bg-slate-100 dark:bg-gray-700">
                            <div
                              className={`h-full rounded-full transition-all duration-500 ${getProgressColor(g.pct)}`}
                              style={{ width: `${g.pct}%` }}
                            />
                          </div>
                          <p
                            className={`text-[11px] mt-2 font-medium ${g.pct >= 70 ? "text-emerald-600" : g.pct >= 40 ? "text-blue-600" : "text-red-500"}`}
                          >
                            {g.pct >= 100
                              ? "Goal reached!"
                              : g.pct >= 70
                                ? "Almost there — keep going!"
                                : g.pct >= 40
                                  ? "Good progress — halfway soon"
                                  : "Needs a boost — add your first top-up"}
                          </p>
                        </div>
                      </div>
                      <div className="pt-2 flex items-center justify-between gap-2">
                        <span className={`text-sm ${muted} tabular-nums`}>
                          {g.remaining === 0
                            ? "Goal Reached!"
                            : `KSh ${g.remaining.toLocaleString()} left`}
                        </span>
                        <div className="flex gap-1">
                          <button
                            onClick={() => {
                              setShowWithdraw(g);
                              setWithdrawAmount("");
                            }}
                            className="p-2 bg-red-50 text-red-500 rounded-lg"
                            title="Withdraw"
                          >
                            <Minus size={16} />
                          </button>
                          <button
                            onClick={() => openEdit(g)}
                            className="p-2 bg-blue-50 text-blue-600 rounded-lg"
                            title="Edit"
                          >
                            <Pencil size={16} />
                          </button>
                          <button
                            onClick={() => handleDelete(g.id)}
                            className="p-2 bg-red-50 text-red-500 rounded-lg"
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                          <button
                            onClick={() => {
                              setShowAddMoney(g);
                              setTopUpAmount("");
                            }}
                            className="inline-flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-3 py-2 rounded-lg"
                          >
                            <Plus size={16} />
                            <span>Add</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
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
            className="flex flex-col items-center text-gray-500"
          >
            <Wallet size={22} />
            <span className="text-[11px]">Budgets</span>
          </Link>
          <Link
            to="/goals"
            className="flex flex-col items-center text-blue-600 font-bold"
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
      {showCreate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className={`${card} rounded-2xl shadow-xl w-full max-w-md p-6`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">
                {editingId !== null ? "Edit Goal" : "Create New Goal"}
              </h3>
              <button
                onClick={() => setShowCreate(false)}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
              >
                <X size={18} />
              </button>
            </div>
            {error && (
              <p className="bg-red-50 text-red-600 text-sm px-3 py-2 rounded-lg mb-3">
                {error}
              </p>
            )}
            <form onSubmit={handleCreateSubmit} className="space-y-3">
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Goal name — e.g. Emergency Fund"
                className={`w-full border rounded-lg px-3 py-2.5 ${input}`}
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="number"
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  placeholder="Target KSh"
                  className={`border rounded-lg px-3 py-2.5 ${input}`}
                />
                <input
                  type="number"
                  value={saved}
                  onChange={(e) => setSaved(e.target.value)}
                  placeholder="Already saved"
                  className={`border rounded-lg px-3 py-2.5 ${input}`}
                />
              </div>
              <input
                type="date"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                className={`w-full border rounded-lg px-3 py-2.5 ${input}`}
              />
              <div className="flex gap-2 items-center flex-wrap">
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
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreate(false)}
                  className="px-4 py-2 rounded-lg bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded-lg bg-blue-600 text-white font-medium disabled:opacity-50"
                >
                  {saving
                    ? "Saving..."
                    : editingId !== null
                      ? "Save Changes"
                      : "Create Goal"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {showAddMoney && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className={`${card} rounded-2xl shadow-xl w-full max-w-md p-6`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">
                Add Money to {showAddMoney.title}
              </h3>
              <button
                onClick={() => setShowAddMoney(null)}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
              >
                <X size={18} />
              </button>
            </div>
            <p className={`text-sm ${muted} mb-4`}>
              Top up this savings goal instantly from your M-Pesa or KCB
              account.
            </p>
            <form onSubmit={handleAddMoney} className="space-y-4">
              <div>
                <label className="block text-xs font-medium mb-1.5">
                  Amount (KSh)
                </label>
                <div className="relative flex items-center">
                  <span className={`absolute left-3.5 text-sm ${muted}`}>
                    KSh
                  </span>
                  <input
                    autoFocus
                    value={topUpAmount}
                    onChange={(e) => setTopUpAmount(e.target.value)}
                    min="100"
                    step="100"
                    type="number"
                    placeholder="5,000"
                    required
                    className={`w-full pl-12 pr-4 py-2.5 rounded-lg border ${input}`}
                  />
                </div>
              </div>
              <div className="flex gap-2">
                {[1000, 2500, 5000].map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setTopUpAmount(String(v))}
                    className="flex-1 py-1.5 rounded-lg bg-gray-100 text-sm hover:bg-gray-200"
                  >
                    +{v.toLocaleString()}
                  </button>
                ))}
              </div>
              {topUpAmount &&
                (() => {
                  const newPct = Math.min(
                    100,
                    Math.round(
                      ((Number(showAddMoney.saved) + Number(topUpAmount)) /
                        Number(showAddMoney.target)) *
                        100,
                    ),
                  );
                  return (
                    <p
                      className={`text-xs font-medium ${newPct >= 70 ? "text-emerald-600" : newPct >= 40 ? "text-blue-600" : "text-red-500"}`}
                    >
                      After this top-up: {newPct}% —{" "}
                      {newPct >= 70
                        ? "you'll be on track!"
                        : newPct >= 40
                          ? "good progress"
                          : "still needs a boost"}
                    </p>
                  );
                })()}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddMoney(null)}
                  className="px-4 py-2 rounded-lg bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-blue-600 text-white font-medium"
                >
                  Confirm Top-Up
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {showWithdraw && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className={`${card} rounded-2xl shadow-xl w-full max-w-md p-6`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">
                Withdraw from {showWithdraw.title}
              </h3>
              <button
                onClick={() => setShowWithdraw(null)}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center"
              >
                <X size={18} />
              </button>
            </div>
            <p className={`text-sm ${muted} mb-4`}>
              Currently saved: KSh {Number(showWithdraw.saved).toLocaleString()}
            </p>
            <form onSubmit={handleWithdraw} className="space-y-4">
              <div>
                <label className="block text-xs font-medium mb-1.5">
                  Amount (KSh)
                </label>
                <input
                  autoFocus
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  min="100"
                  type="number"
                  placeholder="1,000"
                  required
                  className={`w-full px-3 py-2.5 rounded-lg border ${input}`}
                />
              </div>
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowWithdraw(null)}
                  className="px-4 py-2 rounded-lg bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-red-600 text-white font-medium"
                >
                  Withdraw
                </button>
              </div>
            </form>
          </div>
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
              placeholder="Ask about goals..."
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
export default Goals;

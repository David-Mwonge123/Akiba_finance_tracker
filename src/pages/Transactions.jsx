import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import {
  addTransaction,
  deleteTransaction,
} from "../store/transactionsSlice.js";
import {
  LayoutDashboard,
  Receipt,
  Wallet,
  Flag,
  BarChart3,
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
  Bot,
  LogOut,
  X,
  Send,
} from "lucide-react";

const CATEGORIES = ["Salary", "Rent", "Food", "Transport", "Business", "Other"];

const Transactions = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const transactions = useSelector((s) => s.transactions.list);


  const [dark, setDark] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([
    {
      from: "bot",
      text: "Hi! Ask me about your spending. Try: 'How much did I spend on Food?'",
    },
  ]);

  
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  // Filter
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");

  // Totals
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + Number(t.amount), 0);
  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + Number(t.amount), 0);
  const balance = income - expenses;

  const displayName =
    user?.displayName?.split(" ")[0] ||
    user?.name?.split(" ")[0] ||
    user?.email?.split("@")[0] ||
    "there";

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const filtered = transactions.filter((t) => {
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase());
    const matchesType = filterType === "all" || t.type === filterType;
    return matchesSearch && matchesType;
  });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!title || !amount) return;
    dispatch(
      addTransaction({
        id: Date.now().toString(),
        title,
        amount: Number(amount),
        type,
        category,
        date,
      }),
    );
    setTitle("");
    setAmount("");
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this transaction?")) {
      dispatch(deleteTransaction(id));
    }
  };

  
  const handleChatSend = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const q = chatInput.toLowerCase();
    let reply =
      "I can tell you your balance, income, expenses, or spending on Food, Rent, Transport, etc. Try: 'balance'";

    if (q.includes("balance"))
      reply = `Your balance is KSh ${balance.toLocaleString()}. Income KSh ${income.toLocaleString()}, Expenses KSh ${expenses.toLocaleString()}.`;
    else if (q.includes("income"))
      reply = `Your total income is KSh ${income.toLocaleString()}.`;
    else if (q.includes("expense") || q.includes("spend")) {
      const cat = CATEGORIES.find((c) => q.includes(c.toLowerCase()));
      if (cat) {
        const total = transactions
          .filter((t) => t.type === "expense" && t.category === cat)
          .reduce((s, t) => s + Number(t.amount), 0);
        reply = `You spent KSh ${total.toLocaleString()} on ${cat}.`;
      } else
        reply = `Your total expenses are KSh ${expenses.toLocaleString()}.`;
    } else if (q.includes("save") || q.includes("tip"))
      reply =
        "Tip: Save 20% of your M-Pesa inflows automatically. Your top category is where you can save most.";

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

  const NavLink = ({ to, icon: Icon, label, active }) => (
    <Link
      to={to}
      className={`flex items-center px-4 py-3 rounded-lg transition-all ${active ? "bg-blue-600 text-white font-bold" : dark ? "text-gray-300 hover:bg-gray-800 hover:text-white text-sm font-medium" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 text-sm font-medium"}`}
    >
      <Icon size={20} className="mr-3" /> {label}
    </Link>
  );

  return (
    <div className={`min-h-screen ${bg}`}>
      <aside
        className={`hidden lg:flex fixed left-0 top-0 h-full w-64 z-50 flex-col justify-between py-6 shadow-sm ${dark ? "bg-gray-800" : "bg-white"}`}
      >
        <div>
          <div className="px-6 mb-8 flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white">
              <Wallet size={20} />
            </div>
            <span className="font-bold text-lg">Akiba</span>
          </div>
          <nav className="px-4 space-y-1">
            <NavLink to="/dashboard" icon={LayoutDashboard} label="Dashboard" />
            <NavLink
              to="/transactions"
              icon={Receipt}
              label="Transactions"
              active
            />
            <NavLink to="/budgets" icon={Wallet} label="Budgets" />
            <NavLink to="/goals" icon={Flag} label="Goals" />
            <NavLink to="/reports" icon={BarChart3} label="Reports" />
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
            <LogOut size={20} className="mr-3" /> Log Out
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
                onClick={() => setDark(!dark)}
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
                  Total Balance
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

        <main className="pt-16 pb-20 lg:pb-8 px-4 lg:px-8">
          <div className="flex flex-col gap-6 py-6">
          
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className={`${card} rounded-xl p-6 shadow-sm`}>
                <div className="flex justify-between mb-4">
                  <span className={`text-xs ${muted} uppercase tracking-wider`}>
                    Total Income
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
                    Total Expenses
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
                  <span>{transactions.length} transactions</span>
                </div>
              </div>
              <div className={`${card} rounded-xl p-6 shadow-sm`}>
                <div className="flex justify-between mb-4">
                  <span className={`text-xs ${muted} uppercase tracking-wider`}>
                    Balance
                  </span>
                  <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                    <PiggyBank size={20} />
                  </div>
                </div>
                <div className="text-3xl font-bold tabular-nums mb-2">
                  KSh {balance.toLocaleString()}
                </div>
                <div className="flex items-center gap-1.5 text-blue-600 text-xs font-medium">
                  <BadgeCheck size={16} />
                  <span>
                    {income > 0
                      ? `${((balance / income) * 100).toFixed(1)}% saved`
                      : "Add income"}
                  </span>
                </div>
              </div>
            </section>

            
            <form
              onSubmit={handleAdd}
              className={`${card} p-4 rounded-xl shadow-sm grid grid-cols-1 md:grid-cols-6 gap-3`}
            >
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="What? e.g. Salary, Food"
                className={`border rounded-lg px-3 py-2 md:col-span-2 ${input}`}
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
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={`border rounded-lg px-3 py-2 ${input}`}
              />
              <button
                type="submit"
                className="bg-blue-600 text-white rounded-lg px-4 py-2 font-semibold md:col-span-6"
              >
                Add Transaction
              </button>
            </form>

            
            <div className="flex gap-3">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search..."
                className={`flex-1 border rounded-lg px-3 py-2 ${input}`}
              />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className={`border rounded-lg px-3 py-2 ${input}`}
              >
                <option value="all">All</option>
                <option value="income">Income only</option>
                <option value="expense">Expenses only</option>
              </select>
            </div>

            
            <div className={`${card} rounded-xl shadow-sm`}>
              {filtered.length === 0 ? (
                <p className={`p-8 text-center ${muted}`}>
                  No transactions yet. Add one above 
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
                        {t.category} • {t.date}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-bold ${t.type === "income" ? "text-green-600" : "text-red-500"}`}
                      >
                        {t.type === "income" ? "+" : "-"}KSh{" "}
                        {Number(t.amount).toLocaleString()}
                      </span>
                      <button
                        onClick={() => handleDelete(t.id)}
                        className="text-red-500 text-sm px-2 py-1 bg-red-50 rounded-lg"
                      >
                        Delete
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
          className={`fixed bottom-24 lg:bottom-24 right-6 z-50 w-[320px] max-w-[90vw] rounded-2xl shadow-2xl overflow-hidden ${dark ? "bg-gray-800" : "bg-white"}`}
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

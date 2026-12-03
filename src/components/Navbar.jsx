import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  Wallet,
  LayoutDashboard,
  ArrowLeftRight,
  Target,
  Trophy,
  TrendingUp,
  Lightbulb,
  Hand,
  User,
} from "lucide-react";

const Navbar = () => {
  const transactions = useSelector((state) => state.transactions.list);
  const userName = localStorage.getItem("finance_tracker_user") || "there";
  const userInitial =
    userName !== "there" ? userName.charAt(0).toUpperCase() : null;

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const balance = income - expenses;

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
      isActive
        ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `flex flex-col items-center gap-1 text-xs p-2 transition-colors ${
      isActive ? "text-blue-600" : "text-gray-500 hover:text-gray-900"
    }`;

  return (
    <>
      {/* TOP BAR - Mobile + Desktop */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 z-40 flex items-center justify-between px-4 lg:px-8 lg:pl-[272px]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center lg:hidden">
            <Wallet size={18} className="text-white" />
          </div>
          <span className="font-bold text-lg lg:hidden">AKIBA</span>
          <span className="hidden lg:flex items-center gap-1.5 text-gray-500 text-sm">
            Welcome back, {userName}
            <Hand size={16} className="text-amber-500" />
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block text-right">
            <p className="text-xs text-gray-500">Total Balance</p>
            <p
              className={`text-sm font-bold ${balance >= 0 ? "text-green-600" : "text-red-600"}`}
            >
              KSh {balance.toLocaleString()}
            </p>
          </div>
          <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
            {userInitial || <User size={18} />}
          </div>
        </div>
      </header>

      {/* SIDEBAR - Desktop */}
      <aside className="hidden lg:flex fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-gray-200 flex-col z-50 p-5">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
            <Wallet size={22} className="text-white" />
          </div>
          <div>
            <h1 className="font-bold text-xl leading-none">AKIBA</h1>
            <p className="text-xs text-gray-500">Save Smart!</p>
          </div>
        </div>

        <nav className="flex flex-col gap-1 flex-1">
          <NavLink to="/dashboard" className={linkClass}>
            <LayoutDashboard size={18} /> Dashboard
          </NavLink>
          <NavLink to="/transactions" className={linkClass}>
            <ArrowLeftRight size={18} /> Transactions
          </NavLink>
          <NavLink to="/budgets" className={linkClass}>
            <Target size={18} /> Budgets
          </NavLink>
          <NavLink to="/goals" className={linkClass}>
            <Trophy size={18} /> Goals
          </NavLink>
          <NavLink to="/reports" className={linkClass}>
            <TrendingUp size={18} /> Reports
          </NavLink>
        </nav>

        <div className="bg-blue-50 rounded-2xl p-4">
          <p className="text-sm font-semibold flex items-center gap-2">
            <Lightbulb size={16} className="text-amber-500" /> Tip
          </p>
          <p className="text-xs text-gray-600 mt-1">
            You saved KSh {balance.toLocaleString()} so far. Keep going!
          </p>
        </div>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around py-2 z-50">
        <NavLink to="/dashboard" className={mobileLinkClass}>
          <LayoutDashboard size={22} />
          <span>Home</span>
        </NavLink>
        <NavLink to="/transactions" className={mobileLinkClass}>
          <ArrowLeftRight size={22} />
          <span>Money</span>
        </NavLink>
        <NavLink to="/budgets" className={mobileLinkClass}>
          <Target size={22} />
          <span>Budgets</span>
        </NavLink>
        <NavLink to="/goals" className={mobileLinkClass}>
          <Trophy size={22} />
          <span>Goals</span>
        </NavLink>
        <NavLink to="/reports" className={mobileLinkClass}>
          <TrendingUp size={22} />
          <span>Reports</span>
        </NavLink>
      </nav>
    </>
  );
};

export default Navbar;

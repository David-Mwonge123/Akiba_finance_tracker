import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

const E = {
  money: "\u{1F4B0}",
  wave: "\u{1F44B}",
  chart: "\u{1F4CA}",
  cash: "\u{1F4B8}",
  target: "\u{1F3AF}",
  trophy: "\u{1F3C6}",
  trending: "\u{1F4C8}",
  bulb: "\u{1F4A1}",
  user: "\u{1F464}",
};
const Navbar = () => {
  const transactions = useSelector((state) => state.transactions.list);
  const userName = localStorage.getItem("finance_tracker_user") || "there";
  const userInitial =
    userName !== "there" ? userName.charAt(0).toUpperCase() : E.user;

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
  return (
    <>
      {/*TOP BAR - Mobile + Desktop*/}
      <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 z-40 flex items-center justify-between px-4 lg:px-8 lg:pl-[272px]">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{E.money}</span>
          <span className="font-bold text-lg lg:hidden">AKIBA</span>
          <span className="hidden lg:block text-gray-500 text-sm">
            Welcome back, {userName} {E.wave}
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
          <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
            {userInitial}
          </div>
        </div>
      </header>

      {/* SIDEBAR - Desktop */}
      <aside className="hidden lg:flex fixed left-0 top-0 bottom-0 w-64 bg-white border-r border-gray-200 flex-col z-50 p-5">
        <div className="flex items-center gap-2 mb-8">
          <span className="text-3xl">{E.money}</span>
          <div>
            <h1 className="font-bold text-xl leading-none">AKIBA</h1>
            <p className="text-xs text-gray-500">Save Smart!</p>
          </div>
        </div>

        <nav className="flex flex-col gap-1 flex-1">
          <NavLink to="/dashboard" className={linkClass}>
            {E.chart} Dashboard
          </NavLink>
          <NavLink to="/transactions" className={linkClass}>
            {E.cash} Transactions
          </NavLink>
          <NavLink to="/budgets" className={linkClass}>
            {E.target} Budgets
          </NavLink>
          <NavLink to="/goals" className={linkClass}>
            {E.trophy} Goals
          </NavLink>
          <NavLink to="/reports" className={linkClass}>
            {E.trending} Reports
          </NavLink>
        </nav>

        <div className="bg-blue-50 rounded-2xl p-4">
          <p className="text-sm font-semibold">{E.bulb} Tip</p>
          <p className="text-xs text-gray-600 mt-1">
            You saved KSh {balance.toLocaleString()} so far. Keep going!
          </p>
        </div>
      </aside>

      {/*Mobile*/}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around py-2 z-50">
        <NavLink to="/dashboard" className="flex flex-col items-center text-xs p-2">
          {E.chart}
          <span>Home</span>
        </NavLink>
        <NavLink
          to="/transactions"
          className="flex flex-col items-center text-xs p-2"
        >
          {E.cash}
          <span>Money</span>
        </NavLink>
        <NavLink
          to="/budgets"
          className="flex flex-col items-center text-xs p-2"
        >
          {E.target}
          <span>Budgets</span>
        </NavLink>
        <NavLink to="/goals" className="flex flex-col items-center text-xs p-2">
          {E.trophy}
          <span>Goals</span>
        </NavLink>
        <NavLink
          to="/reports"
          className="flex flex-col items-center text-xs p-2"
        >
          {E.trending}
          <span>Reports</span>
        </NavLink>
      </nav>
    </>
  );
};

export default Navbar;

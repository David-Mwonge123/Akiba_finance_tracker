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

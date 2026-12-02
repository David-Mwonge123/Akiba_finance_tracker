import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const E = {
  money: "\u{1F4B0}",
  chart: "\u{1F4CA}",
  target: "\u{1F3AF}",
  trophy: "\u{1F3C6}",
  bulb: "\u{1F4A1}",
};

const Dashboard = () => {
  const transactions = useSelector((state) => state.transactions.list);
  const budgets = useSelector((state) => state.budgets.list);
  const goals = useSelector((state) => state.goals.list);

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + Number(t.amuount), 0);

  const expenses = transactions
    .filter((t) => t.type === "expenses")
    .reduce((s, t) => s + Number(t.amount), 0);

  const balance = income - expenses;
};

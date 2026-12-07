import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import {
  addTransaction,
  deleteTransaction,
} from "../store/transactionsSlice.js";

const CATEGORIES = ["Salary", "Rent", "Food", "Transport", "Business", "Other"];

const Transactions = () => {
  const dispatch = useDispatch();
  const transactions = useSelector((s) => s.transactions.list);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));

  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + Number(t.amount), 0);
  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + Number(t.amount), 0);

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

  return (
    <div className="min-h-screen bg-gray-50 p-4 lg:p-8">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Transactions</h1>
          <p className="text-sm text-gray-500">Your M-Pesa & Bank activity</p>
        </div>
        <Link
          to="/dashboard"
          className="px-4 py-2 bg-white rounded-lg shadow-sm text-sm font-medium"
        >
          Dashboard
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded-xl shadow-sm">
          <p className="text-xs text-gray-500">Income</p>
          <p className="text-xl font-bold text-green-600">
            KSh {income.toLocaleString()}
          </p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm">
          <p className="text-xs text-gray-500">Expenses</p>
          <p className="text-xl font-bold text-red-500">
            KSh {expenses.toLocaleString()}
          </p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm">
          <p className="text-xs text-gray-500">Balance</p>
          <p className="text-xl font-bold text-blue-600">
            KSh {(income - expenses).toLocaleString()}
          </p>
        </div>
      </div>

      <form
        onSubmit={handleAdd}
        className="bg-white p-4 rounded-xl shadow-sm mb-6 grid grid-cols-1 md:grid-cols-6 gap-3"
      >
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What? e.g. Salary, Food"
          className="border rounded-lg px-3 py-2 md:col-span-2"
        />
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount KSh"
          className="border rounded-lg px-3 py-2"
        />
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="border rounded-lg px-3 py-2"
        >
          <option value="income">Income +</option>
          <option value="expense">Expense -</option>
        </select>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border rounded-lg px-3 py-2"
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
          className="border rounded-lg px-3 py-2"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white rounded-lg px-4 py-2 font-semibold md:col-span-6"
        >
          Add Transaction
        </button>
      </form>

      <div className="flex gap-3 mb-4">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search..."
          className="flex-1 border rounded-lg px-3 py-2 bg-white"
        />
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="border rounded-lg px-3 py-2 bg-white"
        >
          <option value="all">All</option>
          <option value="income">Income only</option>
          <option value="expense">Expenses only</option>
        </select>
      </div>

      <div className="bg-white rounded-xl shadow-sm">
        {filtered.length === 0 ? (
          <p className="p-8 text-center text-gray-400">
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
                <p className="text-xs text-gray-500">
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
  );
};

export default Transactions;

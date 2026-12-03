import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank,
  Trophy,
  Lightbulb,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
  Receipt,
  Target,
} from "lucide-react";

const Dashboard = () => {
  const transactions = useSelector((state) => state.transactions.list);
  const budgets = useSelector((state) => state.budgets.list);
  const goals = useSelector((state) => state.goals.list);

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + Number(t.amount), 0);

  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + Number(t.amount), 0);

  const balance = income - expenses;
  const savingsRate =
    income > 0 ? (((income - expenses) / income) * 100).toFixed(1) : "0.0";

  const spentByCategory = {};
  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      spentByCategory[t.category] =
        (spentByCategory[t.category] || 0) + Number(t.amount);
    });

  const recent = [...transactions].slice(-5).reverse();
  const topCategory =
    Object.entries(spentByCategory).sort((a, b) => b[1] - a[1])[0]?.[0] ||
    "N/A";

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="pt-16 lg:pl-64 pb-20 lg:pb-8">
        <div className="p-4 lg:p-8 space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-xs text-gray-500 font-semibold tracking-wide">
                  TOTAL BALANCE
                </p>
                <Wallet size={18} className="text-blue-600" />
              </div>
              <p className="text-2xl font-bold mt-2">
                KSh {balance.toLocaleString()}
              </p>
              <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                <TrendingUp size={14} /> Live from your transactions
              </p>
            </div>

            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-xs text-gray-500 font-semibold tracking-wide">
                  TOTAL INCOME
                </p>
                <ArrowUpRight size={18} className="text-green-600" />
              </div>
              <p className="text-2xl font-bold mt-2">
                KSh {income.toLocaleString()}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Salary and Business inflows
              </p>
            </div>

            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-xs text-gray-500 font-semibold tracking-wide">
                  TOTAL EXPENSES
                </p>
                <ArrowDownRight size={18} className="text-red-500" />
              </div>
              <p className="text-2xl font-bold mt-2">
                KSh {expenses.toLocaleString()}
              </p>
              <p className="text-xs text-red-500 mt-1">
                {income > 0 ? ((expenses / income) * 100).toFixed(0) : 0}% of
                monthly income
              </p>
            </div>

            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-xs text-gray-500 font-semibold tracking-wide">
                  SAVINGS RATE
                </p>
                <PiggyBank size={18} className="text-blue-600" />
              </div>
              <p className="text-2xl font-bold mt-2">{savingsRate}%</p>
              <p className="text-xs text-gray-500 mt-1">
                KSh {(income - expenses).toLocaleString()} saved this month
              </p>
            </div>
          </div>

          {/* CHARTS */}
          <div className="grid lg:grid-cols-2 gap-4">
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <div className="flex items-center gap-2">
                <BarChart3 size={18} className="text-blue-600" />
                <h3 className="font-bold">Spending by Category</h3>
              </div>
              <p className="text-xs text-gray-500">March 2025 Breakdown</p>
              <div className="mt-4 space-y-3">
                {Object.entries(spentByCategory).length === 0 && (
                  <p className="text-sm text-gray-400">
                    No expenses yet. Import your M-Pesa statement to see this
                    chart fill up.
                  </p>
                )}
                {Object.entries(spentByCategory).map(([cat, amt]) => (
                  <div key={cat} className="flex justify-between items-center">
                    <span className="text-sm">{cat}</span>
                    <span className="text-sm font-bold">
                      KSh {amt.toLocaleString()}
                    </span>
                  </div>
                ))}
                {Object.entries(spentByCategory).length > 0 && (
                  <p className="text-sm font-bold pt-2 border-t">
                    TOTAL: KSh {expenses.toLocaleString()}
                  </p>
                )}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <div className="flex justify-between">
                <div>
                  <h3 className="font-bold">Income vs Expenses</h3>
                  <p className="text-xs text-gray-500">
                    Last 6 months cashflow (KSh)
                  </p>
                </div>
                <div className="flex gap-3 text-xs items-center">
                  <span className="flex items-center gap-1 text-green-600">
                    <span className="w-2.5 h-2.5 bg-green-500 rounded-full inline-block" />
                    Income
                  </span>
                  <span className="flex items-center gap-1 text-red-500">
                    <span className="w-2.5 h-2.5 bg-red-500 rounded-full inline-block" />
                    Expenses
                  </span>
                </div>
              </div>
              <div className="mt-6 flex items-end justify-between h-32">
                {["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"].map((m) => (
                  <div key={m} className="flex flex-col items-center gap-1">
                    <div className="flex gap-1 items-end h-24">
                      <div
                        className="w-4 bg-green-500 rounded-t"
                        style={{ height: "70%" }}
                      ></div>
                      <div
                        className="w-4 bg-red-500 rounded-t"
                        style={{ height: "40%" }}
                      ></div>
                    </div>
                    <span className="text-xs text-gray-500">{m}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-3">
                Chart will become live once we connect Firebase history.
              </p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-4">
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-bold flex items-center gap-2">
                    <Receipt size={18} className="text-blue-600" />
                    Recent Transactions
                  </h3>
                  <p className="text-xs text-gray-500">
                    Latest M-Pesa and Bank activity
                  </p>
                </div>
                <Link
                  to="/transactions"
                  className="text-sm text-blue-600 font-medium"
                >
                  View All
                </Link>
              </div>
              <div className="mt-4 space-y-3">
                {recent.length === 0 && (
                  <p className="text-sm text-gray-400">
                    No transactions yet. Go to Transactions to add one or import
                    CSV.
                  </p>
                )}
                {recent.map((t) => (
                  <div
                    key={t.id}
                    className="flex justify-between items-center py-2 border-b border-gray-50"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-full flex items-center justify-center ${
                          t.type === "income"
                            ? "bg-green-50 text-green-600"
                            : "bg-red-50 text-red-500"
                        }`}
                      >
                        {t.type === "income" ? (
                          <ArrowUpRight size={16} />
                        ) : (
                          <ArrowDownRight size={16} />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{t.description}</p>
                        <p className="text-xs text-gray-500">
                          {t.category} - {t.date}
                        </p>
                      </div>
                    </div>
                    <p
                      className={`text-sm font-bold ${t.type === "income" ? "text-green-600" : "text-red-500"}`}
                    >
                      {t.type === "income" ? "+" : "-"}KSh{" "}
                      {Number(t.amount).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <div className="flex justify-between">
                  <h3 className="font-bold flex items-center gap-2">
                    <Target size={18} className="text-blue-600" />
                    Budget Progress
                  </h3>
                  <span className="text-xs text-gray-500">March 2025</span>
                </div>
                <div className="mt-4 space-y-3">
                  {budgets.length === 0 && (
                    <p className="text-sm text-gray-400">
                      No budgets yet. Create one in Budgets page.
                    </p>
                  )}
                  {budgets.slice(0, 3).map((b) => {
                    const spent = transactions
                      .filter(
                        (t) =>
                          t.type === "expense" && t.category === b.category,
                      )
                      .reduce((s, t) => s + Number(t.amount), 0);
                    const pct = Math.min(100, (spent / Number(b.limit)) * 100);
                    return (
                      <div key={b.id}>
                        <div className="flex justify-between text-sm">
                          <span>{b.category}</span>
                          <span>{pct.toFixed(0)}%</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full mt-1">
                          <div
                            className={`h-2 rounded-full ${pct > 80 ? "bg-red-500" : "bg-blue-600"}`}
                            style={{ width: `${pct}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <h3 className="font-bold flex items-center gap-2">
                  <Trophy size={18} className="text-amber-500" />
                  Savings Goals
                </h3>
                <div className="mt-4 space-y-3">
                  {goals.length === 0 && (
                    <p className="text-sm text-gray-400">
                      No goals yet. Create one in Goals page.
                    </p>
                  )}
                  {goals.slice(0, 2).map((g) => {
                    const pct = Math.min(
                      100,
                      (Number(g.saved) / Number(g.target)) * 100,
                    );
                    return (
                      <div key={g.id}>
                        <div className="flex justify-between text-sm">
                          <span className="flex items-center gap-2">
                            <Trophy size={14} className="text-amber-500" />
                            {g.name}
                          </span>
                          <span>{pct.toFixed(0)}%</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full mt-1">
                          <div
                            className="h-2 bg-green-500 rounded-full"
                            style={{ width: `${pct}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-blue-50 rounded-2xl p-5">
                <p className="text-sm font-bold flex items-center gap-2">
                  <Lightbulb size={16} className="text-amber-500" />
                  Smart Insight
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  {expenses === 0
                    ? "Import your M-Pesa statement to get your first insight."
                    : `Your top spending category is ${topCategory}. Check Transactions to see where you can save.`}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

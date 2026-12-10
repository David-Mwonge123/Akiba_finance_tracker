import { useState, useMemo } from "react";
import { useSelector } from "react-redux";
import { Bot, X, Send } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";
import { buildDataSummary, askAkibaAI } from "../services/aiService.js";
import { addTransactionToFirebase } from "../services/transactionsService.js";

const PAGE_HINTS = {
  dashboard: "Ask me: balance, savings rate, top spending, or 'Add lunch 500'.",
  transactions: "Ask me: balance, spending on Food, or 'Add lunch 500'.",
  budgets: "Ask me: which budget is over, how much left for Food?",
  goals: "Ask me: which goal is closest, how much left for Emergency Fund?",
  reports: "Ask me: total income, biggest expense, savings rate, best month.",
  settings:
    "Ask me: how to change payday, how to export, or how to turn on 2FA.",
};

const toMonthKey = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;

const norm = (s = "") =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
const STOP = new Set([
  "how",
  "much",
  "left",
  "for",
  "remaining",
  "is",
  "the",
  "my",
  "a",
  "an",
  "what",
  "whats",
  "what's",
  "please",
  "tell",
  "me",
  "show",
  "give",
  "do",
  "i",
  "have",
  "in",
  "on",
  "of",
  "to",
  "buy",
  "new",
]);
const keywords = (s) =>
  norm(s)
    .split(" ")
    .filter((w) => w && !STOP.has(w));

const fuzzyFind = (q, items, getName) => {
  const qWords = keywords(q);
  if (!qWords.length) return null;
  let best = null;
  let bestScore = 0;
  for (const item of items) {
    const nameWords = norm(getName(item)).split(" ").filter(Boolean);
    let score = 0;
    for (const w of qWords) {
      if (
        nameWords.some((nw) => nw === w || nw.startsWith(w) || w.startsWith(nw))
      )
        score++;
    }
    if (score === qWords.length) score += 2;
    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  }
  return bestScore > 0 ? best : null;
};

const fmt = (n) => `KSh ${Number(n || 0).toLocaleString()}`;

const parseAddLocally = (qRaw) => {
  const q = qRaw.trim();
  const m = q.match(
    /^add\s+(.+?)\s+(\d+(?:\.\d+)?)\s*(mpesa|cash|bank|card)?$/i,
  );
  if (!m) return null;
  const titleRaw = m[1].trim();
  const amount = Number(m[2]);
  const methodRaw = (m[3] || "Mpesa").toLowerCase();
  if (!amount || amount <= 0) return null;
  const methodMap = {
    mpesa: "Mpesa",
    cash: "Cash",
    bank: "Bank",
    card: "Card",
  };
  const method = methodMap[methodRaw] || "Mpesa";
  const t = titleRaw.toLowerCase();
  let category = "Food";
  let type = "expense";
  if (
    t.includes("salary") ||
    t.includes("pay") ||
    t.includes("income") ||
    t.includes("business") ||
    t.includes("consult")
  ) {
    category = "Salary";
    type = "income";
  } else if (
    t.includes("fare") ||
    t.includes("uber") ||
    t.includes("bolt") ||
    t.includes("matatu") ||
    t.includes("transport") ||
    t.includes("fuel")
  ) {
    category = "Transport";
  } else if (t.includes("rent") || t.includes("house")) {
    category = "Rent";
  } else if (
    t.includes("airtime") ||
    t.includes("bundles") ||
    t.includes("data") ||
    t.includes("safaricom")
  ) {
    category = "Airtime";
  } else if (
    t.includes("shop") ||
    t.includes("naivas") ||
    t.includes("carrefour") ||
    t.includes("grocer")
  ) {
    category = "Food";
  } else if (
    t.includes("movie") ||
    t.includes("entertain") ||
    t.includes("netflix")
  ) {
    category = "Entertainment";
  }
  const title = titleRaw.charAt(0).toUpperCase() + titleRaw.slice(1);
  const today = new Date().toISOString().slice(0, 10);
  return {
    kind: "add_transaction",
    text: `Got it — ${title} — KSh ${amount.toLocaleString()} (${category}, ${type}). Confirm to save?`,
    data: { title, amount, category, type, method, date: today, note: "" },
  };
};

const answerLocally = (qRaw, { transactions, budgets, goals, page }) => {
  const q = norm(qRaw);
  const nowKey = toMonthKey(new Date());

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + Number(t.amount || 0), 0);
  const expenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + Number(t.amount || 0), 0);
  const balance = income - expenses;

  if (
    q.includes("closest") ||
    q.includes("nearest") ||
    q.includes("next goal") ||
    q.includes("next milestone")
  ) {
    const incomplete = goals
      .map((g) => ({
        ...g,
        remaining: Math.max(0, Number(g.target || 0) - Number(g.saved || 0)),
      }))
      .filter((g) => g.remaining > 0);
    if (!incomplete.length)
      return goals.length
        ? "All goals reached! Create a new one."
        : "You have no goals yet. Create one — Emergency Fund is a great start.";
    incomplete.sort((a, b) => a.remaining - b.remaining);
    const g = incomplete[0];
    return `${g.title} is closest — only ${fmt(g.remaining)} left of ${fmt(g.target)} (${Math.round((Number(g.saved || 0) / Number(g.target || 1)) * 100)}% done).`;
  }

  if (q.includes("left") || q.includes("remaining")) {
    if (page === "goals" || page === "dashboard") {
      const g = fuzzyFind(qRaw, goals, (x) => x.title);
      if (g) {
        const remaining = Math.max(
          0,
          Number(g.target || 0) - Number(g.saved || 0),
        );
        const pct = Math.round(
          (Number(g.saved || 0) / Number(g.target || 1)) * 100,
        );
        return `For ${g.title}: ${fmt(remaining)} left of ${fmt(g.target)} (${pct}% done, ${fmt(g.saved)} saved).`;
      }
    }
    const currentBudgets = budgets.filter((b) => b.month === nowKey);
    const b = fuzzyFind(
      qRaw,
      currentBudgets.length ? currentBudgets : budgets,
      (x) => x.category,
    );
    if (b) {
      const spent = transactions
        .filter(
          (t) =>
            t.type === "expense" &&
            t.category === b.category &&
            (t.date || "").startsWith(b.month),
        )
        .reduce((s, t) => s + Number(t.amount || 0), 0);
      const remaining = Number(b.limit || 0) - spent;
      const pct = Math.round((spent / Number(b.limit || 1)) * 100);
      if (remaining < 0)
        return `For ${b.category}: OVER by ${fmt(Math.abs(remaining))} — spent ${fmt(spent)} of ${fmt(b.limit)} (${pct}% used).`;
      return `For ${b.category}: ${fmt(remaining)} left of ${fmt(b.limit)} (${pct}% used, spent ${fmt(spent)}).`;
    }
    if (page !== "goals") {
      const g = fuzzyFind(qRaw, goals, (x) => x.title);
      if (g) {
        const remaining = Math.max(
          0,
          Number(g.target || 0) - Number(g.saved || 0),
        );
        return `For ${g.title}: ${fmt(remaining)} left of ${fmt(g.target)} (${Math.round((Number(g.saved || 0) / Number(g.target || 1)) * 100)}% done).`;
      }
    }
    if (page === "goals") {
      const totalTarget = goals.reduce((s, g) => s + Number(g.target || 0), 0);
      const totalSaved = goals.reduce((s, g) => s + Number(g.saved || 0), 0);
      return `Total remaining across all goals: ${fmt(totalTarget - totalSaved)} (saved ${fmt(totalSaved)} of ${fmt(totalTarget)}).`;
    }
    if (page === "budgets") {
      const totalLimit = currentBudgets.reduce(
        (s, b) => s + Number(b.limit || 0),
        0,
      );
      const totalSpent = currentBudgets.reduce(
        (s, b) =>
          s +
          transactions
            .filter(
              (t) =>
                t.type === "expense" &&
                t.category === b.category &&
                (t.date || "").startsWith(b.month),
            )
            .reduce((x, t) => x + Number(t.amount || 0), 0),
        0,
      );
      return `Total remaining across all budgets this month: ${fmt(totalLimit - totalSpent)} (spent ${fmt(totalSpent)} of ${fmt(totalLimit)}).`;
    }
  }

  if (q.includes("over") || q.includes("exceed") || q.includes("over budget")) {
    const currentBudgets = budgets.filter((b) => b.month === nowKey);
    const over = currentBudgets
      .map((b) => {
        const spent = transactions
          .filter(
            (t) =>
              t.type === "expense" &&
              t.category === b.category &&
              (t.date || "").startsWith(b.month),
          )
          .reduce((s, t) => s + Number(t.amount || 0), 0);
        return { ...b, spent, remaining: Number(b.limit || 0) - spent };
      })
      .filter((b) => b.remaining < 0);
    if (!over.length) return `Good news — no budget is over this month!`;
    return `Over budget this month: ${over.map((b) => `${b.category} (spent ${fmt(b.spent)} / ${fmt(b.limit)}, over by ${fmt(Math.abs(b.remaining))})`).join(", ")}.`;
  }

  if (q.includes("balance"))
    return `Your total balance is ${fmt(balance)} (income ${fmt(income)}, expenses ${fmt(expenses)}). You have ${fmt(goals.reduce((s, g) => s + Number(g.saved || 0), 0))} saved across ${goals.length} goals.`;
  if (q.includes("income") && !q.includes("spend"))
    return `Total income: ${fmt(income)} from ${transactions.filter((t) => t.type === "income").length} transactions.`;
  if (q.includes("spend") || q.includes("expense")) {
    const byCat = {};
    transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        byCat[t.category || "Other"] =
          (byCat[t.category || "Other"] || 0) + Number(t.amount || 0);
      });
    const top = Object.entries(byCat).sort((a, b) => b[1] - a[1])[0];
    if (!top) return "No expenses yet.";
    if (q.includes("biggest") || q.includes("top") || q.includes("most"))
      return `Your biggest expense category is ${top[0]} — ${fmt(top[1])}. Total expenses: ${fmt(expenses)}.`;
    return `Total expenses: ${fmt(expenses)}. Biggest category: ${top[0]} (${fmt(top[1])}).`;
  }

  if (q.includes("saving") && (q.includes("rate") || q.includes("percent"))) {
    const rate = income > 0 ? ((balance / income) * 100).toFixed(1) : "0.0";
    return `Net savings: ${fmt(balance)}. Savings rate: ${rate}%. ${Number(rate) >= 20 ? "Excellent — above the 20% rule!" : "Try to push it toward 20% by cutting your top expense."}`;
  }
  if (q.includes("best month") || q.includes("best")) {
    const byMonth = {};
    transactions.forEach((t) => {
      const k = (t.date || "").slice(0, 7);
      if (!k) return;
      if (!byMonth[k]) byMonth[k] = 0;
      byMonth[k] +=
        t.type === "income" ? Number(t.amount || 0) : -Number(t.amount || 0);
    });
    const best = Object.entries(byMonth).sort((a, b) => b[1] - a[1])[0];
    if (!best) return "Add some transactions and I'll find your best month.";
    const [y, m] = best[0].split("-");
    const label = new Date(Number(y), Number(m) - 1, 1).toLocaleDateString(
      "en-GB",
      { month: "long", year: "numeric" },
    );
    return `Best month was ${label} — you saved ${fmt(best[1])}.`;
  }

  if (page === "settings") {
    if (q.includes("payday") || q.includes("salary cycle"))
      return "Your payday is set in Settings → Salary & Chama Cycles. Pick 20th, 25th, 28th or 1st, then click Save Changes at the top.";
    if (q.includes("kra") || q.includes("export") || q.includes("tax"))
      return `Tap Export CSV in Settings → KRA Tax & M-Pesa CSV Export — it exports all ${transactions.length} of your real transactions for iTax. Or use Reports → Export CSV.`;
    if (
      q.includes("2fa") ||
      q.includes("security") ||
      q.includes("pin") ||
      q.includes("biometric")
    )
      return "Go to Settings → Quick Security. Toggle Biometric / Face ID and 2FA on Outward KSh 10,000+, then Save Changes.";
    if (q.includes("mpesa") || q.includes("phone"))
      return "Your linked M-Pesa line is in Settings → Profile Details → Edit Profile. STK Push, SMS Parse and Fuliza toggles are in M-Pesa Express & Daraja.";
  }

  if (
    q.includes("tip") ||
    q.includes("save faster") ||
    q.includes("how to save")
  ) {
    const currentBudgets = budgets.filter((b) => b.month === nowKey);
    const over = currentBudgets
      .map((b) => {
        const spent = transactions
          .filter(
            (t) =>
              t.type === "expense" &&
              t.category === b.category &&
              (t.date || "").startsWith(b.month),
          )
          .reduce((s, t) => s + Number(t.amount || 0), 0);
        return { ...b, remaining: Number(b.limit || 0) - spent };
      })
      .filter((b) => b.remaining < 0);
    if (over.length)
      return `Cut ${over[0].category} first — it's over by ${fmt(Math.abs(over[0].remaining))}. Try auto-saving 10% of every M-Pesa income.`;
    return "You're on track! Keep logging every M-Pesa expense so budgets stay accurate. Try auto-saving 10% of every income into your closest goal.";
  }

  return null;
};

const AiChat = ({ page = "dashboard", dark = false }) => {
  const { user } = useAuth();
  const uid = user?.uid;
  const transactions = useSelector((s) => s.transactions?.list || []);
  const budgets = useSelector((s) => s.budgets?.list || []);
  const goals = useSelector((s) => s.goals?.list || []);

  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([
    { from: "bot", text: `Hi! ${PAGE_HINTS[page] || PAGE_HINTS.dashboard}` },
  ]);
  const [loading, setLoading] = useState(false);
  const [pendingTx, setPendingTx] = useState(null);

  const selectedMonth = useMemo(() => toMonthKey(new Date()), []);
  const summary = useMemo(
    () => buildDataSummary(transactions, budgets, goals, selectedMonth),
    [transactions, budgets, goals, selectedMonth],
  );

  const handleChatSend = async (e) => {
    e.preventDefault();
    const q = chatInput.trim();
    if (!q || loading) return;
    setChatMessages((prev) => [...prev, { from: "you", text: q }]);
    setChatInput("");
    setLoading(true);
    try {
      const local = answerLocally(q, { transactions, budgets, goals, page });
      if (local) {
        setChatMessages((prev) => [...prev, { from: "bot", text: local }]);
        return;
      }

      if (page === "dashboard" || page === "transactions") {
        const localAdd = parseAddLocally(q);
        if (localAdd) {
          setPendingTx(localAdd.data);
          setChatMessages((prev) => [
            ...prev,
            { from: "bot", text: localAdd.text },
          ]);
          return;
        }
      }

      let result = null;
      let lastErr = null;
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          result = await askAkibaAI(q, summary, page);
          break;
        } catch (err) {
          lastErr = err;
          if (attempt === 0) await new Promise((r) => setTimeout(r, 800));
        }
      }
      if (!result) throw lastErr || new Error("AI failed");

      if (result.kind === "add_transaction") {
        setPendingTx(result.data);
        setChatMessages((prev) => [
          ...prev,
          { from: "bot", text: result.text },
        ]);
      } else {
        setChatMessages((prev) => [
          ...prev,
          { from: "bot", text: result.text },
        ]);
      }
    } catch (err) {
      console.error(err);
      setChatMessages((prev) => [
        ...prev,
        {
          from: "bot",
          text: "AI is slow right now, but I can still help from your data. Try: 'which goal is closest?', 'how much left for Food?', 'which budget is over?', or 'what is my balance?'",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const confirmAdd = async () => {
    if (!pendingTx || !uid) return;
    try {
      await addTransactionToFirebase(uid, pendingTx);
      setChatMessages((prev) => [
        ...prev,
        {
          from: "bot",
          text: `Saved: ${pendingTx.title} — KSh ${pendingTx.amount.toLocaleString()}.`,
        },
      ]);
      setPendingTx(null);
    } catch (err) {
      console.error(err);
      setChatMessages((prev) => [
        ...prev,
        { from: "bot", text: "Could not save. Try again." },
      ]);
    }
  };

  const cancelAdd = () => {
    setPendingTx(null);
    setChatMessages((prev) => [
      ...prev,
      { from: "bot", text: "Cancelled. Nothing was saved." },
    ]);
  };

  const inputCls = dark
    ? "bg-gray-700 border-gray-600 text-white placeholder-gray-400"
    : "bg-white border-gray-200 text-gray-900";

  return (
    <>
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
            {loading && (
              <div className="p-2 rounded-lg text-sm max-w-[85%] bg-gray-100 text-gray-800">
                Thinking...
              </div>
            )}
            {pendingTx && (
              <div className="p-3 rounded-lg text-sm bg-blue-50 border border-blue-200 text-gray-900">
                <p className="font-bold mb-1">Confirm to save?</p>
                <p>
                  {pendingTx.title} — KSh {pendingTx.amount.toLocaleString()} •{" "}
                  {pendingTx.category} • {pendingTx.type} • {pendingTx.date} •{" "}
                  {pendingTx.method}
                </p>
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={confirmAdd}
                    className="flex-1 bg-blue-600 text-white py-1.5 rounded-lg font-medium"
                  >
                    Confirm & Save
                  </button>
                  <button
                    onClick={cancelAdd}
                    className="flex-1 bg-gray-100 py-1.5 rounded-lg"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
          <form onSubmit={handleChatSend} className="flex p-2 gap-2 border-t">
            <input
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask about your money..."
              className={`flex-1 border rounded-lg px-3 py-2 text-sm ${inputCls}`}
              disabled={loading}
            />
            <button
              className="bg-blue-600 text-white p-2 rounded-lg"
              disabled={loading}
            >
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
    </>
  );
};

export default AiChat;

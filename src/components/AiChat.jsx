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
      const result = await askAkibaAI(q, summary, page);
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
        { from: "bot", text: "Could not reach AI. Try again." },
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

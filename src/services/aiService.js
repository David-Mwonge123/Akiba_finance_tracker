const GEMINI_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_URL =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent";


export const buildDataSummary = (
  transactions,
  budgets,
  goals,
  selectedMonth,
) => {
  const monthTx = (transactions || []).filter((t) =>
    (t.date || "").startsWith(selectedMonth || ""),
  );

  const income = monthTx
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + Number(t.amount || 0), 0);
  const expenses = monthTx
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + Number(t.amount || 0), 0);

  const byCat = {};
  monthTx
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      byCat[t.category || "Other"] =
        (byCat[t.category || "Other"] || 0) + Number(t.amount || 0);
    });

  const monthBudgets = (budgets || []).filter((b) => b.month === selectedMonth);
  const budgetSummary = monthBudgets.map((b) => {
    const spent = monthTx
      .filter((t) => t.type === "expense" && t.category === b.category)
      .reduce((s, t) => s + Number(t.amount || 0), 0);
    return { category: b.category, limit: Number(b.limit || 0), spent };
  });

  const goalSummary = (goals || []).map((g) => ({
    title: g.title,
    target: Number(g.target || 0),
    saved: Number(g.saved || 0),
  }));

  const recent = [...(transactions || [])]
    .sort((a, b) => (b.date || "").localeCompare(a.date || ""))
    .slice(0, 5)
    .map((t) => ({
      title: t.title,
      amount: Number(t.amount || 0),
      type: t.type,
      category: t.category,
      date: t.date,
    }));

  return {
    month: selectedMonth,
    income,
    expenses,
    balance: income - expenses,
    expensesByCategory: byCat,
    budgets: budgetSummary,
    goals: goalSummary,
    recentTransactions: recent,
  };
};


export const validateAddTransaction = (parsed) => {
  if (!parsed || typeof parsed !== "object") {
    return { valid: false, reason: "No data" };
  }
  const title = (parsed.title || "").trim();
  const amount = Number(parsed.amount);
  const type = parsed.type;
  const category = (parsed.category || "").trim();
  const date = parsed.date;
  const method = parsed.method || "Mpesa";

  if (!title) return { valid: false, reason: "Missing title" };
  if (!amount || isNaN(amount) || amount <= 0)
    return { valid: false, reason: "Amount must be greater than 0" };
  if (amount > 10000000)
    return { valid: false, reason: "Amount looks too large" };
  if (type !== "income" && type !== "expense")
    return { valid: false, reason: "Type must be income or expense" };
  if (!category) return { valid: false, reason: "Missing category" };
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date))
    return { valid: false, reason: "Invalid date" };
  const today = new Date().toISOString().slice(0, 10);
  if (date > today)
    return { valid: false, reason: "Date cannot be in the future" };
  if (!["Mpesa", "Cash", "Bank", "Card"].includes(method))
    return { valid: false, reason: "Invalid method" };

  return {
    valid: true,
    data: {
      title,
      amount,
      type,
      category,
      method,
      date,
      note: (parsed.note || "").trim(),
    },
  };
};


const PAGE_RULES = {
  dashboard: {
    label: "Dashboard overview",
    allowed:
      "balance, income, expenses, savings rate, recent transactions, budget progress, goal progress",
    canAdd: true,
    redirect: "Transactions for adding, Budgets for budgets, Goals for goals",
  },
  transactions: {
    label: "Transactions",
    allowed:
      "transactions only - adding, searching, categories, methods, dates, amounts",
    canAdd: true,
    redirect: "Budgets for budgets, Goals for goals, Reports for trends",
  },
  budgets: {
    label: "Budgets",
    allowed:
      "budgets only - limits, spent, remaining, over budget, warning, per-category spending",
    canAdd: false,
    redirect: "Transactions for adding transactions, Goals for goals",
  },
  goals: {
    label: "Goals",
    allowed:
      "goals only - target, saved, remaining, progress %, deadline, days left",
    canAdd: false,
    redirect: "Transactions for adding transactions, Budgets for budgets",
  },
  reports: {
    label: "Reports",
    allowed:
      "reports only - total income, total expenses, net savings, savings rate, monthly trends, category breakdown, best month",
    canAdd: false,
    redirect: "Transactions for adding transactions",
  },
  settings: {
    label: "Settings",
    allowed:
      "settings only - payday, M-Pesa number, STK Push, SMS parse, Fuliza, sweep, biometric, 2FA, chama alerts, export CSV",
    canAdd: false,
    redirect: "Transactions for adding transactions, Budgets for budgets",
  },
};


export const askAkibaAI = async (userQuestion, summary, page = "dashboard") => {
  const rule = PAGE_RULES[page] || PAGE_RULES.dashboard;

  if (!GEMINI_KEY) {
    return {
      kind: "error",
      text: "AI key is missing. Add VITE_GEMINI_API_KEY to .env and restart npm run dev.",
    };
  }
  if (!userQuestion || !userQuestion.trim()) {
    return { kind: "error", text: "Please type a question." };
  }

  const today = new Date().toISOString().slice(0, 10);

  const systemPrompt = `You are Akiba Assistant on the ${rule.label} page of the Akiba app.
User's money is in Kenyan Shillings (KSh). Today is ${today}.
User data summary (this is their REAL data, use it, do not invent numbers):
${JSON.stringify(summary)}

STRICT PAGE RULE - YOU MUST FOLLOW THIS:
- You are ONLY allowed to talk about: ${rule.allowed}.
- If the user asks about anything outside this page, do NOT answer it. Reply exactly like this: "I can only help with ${rule.label} here. Go to ${rule.redirect} for that."
- Do NOT mention budgets, goals, reports, or settings unless this page is allowed to (see allowed list above).

ADD TRANSACTION RULE:
- canAdd for this page = ${rule.canAdd}
- If canAdd is false, you MUST NEVER return add_transaction JSON. Even if user says "add lunch 500", reply: "I can only help with ${rule.label} here. Go to Transactions to add a transaction."
- If canAdd is true AND user wants to add a transaction, return JSON ONLY in this exact format, no other text:
{"action":"add_transaction","title":"...","amount":0,"type":"income or expense","category":"Food or Transport or Rent or Salary or Business or Other","method":"Mpesa or Cash or Bank or Card","date":"${today}","note":""}
- Title: short, e.g. "Lunch", "Matatu to Town", "Salary".
- Amount: number only, no commas, no KSh.
- Date: use ${today} unless user says a different past date like "yesterday".
- Category: guess best fit. If unsure, use "Other".
- Method: default "Mpesa" unless user says Cash, Bank, or Card.

GENERAL RULES:
1. Answer in short, clear, friendly English. Max 4 sentences unless user asks for detail.
2. Use ONLY numbers from the summary. Never invent income, expenses, or balances.
3. If user does NOT want to add a transaction, return plain text only, NO JSON, NO markdown code block.
4. Never suggest deleting, editing, or clearing data. Never claim to have saved anything. Saving is done by the app after user confirms.
`;

  try {
    const res = await fetch(`${GEMINI_URL}?key=${GEMINI_KEY}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [
              { text: systemPrompt + "\n\nUser question: " + userQuestion },
            ],
          },
        ],
        generationConfig: { temperature: 0.3, maxOutputTokens: 500 },
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("Gemini error:", errText);
      if (res.status === 400)
        return {
          kind: "error",
          text: "AI request was invalid. Try a shorter question.",
        };
      if (res.status === 403 || res.status === 401)
        return {
          kind: "error",
          text: "AI key is invalid. Check VITE_GEMINI_API_KEY in .env and restart.",
        };
      if (res.status === 429)
        return {
          kind: "error",
          text: "AI is busy (too many requests). Wait 1 minute and try again.",
        };
      return {
        kind: "error",
        text: "AI could not answer. Check internet and try again.",
      };
    }

    const json = await res.json();
    const rawText =
      json?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || "";
    if (!rawText) {
      return { kind: "error", text: "AI returned an empty answer. Try again." };
    }

    const jsonMatch = rawText.match(
      /\{[\s\S]*"action"\s*:\s*"add_transaction"[\s\S]*\}/,
    );
    if (jsonMatch) {
      if (!rule.canAdd) {
        return {
          kind: "answer",
          text: `I can only help with ${rule.label} here. Go to Transactions to add a transaction.`,
        };
      }
      try {
        const parsed = JSON.parse(jsonMatch[0]);
        const check = validateAddTransaction(parsed);
        if (!check.valid) {
          return {
            kind: "answer",
            text: `I understood you want to add "${parsed.title || "a transaction"}" but ${check.reason}. Please try again, e.g. "Add lunch 500".`,
          };
        }
        return {
          kind: "add_transaction",
          data: check.data,
          text: `Ready to add: ${check.data.title} — KSh ${check.data.amount.toLocaleString()} (${check.data.category}, ${check.data.type}). Please confirm.`,
        };
      } catch (e) {
        console.error("JSON parse error:", e);
        return { kind: "answer", text: rawText };
      }
    }

    return { kind: "answer", text: rawText };
  } catch (err) {
    console.error("askAkibaAI error:", err);
    return {
      kind: "error",
      text: "Could not reach AI. Check internet and try again.",
    };
  }
};

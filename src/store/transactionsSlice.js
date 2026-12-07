import { createSlice } from "@reduxjs/toolkit";

const loadFromStorage = () => {
  try {
    const saved = localStorage.getItem("finance_tracker_transactions");
    if (saved) return JSON.parse(saved);
    return null;
  } catch {
    return null;
  }
};

const loadCustomCats = () => {
  try {
    return JSON.parse(
      localStorage.getItem("finance_tracker_custom_cats") || "[]",
    );
  } catch {
    return [];
  }
};

const starterData = [
  {
    id: "1",
    title: "Salary",
    amount: 20000,
    type: "income",
    category: "Salary",
    method: "Bank",
    date: "2026-11-25",
    note: "",
  },
  {
    id: "2",
    title: "Part-time Tutoring",
    amount: 5000,
    type: "income",
    category: "Business",
    method: "Mpesa",
    date: "2026-11-20",
    note: "Form 2 maths",
  },
  {
    id: "3",
    title: "Lunch",
    amount: 500,
    type: "expense",
    category: "Food",
    method: "Mpesa",
    date: "2026-11-26",
    note: "",
  },
  {
    id: "4",
    title: "Matatu to Town",
    amount: 150,
    type: "expense",
    category: "Transport",
    method: "Cash",
    date: "2026-11-26",
    note: "",
  },
  {
    id: "5",
    title: "Rent",
    amount: 8000,
    type: "expense",
    category: "Rent",
    method: "Bank",
    date: "2026-11-25",
    note: "Monthly",
  },
];

const initialState = {
  list: loadFromStorage() || starterData,
  customCategories: loadCustomCats(),
};

const saveToStorage = (list) =>
  localStorage.setItem("finance_tracker_transactions", JSON.stringify(list));
const saveCats = (cats) =>
  localStorage.setItem("finance_tracker_custom_cats", JSON.stringify(cats));

const transactionsSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {
    addTransaction: (state, action) => {
      const newTx = {
        ...action.payload,
        id: action.payload.id || Date.now().toString(),
      };
      state.list.unshift(newTx);
      saveToStorage(state.list);
    },
    deleteTransaction: (state, action) => {
      state.list = state.list.filter((t) => t.id !== action.payload);
      saveToStorage(state.list);
    },
    editTransaction: (state, action) => {
      const i = state.list.findIndex((t) => t.id === action.payload.id);
      if (i !== -1) {
        state.list[i] = action.payload;
        saveToStorage(state.list);
      }
    },
    addCustomCategory: (state, action) => {
      const cat = action.payload.trim();
      if (cat && !state.customCategories.includes(cat)) {
        state.customCategories.push(cat);
        saveCats(state.customCategories);
      }
    },
    clearAllTransactions: (state) => {
      state.list = [];
      saveToStorage(state.list);
    },
  },
});

export const {
  addTransaction,
  deleteTransaction,
  editTransaction,
  addCustomCategory,
  clearAllTransactions,
} = transactionsSlice.actions;
export default transactionsSlice.reducer;
export const selectTotalIncome = (s) =>
  s.transactions.list
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + Number(t.amount), 0);
export const selectTotalExpenses = (s) =>
  s.transactions.list
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);
export const selectBalance = (s) =>
  selectTotalIncome(s) - selectTotalExpenses(s);

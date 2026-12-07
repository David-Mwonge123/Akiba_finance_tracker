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

const starterData = [
  {
    id: "1",
    title: "Salary",
    amount: 20000,
    type: "income",
    category: "Salary",
    date: "2026-11-25",
  },
  {
    id: "2",
    title: "Part-time Tutoring",
    amount: 5000,
    type: "income",
    category: "Business",
    date: "2026-11-20",
  },
  {
    id: "3",
    title: "Lunch",
    amount: 500,
    type: "expense",
    category: "Food",
    date: "2026-11-26",
  },
  {
    id: "4",
    title: "Matatu to Town",
    amount: 150,
    type: "expense",
    category: "Transport",
    date: "2026-11-26",
  },
  {
    id: "5",
    title: "Rent",
    amount: 8000,
    type: "expense",
    category: "Rent",
    date: "2026-11-25",
  },
];

const initialState = {
  list: loadFromStorage() || starterData,
};

const saveToStorage = (list) => {
  localStorage.setItem("finance_tracker_transactions", JSON.stringify(list));
};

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
    clearAllTransactions: (state) => {
      state.list = [];
      saveToStorage(state.list);
    },
  },
});

export const { addTransaction, deleteTransaction, clearAllTransactions } =
  transactionsSlice.actions;

export default transactionsSlice.reducer;

export const selectTotalIncome = (state) =>
  state.transactions.list
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + Number(t.amount), 0);

export const selectTotalExpenses = (state) =>
  state.transactions.list
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);

export const selectBalance = (state) =>
  selectTotalIncome(state) - selectTotalExpenses(state);

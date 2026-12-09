import { createSlice } from "@reduxjs/toolkit";
const initialState = {
  list: [],
  customCategories: [],
  loaded: false,
};

const transactionsSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {
    setTransactions: (state, action) => {
      state.list = action.payload || [];
      state.loaded = true;
    },
    setCustomCategories: (state, action) => {
      state.customCategories = action.payload || [];
      state.loaded = true;
    },

    addTransaction: (state, action) => {
      const newTx = {
        ...action.payload,
        id: action.payload.id || Date.now().toString(),
      };
      state.list.unshift(newTx);
    },
    deleteTransaction: (state, action) => {
      state.list = state.list.filter((t) => t.id !== action.payload);
    },
    editTransaction: (state, action) => {
      const i = state.list.findIndex((t) => t.id === action.payload.id);
      if (i !== -1) {
        state.list[i] = action.payload;
      }
    },
    addCustomCategory: (state, action) => {
      const cat = (action.payload || "").trim();
      if (cat && !state.customCategories.includes(cat)) {
        state.customCategories.push(cat);
      }
    },
    clearAllTransactions: (state) => {
      state.list = [];
    },
  },
});

export const {
  addTransaction,
  deleteTransaction,
  editTransaction,
  addCustomCategory,
  clearAllTransactions,
  setTransactions,
  setCustomCategories,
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

import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: [],
  loaded: false,
};

const budgetsSlice = createSlice({
  name: "budgets",
  initialState,
  reducers: {
    setBudgets: (state, action) => {
      state.list = action.payload || [];
      state.loaded = true;
    },

    addBudget: (state, action) => {
      const newBudget = {
        ...action.payload,
        id: action.payload.id || Date.now().toString(),
      };
      state.list.push(newBudget);
    },
    deleteBudget: (state, action) => {
      state.list = state.list.filter((b) => b.id !== action.payload);
    },
    editBudget: (state, action) => {
      const index = state.list.findIndex((b) => b.id === action.payload.id);
      if (index !== -1) {
        state.list[index] = action.payload;
      }
    },
    clearBudgets: (state) => {
      state.list = [];
    },
  },
});
export const { addBudget, deleteBudget, editBudget, clearBudgets, setBudgets } =
  budgetsSlice.actions;
export default budgetsSlice.reducer;

export const selectSpentForCategory = (state, category, month) => {
  return state.transactions.list
    .filter((t) => {
      if (t.type !== "expense" || t.category !== category) return false;
      if (month && t.date && !t.date.startsWith(month)) return false;
      return true;
    })
    .reduce((sum, t) => sum + Number(t.amount), 0);
};

export const getBudgetStatus = (spent, limit) => {
  const percent = limit > 0 ? (spent / limit) * 100 : 0;
  if (percent >= 100)
    return {
      label: "Over Budget",
      color: "bg-red-500",
      textColor: "text-red-600",
      bg: "bg-red-50",
      percent,
    };
  if (percent >= 80)
    return {
      label: "Warning",
      color: "bg-yellow-500",
      textColor: "text-yellow-600",
      bg: "bg-yellow-50",
      percent,
    };
  return {
    label: "On Track",
    color: "bg-green-500",
    textColor: "text-green-600",
    bg: "bg-green-50",
    percent,
  };
};

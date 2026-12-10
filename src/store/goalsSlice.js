import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: [],
  loaded: false,
};

const goalsSlice = createSlice({
  name: "goals",
  initialState,
  reducers: {
    setGoals: (state, action) => {
      state.list = action.payload || [];
      state.loaded = true;
    },
    addGoal: (state, action) => {
      const newGoal = {
        ...action.payload,
        id: action.payload.id || Date.now().toString(),
        saved: Number(action.payload.saved) || 0,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      state.list.push(newGoal);
    },
    deleteGoal: (state, action) => {
      state.list = state.list.filter(
        (g) => String(g.id) !== String(action.payload),
      );
    },
    editGoal: (state, action) => {
      const index = state.list.findIndex(
        (g) => String(g.id) === String(action.payload.id),
      );
      if (index !== -1) {
        state.list[index] = { ...state.list[index], ...action.payload };
      }
    },
    addMoneyToGoal: (state, action) => {
      const { id, amount } = action.payload;
      const goal = state.list.find((g) => String(g.id) === String(id));
      if (goal) {
        goal.saved = Number(goal.saved) + Number(amount);
      }
    },
    withdrawFromGoal: (state, action) => {
      const { id, amount } = action.payload;
      const goal = state.list.find((g) => String(g.id) === String(id));
      if (goal) {
        goal.saved = Math.max(0, Number(goal.saved) - Number(amount));
      }
    },
    clearGoals: (state) => {
      state.list = [];
    },
  },
});
export const {
  addGoal,
  deleteGoal,
  editGoal,
  addMoneyToGoal,
  withdrawFromGoal,
  clearGoals,
  setGoals,
} = goalsSlice.actions;

export default goalsSlice.reducer;

export const getGoalProgress = (goal) => {
  if (!goal.target || Number(goal.target) === 0) return 0;
  return Math.min(
    100,
    Math.round((Number(goal.saved) / Number(goal.target)) * 100),
  );
};
export const getDaysLeft = (deadline) => {
  if (!deadline) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const end = new Date(deadline);
  const diff = Math.ceil((end - today) / (1000 * 60 * 60 * 24));
  return diff;
};
export const getGoalStatus = (goal) => {
  const progress = getGoalProgress(goal);
  const daysLeft = getDaysLeft(goal.deadline);
  if (progress >= 100) return { label: "Completed", color: "text-green-600" };
  if (daysLeft !== null && daysLeft < 0)
    return { label: "Overdue", color: "text-red-600" };
  if (daysLeft !== null && daysLeft <= 14)
    return { label: `${daysLeft} days left`, color: "text-yellow-600" };
  return { label: `${daysLeft} days left`, color: "text-gray-500" };
};

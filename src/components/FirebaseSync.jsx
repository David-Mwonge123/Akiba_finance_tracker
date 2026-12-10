import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useAuth } from "../context/AuthContext.jsx";
import { subscribeToTransactions } from "../services/transactionsService.js";
import { subscribeToBudgets } from "../services/budgetsService.js";
import { subscribeToGoals } from "../services/goalsService.js";
import { setTransactions, setCustomCategories } from "../store/transactionsSlice.js";
import { setBudgets } from "../store/budgetsSlice.js";
import { setGoals } from "../store/goalsSlice.js";

const BASE_CATEGORIES = ["Salary", "Rent", "Food", "Transport", "Business"];

const FirebaseSync = () => {
  const { user } = useAuth();
  const dispatch = useDispatch();

  useEffect(() => {
    if (!user?.uid) {
      dispatch(setTransactions([]));
      dispatch(setCustomCategories([]));
      dispatch(setBudgets([]));
      dispatch(setGoals([]));
      return;
    }

    const unsubTx = subscribeToTransactions(user.uid, (list) => {
      dispatch(setTransactions(list));
      const customs = [
        ...new Set(
          list
            .map((t) => t.category)
            .filter((c) => c && !BASE_CATEGORIES.includes(c))
        ),
      ];
      dispatch(setCustomCategories(customs));
    });

    const unsubBudgets = subscribeToBudgets(user.uid, (list) => {
      dispatch(setBudgets(list));
    });

    const unsubGoals = subscribeToGoals(user.uid, (list) => {
      dispatch(setGoals(list));
    });

    return () => {
      unsubTx();
      unsubBudgets();
      unsubGoals();
    };
  }, [user?.uid, dispatch]);

  return null;
};

export default FirebaseSync;
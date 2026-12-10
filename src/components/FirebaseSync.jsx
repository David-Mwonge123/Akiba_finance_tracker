import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useAuth } from "../context/AuthContext.jsx";
import { subscribeToTransactions } from "../services/transactionsService.js";
import { subscribeToBudgets } from "../services/budgetsService.js";
import { setTransactions, setCustomCategories } from "../store/transactionsSlice.js";
import { setBudgets } from "../store/budgetsSlice.js";

const BASE_CATEGORIES = ["Salary", "Rent", "Food", "Transport", "Business"];

const FirebaseSync = () => {
  const { user } = useAuth();
  const dispatch = useDispatch();

  useEffect(() => {
    if (!user?.uid) {
      dispatch(setTransactions([]));
      dispatch(setCustomCategories([]));
      dispatch(setBudgets([]));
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

    return () => {
      unsubTx();
      unsubBudgets();
    };
  }, [user?.uid, dispatch]);

  return null;
};

export default FirebaseSync;
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useAuth } from "../context/AuthContext.jsx";
import { subscribeToTransactions } from "../services/transactionsService.js";
import {
  setTransactions,
  setCustomCategories,
} from "../store/transactionsSlice.js";

const BASE_CATEGORIES = ["Salary", "Rent", "Food", "Transport", "Business"];

const FirebaseSync = () => {
  const { user } = useAuth();
  const dispatch = useDispatch();

  useEffect(() => {
    if (!user?.uid) {
      // Logged out - clear the screen
      dispatch(setTransactions([]));
      dispatch(setCustomCategories([]));
      return;
    }

    // Listen to transactions when Logged in
    const unsub = subscribeToTransactions(user.uid, (list) => {
      dispatch(setTransactions(list));

      const customs = [
        ...new Set(
          list
            .map((t) => t.category)
            .filter((c) => c && !BASE_CATEGORIES.includes(c)),
        ),
      ];
      dispatch(setCustomCategories(customs));
    });

    return () => unsub();
  }, [user?.uid, dispatch]);

  return null;
};

export default FirebaseSync;

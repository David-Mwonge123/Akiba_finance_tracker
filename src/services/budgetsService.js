import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
} from "firebase/firestore";
import { db } from "../firebase.js";

const getCollection = (uid) => collection(db, "users", uid, "budgets");

export const subscribeToBudgets = (uid, onUpdate) => {
  if (!uid) return () => {};
  const q = query(getCollection(uid), orderBy("createdAt", "desc"));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      onUpdate(list);
    },
    (err) => console.error("subscribeToBudgets error:", err)
  );
};

export const addBudgetToFirebase = async (uid, data) => {
  const ref = await addDoc(getCollection(uid), {
    ...data,
    amount: Number(data.amount),
    createdAt: new Date().toISOString(),
  });
  return ref.id;
};

export const updateBudgetInFirebase = async (uid, id, data) => {
  const ref = doc(db, "users", uid, "budgets", id);
  await updateDoc(ref, { ...data, amount: Number(data.amount) });
};

export const deleteBudgetFromFirebase = async (uid, id) => {
  await deleteDoc(doc(db, "users", uid, "budgets", id));
};
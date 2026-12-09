// src/services/transactionsService.js
// All Transaction reads/writes go through here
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

// Path: users/{uid}/transactions
const getCollection = (uid) => collection(db, "users", uid, "transactions");

// LISTEN - live updates. When you add on phone, laptop updates instantly.
// Returns an unsubscribe function - call it to stop listening.
export const subscribeToTransactions = (uid, onUpdate) => {
  if (!uid) return () => {};
  const q = query(getCollection(uid), orderBy("date", "desc"));
  const unsub = onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      onUpdate(list);
    },
    (err) => {
      console.error("subscribeToTransactions error:", err);
    },
  );
  return unsub;
};

// ADD
export const addTransactionToFirebase = async (uid, data) => {
  const docRef = await addDoc(getCollection(uid), {
    ...data,
    amount: Number(data.amount),
    createdAt: new Date().toISOString(),
  });
  return docRef.id;
};

// EDIT
export const updateTransactionInFirebase = async (uid, id, data) => {
  const ref = doc(db, "users", uid, "transactions", id);
  await updateDoc(ref, {
    ...data,
    amount: Number(data.amount),
    updatedAt: new Date().toISOString(),
  });
};

// DELETE
export const deleteTransactionFromFirebase = async (uid, id) => {
  const ref = doc(db, "users", uid, "transactions", id);
  await deleteDoc(ref);
};

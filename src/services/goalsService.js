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

const getCollection = (uid) => collection(db, "users", uid, "goals");

export const subscribeToGoals = (uid, onUpdate) => {
  if (!uid) return () => {};
  const q = query(getCollection(uid), orderBy("createdAt", "desc"));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      onUpdate(list);
    },
    (err) => console.error("subscribeToGoals error:", err)
  );
};

export const addGoalToFirebase = async (uid, data) => {
  const ref = await addDoc(getCollection(uid), {
    ...data,
    target: Number(data.target),
    saved: Number(data.saved || 0),
    createdAt: new Date().toISOString(),
  });
  return ref.id;
};

export const updateGoalInFirebase = async (uid, id, data) => {
  const ref = doc(db, "users", uid, "goals", id);
  await updateDoc(ref, {
    ...data,
    target: Number(data.target),
    saved: Number(data.saved || 0),
  });
};

export const deleteGoalFromFirebase = async (uid, id) => {
  await deleteDoc(doc(db, "users", uid, "goals", id));
};
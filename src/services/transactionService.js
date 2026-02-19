import { db } from "../firebase/config";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  query,
  where,
} from "firebase/firestore";

export const getUserTransactions = async (uid) => {
  const q = query(collection(db, "transactions"), where("uid", "==", uid));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const addTransaction = async (data) => {
  const docRef = await addDoc(collection(db, "transactions"), data);
  return { id: docRef.id, ...data };
};

export const deleteTransaction = async (id) =>
  deleteDoc(doc(db, "transactions", id));

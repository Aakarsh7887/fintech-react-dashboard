import { useState, useEffect } from "react";
import { auth } from "./firebase/config";
import { onAuthStateChanged } from "firebase/auth";

import "./App.css";

import { logoutUser } from "./services/authService";
import {
  getUserTransactions,
  addTransaction,
  deleteTransaction,
} from "./services/transactionService";

import Layout from "./components/layout/Layout";
import Login from "./components/Login";
import DashboardPage from "./pages/DashboardPage";
import TransactionsPage from "./pages/TransactionsPage";
import AnalyticsPage from "./pages/AnalyticsPage";

function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState("dashboard");
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (user) {
      getUserTransactions(user.uid).then(setTransactions);
    } else {
      setTransactions([]);
    }
  }, [user]);

  const addTx = async (data) => {
    const newTx = await addTransaction({ ...data, uid: user.uid });
    setTransactions((prev) => [...prev, newTx]);
  };

  const deleteTx = async (id) => {
    await deleteTransaction(id);
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const logout = async () => {
    await logoutUser();
    setUser(null);
  };

  if (!user) return <Login setUser={setUser} />;

  return (
    <Layout setView={setView} logout={logout} theme={theme} setTheme={setTheme}>
      {view === "dashboard" && <DashboardPage transactions={transactions} />}
      {view === "transactions" && (
        <TransactionsPage
          transactions={transactions}
          addTx={addTx}
          deleteTx={deleteTx}
        />
      )}
      {view === "analytics" && <AnalyticsPage transactions={transactions} />}
    </Layout>
  );
}

export default App;

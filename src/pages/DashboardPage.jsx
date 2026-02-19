import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { useMemo } from "react";

export default function DashboardPage({ transactions }) {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  // ================= CURRENT MONTH FILTER =================
  const currentMonthTx = useMemo(() => {
    return transactions.filter((t) => {
      const d = new Date(t.date || Date.now());
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    });
  }, [transactions, currentMonth, currentYear]);

  const income = currentMonthTx
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = currentMonthTx
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expense;

  const savingsRate = income > 0 ? ((balance / income) * 100).toFixed(1) : 0;

  // ================= TOP CATEGORY (FIXED) =================
  const categoryMap = {};
  currentMonthTx.forEach((t) => {
    if (t.type === "expense") {
      categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
    }
  });

  const topCategory =
    Object.entries(categoryMap).length > 0
      ? Object.entries(categoryMap).reduce((a, b) => (a[1] > b[1] ? a : b))
      : null;

  // ================= PRODUCTION LAST 6 MONTH ENGINE =================
  const monthlyData = useMemo(() => {
    const months = [];

    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);

      months.push({
        year: d.getFullYear(),
        monthIndex: d.getMonth(),
        month: d.toLocaleString("default", { month: "short" }),
        income: 0,
        expense: 0,
      });
    }

    const monthMap = {};
    months.forEach((m) => {
      const key = `${m.year}-${m.monthIndex}`;
      monthMap[key] = m;
    });

    transactions.forEach((t) => {
      const d = new Date(t.date || Date.now());
      const key = `${d.getFullYear()}-${d.getMonth()}`;

      if (monthMap[key]) {
        if (t.type === "income") {
          monthMap[key].income += t.amount;
        } else {
          monthMap[key].expense += t.amount;
        }
      }
    });

    return months.map((m) => ({
      month: m.month,
      income: m.income,
      expense: m.expense,
    }));
  }, [transactions, now]);

  // ================= RECENT TRANSACTIONS (FIXED SORT) =================
  const recent = useMemo(() => {
    return [...transactions]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);
  }, [transactions]);

  return (
    <div>
      <h2>Dashboard</h2>

      {/* HERO */}
      <div className="card">
        <h1>${balance}</h1>
        <p>This Month Balance</p>
        <p>Savings Rate: {savingsRate}%</p>
      </div>

      {/* KPI GRID */}
      <div className="dashboard-grid">
        <div className="card">
          <h3>Income</h3>
          <h2 style={{ color: "var(--income)" }}>${income}</h2>
        </div>

        <div className="card">
          <h3>Expense</h3>
          <h2 style={{ color: "var(--expense)" }}>${expense}</h2>
        </div>

        <div className="card">
          <h3>Top Expense</h3>
          <h2>
            {topCategory ? `${topCategory[0]} ($${topCategory[1]})` : "N/A"}
          </h2>
        </div>
      </div>

      {/* MINI BAR */}
      <div className="card">
        <h3>Last 6 Months Overview</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="income" fill="var(--income)" />
            <Bar dataKey="expense" fill="var(--expense)" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* RECENT */}
      <div className="card">
        <h3>Recent Transactions</h3>
        {recent.map((t) => (
          <div
            key={t.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 8,
            }}
          >
            <span>{t.title}</span>
            <span
              style={{
                color: t.type === "income" ? "var(--income)" : "var(--expense)",
              }}
            >
              {t.type === "income" ? "+" : "-"}${t.amount}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

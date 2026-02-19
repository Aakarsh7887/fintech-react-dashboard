import { useState, useMemo } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const COLORS = [
  "#3b82f6",
  "#10b981",
  "#ef4444",
  "#f59e0b",
  "#8b5cf6",
  "#ec4899",
  "#14b8a6",
];

export default function AnalyticsPage({ transactions }) {
  const [range, setRange] = useState(6);
  const [category, setCategory] = useState("all");

  // ================= FILTER TRANSACTIONS =================
  const filteredTx = useMemo(() => {
    const now = new Date();

    return transactions.filter((t) => {
      const d = new Date(t.date || Date.now());

      const diffMonths =
        (now.getFullYear() - d.getFullYear()) * 12 +
        (now.getMonth() - d.getMonth());

      const inRange = diffMonths < range;
      const categoryMatch = category === "all" || t.category === category;

      return inRange && categoryMatch;
    });
  }, [transactions, range, category]);

  // ================= PRODUCTION MONTH ENGINE =================
  const monthlyData = useMemo(() => {
    const now = new Date();
    const months = [];

    for (let i = range - 1; i >= 0; i--) {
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

    filteredTx.forEach((t) => {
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
      savings: m.income - m.expense,
    }));
  }, [filteredTx, range]);

  // ================= BASIC METRICS =================
  const totalIncome = monthlyData.reduce((s, m) => s + m.income, 0);
  const totalExpense = monthlyData.reduce((s, m) => s + m.expense, 0);

  const avgIncome =
    monthlyData.length > 0 ? (totalIncome / monthlyData.length).toFixed(2) : 0;

  const avgExpense =
    monthlyData.length > 0 ? (totalExpense / monthlyData.length).toFixed(2) : 0;

  const burnRate = avgExpense;
  const currentSavings = totalIncome - totalExpense;
  const runway = burnRate > 0 ? (currentSavings / burnRate).toFixed(1) : "∞";

  const last = monthlyData[monthlyData.length - 1];
  const prev = monthlyData[monthlyData.length - 2];

  const incomeGrowth =
    prev && prev.income > 0
      ? (((last.income - prev.income) / prev.income) * 100).toFixed(1)
      : 0;

  const expenseGrowth =
    prev && prev.expense > 0
      ? (((last.expense - prev.expense) / prev.expense) * 100).toFixed(1)
      : 0;

  const bestMonth =
    monthlyData.length > 0
      ? monthlyData.reduce((a, b) => (a.savings > b.savings ? a : b))
      : null;

  const worstMonth =
    monthlyData.length > 0
      ? monthlyData.reduce((a, b) => (a.savings < b.savings ? a : b))
      : null;

  // ================= NET WORTH =================
  const netWorthData = useMemo(() => {
    let cumulative = 0;

    return monthlyData.map((m) => {
      cumulative += m.savings;
      return {
        month: m.month,
        netWorth: cumulative,
      };
    });
  }, [monthlyData]);

  // ================= EXPENSE RATIO =================
  const ratioData = monthlyData.map((m) => ({
    month: m.month,
    ratio: m.income > 0 ? ((m.expense / m.income) * 100).toFixed(1) : 0,
  }));

  // ================= VOLATILITY =================
  const expenseValues = monthlyData.map((m) => m.expense);

  const avg =
    expenseValues.reduce((a, b) => a + b, 0) / (expenseValues.length || 1);

  const volatility = Math.sqrt(
    expenseValues.reduce((sum, val) => sum + Math.pow(val - avg, 2), 0) /
      (expenseValues.length || 1),
  ).toFixed(2);

  const overspending = last && last.expense > last.income;

  // ================= CATEGORY DISTRIBUTION =================
  const categoryMap = {};
  filteredTx.forEach((t) => {
    if (t.type === "expense") {
      categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
    }
  });

  const categoryData = Object.keys(categoryMap).map((key) => ({
    name: key,
    value: categoryMap[key],
  }));

  return (
    <div>
      <h2>Deep Financial Analytics</h2>

      {/* FILTERS */}
      <div className="card">
        <select
          className="select"
          value={range}
          onChange={(e) => setRange(Number(e.target.value))}
        >
          <option value={3}>Last 3 Months</option>
          <option value={6}>Last 6 Months</option>
          <option value={12}>Last 12 Months</option>
        </select>

        <select
          className="select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="all">All Categories</option>
          {[...new Set(transactions.map((t) => t.category))].map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {overspending && (
        <div className="card" style={{ border: "2px solid red" }}>
          ⚠ You spent more than you earned last month.
        </div>
      )}

      {/* METRICS GRID */}
      <div className="dashboard-grid">
        <MetricCard title="Avg Monthly Income" value={`$${avgIncome}`} />
        <MetricCard title="Avg Monthly Expense" value={`$${avgExpense}`} />
        <MetricCard title="Burn Rate" value={`$${burnRate}`} />
        <MetricCard title="Runway" value={`${runway} months`} />
        <MetricCard title="Income Growth" value={`${incomeGrowth}%`} />
        <MetricCard title="Expense Growth" value={`${expenseGrowth}%`} />
        <MetricCard
          title="Best Month"
          value={
            bestMonth ? `${bestMonth.month} ($${bestMonth.savings})` : "N/A"
          }
        />
        <MetricCard
          title="Worst Month"
          value={
            worstMonth ? `${worstMonth.month} ($${worstMonth.savings})` : "N/A"
          }
        />
        <MetricCard title="Expense Volatility" value={volatility} />
      </div>

      {/* INCOME VS EXPENSE */}
      <ChartCard title="Income vs Expense">
        <BarChart data={monthlyData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="income" fill="#10b981" />
          <Bar dataKey="expense" fill="#ef4444" />
        </BarChart>
      </ChartCard>

      {/* SAVINGS TREND */}
      <ChartCard title="Savings Trend">
        <LineChart data={monthlyData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="savings"
            stroke="#3b82f6"
            strokeWidth={3}
          />
        </LineChart>
      </ChartCard>

      {/* NET WORTH */}
      <ChartCard title="Cumulative Net Worth">
        <LineChart data={netWorthData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="netWorth"
            stroke="#8b5cf6"
            strokeWidth={3}
          />
        </LineChart>
      </ChartCard>

      {/* CATEGORY PIE */}
      <ChartCard title="Expense Distribution">
        <PieChart>
          <Pie data={categoryData} dataKey="value" outerRadius={100} label>
            {categoryData.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ChartCard>
    </div>
  );
}

// ================= REUSABLE COMPONENTS =================

function MetricCard({ title, value }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <h2>{value}</h2>
    </div>
  );
}

function ChartCard({ title, children }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <ResponsiveContainer width="100%" height={300}>
        {children}
      </ResponsiveContainer>
    </div>
  );
}

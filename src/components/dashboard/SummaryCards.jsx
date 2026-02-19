export default function SummaryCards({ transactions }) {
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + t.amount, 0);

  return (
    <div>
      <div className="card">Total Income: ${income}</div>
      <div className="card">Total Expense: ${expense}</div>
      <div className="card">Balance: ${income - expense}</div>
    </div>
  );
}

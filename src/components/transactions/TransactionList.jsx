import TransactionRow from "./TransactionRow";

export default function TransactionList({ transactions, onDelete }) {
  if (transactions.length === 0) {
    return (
      <div className="card" style={{ textAlign: "center" }}>
        <h3>No Transactions Found</h3>
        <p>Add one to get started.</p>
      </div>
    );
  }

  return (
    <div className="card">
      {/* HEADER */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1fr",
          fontWeight: "600",
          marginBottom: 10,
        }}
      >
        <span>Title</span>
        <span>Date</span>
        <span>Type</span>
        <span>Amount</span>
      </div>

      {transactions.map((tx) => (
        <TransactionRow key={tx.id} tx={tx} onDelete={onDelete} />
      ))}
    </div>
  );
}

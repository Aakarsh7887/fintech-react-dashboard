export default function TransactionRow({ tx, onDelete }) {
  const formattedDate = new Date(tx.date).toLocaleDateString();

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "2fr 1fr 1fr 1fr",
        alignItems: "center",
        padding: "10px 0",
        borderTop: "1px solid var(--border)",
      }}
    >
      <div>
        <strong>{tx.title}</strong>
        <div style={{ fontSize: 12, color: "var(--text-muted)" }}>
          {tx.category}
        </div>
      </div>

      <span>{formattedDate}</span>

      <span
        style={{
          color: tx.type === "income" ? "var(--income)" : "var(--expense)",
          fontWeight: 600,
        }}
      >
        {tx.type}
      </span>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span
          style={{
            color: tx.type === "income" ? "var(--income)" : "var(--expense)",
            fontWeight: 600,
          }}
        >
          {tx.type === "income" ? "+" : "-"}${tx.amount}
        </span>

        <button
          className="btn-danger"
          onClick={() => onDelete(tx.id)}
          style={{ marginLeft: 10 }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

import { useState, useMemo } from "react";
import TransactionModal from "../components/transactions/TransactionModal";
import TransactionList from "../components/transactions/TransactionList";

export default function TransactionsPage({ transactions, addTx, deleteTx }) {
  const [show, setShow] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  // ===== FILTER + SORT =====
  const filtered = useMemo(() => {
    return [...transactions]
      .filter((t) => {
        const matchSearch = t.title
          .toLowerCase()
          .includes(search.toLowerCase());

        const matchFilter = filter === "all" || t.type === filter;

        return matchSearch && matchFilter;
      })
      .sort((a, b) => new Date(b.date) - new Date(a.date));
  }, [transactions, search, filter]);

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 20,
        }}
      >
        <h2>Transactions</h2>
        <button className="btn-primary" onClick={() => setShow(true)}>
          + Add Transaction
        </button>
      </div>

      {/* FILTER BAR */}
      <div className="card" style={{ display: "flex", gap: 15 }}>
        <input
          className="input"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="select"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      {show && (
        <TransactionModal
          onSave={(data) => {
            addTx(data);
            setShow(false);
          }}
          onClose={() => setShow(false)}
        />
      )}

      <TransactionList transactions={filtered} onDelete={deleteTx} />
    </div>
  );
}

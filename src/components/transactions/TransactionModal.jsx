import { useState } from "react";

export default function TransactionModal({ onSave, onClose, user }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [note, setNote] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (!title.trim()) return setError("Title is required");
    if (!amount || Number(amount) <= 0) return setError("Enter valid amount");
    if (!category) return setError("Select category");

    onSave({
      title: title.trim(),
      amount: Number(amount),
      type,
      category,
      date,
      note,
      paymentMethod,
      uid: user?.uid,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        <h2>Add Transaction</h2>

        {error && <p className="form-error">{error}</p>}

        {/* Type Toggle */}
        <div className="type-toggle">
          <button
            className={
              type === "income" ? "btn btn-success" : "btn btn-outline"
            }
            onClick={() => setType("income")}
          >
            Income
          </button>

          <button
            className={
              type === "expense" ? "btn btn-danger" : "btn btn-outline"
            }
            onClick={() => setType("expense")}
          >
            Expense
          </button>
        </div>

        {/* Title */}
        <input
          className="input"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* Amount */}
        <input
          className="input"
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        {/* Category */}
        <select
          className="input"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Select Category</option>
          <option value="Salary">Salary</option>
          <option value="Freelance">Freelance</option>
          <option value="Rent">Rent</option>
          <option value="Food">Food</option>
          <option value="Shopping">Shopping</option>
          <option value="Travel">Travel</option>
          <option value="Bills">Bills</option>
          <option value="Investment">Investment</option>
          <option value="Other">Other</option>
        </select>

        {/* Date */}
        <input
          className="input"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        {/* Payment Method */}
        <select
          className="input"
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
        >
          <option value="Cash">Cash</option>
          <option value="Credit Card">Credit Card</option>
          <option value="Debit Card">Debit Card</option>
          <option value="UPI">UPI</option>
          <option value="Bank Transfer">Bank Transfer</option>
        </select>

        {/* Note */}
        <textarea
          className="input"
          placeholder="Optional note..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={3}
        />

        {/* Buttons */}
        <div className="modal-actions">
          <button className="btn btn-primary" onClick={handleSubmit}>
            Save Transaction
          </button>

          <button className="btn btn-outline" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

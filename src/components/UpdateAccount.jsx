import { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";

export default function UpdateAccount() {
  const { editingAccount, updateAccount, setPage } = useApp();
  const [form, setForm] = useState({ balance: "", interestRate: "" });

  useEffect(() => {
    if (editingAccount) {
      setForm({
        balance: editingAccount.balance,
        interestRate: editingAccount.interestRate,
      });
    }
  }, [editingAccount]);

  if (!editingAccount) {
    return (
      <div className="page-content">
        <h2 className="page-title">Update Account</h2>
        <p className="info-text">
          No account selected.{" "}
          <button className="link-btn" onClick={() => setPage("home")}>
            Go to Home
          </button>{" "}
          and click Update on an account.
        </p>
      </div>
    );
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateAccount(form);
  };

  return (
    <div className="page-content">
      <h2 className="page-title">Update Account (ID: {editingAccount.id})</h2>
      <form className="form-card" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Account Balance</label>
          <input
            type="number"
            name="balance"
            value={form.balance}
            onChange={handleChange}
            step="0.01"
            required
          />
        </div>
        <div className="form-group">
          <label>Interest Rate (%)</label>
          <input
            type="number"
            name="interestRate"
            value={form.interestRate}
            onChange={handleChange}
            step="0.01"
            required
          />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn-submit">
            Save Changes
          </button>
          <button type="button" className="btn-cancel" onClick={() => setPage("home")}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
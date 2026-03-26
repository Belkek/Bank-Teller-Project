import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function AddAccount() {
  const { addAccount, customers } = useApp();
  const [form, setForm] = useState({ customerId: "", balance: "", interestRate: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.customerId || !form.balance || !form.interestRate) return;
    const success = addAccount(form);
    if (success) setForm({ customerId: "", balance: "", interestRate: "" });
  };

  return (
    <div className="page-content">
      <h2 className="page-title">Add New Account</h2>
      <form className="form-card" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Customer</label>
          <select name="customerId" value={form.customerId} onChange={handleChange} required>
            <option value="">-- Select Customer --</option>
            {customers.map((c) => (
              <option key={c.id} value={c.id}>
                {c.id} - {c.name}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Account Balance</label>
          <input
            type="number"
            name="balance"
            placeholder="Enter balance"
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
            placeholder="Enter interest rate"
            value={form.interestRate}
            onChange={handleChange}
            step="0.01"
            required
          />
        </div>
        <button type="submit" className="btn-submit">
          Add Account
        </button>
      </form>
    </div>
  );
}
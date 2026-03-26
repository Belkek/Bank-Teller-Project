import { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";

export default function UpdateCustomer() {
  const { editingCustomer, updateCustomer, setPage } = useApp();
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "" });

  useEffect(() => {
    if (editingCustomer) {
      setForm({
        name: editingCustomer.name,
        email: editingCustomer.email,
        phone: editingCustomer.phone,
        address: editingCustomer.address,
      });
    }
  }, [editingCustomer]);

  if (!editingCustomer) {
    return (
      <div className="page-content">
        <h2 className="page-title">Update Customer</h2>
        <p className="info-text">
          No customer selected.{" "}
          <button className="link-btn" onClick={() => setPage("users")}>
            Go to Users
          </button>{" "}
          and click Update on a customer.
        </p>
      </div>
    );
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateCustomer(form);
  };

  return (
    <div className="page-content">
      <h2 className="page-title">Update Customer (ID: {editingCustomer.id})</h2>
      <form className="form-card" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Phone</label>
          <input
            type="text"
            name="phone"
            value={form.phone}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label>Address</label>
          <input
            type="text"
            name="address"
            value={form.address}
            onChange={handleChange}
          />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn-submit">
            Save Changes
          </button>
          <button type="button" className="btn-cancel" onClick={() => setPage("users")}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
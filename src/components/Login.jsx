import { useState } from "react";

export default function Login() {
  const [form, setForm] = useState({ username: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <div className="page-content">
      <h2 className="page-title">Login</h2>
      <form className="form-card" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Username</label>
          <input type="text" name="username" placeholder="Enter username" value={form.username} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input type="password" name="password" placeholder="Enter password" value={form.password} onChange={handleChange} />
        </div>
        <button type="submit" className="btn-submit">Login</button>
      </form>
    </div>
  );
}
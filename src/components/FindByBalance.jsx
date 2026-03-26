import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function FindByBalance() {
  const { accounts, customers } = useApp();
  const [minBal, setMinBal] = useState("");
  const [maxBal, setMaxBal] = useState("");
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);

  const getCustomerName = (customerId) => {
    const cust = customers.find((c) => c.id === customerId);
    return cust ? cust.name : "Unknown";
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const min = parseFloat(minBal) || 0;
    const max = parseFloat(maxBal) || Infinity;
    const found = accounts.filter((a) => a.balance >= min && a.balance <= max);
    setResults(found);
    setSearched(true);
  };

  return (
    <div className="page-content">
      <h2 className="page-title">Find Accounts by Balance</h2>
      <form className="form-card" onSubmit={handleSearch}>
        <div className="form-group">
          <label>Minimum Balance</label>
          <input
            type="number"
            placeholder="Min balance"
            value={minBal}
            onChange={(e) => setMinBal(e.target.value)}
            step="0.01"
          />
        </div>
        <div className="form-group">
          <label>Maximum Balance</label>
          <input
            type="number"
            placeholder="Max balance"
            value={maxBal}
            onChange={(e) => setMaxBal(e.target.value)}
            step="0.01"
          />
        </div>
        <button type="submit" className="btn-submit">
          Search
        </button>
      </form>

      {searched && (
        <div className="search-result">
          {results.length > 0 ? (
            <table className="data-table">
              <thead>
                <tr>
                  <th>Account Id</th>
                  <th>Customer</th>
                  <th>Account Balance</th>
                  <th>Interest Rate</th>
                </tr>
              </thead>
              <tbody>
                {results.map((a) => (
                  <tr key={a.id}>
                    <td>{a.id}</td>
                    <td>{getCustomerName(a.customerId)}</td>
                    <td>{a.balance.toFixed(2)}</td>
                    <td>{a.interestRate}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="no-data">No accounts found in this range.</p>
          )}
        </div>
      )}
    </div>
  );
}
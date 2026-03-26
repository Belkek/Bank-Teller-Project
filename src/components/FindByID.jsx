import { useState } from "react";
import { useApp } from "../context/AppContext";

export default function FindById() {
  const { accounts, customers } = useApp();
  const [searchId, setSearchId] = useState("");
  const [result, setResult] = useState(null);
  const [searched, setSearched] = useState(false);

  const getCustomerName = (customerId) => {
    const cust = customers.find((c) => c.id === customerId);
    return cust ? cust.name : "Unknown";
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const found = accounts.find((a) => a.id === parseInt(searchId));
    setResult(found || null);
    setSearched(true);
  };

  return (
    <div className="page-content">
      <h2 className="page-title">Find Account by ID</h2>
      <form className="form-card" onSubmit={handleSearch}>
        <div className="form-group">
          <label>Account ID</label>
          <input
            type="number"
            placeholder="Enter Account ID"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn-submit">
          Search
        </button>
      </form>

      {searched && (
        <div className="search-result">
          {result ? (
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
                <tr>
                  <td>{result.id}</td>
                  <td>{getCustomerName(result.customerId)}</td>
                  <td>{result.balance.toFixed(2)}</td>
                  <td>{result.interestRate}%</td>
                </tr>
              </tbody>
            </table>
          ) : (
            <p className="no-data">No account found with ID: {searchId}</p>
          )}
        </div>
      )}
    </div>
  );
}
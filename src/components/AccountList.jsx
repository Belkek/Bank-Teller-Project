import { useApp } from "../context/AppContext";

export default function AccountList() {
  const { accounts, customers, deleteAccount, startEditAccount, setPage, searchTerm } = useApp();

  const getCustomerName = (customerId) => {
    const cust = customers.find((c) => c.id === customerId);
    return cust ? cust.name : "Unknown";
  };

  const filtered = accounts.filter(
    (a) =>
      a.id.toString().includes(searchTerm) ||
      a.balance.toString().includes(searchTerm) ||
      getCustomerName(a.customerId).toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page-content">
      <h2 className="page-title">View All Accounts</h2>
      <button className="btn-add-new" onClick={() => setPage("add")}>
        Add New Account
      </button>

      <table className="data-table">
        <thead>
          <tr>
            <th>Account Id</th>
            <th>Customer Id</th>
            <th>Account Balance</th>
            <th>Interest Rate</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((account) => (
            <tr key={account.id}>
              <td>{account.id}</td>
              <td>{account.customerId}</td>
              <td>{account.balance.toFixed(2)}</td>
              <td>{account.interestRate}%</td>
              <td className="actions-cell">
                <button className="btn-update" onClick={() => startEditAccount(account)}>
                  Update
                </button>
                <button className="btn-delete" onClick={() => deleteAccount(account.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {filtered.length === 0 && (
            <tr>
              <td colSpan="5" className="no-data">
                No accounts found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
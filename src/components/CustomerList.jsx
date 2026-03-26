import { useApp } from "../context/AppContext";

export default function CustomerList() {
  const { customers, accounts, deleteCustomer, startEditCustomer, setPage, searchTerm } = useApp();

  const getAccountCount = (customerId) => {
    return accounts.filter((a) => a.customerId === customerId).length;
  };

  const getTotalBalance = (customerId) => {
    return accounts
      .filter((a) => a.customerId === customerId)
      .reduce((sum, a) => sum + a.balance, 0);
  };

  const filtered = customers.filter(
    (c) =>
      c.id.toString().includes(searchTerm) ||
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page-content">
      <h2 className="page-title">View All Customers</h2>
      <button className="btn-add-new" onClick={() => setPage("addCustomer")}>
        Add New Customer
      </button>

      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Address</th>
            <th>Accounts</th>
            <th>Total Balance</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((customer) => (
            <tr key={customer.id}>
              <td>{customer.id}</td>
              <td>{customer.name}</td>
              <td>{customer.email}</td>
              <td>{customer.phone}</td>
              <td>{customer.address}</td>
              <td>{getAccountCount(customer.id)}</td>
              <td>{getTotalBalance(customer.id).toFixed(2)}</td>
              <td className="actions-cell">
                <button className="btn-update" onClick={() => startEditCustomer(customer)}>
                  Update
                </button>
                <button className="btn-delete" onClick={() => deleteCustomer(customer.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {filtered.length === 0 && (
            <tr>
              <td colSpan="8" className="no-data">
                No customers found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
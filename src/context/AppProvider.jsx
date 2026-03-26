import { useState } from "react";
import { AppContext } from "./AppContext";
import { initialAccounts, initialCustomers } from "../data/initialData";

export default function AppProvider({ children }) {
  // Navigation
  const [page, setPage] = useState("home");

  // Data
  const [accounts, setAccounts] = useState(initialAccounts);
  const [customers, setCustomers] = useState(initialCustomers);

  // Editing
  const [editingAccount, setEditingAccount] = useState(null);
  const [editingCustomer, setEditingCustomer] = useState(null);

  // Alert
  const [alert, setAlert] = useState(null);

  // Search
  const [searchTerm, setSearchTerm] = useState("");

  //  Alert 
  const showAlert = (message, type = "success") => {
    setAlert({ message, type });
    setTimeout(() => setAlert(null), 3000);
  };

  //  Account Actions 
  const nextAccountId = () => Math.max(...accounts.map((a) => a.id), 0) + 1;

  const addAccount = (form) => {
    const custExists = customers.find((c) => c.id === parseInt(form.customerId));
    if (!custExists) {
      showAlert("Customer ID not found!", "error");
      return false;
    }
    const newAccount = {
      id: nextAccountId(),
      balance: parseFloat(form.balance),
      interestRate: parseFloat(form.interestRate),
      customerId: parseInt(form.customerId),
    };
    setAccounts((prev) => [...prev, newAccount]);
    showAlert("Account added successfully!");
    setPage("home");
    return true;
  };

  const updateAccount = (form) => {
    setAccounts((prev) =>
      prev.map((a) =>
        a.id === editingAccount.id
          ? {
              ...a,
              balance: parseFloat(form.balance),
              interestRate: parseFloat(form.interestRate),
            }
          : a
      )
    );
    setEditingAccount(null);
    showAlert("Account updated successfully!");
    setPage("home");
  };

  const deleteAccount = (id) => {
    setAccounts((prev) => prev.filter((a) => a.id !== id));
    showAlert("Account deleted successfully!");
  };

  const startEditAccount = (account) => {
    setEditingAccount(account);
    setPage("update");
  };

  //  Customer Actions 
  const nextCustomerId = () => Math.max(...customers.map((c) => c.id), 0) + 1;

  const addCustomer = (form) => {
    const newCustomer = {
      id: nextCustomerId(),
      name: form.name,
      email: form.email,
      phone: form.phone,
      address: form.address,
    };
    setCustomers((prev) => [...prev, newCustomer]);
    showAlert("Customer created successfully!");
    setPage("users");
  };

  const updateCustomer = (form) => {
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === editingCustomer.id
          ? {
              ...c,
              name: form.name,
              email: form.email,
              phone: form.phone,
              address: form.address,
            }
          : c
      )
    );
    setEditingCustomer(null);
    showAlert("Customer updated successfully!");
    setPage("users");
  };

  const deleteCustomer = (id) => {
    setCustomers((prev) => prev.filter((c) => c.id !== id));
    setAccounts((prev) => prev.filter((a) => a.customerId !== id));
    showAlert("Customer and associated accounts deleted!");
  };

  const startEditCustomer = (customer) => {
    setEditingCustomer(customer);
    setPage("updateCustomer");
  };

  //  Context Value 
  const value = {
    page,
    setPage,
    accounts,
    customers,
    alert,
    searchTerm,
    setSearchTerm,
    showAlert,
    // Account
    addAccount,
    updateAccount,
    deleteAccount,
    startEditAccount,
    editingAccount,
    // Customer
    addCustomer,
    updateCustomer,
    deleteCustomer,
    startEditCustomer,
    editingCustomer,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
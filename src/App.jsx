import { useApp } from "./context/AppContext";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Alert from "./components/Alert";
import AccountList from "./components/AccountList";
import AddAccount from "./components/AddAccount";
import UpdateAccount from "./components/UpdateAccount";
import CustomerList from "./components/CustomerList";
import AddCustomer from "./components/AddCustomer";
import UpdateCustomer from "./components/UpdateCustomer";
import FindById from "./components/FindByID";
import FindByBalance from "./components/FindByBalance";
import Login from "./components/Login";
import Register from "./components/Register";

export default function App() {
  const { page } = useApp();

  const renderPage = () => {
    switch (page) {
      case "home":
        return <AccountList />;
      case "add":
        return <AddAccount />;
      case "update":
        return <UpdateAccount />;
      case "users":
        return <CustomerList />;
      case "addCustomer":
        return <AddCustomer />;
      case "updateCustomer":
        return <UpdateCustomer />;
      case "findById":
        return <FindById />;
      case "findByBalance":
        return <FindByBalance />;
      case "login":
        return <Login />;
      case "register":
        return <Register />;
      default:
        return <AccountList />;
    }
  };

  return (
    <div className="app">
      <Header />
      <div className="app-body">
        <Sidebar />
        <main className="main-content">
          <Alert />
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
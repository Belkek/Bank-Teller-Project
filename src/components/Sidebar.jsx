import { useApp } from "../context/AppContext";
import {
  FaHome,
  FaPlus,
  FaEdit,
  FaUsers,
  FaSearchPlus,
  FaDollarSign,
  FaSignInAlt,
  FaUserPlus,
} from "react-icons/fa";

export default function Sidebar() {
  const { page, setPage } = useApp();

  const links = [
    { id: "home", label: "Home", icon: <FaHome /> },
    { id: "add", label: "Add", icon: <FaPlus /> },
    { id: "update", label: "Update", icon: <FaEdit /> },
    { id: "users", label: "Users", icon: <FaUsers /> },
    { id: "findById", label: "Find by Id", icon: <FaSearchPlus /> },
    { id: "findByBalance", label: "Find by Balance", icon: <FaDollarSign /> },
    { id: "login", label: "Login", icon: <FaSignInAlt /> },
    { id: "register", label: "Register", icon: <FaUserPlus /> },
  ];

  return (
    <nav className="sidebar">
      {links.map((link) => (
        <button
          key={link.id}
          className={`sidebar-link ${page === link.id ? "active" : ""}`}
          onClick={() => setPage(link.id)}
        >
          <span className="sidebar-icon">{link.icon}</span>
          <span className="sidebar-label">{link.label}</span>
        </button>
      ))}
    </nav>
  );
}
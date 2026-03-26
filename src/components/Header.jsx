import { useApp } from "../context/AppContext";
import { FaSearch } from "react-icons/fa";

export default function Header() {
  const { searchTerm, setSearchTerm } = useApp();

  return (
    <header className="header">
      <h1 className="header-title">
        <i>BankAccount Application</i>
      </h1>
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className="search-btn">
          <FaSearch />
        </button>
      </div>
    </header>
  );
}
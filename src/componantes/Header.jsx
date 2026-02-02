import { Link, useLocation } from "react-router-dom";

const Header = ({ search, setSearch, filter, setFilter, sort, setSort }) => {
  const location = useLocation();

  // Hide search & dropdown on region page
  if (location.pathname === "/country-region") {
    return (
      <header className="header">
        <Link to="/">Home</Link>
      </header>
    );
  }

  return (
    <header className="header">
      <div className="nav">
        <Link to="/">Home</Link>
        <Link to="/country-region">Region</Link>
      </div>

      <div className="search-panel">
        <input
          type="text"
          placeholder="Search by name, code or region"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="controls">
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All</option>
            <option value="independent">Independent</option>
            <option value="dependent">Dependent</option>
          </select>

          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="name-asc">Name ↑</option>
            <option value="name-desc">Name ↓</option>
            <option value="code-asc">Code ↑</option>
            <option value="code-desc">Code ↓</option>
          </select>
        </div>
      </div>
    </header>
  );
};

export default Header;

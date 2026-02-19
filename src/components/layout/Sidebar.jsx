import "./Sidebar.css";

export default function Sidebar({ setView, logout, theme, setTheme }) {
  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <div className="sidebar">
      <h2>Fintrack</h2>

      <button onClick={() => setView("dashboard")}>Dashboard</button>

      <button onClick={() => setView("transactions")}>Transactions</button>

      <button onClick={() => setView("analytics")}>Analytics</button>

      <button onClick={toggleTheme}>
        {theme === "dark" ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

      <button onClick={logout}>Logout</button>
    </div>
  );
}

import Sidebar from "./Sidebar";

export default function Layout({ children, setView, logout, theme, setTheme }) {
  return (
    <div className="app">
      <Sidebar
        setView={setView}
        logout={logout}
        theme={theme}
        setTheme={setTheme}
      />
      <div className="main">{children}</div>
    </div>
  );
}

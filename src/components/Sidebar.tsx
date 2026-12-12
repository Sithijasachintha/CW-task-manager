import { useState } from "react";
import {
  CalendarDays,
  ChartNoAxesColumnIncreasing,
  LayoutDashboard,
  ListTodo,
  LogOut,
  Settings,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import "./Sidebar.css";

function linkClass({ isActive }: { isActive: boolean }) {
  return isActive ? "active" : "";
}

function Sidebar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);
  const username = useAuthStore((state) => state.username);

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleLogout() {
    logout("You have logged out.");
    closeMenu();
    navigate("/login", { replace: true });
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-top">
        <p className="logo">TaskPulse</p>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="main-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      <p className="sidebar-title">MENU</p>

      <nav
        id="main-menu"
        className={menuOpen ? "sidebar-nav is-open" : "sidebar-nav"}
        aria-label="Main menu"
      >
        <NavLink to="/" end className={linkClass} onClick={closeMenu}>
          <LayoutDashboard size={20} aria-hidden="true" />
          <span>Dashboard</span>
        </NavLink>
        <NavLink to="/tasks" className={linkClass} onClick={closeMenu}>
          <ListTodo size={20} aria-hidden="true" />
          <span>Tasks</span>
        </NavLink>
        <NavLink to="/calendar" className={linkClass} onClick={closeMenu}>
          <CalendarDays size={20} aria-hidden="true" />
          <span>Calendar</span>
        </NavLink>
        <NavLink to="/statistics" className={linkClass} onClick={closeMenu}>
          <ChartNoAxesColumnIncreasing size={20} aria-hidden="true" />
          <span>Statistics</span>
        </NavLink>
        <NavLink to="/settings" className={linkClass} onClick={closeMenu}>
          <Settings size={20} aria-hidden="true" />
          <span>Settings</span>
        </NavLink>
        <button type="button" onClick={handleLogout}>
          <LogOut size={20} aria-hidden="true" />
          <span>Logout</span>
        </button>
      </nav>

      <footer className="sidebar-footer">
        {username && <p>Signed in as {username}</p>}
        <p>SithijaGeorge © 2026</p>
      </footer>
    </aside>
  );
}

export default Sidebar;


import {
  LayoutDashboard,
  CalendarDays,
  ChartNoAxesColumnIncreasing,
  Settings,
  LogOut
} from "lucide-react";

import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">TaskPulse</h2>

      <div className="sidebar-title">
        MENU
      </div>

      <div className="sidebar-nav">
        <a href="/dashboard">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </a>

        <a href="/calendar">
          <CalendarDays size={20} />
          <span>Calendar</span>
        </a>

        <a href="/statistics">
          <ChartNoAxesColumnIncreasing size={20} />
          <span>Statistics</span>
        </a>

        <a href="/settings">
          <Settings size={20} />
          <span>Settings</span>
        </a>

        <a href="/logout">
          <LogOut size={20} />
          <span>Logout</span>
        </a>
      </div>

      <div className="sidebar-footer">
        <p>SithijaGeorge © 2026</p>
      </div>
    </aside>
  );
}

export default Sidebar;

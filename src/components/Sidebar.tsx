import { LayoutDashboard, LogOut, Package, Settings, Users } from "lucide-react";
import "./Sidebar.css";
//import {LayoutDashBoard, MyTasks, Completed, Settings, LogOut} from 'lucide-react';

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">TaskPulse</h2>

      <div className="sidebar-title">
          MENU
        </div>  
      <div className="sidebar">
      <a href="/dashboard">
        <LayoutDashboard size={20} />
        <span>Dashboard</span>
      </a>

      <a href="/customers">
        <Users size={20} />
        <span>Customers</span>
      </a>

      <a href="/products">
        <Package size={20} />
        <span>Products</span>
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

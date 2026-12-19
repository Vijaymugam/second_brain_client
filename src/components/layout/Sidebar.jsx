
import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Sparkles,
  LayoutDashboard,
  MessageSquare,
  Files,
  FolderOpen,
  Clock3,
  Settings,
  Plus,
  PanelLeftClose,
} from "lucide-react";

const navigation = [
  { label: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { label: "AI Chat", path: "/chat", icon: MessageSquare },
  { label: "Documents", path: "/documents", icon: Files },
  { label: "Collections", path: "/collections", icon: FolderOpen },
  { label: "Chat History", path: "/history", icon: Clock3 },
];

function Sidebar({ onClose }) {
  const navigate = useNavigate();

  return (
    <aside className="app-sidebar">
      <div className="app-sidebar-header">
        <div className="app-logo">
          <div className="app-logo-icon">
            <Sparkles size={20} />
          </div>
          <span>Second<span>Brain</span></span>
        </div>

        {onClose && (
          <button className="app-sidebar-close" onClick={onClose}>
            <PanelLeftClose size={18} />
          </button>
        )}
      </div>

      <button
        className="app-new-chat"
        onClick={() => {
          navigate("/chat");
          onClose?.();
        }}
      >
        <Plus size={17} />
        New conversation
      </button>

      <div className="app-nav-label">WORKSPACE</div>

      <nav className="app-navigation">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `app-nav-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={18} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="app-sidebar-bottom">
        <NavLink
          to="/settings"
          onClick={onClose}
          className={({ isActive }) =>
            `app-nav-link ${isActive ? "active" : ""}`
          }
        >
          <Settings size={18} />
          <span>Settings</span>
        </NavLink>

        <div className="app-sidebar-user">
          <div className="app-user-avatar">U</div>
          <div className="app-user-details">
            <strong>Your Workspace</strong>
            <span>Personal account</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;

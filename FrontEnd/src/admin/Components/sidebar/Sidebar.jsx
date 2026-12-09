import "./Sidebar.css";
import { NavLink } from "react-router-dom";

export default function Sidebar({ isOpen, onClose }) {
  const linkClass = ({ isActive }) => "sidebarOption" + (isActive ? " active" : "");

  return (
    <aside id="admin-sidebar" className={`sidebar ${isOpen ? "sidebarOpen" : ""}`} aria-label="Admin navigation">
      <div className="sidebarOptions">
        <span className="sidebarLabel">Manage store</span>
        <NavLink to="/admin/books/new" className={linkClass} onClick={onClose}>
          <svg className="sidebarIcon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
          <p>Add a book</p>
        </NavLink>
        <NavLink to="/admin/books" end className={linkClass} onClick={onClose}>
          <svg className="sidebarIcon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z" />
            <path d="M4 5.5v16M8 7h8M8 11h6" />
          </svg>
          <p>Book catalogue</p>
        </NavLink>
        <NavLink to="/admin/orders" className={linkClass} onClick={onClose}>
          <svg className="sidebarIcon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5z" />
            <path d="m4.5 7.8 7.5 4.3 7.5-4.3M12 12v9M8 5.3l8 4.5" />
          </svg>
          <p>Customer orders</p>
        </NavLink>
      </div>
    </aside>
  );
}

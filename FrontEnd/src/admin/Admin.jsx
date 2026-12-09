import { useState } from "react";
import NavBar from "./Components/NavBar/NavBar";
import Sidebar from "./Components/sidebar/Sidebar";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../AuthContext";
import "./Admin.css";

export default function Admin() {
  const { isAdmin } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  if (!isAdmin) return <Navigate to="/login" replace />;

  return (
    <div className="adminLayout">
      <NavBar isSidebarOpen={sidebarOpen} onMenuClick={() => setSidebarOpen((open) => !open)} />
      <div className="adminContent">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className={`adminSidebarBackdrop${sidebarOpen ? " visible" : ""}`} aria-hidden={!sidebarOpen} onClick={() => setSidebarOpen(false)} />
        <main className="adminMain">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

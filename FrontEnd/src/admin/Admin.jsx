import NavBar from "./Components/NavBar/NavBar";
import Sidebar from "./Components/sidebar/Sidebar";
import { Outlet } from "react-router-dom";
import "./Admin.css";

export default function Admin() {
  return (
    <div className="adminLayout">
      <NavBar />
      <div className="adminContent">
        <Sidebar />
        <div className="adminSidebarBackdrop" aria-hidden="true" />
        <main className="adminMain">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

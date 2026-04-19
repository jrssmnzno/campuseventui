import Navbar from "./Navbar";
import { Outlet } from "react-router-dom";
import "../styles/Layout.css";

function Layout() {
  return (
    <div className="layout-container">

      <Navbar />

      <main className="layout-main">
        <Outlet />
      </main>

      <footer className="layout-footer">
        <p>&copy; 2026 Campus Events Management. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default Layout;

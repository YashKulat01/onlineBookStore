import { Link } from "react-router-dom";
import "./NavBar.css";

export default function NavBar() {
  return (
    <header className="navbar">
      <button
        type="button"
        className="navbarMenuBtn"
        aria-label="Menu"
      >
        <span />
        <span />
        <span />
      </button>
      <Link to="/" className="navbarBrand" aria-label="BookNext home">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z" />
          <path d="M4 5.5v16M8 7h8M8 11h6" />
        </svg>
        <span>BookNext</span>
      </Link>
      <span className="navbarTitle">Store administration</span>
      <div className="navbarRight">
        <Link to="/" className="storefrontLink">View storefront</Link>
        <button type="button" className="logoutBtn">
          Logout
        </button>
      </div>
    </header>
  );
}

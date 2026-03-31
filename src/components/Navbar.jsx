import { NavLink, Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

export default function Navbar() {
  const { currentUser, logout, showToast } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    showToast("Logged out successfully.");
    navigate("/");
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        Roommate<span>Finder</span>
      </Link>
      <ul className="navbar-links">
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/find">Find Roommates</NavLink></li>
        {currentUser && (
          <>
            <li><NavLink to="/matches">Matches</NavLink></li>
            <li><NavLink to="/messages">Messages</NavLink></li>
            <li><NavLink to="/profile">My Profile</NavLink></li>
          </>
        )}
        <li><NavLink to="/about">About</NavLink></li>
        {currentUser ? (
          <li>
            <button
              onClick={handleLogout}
              style={{
                background: "none", border: "1.5px solid var(--border)",
                borderRadius: "99px", padding: "0.38rem 1rem",
                fontSize: "0.88rem", cursor: "pointer", color: "var(--ink-light)",
                fontFamily: "var(--font-body)", transition: "all 0.2s",
              }}
              onMouseEnter={e => { e.target.style.borderColor = "var(--accent)"; e.target.style.color = "var(--accent)"; }}
              onMouseLeave={e => { e.target.style.borderColor = "var(--border)"; e.target.style.color = "var(--ink-light)"; }}
            >
              Logout
            </button>
          </li>
        ) : (
          <>
            <li><NavLink to="/login">Login</NavLink></li>
            <li><NavLink to="/register" className="btn-nav">Register</NavLink></li>
          </>
        )}
      </ul>
    </nav>
  );
}

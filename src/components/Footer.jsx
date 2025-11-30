import { NavLink } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <nav className="footer-nav">
        <NavLink to="/" className="nav-item" end>
          <span className="nav-icon">🔍</span>
          <span className="nav-label">Search</span>
        </NavLink>
        <NavLink to="/chats" className="nav-item">
          <span className="nav-icon">💬</span>
          <span className="nav-label">Chats</span>
        </NavLink>
        <NavLink to="/profile" className="nav-item">
          <span className="nav-icon">👤</span>
          <span className="nav-label">Profile</span>
        </NavLink>
      </nav>
    </footer>
  );
}

export default Footer;

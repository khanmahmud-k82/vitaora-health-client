import { useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import Swal from "sweetalert2";
import useAuth from "../../hooks/useAuth";
import BrandMark from "../common/BrandMark";
import ThemeToggle from "../common/ThemeToggle";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggleRef = useRef(null);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();

    Swal.fire({
      icon: "success",
      title: "Logged Out",
      text: "You have been logged out successfully.",
    });

    navigate("/");
  };

  const handleHeaderKeyDown = (event) => {
    if (event.key === "Escape" && menuOpen) {
      closeMenu();
      menuToggleRef.current?.focus();
    }
  };

  const links = (
    <>
      <NavLink end onClick={closeMenu} to="/">
        Home
      </NavLink>
      <NavLink onClick={closeMenu} to="/about">
        About
      </NavLink>
      <NavLink onClick={closeMenu} to="/doctors">
        Doctors
      </NavLink>
      <NavLink onClick={closeMenu} to="/departments">
        Departments
      </NavLink>
      <NavLink onClick={closeMenu} to="/contact">
        Contact
      </NavLink>
    </>
  );

  const accountIdentity = (
    <div className="user-mini">
      {user?.image ? (
        <img src={user.image} alt="" aria-hidden="true" />
      ) : (
        <span aria-hidden="true">{user?.name?.charAt(0)?.toUpperCase()}</span>
      )}
      <div>
        <p>{user?.name}</p>
        <small>{user?.role}</small>
      </div>
    </div>
  );

  const accountActions = user ? (
    <>
      {accountIdentity}
      <Link onClick={closeMenu} to="/dashboard" className="btn-outline">
        Dashboard
      </Link>
      <button onClick={handleLogout} className="btn-logout" type="button">
        Logout
      </button>
    </>
  ) : (
    <>
      <Link onClick={closeMenu} to="/login" className="btn-outline">
        Login
      </Link>
      <Link onClick={closeMenu} to="/register" className="btn-primary">
        Register
      </Link>
    </>
  );

  return (
    <header className="navbar" onKeyDown={handleHeaderKeyDown}>
      <div className="nav-container">
        <Link to="/" className="logo" onClick={closeMenu}>
          <BrandMark />
        </Link>

        <nav aria-label="Primary navigation" className="nav-links desktop-menu">
          {links}
        </nav>

        <div className="nav-actions desktop-actions">
          <ThemeToggle className="nav-theme-toggle" />
          {accountActions}
        </div>

        <div className="mobile-nav-controls">
          <ThemeToggle className="nav-theme-toggle" />
          <button
            ref={menuToggleRef}
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
            type="button"
          >
            {menuOpen ? <HiX aria-hidden="true" /> : <HiMenuAlt3 aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div
        className={`mobile-menu${menuOpen ? " is-open" : ""}`}
        hidden={!menuOpen}
        id="mobile-navigation"
      >
        <nav aria-label="Mobile navigation">{links}</nav>
        <div className="mobile-actions">{accountActions}</div>
      </div>
    </header>
  );
};

export default Navbar;

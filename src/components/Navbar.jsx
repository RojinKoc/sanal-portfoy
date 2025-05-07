import { NavLink } from "react-router-dom";
import { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header>
      <div className="container">
        <div className="navbar-top">
          <h1>Rojin Koç</h1>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>
        <nav className={`navbar ${menuOpen ? "open" : ""}`}>
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "active" : "")}
            onClick={closeMenu}
          >
            Ana Sayfa
          </NavLink>
          <NavLink
            to="/hakkimda"
            className={({ isActive }) => (isActive ? "active" : "")}
            onClick={closeMenu}
          >
            Hakkımda
          </NavLink>
          <NavLink
            to="/egitim"
            className={({ isActive }) => (isActive ? "active" : "")}
            onClick={closeMenu}
          >
            Eğitim
          </NavLink>
          <NavLink
            to="/projeler"
            className={({ isActive }) => (isActive ? "active" : "")}
            onClick={closeMenu}
          >
            Projeler
          </NavLink>
          <NavLink
            to="/yetenekler"
            className={({ isActive }) => (isActive ? "active" : "")}
            onClick={closeMenu}
          >
            Yetenekler
          </NavLink>
          <NavLink
            to="/iletisim"
            className={({ isActive }) => (isActive ? "active" : "")}
            onClick={closeMenu}
          >
            İletişim
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;

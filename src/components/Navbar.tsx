
import { NavLink, Outlet } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <>
      <header className="topbar">
        <div className="nav-inner">
          <NavLink to="/" className="brand" onClick={closeMenu}>
            CINE<span>HUB</span>
          </NavLink>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>

          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            <NavLink to="/" onClick={closeMenu}>Beranda</NavLink>
            <NavLink to="/katalog" onClick={closeMenu}>Katalog</NavLink>
            <NavLink to="/favorit" onClick={closeMenu}>Favorit</NavLink>
            <NavLink to="/catatan" onClick={closeMenu}>Catatan</NavLink>
          </nav>

          <span className="nav-caption">
            YOUR MOVIE DISCOVERY
          </span>
        </div>
      </header>

      <main className="page-shell">
        <Outlet />
      </main>

      <footer className="footer">
        CINEHUB <span>•</span> Temukan cerita favoritmu.
      </footer>
    </>
  );
}

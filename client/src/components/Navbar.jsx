// components/Navbar.jsx
// Top navigation bar. Collapses into a hamburger menu on small screens.
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const navLinks = [
  { to: "/gigs", label: "Browse Gigs" },
  { to: "/dashboard", label: "Dashboard" },
];

// NavLink gives us `isActive` so we can highlight the current page
const linkClass = ({ isActive }) =>
  `block rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
  }`;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Logo */}
        <Link to="/" onClick={closeMenu} className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
            CG
          </span>
          <span className="text-lg font-bold text-slate-900">CampusGigs</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
          <span className="mx-2 h-6 w-px bg-slate-200" />
          <NavLink to="/login" className={linkClass}>
            Login
          </NavLink>
          <Link
            to="/register"
            className="ml-1 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Register
          </Link>
        </div>

        {/* Mobile hamburger button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu (only rendered when open) */}
      {menuOpen && (
        <div className="space-y-1 border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          {[...navLinks, { to: "/login", label: "Login" }].map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass} onClick={closeMenu}>
              {link.label}
            </NavLink>
          ))}
          <Link
            to="/register"
            onClick={closeMenu}
            className="block rounded-lg bg-indigo-600 px-3 py-2 text-center text-sm font-semibold text-white"
          >
            Register
          </Link>
        </div>
      )}
    </header>
  );
}

import { startTransition, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const linkClass = ({ isActive }) =>
  `block rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
  }`;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();
  const closeMenu = () => setMenuOpen(false);

  function handleLogout() {
    closeMenu();
    // Keep the session change and public navigation in the same transition.
    startTransition(() => {
      logout();
      navigate("/gigs", { replace: true });
    });
  }

  const links = (
    <>
      <NavLink to="/gigs" end className={linkClass} onClick={closeMenu}>Browse Gigs</NavLink>
      {user && (
        <>
          <NavLink to="/dashboard" className={linkClass} onClick={closeMenu}>Dashboard</NavLink>
          <NavLink to={`/profile/${user.id}`} className={linkClass} onClick={closeMenu}>Profile</NavLink>
          <button type="button" onClick={handleLogout} className={linkClass({ isActive: false })}>Logout</button>
        </>
      )}
      {!user && !loading && (
        <>
          <NavLink to="/login" className={linkClass} onClick={closeMenu}>Login</NavLink>
          <Link to="/register" onClick={closeMenu} className="block rounded-lg bg-indigo-600 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-indigo-700">
            Register
          </Link>
        </>
      )}
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" onClick={closeMenu} className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-indigo-600 text-sm font-bold text-white">CG</span>
          <span className="text-lg font-bold text-slate-900">CampusGigs</span>
        </Link>
        <div className="hidden items-center gap-1 md:flex">{links}</div>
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
      {menuOpen && (
        <div className="space-y-1 border-t border-slate-200 bg-white px-4 py-3 md:hidden">{links}</div>
      )}
    </header>
  );
}

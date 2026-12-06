// components/Footer.jsx
// Simple footer shown at the bottom of every page.
import { Link } from "react-router-dom";

const year = new Date().getFullYear(); // Computed once, not on every render

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:px-6">
        <p>
          © {year} <span className="font-semibold text-slate-700">CampusGigs</span> – by
          students, for students.
        </p>
        <div className="flex gap-5">
          <Link to="/gigs" className="hover:text-indigo-600">Browse Gigs</Link>
          <Link to="/dashboard" className="hover:text-indigo-600">Dashboard</Link>
          <Link to="/register" className="hover:text-indigo-600">Join</Link>
        </div>
      </div>
    </footer>
  );
}

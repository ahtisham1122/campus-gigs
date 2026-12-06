// pages/Login.jsx
// Login form (UI only – submit logic is added in Module 2).
import { Link } from "react-router-dom";
import FormInput from "../components/FormInput";

export default function Login() {
  // Prevent the page from reloading on submit for now
  const handleSubmit = (e) => e.preventDefault();

  return (
    <div className="flex min-h-[calc(100vh-10rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Welcome back</h1>
        <p className="mt-1 text-sm text-slate-500">Log in to manage your gigs and proposals.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <FormInput label="Email" id="email" type="email" placeholder="you@university.edu" />
          <FormInput label="Password" id="password" type="password" placeholder="••••••••" />
          <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 py-2.5 font-semibold text-white transition hover:bg-indigo-700"
          >
            Log in
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          New to CampusGigs?{" "}
          <Link to="/register" className="font-semibold text-indigo-600 hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}

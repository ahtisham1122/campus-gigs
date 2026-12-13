import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import FormInput from "../components/FormInput";
import { FormError } from "../components/Feedback";
import { useAuth } from "../context/AuthContext";
import { apiError } from "../services/api";

export default function Login() {
  const { login, user, loading, sessionError } = useAuth();
  const { state } = useLocation();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const details = Object.fromEntries(new FormData(event.currentTarget));
    setSaving(true);
    setError("");
    try {
      await login(details);
    } catch (error) {
      setError(apiError(error, "Could not log in. Check the API connection and try again."));
    } finally {
      setSaving(false);
    }
  }

  if (user) return <Navigate to={state?.from || "/dashboard"} replace />;

  return (
    <div className="flex min-h-[calc(100vh-10rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Welcome back</h1>
        <p className="mt-1 text-sm text-slate-500">Log in to manage your gigs and proposals.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <FormError message={error || sessionError} />
          <FormInput label="Email" id="email" name="email" type="email" autoComplete="email" placeholder="you@university.edu.pk" required />
          <FormInput label="Password" id="password" name="password" type="password" autoComplete="current-password" placeholder="••••••••" required />
          <button type="submit" disabled={saving || loading} className="w-full rounded-lg bg-indigo-600 py-2.5 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">
            {saving ? "Logging in…" : "Log in"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          New to CampusGigs?{" "}
          <Link to="/register" state={state} className="font-semibold text-indigo-600 hover:underline">Create an account</Link>
        </p>
      </div>
    </div>
  );
}

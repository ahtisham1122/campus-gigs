import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import FormInput from "../components/FormInput";
import { FormError } from "../components/Feedback";
import { useAuth } from "../context/AuthContext";
import { apiError } from "../services/api";

export default function Register() {
  const { register, user, loading } = useAuth();
  const { state } = useLocation();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const details = Object.fromEntries(new FormData(event.currentTarget));
    details.skills = details.skills.split(",");
    setSaving(true);
    setError("");
    try {
      await register(details);
    } catch (error) {
      setError(apiError(error, "Could not create your account. Check the API connection and try again."));
    } finally {
      setSaving(false);
    }
  }

  if (user) return <Navigate to={state?.from || "/dashboard"} replace />;

  return (
    <div className="flex min-h-[calc(100vh-10rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Create your account</h1>
        <p className="mt-1 text-sm text-slate-500">Post gigs, bid on gigs, or both with one account.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <FormError message={error} />
          <div className="grid gap-5 sm:grid-cols-2">
            <FormInput label="Full name" id="name" name="name" autoComplete="name" placeholder="Ayesha Khan" maxLength={60} required />
            <FormInput label="University" id="university" name="university" placeholder="e.g. MUST Mirpur" maxLength={120} required />
          </div>
          <FormInput label="Email" id="email" name="email" type="email" autoComplete="email" placeholder="you@university.edu.pk" required />
          <FormInput label="Password" id="password" name="password" type="password" autoComplete="new-password" placeholder="••••••••" minLength={6} maxLength={72} hint="At least 6 characters." required />
          <FormInput label="Skills" id="skills" name="skills" placeholder="React, Figma, Calculus" hint="Optional. Separate skills with commas." />
          <button type="submit" disabled={saving || loading} className="w-full rounded-lg bg-indigo-600 py-2.5 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">
            {saving ? "Creating account…" : "Create account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link to="/login" state={state} className="font-semibold text-indigo-600 hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  );
}

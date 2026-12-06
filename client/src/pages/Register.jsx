// pages/Register.jsx
// Sign-up form (UI only – submit logic is added in Module 2).
import { Link } from "react-router-dom";
import FormInput from "../components/FormInput";

export default function Register() {
  const handleSubmit = (e) => e.preventDefault();

  return (
    <div className="flex min-h-[calc(100vh-10rem)] items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Create your account</h1>
        <p className="mt-1 text-sm text-slate-500">Post gigs, bid on gigs, or both – one account does it all.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          {/* Two columns on larger screens, one column on mobile */}
          <div className="grid gap-5 sm:grid-cols-2">
            <FormInput label="Full name" id="name" type="text" placeholder="Riya Sharma" />
            <FormInput label="University" id="university" type="text" placeholder="Delhi University" />
          </div>
          <FormInput label="Email" id="email" type="email" placeholder="you@university.edu" />
          <FormInput
            label="Password"
            id="password"
            type="password"
            placeholder="••••••••"
            hint="At least 6 characters."
          />
          <FormInput
            label="Skills"
            id="skills"
            type="text"
            placeholder="React, Figma, Calculus"
            hint="Separate skills with commas. You can edit these later."
          />
          <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 py-2.5 font-semibold text-white transition hover:bg-indigo-700"
          >
            Create account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-indigo-600 hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}

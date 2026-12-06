// pages/Landing.jsx
// Home page: hero, call-to-action buttons, categories and "how it works".
import { Link } from "react-router-dom";
import { categories } from "../data/dummyData";

const steps = [
  { title: "Post a gig", text: "Describe the task, set a budget and a deadline. It takes two minutes." },
  { title: "Get proposals", text: "Fellow students bid with their price, delivery time and a short pitch." },
  { title: "Hire & get it done", text: "Accept the best proposal, track progress, then rate the work." },
];

export default function Landing() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden bg-gradient-to-b from-indigo-50 to-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 sm:py-28">
          <span className="mb-5 inline-block rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-indigo-700 shadow-sm ring-1 ring-indigo-100">
            🎓 The micro-job board for students
          </span>
          <h1 className="mx-auto max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
            Get help from classmates. <span className="text-indigo-600">Earn from your skills.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            CampusGigs connects students who need a quick hand – a poster, a tutoring session, a bug fix – with peers
            who have the skills to deliver. Post a gig, compare proposals, hire in minutes.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              to="/register"
              className="w-full rounded-xl bg-indigo-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 sm:w-auto"
            >
              Get started – it's free
            </Link>
            <Link
              to="/gigs"
              className="w-full rounded-xl border border-slate-300 bg-white px-7 py-3.5 font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 sm:w-auto"
            >
              Browse gigs
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- Categories ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-slate-900">Popular categories</h2>
          <p className="mt-2 text-slate-600">Whatever you need, someone on campus can help.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to="/gigs"
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-md"
            >
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-indigo-50 text-2xl">{cat.icon}</div>
              <h3 className="mb-2 text-xl font-semibold text-slate-900">{cat.name}</h3>
              <p className="text-sm text-slate-600">{cat.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="mb-10 text-center text-3xl font-bold text-slate-900">How it works</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <div key={step.title} className="text-center">
                <div className="mx-auto mb-4 grid h-10 w-10 place-items-center rounded-full bg-indigo-600 font-bold text-white">
                  {i + 1}
                </div>
                <h3 className="mb-2 text-lg font-semibold text-slate-900">{step.title}</h3>
                <p className="text-sm text-slate-600">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

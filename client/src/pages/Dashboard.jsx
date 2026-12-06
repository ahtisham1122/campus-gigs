// pages/Dashboard.jsx
// Shows the logged-in user's gigs and proposals (dummy data for now).
import { Link } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import { myGigs, myProposals, formatBudget } from "../data/dummyData";

// Summary numbers at the top
const stats = [
  { label: "Active gigs", value: myGigs.filter((g) => g.status !== "Completed").length },
  { label: "Proposals sent", value: myProposals.length },
  { label: "Proposals accepted", value: myProposals.filter((p) => p.status === "Accepted").length },
];

// Reusable white card with a title row
function Section({ title, action, children }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        {action}
      </div>
      <ul className="divide-y divide-slate-100">{children}</ul>
    </section>
  );
}

export default function Dashboard() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
      <p className="mt-1 text-slate-600">Welcome back, Riya! Here's what's happening.</p>

      {/* ---------- Stats ---------- */}
      <div className="my-8 grid grid-cols-3 gap-3 sm:gap-6">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
            <p className="text-2xl font-bold text-slate-900 sm:text-3xl">{s.value}</p>
            <p className="mt-1 text-xs text-slate-500 sm:text-sm">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* ---------- My Gigs ---------- */}
        <Section
          title="My Gigs"
          action={
            <button className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-indigo-700">
              + Post a gig
            </button>
          }
        >
          {myGigs.map((gig) => (
            <li key={gig._id} className="flex items-center justify-between gap-4 px-5 py-4">
              <div className="min-w-0">
                <Link to={`/gigs/${gig._id}`} className="block truncate font-medium text-slate-900 hover:text-indigo-600">
                  {gig.title}
                </Link>
                <p className="text-sm text-slate-500">
                  {formatBudget(gig.budget)} · {gig.proposals} proposals
                </p>
              </div>
              <StatusBadge status={gig.status} />
            </li>
          ))}
        </Section>

        {/* ---------- My Proposals ---------- */}
        <Section title="My Proposals">
          {myProposals.map((p) => (
            <li key={p._id} className="flex items-center justify-between gap-4 px-5 py-4">
              <div className="min-w-0">
                <Link to={`/gigs/${p.gigId}`} className="block truncate font-medium text-slate-900 hover:text-indigo-600">
                  {p.gigTitle}
                </Link>
                <p className="text-sm text-slate-500">
                  Bid {formatBudget(p.bidAmount)} · {p.deliveryDays} day{p.deliveryDays > 1 && "s"}
                </p>
              </div>
              <StatusBadge status={p.status} />
            </li>
          ))}
        </Section>
      </div>
    </div>
  );
}

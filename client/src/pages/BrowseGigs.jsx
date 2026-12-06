// pages/BrowseGigs.jsx
// Search + filters (not wired up yet) and a grid of gig cards.
import GigCard from "../components/GigCard";
import { inputClass } from "../components/FormInput";
import { dummyGigs } from "../data/dummyData";

export default function BrowseGigs() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Browse gigs</h1>
        <p className="mt-1 text-slate-600">Find a task that matches your skills and send a proposal.</p>
      </div>

      {/* ---------- Search & filters (non-functional in Module 1) ---------- */}
      <div className="mb-8 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_auto_auto_auto]">
        <input type="search" placeholder="Search gigs, e.g. “poster” or “React”" className={inputClass} />
        <select className={inputClass} defaultValue="">
          <option value="">All categories</option>
          <option>Design</option>
          <option>Tutoring</option>
          <option>Coding</option>
          <option>Other</option>
        </select>
        <select className={inputClass} defaultValue="">
          <option value="">Any status</option>
          <option>Open</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
        <select className={inputClass} defaultValue="newest">
          <option value="newest">Newest first</option>
          <option value="budget-high">Budget: high to low</option>
          <option value="deadline">Deadline: soonest</option>
        </select>
      </div>

      <p className="mb-4 text-sm text-slate-500">{dummyGigs.length} gigs found</p>

      {/* ---------- Gig grid: 1 column on mobile, 2 on tablet, 3 on desktop ---------- */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {dummyGigs.map((gig) => (
          <GigCard key={gig._id} gig={gig} />
        ))}
      </div>
    </div>
  );
}

import { useState } from "react";
import { Link } from "react-router-dom";
import GigCard from "../components/GigCard";
import { FormError } from "../components/Feedback";
import { inputClass } from "../components/FormInput";
import { useAuth } from "../context/AuthContext";
import useApiData from "../hooks/useApiData";

export default function BrowseGigs() {
  const { user } = useAuth();
  const { data, loading, error, reload } = useApiData("/gigs");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("newest");

  const keyword = search.trim().toLowerCase();
  const gigs = (data?.gigs || []).filter((gig) =>
    (!category || gig.category === category) &&
    [gig.title, gig.description, ...gig.skills].some((value) => value.toLowerCase().includes(keyword))
  );
  if (sort === "budget-high") gigs.sort((a, b) => b.budget - a.budget);
  if (sort === "deadline") gigs.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Browse gigs</h1>
          <p className="mt-1 text-slate-600">Find a task that matches your skills and send a proposal.</p>
        </div>
        {user && <Link to="/gigs/new" className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">+ Post a gig</Link>}
      </div>

      <div className="mb-8 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_auto_auto]">
        <input aria-label="Search gigs" type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search gigs, e.g. “poster” or “React”" className={inputClass} />
        <select aria-label="Category" className={inputClass} value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="">All categories</option>
          <option>Design</option>
          <option>Tutoring</option>
          <option>Coding</option>
          <option>Other</option>
        </select>
        <select aria-label="Sort gigs" className={inputClass} value={sort} onChange={(event) => setSort(event.target.value)}>
          <option value="newest">Newest first</option>
          <option value="budget-high">Budget high to low</option>
          <option value="deadline">Deadline soonest</option>
        </select>
      </div>

      {loading ? <p role="status">Loading gigs…</p> : error ? (
        <>
          <FormError message={error} />
          <button type="button" onClick={reload} className="mt-3 font-semibold text-indigo-700">Try again</button>
        </>
      ) : (
        <>
          <p className="mb-4 text-sm text-slate-500">{gigs.length ? `${gigs.length} open gig${gigs.length === 1 ? "" : "s"} found` : "No open gigs match your search."}</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {gigs.map((gig) => <GigCard key={gig._id} gig={gig} />)}
          </div>
        </>
      )}
    </div>
  );
}

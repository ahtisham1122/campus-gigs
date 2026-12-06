// pages/GigDetail.jsx
// Full details of one gig + a placeholder "Submit Proposal" form.
import { Link, useParams } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import SkillTag from "../components/SkillTag";
import FormInput from "../components/FormInput";
import { dummyGigs, formatDate, formatBudget } from "../data/dummyData";

export default function GigDetail() {
  // useParams reads ":id" from the URL, e.g. /gigs/3 -> id = "3"
  const { id } = useParams();
  const gig = dummyGigs.find((g) => g._id === id);

  if (!gig) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Gig not found</h1>
        <Link to="/gigs" className="mt-4 inline-block font-semibold text-indigo-600 hover:underline">
          ← Back to all gigs
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link to="/gigs" className="text-sm font-medium text-slate-500 hover:text-indigo-600">
        ← Back to all gigs
      </Link>

      {/* Main content + sidebar: stacked on mobile, side-by-side on desktop */}
      <div className="mt-6 grid gap-8 lg:grid-cols-3">
        {/* ---------- Left: gig info ---------- */}
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-2">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <span className="rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
              {gig.category}
            </span>
            <StatusBadge status={gig.status} />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">{gig.title}</h1>

          {/* Key facts */}
          <dl className="my-6 grid grid-cols-3 gap-4 rounded-xl bg-slate-50 p-4 text-center">
            <div>
              <dt className="text-xs text-slate-500">Budget</dt>
              <dd className="text-lg font-bold text-slate-900">{formatBudget(gig.budget)}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Deadline</dt>
              <dd className="text-sm font-semibold text-slate-900 sm:text-base">{formatDate(gig.deadline)}</dd>
            </div>
            <div>
              <dt className="text-xs text-slate-500">Proposals</dt>
              <dd className="text-lg font-bold text-slate-900">{gig.proposalCount}</dd>
            </div>
          </dl>

          <h2 className="mb-2 font-semibold text-slate-900">Description</h2>
          <p className="mb-6 leading-relaxed text-slate-600">{gig.description}</p>

          <h2 className="mb-2 font-semibold text-slate-900">Skills needed</h2>
          <div className="flex flex-wrap gap-2">
            {gig.skills.map((skill) => (
              <SkillTag key={skill} skill={skill} />
            ))}
          </div>

          {/* Posted by */}
          <div className="mt-8 flex items-center gap-3 border-t border-slate-100 pt-6">
            <div className="grid h-10 w-10 place-items-center rounded-full bg-indigo-100 font-semibold text-indigo-700">
              {gig.postedBy.name.charAt(0)}
            </div>
            <div className="text-sm">
              <p className="text-slate-500">Posted by</p>
              <Link to={`/profile/${gig.postedBy._id}`} className="font-semibold text-slate-900 hover:text-indigo-600">
                {gig.postedBy.name}
              </Link>
              <span className="text-slate-500"> · {gig.postedBy.university}</span>
            </div>
          </div>
        </article>

        {/* ---------- Right: proposal form (placeholder) ---------- */}
        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-24">
          <h2 className="text-lg font-semibold text-slate-900">Submit a proposal</h2>
          <p className="mt-1 text-sm text-slate-500">Tell the poster why you're the right fit.</p>

          <form onSubmit={(e) => e.preventDefault()} className="mt-5 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <FormInput label="Your bid (₹)" id="bidAmount" type="number" min="1" placeholder="750" />
              <FormInput label="Delivery (days)" id="deliveryDays" type="number" min="1" placeholder="3" />
            </div>
            <FormInput
              label="Cover letter"
              id="coverLetter"
              textarea
              placeholder="Briefly describe your experience and how you'll approach this gig…"
            />
            <button
              type="submit"
              className="w-full rounded-lg bg-indigo-600 py-2.5 font-semibold text-white transition hover:bg-indigo-700"
            >
              Submit Proposal
            </button>
            <p className="text-center text-xs text-slate-400">Proposal submission goes live in a later module.</p>
          </form>
        </aside>
      </div>
    </div>
  );
}

// components/GigCard.jsx
// Preview card for one gig, used on the Browse Gigs page.
import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";
import SkillTag from "./SkillTag";
import { formatDate, formatCurrency } from "../utils/format";

export default function GigCard({ gig }) {
  return (
    <Link
      to={`/gigs/${gig._id}`}
      className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md"
    >
      {/* Category + status */}
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wide text-indigo-600">{gig.category}</span>
        <StatusBadge status={gig.status} />
      </div>

      <h3 className="mb-2 text-lg font-semibold leading-snug text-slate-900 group-hover:text-indigo-700">
        {gig.title}
      </h3>
      <p className="mb-4 line-clamp-2 text-sm text-slate-500">{gig.description}</p>

      {/* Skill tags */}
      <div className="mb-4 flex flex-wrap gap-1.5">
        {gig.skills.map((skill, index) => (
          <SkillTag key={`${skill}-${index}`} skill={skill} />
        ))}
      </div>

      {/* Budget + deadline pinned to the bottom of the card */}
      <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4 text-sm">
        <span className="text-lg font-bold text-slate-900">{formatCurrency(gig.budget)}</span>
        <span className="text-slate-500">Due {formatDate(gig.deadline)}</span>
      </div>
    </Link>
  );
}

// components/StatusBadge.jsx
// Coloured pill for gig and proposal statuses.
const styles = {
  // Gig statuses
  Open: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  "In Progress": "bg-amber-50 text-amber-700 ring-amber-600/20",
  Completed: "bg-sky-50 text-sky-700 ring-sky-600/20",
  Cancelled: "bg-slate-100 text-slate-600 ring-slate-500/20",
  // Proposal statuses
  Pending: "bg-amber-50 text-amber-700 ring-amber-600/20",
  Accepted: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  Rejected: "bg-rose-50 text-rose-700 ring-rose-600/20",
  Withdrawn: "bg-slate-100 text-slate-600 ring-slate-500/20",
};

export default function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${
        styles[status] || styles.Cancelled
      }`}
    >
      {status}
    </span>
  );
}

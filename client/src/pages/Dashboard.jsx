import { useState } from "react";
import { Link } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import { FormError, PageMessage } from "../components/Feedback";
import { useAuth } from "../context/AuthContext";
import useApiData from "../hooks/useApiData";
import api, { apiError } from "../services/api";
import { formatCurrency } from "../utils/format";

function Section({ title, action, children }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-5 py-4">
        <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
        {action}
      </div>
      <ul className="divide-y divide-slate-100">{children}</ul>
    </section>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const gigs = useApiData("/gigs/mine");
  const proposals = useApiData("/proposals/mine");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const myGigs = gigs.data?.gigs || [];
  const myProposals = proposals.data?.proposals || [];
  const stats = [
    { label: "Active gigs", value: myGigs.filter((gig) => gig.status === "Open" || gig.status === "In Progress").length },
    { label: "Proposals sent", value: myProposals.length },
    { label: "Proposals accepted", value: myProposals.filter((proposal) => proposal.status === "Accepted").length },
  ];

  async function withdraw(id) {
    setBusy(true);
    setError("");
    try {
      await api.patch(`/proposals/${id}/withdraw`);
      proposals.reload();
    } catch (error) {
      setError(apiError(error, "Could not withdraw this proposal."));
      if (error.response?.status === 409) proposals.reload();
    } finally {
      setBusy(false);
    }
  }

  if ((gigs.loading && !gigs.data) || (proposals.loading && !proposals.data)) return <PageMessage>Loading dashboard…</PageMessage>;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
      <p className="mt-1 break-words text-slate-600">Welcome back, {user.name}!</p>
      <div className="mt-4"><FormError message={gigs.error || proposals.error || error} /></div>

      {!gigs.error && !proposals.error && (
        <div className="my-8 grid grid-cols-3 gap-3 sm:gap-6">
          {stats.map(({ label, value }) => (
            <div key={label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
              <p className="text-2xl font-bold text-slate-900 sm:text-3xl">{value}</p>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">{label}</p>
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <Section title="My gigs" action={<Link to="/gigs/new" className="rounded-lg bg-indigo-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-indigo-700">+ Post a gig</Link>}>
          {gigs.error ? (
            <li className="px-5 py-4"><button type="button" onClick={gigs.reload} className="text-indigo-700 underline">Reload gigs</button></li>
          ) : !myGigs.length && <li className="px-5 py-4 text-sm text-slate-500">You haven’t posted any gigs.</li>}
          {myGigs.map((gig) => (
            <li key={gig._id} className="flex items-center justify-between gap-4 px-5 py-4">
              <div className="min-w-0">
                <Link to={`/gigs/${gig._id}`} className="block truncate font-medium text-slate-900 hover:text-indigo-600">{gig.title}</Link>
                <p className="text-sm text-slate-500">{formatCurrency(gig.budget)} · {gig.proposalCount} proposals</p>
              </div>
              <StatusBadge status={gig.status} />
            </li>
          ))}
        </Section>

        <Section title="My proposals">
          {proposals.error ? (
            <li className="px-5 py-4"><button type="button" onClick={proposals.reload} className="text-indigo-700 underline">Reload proposals</button></li>
          ) : !myProposals.length && <li className="px-5 py-4 text-sm text-slate-500">You haven’t submitted any proposals.</li>}
          {myProposals.map((proposal) => (
            <li key={proposal._id} className="flex flex-wrap items-start justify-between gap-2 px-5 py-4">
              <div className="min-w-0">
                {proposal.gig ? (
                  <Link to={`/gigs/${proposal.gig._id}`} className="block break-words font-medium text-slate-900 hover:text-indigo-600">{proposal.gig.title}</Link>
                ) : <span>Gig unavailable</span>}
                <p className="text-sm text-slate-500">Bid {formatCurrency(proposal.bidAmount)} · {proposal.deliveryDays} day(s)</p>
                {proposal.status === "Pending" && (
                  <button type="button" onClick={() => withdraw(proposal._id)} disabled={busy || proposals.loading} className="mt-1 text-sm font-semibold text-rose-700 hover:underline disabled:opacity-60">Withdraw proposal</button>
                )}
              </div>
              <StatusBadge status={proposal.status} />
            </li>
          ))}
        </Section>
      </div>
    </div>
  );
}

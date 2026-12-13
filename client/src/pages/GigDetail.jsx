import { useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import StatusBadge from "../components/StatusBadge";
import SkillTag from "../components/SkillTag";
import FormInput from "../components/FormInput";
import { FormError, PageMessage } from "../components/Feedback";
import { useAuth } from "../context/AuthContext";
import useApiData from "../hooks/useApiData";
import api, { apiError } from "../services/api";
import { formatDate, formatCurrency } from "../utils/format";

function ProposalForm({ id, onSubmitted }) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    setSaving(true);
    setError("");
    try {
      await api.post(`/gigs/${id}/proposals`, {
        coverLetter: fields.coverLetter,
        bidAmount: Number(fields.bidAmount),
        deliveryDays: Number(fields.deliveryDays),
      });
      onSubmitted();
    } catch (error) {
      setError(apiError(error, "Could not submit your proposal."));
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <h2 className="text-lg font-semibold text-slate-900">Submit a proposal</h2>
      <p className="mt-1 text-sm text-slate-500">Tell the poster why you're the right fit.</p>
      <form onSubmit={submit} className="mt-5 space-y-4">
        <FormError message={error} />
        <div className="grid grid-cols-2 gap-3">
          <FormInput label="Your bid (PKR)" id="bidAmount" name="bidAmount" type="number" min="1" step="any" required />
          <FormInput label="Delivery (days)" id="deliveryDays" name="deliveryDays" type="number" min="1" max="90" required />
        </div>
        <FormInput label="Cover letter" id="coverLetter" name="coverLetter" textarea minLength={20} maxLength={1500} required />
        <button type="submit" disabled={saving} className="w-full rounded-lg bg-indigo-600 py-2.5 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">
          {saving ? "Submitting…" : "Submit proposal"}
        </button>
      </form>
    </>
  );
}

function ReceivedProposals({ proposals, isOpen, busy, accept }) {
  return (
    <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">Received proposals</h2>
      {!proposals.length && <p className="mt-3 text-sm text-slate-500">No proposals yet.</p>}
      <ul className="divide-y divide-slate-100">
        {proposals.map((proposal) => (
          <li key={proposal._id} className="space-y-2 py-4">
            <div className="flex flex-wrap items-center gap-3">
              {proposal.freelancer ? (
                <Link className="font-semibold text-indigo-700 hover:underline" to={`/profile/${proposal.freelancer._id}`}>
                  {proposal.freelancer.name}
                </Link>
              ) : <span>Student account unavailable</span>}
              <StatusBadge status={proposal.status} />
            </div>
            <p className="text-sm text-slate-500">{formatCurrency(proposal.bidAmount)} · {proposal.deliveryDays} day(s)</p>
            <p className="whitespace-pre-wrap break-words text-sm text-slate-700">{proposal.coverLetter}</p>
            {isOpen && proposal.status === "Pending" && (
              <button type="button" disabled={busy} onClick={() => accept(proposal._id)} className="rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">
                Accept proposal
              </button>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function GigDetails({ id }) {
  const { user, loading: authLoading } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const gigRequest = useApiData(`/gigs/${id}`);
  const gig = gigRequest.data?.gig;
  const isOwner = Boolean(user && gig?.postedBy?._id === user.id);
  const isOpen = gig?.status === "Open";
  const received = useApiData(isOwner ? `/gigs/${id}/proposals` : null);
  const sent = useApiData(user && gig && !isOwner ? "/proposals/mine" : null);
  const myProposal = sent.data?.proposals.find((proposal) => proposal.gig?._id === id);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function changeProposal(proposalId, action) {
    if (action === "accept" && !window.confirm("Accept this proposal and reject the other pending proposals?")) return;
    setBusy(true);
    setError("");
    try {
      await api.patch(`/proposals/${proposalId}/${action}`);
      gigRequest.reload();
      if (isOwner) received.reload();
      else sent.reload();
    } catch (error) {
      setError(apiError(error, "Could not update the proposal."));
      if (error.response?.status === 409) {
        gigRequest.reload();
        if (isOwner) received.reload();
        else sent.reload();
      }
    } finally {
      setBusy(false);
    }
  }

  async function deleteGig() {
    if (!window.confirm("Delete this gig and its proposals?")) return;
    setBusy(true);
    setError("");
    try {
      await api.delete(`/gigs/${id}`);
      navigate("/dashboard", { replace: true });
    } catch (error) {
      setError(apiError(error, "Could not delete this gig."));
      if (error.response?.status === 409) gigRequest.reload();
    } finally {
      setBusy(false);
    }
  }

  if (!gig && gigRequest.loading) return <PageMessage>Loading gig…</PageMessage>;
  if (gigRequest.error) return <PageMessage error>{gigRequest.error} <Link to="/gigs" className="underline">Back to gigs</Link></PageMessage>;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link to="/gigs" className="text-sm font-medium text-slate-500 hover:text-indigo-600">← Back to all gigs</Link>
      <div className="mt-6 grid gap-8 lg:grid-cols-3">
        <div className="min-w-0 lg:col-span-2">
          <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">{gig.category}</span>
              <StatusBadge status={gig.status} />
            </div>
            <h1 className="break-words text-2xl font-bold text-slate-900 sm:text-3xl">{gig.title}</h1>
            <dl className="my-6 grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-3 text-center sm:gap-4 sm:p-4">
              <div><dt className="text-xs text-slate-500">Budget</dt><dd className="break-words font-bold text-slate-900">{formatCurrency(gig.budget)}</dd></div>
              <div><dt className="text-xs text-slate-500">Deadline</dt><dd className="text-sm font-semibold text-slate-900">{formatDate(gig.deadline)}</dd></div>
              <div><dt className="text-xs text-slate-500">Proposals</dt><dd className="font-bold text-slate-900">{gig.proposalCount}</dd></div>
            </dl>
            <h2 className="mb-2 font-semibold text-slate-900">Description</h2>
            <p className="mb-6 whitespace-pre-wrap break-words leading-relaxed text-slate-600">{gig.description}</p>
            <h2 className="mb-2 font-semibold text-slate-900">Skills needed</h2>
            <div className="flex flex-wrap gap-2">
              {gig.skills.map((skill, index) => <SkillTag key={`${skill}-${index}`} skill={skill} />)}
              {!gig.skills.length && <p className="text-sm text-slate-500">No specific skills listed.</p>}
            </div>

            {gig.postedBy && (
              <div className="mt-8 flex items-center gap-3 border-t border-slate-100 pt-6">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-indigo-100 font-semibold text-indigo-700">{gig.postedBy.name.charAt(0)}</div>
                <div className="min-w-0 break-words text-sm">
                  <p className="text-slate-500">Posted by</p>
                  <Link to={`/profile/${gig.postedBy._id}`} className="font-semibold text-slate-900 hover:text-indigo-600">{gig.postedBy.name}</Link>
                  {gig.postedBy.university && <span className="text-slate-500"> · {gig.postedBy.university}</span>}
                </div>
              </div>
            )}
          </article>

          {isOwner && (
            <>
              {received.error && <div className="mt-4"><FormError message={received.error} /></div>}
              {received.data ? (
                <ReceivedProposals proposals={received.data.proposals} isOpen={isOpen} busy={busy || received.loading || gigRequest.loading} accept={(id) => changeProposal(id, "accept")} />
              ) : received.loading && <p className="mt-4 text-sm text-slate-500" role="status">Loading proposals…</p>}
            </>
          )}
        </div>

        <aside className="space-y-4 self-start rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-24">
          <FormError message={error} />
          {authLoading ? <p role="status">Checking your session…</p> : isOwner ? (
            <>
              <h2 className="text-lg font-semibold text-slate-900">Manage gig</h2>
              {isOpen ? (
                <div className="flex flex-wrap gap-4 text-sm font-semibold">
                  <Link to={`/gigs/${id}/edit`} className="text-indigo-700 hover:underline">Edit gig</Link>
                  <button type="button" onClick={deleteGig} disabled={busy || gigRequest.loading} className="text-rose-700 hover:underline disabled:opacity-60">Delete gig</button>
                </div>
              ) : <p className="text-sm text-slate-500">This gig is closed for editing and proposals.</p>}
            </>
          ) : user ? (
            sent.loading ? <p role="status">Loading your proposal…</p> : sent.error ? <FormError message={sent.error} /> : myProposal ? (
              <>
                <h2 className="text-lg font-semibold text-slate-900">Your proposal</h2>
                <StatusBadge status={myProposal.status} />
                <p className="text-sm text-slate-500">{formatCurrency(myProposal.bidAmount)} · {myProposal.deliveryDays} day(s)</p>
                {myProposal.status === "Pending" && (
                  <button type="button" onClick={() => changeProposal(myProposal._id, "withdraw")} disabled={busy} className="text-sm font-semibold text-rose-700 hover:underline disabled:opacity-60">Withdraw proposal</button>
                )}
              </>
            ) : isOpen ? <ProposalForm id={id} onSubmitted={() => { sent.reload(); gigRequest.reload(); }} /> : (
              <p className="text-sm text-slate-500">This gig is closed for proposals.</p>
            )
          ) : isOpen ? (
            <Link to="/login" state={{ from: location }} className="font-semibold text-indigo-700 hover:underline">Log in to submit a proposal</Link>
          ) : <p className="text-sm text-slate-500">This gig is closed for proposals.</p>}
        </aside>
      </div>
    </div>
  );
}

export default function GigDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  if (!/^[a-f0-9]{24}$/i.test(id)) return <PageMessage error>Invalid gig ID.</PageMessage>;
  return <GigDetails key={`${id}-${user?.id || "guest"}`} id={id} />;
}

import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import FormInput, { inputClass } from "../components/FormInput";
import { FormError, PageMessage } from "../components/Feedback";
import SkillEditor from "../components/SkillEditor";
import { useAuth } from "../context/AuthContext";
import useApiData from "../hooks/useApiData";
import api, { apiError } from "../services/api";

function GigEditor({ gig }) {
  const navigate = useNavigate();
  const [skills, setSkills] = useState(gig?.skills || []);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    const body = { ...fields, skills, budget: Number(fields.budget) };
    setSaving(true);
    setError("");
    try {
      const { data } = gig ? await api.put(`/gigs/${gig._id}`, body) : await api.post("/gigs", body);
      navigate(`/gigs/${data.gig._id}`);
    } catch (error) {
      setError(apiError(error, "Could not save this gig."));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Link to={gig ? `/gigs/${gig._id}` : "/dashboard"} className="text-sm font-medium text-slate-500 hover:text-indigo-600">
        ← {gig ? "Back to gig" : "Back to dashboard"}
      </Link>
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-2xl font-bold text-slate-900">{gig ? "Edit gig" : "Post a gig"}</h1>
        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <FormError message={error} />
          <FormInput label="Title" id="title" name="title" defaultValue={gig?.title} minLength={5} maxLength={100} required />
          <FormInput label="Description" id="description" name="description" defaultValue={gig?.description} minLength={20} maxLength={2000} textarea required />
          <div>
            <label htmlFor="category" className="mb-1.5 block text-sm font-medium text-slate-700">Category</label>
            <select id="category" name="category" className={inputClass} defaultValue={gig?.category || ""} required>
              <option value="" disabled>Select a category</option>
              <option>Design</option><option>Tutoring</option><option>Coding</option><option>Other</option>
            </select>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <FormInput label="Budget (PKR)" id="budget" name="budget" type="number" min="1" step="any" defaultValue={gig?.budget} required />
            <FormInput label="Deadline" id="deadline" name="deadline" type="date" defaultValue={gig?.deadline?.slice(0, 10)} required />
          </div>
          <SkillEditor value={skills} onChange={setSkills} />
          <button type="submit" disabled={saving} className="rounded-lg bg-indigo-600 px-5 py-2.5 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">
            {saving ? "Saving…" : gig ? "Save changes" : "Post gig"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function GigForm() {
  const { id } = useParams();
  const { user } = useAuth();
  const validId = !id || /^[a-f0-9]{24}$/i.test(id);
  const { data, loading, error } = useApiData(id && validId ? `/gigs/${id}` : null);

  if (!validId) return <PageMessage error>Invalid gig ID.</PageMessage>;

  if (loading) return <PageMessage>Loading gig…</PageMessage>;
  if (error) return <PageMessage error>{error}</PageMessage>;
  if (id && data?.gig?.postedBy?._id !== user.id) return <PageMessage error>Only the gig owner can edit this gig.</PageMessage>;
  if (id && data.gig.status !== "Open") return <PageMessage error>Only open gigs can be edited.</PageMessage>;
  return <GigEditor key={id || "new"} gig={data?.gig} />;
}

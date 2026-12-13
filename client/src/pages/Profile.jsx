import { useState } from "react";
import { useParams } from "react-router-dom";
import FormInput from "../components/FormInput";
import { FormError, PageMessage } from "../components/Feedback";
import SkillTag from "../components/SkillTag";
import SkillEditor from "../components/SkillEditor";
import { useAuth } from "../context/AuthContext";
import useApiData from "../hooks/useApiData";
import api, { apiError } from "../services/api";
import { formatDate } from "../utils/format";

function ProfileEditor({ profile, onClose }) {
  const { setUser } = useAuth();
  const [skills, setSkills] = useState(profile.skills);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function save(event) {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    setSaving(true);
    setError("");
    try {
      const { data } = await api.put("/users/me", { ...fields, skills });
      setUser((current) => current?.id === data.user.id ? data.user : current);
      onClose();
    } catch (error) {
      setError(apiError(error, "Could not update your profile."));
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={save} className="mt-6 space-y-5">
      <h1 className="text-2xl font-bold text-slate-900">Edit profile</h1>
      <FormError message={error} />
      <div className="grid gap-5 sm:grid-cols-2">
        <FormInput label="Full name" id="name" name="name" defaultValue={profile.name} maxLength={60} required />
        <FormInput label="University" id="university" name="university" defaultValue={profile.university} maxLength={120} />
      </div>
      <FormInput label="Bio" id="bio" name="bio" defaultValue={profile.bio} maxLength={500} textarea />
      <SkillEditor value={skills} onChange={setSkills} />
      <div className="flex gap-4">
        <button type="submit" disabled={saving} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">
          {saving ? "Saving…" : "Save profile"}
        </button>
        <button type="button" onClick={onClose} disabled={saving} className="text-sm font-semibold text-slate-600 hover:underline">Cancel</button>
      </div>
    </form>
  );
}

function ProfileContent({ id }) {
  const { user } = useAuth();
  const isOwn = user.id === id;
  const { data, loading, error } = useApiData(isOwn ? null : `/users/${id}`);
  const [editing, setEditing] = useState(false);
  const profile = isOwn ? user : data?.user;

  if (loading) return <PageMessage>Loading profile…</PageMessage>;
  if (error) return <PageMessage error>{error}</PageMessage>;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="h-28 bg-gradient-to-r from-indigo-500 to-violet-500" />
        <div className="px-6 pb-8 sm:px-8">
          <div className="-mt-12 mb-4 grid h-24 w-24 place-items-center rounded-full border-4 border-white bg-indigo-100 text-3xl font-bold text-indigo-700">
            {profile.name.charAt(0)}
          </div>

          {isOwn && editing ? <ProfileEditor profile={profile} onClose={() => setEditing(false)} /> : (
            <>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 break-words">
                  <h1 className="text-2xl font-bold text-slate-900">{profile.name}</h1>
                  {profile.university && <p className="text-slate-600">🎓 {profile.university}</p>}
                  {profile.createdAt && <p className="mt-1 text-sm text-slate-500">Member since {formatDate(profile.createdAt)}</p>}
                </div>
                {isOwn && (
                  <button type="button" onClick={() => setEditing(true)} className="self-start rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
                    Edit profile
                  </button>
                )}
              </div>

              {profile.ratingCount > 0 && <p className="mt-4 text-sm text-slate-600">★ {profile.avgRating.toFixed(1)} · {profile.ratingCount} reviews</p>}
              <h2 className="mb-2 mt-8 font-semibold text-slate-900">About</h2>
              <p className="whitespace-pre-wrap break-words leading-relaxed text-slate-600">{profile.bio || "No bio added yet."}</p>
              <h2 className="mb-3 mt-8 font-semibold text-slate-900">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {profile.skills.map((skill, index) => <SkillTag key={`${skill}-${index}`} skill={skill} />)}
                {!profile.skills.length && <p className="text-sm text-slate-500">No skills added yet.</p>}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Profile() {
  const { id } = useParams();
  if (!/^[a-f0-9]{24}$/i.test(id)) return <PageMessage error>Invalid profile ID.</PageMessage>;
  return <ProfileContent key={id} id={id} />;
}

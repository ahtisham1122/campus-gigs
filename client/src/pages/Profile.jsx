// pages/Profile.jsx
// Public profile of a student. Always shows the dummy user for now;
// in Module 2 we'll fetch the user whose id is in the URL.
import SkillTag from "../components/SkillTag";
import { dummyUser, formatDate } from "../data/dummyData";

// Draws 5 stars, filled according to the rating
function Stars({ rating }) {
  return (
    <div className="flex" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg
          key={n}
          className={`h-5 w-5 ${n <= Math.round(rating) ? "text-amber-400" : "text-slate-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.05 2.93c.3-.92 1.6-.92 1.9 0l1.07 3.29a1 1 0 00.95.69h3.46c.97 0 1.37 1.24.59 1.81l-2.8 2.03a1 1 0 00-.36 1.12l1.07 3.29c.3.92-.75 1.69-1.54 1.12l-2.8-2.03a1 1 0 00-1.17 0l-2.8 2.03c-.78.57-1.83-.2-1.53-1.12l1.07-3.29a1 1 0 00-.36-1.12L2.98 8.72c-.78-.57-.38-1.81.59-1.81h3.46a1 1 0 00.95-.69l1.07-3.29z" />
        </svg>
      ))}
    </div>
  );
}

export default function Profile() {
  const user = dummyUser;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Cover banner */}
        <div className="h-28 bg-gradient-to-r from-indigo-500 to-violet-500" />

        <div className="px-6 pb-8 sm:px-8">
          {/* Avatar overlaps the banner */}
          <div className="-mt-12 mb-4 grid h-24 w-24 place-items-center rounded-full border-4 border-white bg-indigo-100 text-3xl font-bold text-indigo-700">
            {user.name.charAt(0)}
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">{user.name}</h1>
              <p className="text-slate-600">🎓 {user.university}</p>
              <p className="mt-1 text-sm text-slate-400">Member since {formatDate(user.memberSince)}</p>
            </div>
            {/* Rating box */}
            <div className="rounded-xl bg-slate-50 px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-slate-900">{user.avgRating.toFixed(1)}</span>
                <Stars rating={user.avgRating} />
              </div>
              <p className="text-xs text-slate-500">
                {user.ratingCount} reviews · {user.completedGigs} gigs completed
              </p>
            </div>
          </div>

          <h2 className="mb-2 mt-8 font-semibold text-slate-900">About</h2>
          <p className="leading-relaxed text-slate-600">{user.bio}</p>

          <h2 className="mb-3 mt-8 font-semibold text-slate-900">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {user.skills.map((skill) => (
              <SkillTag key={skill} skill={skill} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

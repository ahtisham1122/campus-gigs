// components/SkillTag.jsx
// Small grey tag used to display a skill (e.g. "React").
export default function SkillTag({ skill }) {
  return (
    <span className="inline-block rounded-md bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">
      {skill}
    </span>
  );
}

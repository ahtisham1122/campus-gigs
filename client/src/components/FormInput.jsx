// components/FormInput.jsx
// Label + styled input (or textarea) used across all forms.
export const inputClass =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm transition focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20";

export default function FormInput({ label, id, textarea = false, hint, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-slate-700">
        {label}
      </label>
      {textarea ? (
        <textarea id={id} rows={4} className={inputClass} {...props} />
      ) : (
        <input id={id} className={inputClass} {...props} />
      )}
      {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
    </div>
  );
}

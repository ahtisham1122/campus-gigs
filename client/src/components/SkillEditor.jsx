import { useState } from "react";
import { inputClass } from "./FormInput";

export default function SkillEditor({ value, onChange }) {
  const [draft, setDraft] = useState("");
  const tag = draft.trim().replace(/[\s,]+$/, "");
  const canAdd = tag && value.length < 20 && !value.some((skill) => skill.toLowerCase() === tag.toLowerCase());

  function addSkill() {
    if (!canAdd) return;
    onChange([...value, tag]);
    setDraft("");
  }

  return (
    <div>
      <label htmlFor="new-skill" className="mb-1.5 block text-sm font-medium text-slate-700">Skills</label>
      <div className="flex gap-2">
        <input
          id="new-skill"
          className={inputClass}
          value={draft}
          maxLength={40}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.nativeEvent.isComposing) {
              event.preventDefault();
              addSkill();
            }
          }}
          placeholder="e.g. Figma"
        />
        <button type="button" onClick={addSkill} disabled={!canAdd} className="rounded-lg bg-indigo-50 px-4 text-sm font-semibold text-indigo-700 disabled:opacity-50">
          Add
        </button>
      </div>
      {value.length > 0 && (
        <ul aria-label="Added skills" className="mt-3 flex flex-wrap gap-2">
          {value.map((skill, index) => (
            <li key={`${skill}-${index}`} className="inline-flex items-center gap-2 rounded-md bg-slate-100 px-2 py-1 text-sm text-slate-700">
              {skill}
              <button type="button" aria-label={`Remove ${skill}`} onClick={() => onChange(value.filter((_, i) => i !== index))} className="px-1 font-semibold hover:text-rose-700">
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

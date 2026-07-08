"use client";

export default function WorkoutEditor({ plan, onChange }) {
  const update = (patch) => onChange({ ...plan, ...patch });
  const updateEx = (i, patch) => {
    const exercises = plan.exercises.map((ex, idx) => (idx === i ? { ...ex, ...patch } : ex));
    update({ exercises });
  };
  const addEx = () => update({ exercises: [...plan.exercises, { name: "", sets: "3", reps: "10", rest: "60s", notes: "" }] });
  const removeEx = (i) => update({ exercises: plan.exercises.filter((_, idx) => idx !== i) });

  return (
    <div>
      <label>Plan title</label>
      <input value={plan.title} onChange={(e) => update({ title: e.target.value })} placeholder="e.g. Phase 1 — Foundation (Weeks 1-4)" />

      <div style={{ marginTop: 18 }}>
        {plan.exercises.map((ex, i) => (
          <div key={i} style={{ background: "#1C1D22", border: "1px solid #33343B", borderRadius: 6, padding: 14, marginBottom: 10 }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <input style={{ flex: 1 }} placeholder="Exercise name" value={ex.name} onChange={(e) => updateEx(i, { name: e.target.value })} />
              <button className="btn-x" onClick={() => removeEx(i)}>✕</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginTop: 10 }}>
              <div><label>Sets</label><input value={ex.sets} onChange={(e) => updateEx(i, { sets: e.target.value })} /></div>
              <div><label>Reps</label><input value={ex.reps} onChange={(e) => updateEx(i, { reps: e.target.value })} /></div>
              <div><label>Rest</label><input value={ex.rest} onChange={(e) => updateEx(i, { rest: e.target.value })} /></div>
            </div>
            <div style={{ marginTop: 10 }}>
              <label>Cue / notes</label>
              <input value={ex.notes} onChange={(e) => updateEx(i, { notes: e.target.value })} placeholder="Tempo, form cue, substitution..." />
            </div>
          </div>
        ))}
        <button className="btn-ghost" onClick={addEx}>+ Add exercise</button>
      </div>

      <div style={{ marginTop: 18 }}>
        <label>Plan notes</label>
        <textarea rows={3} value={plan.planNotes} onChange={(e) => update({ planNotes: e.target.value })} placeholder="Progression scheme, weekly structure, warmup protocol..." />
      </div>
    </div>
  );
}

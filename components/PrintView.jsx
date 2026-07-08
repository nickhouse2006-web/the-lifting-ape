"use client";
import { useEffect } from "react";

export default function PrintView({ client, type, onClose }) {
  useEffect(() => {
    const t = setTimeout(() => window.print(), 300);
    return () => clearTimeout(t);
  }, []);

  const plan = type === "workout" ? client.workout_plan : client.diet_plan;
  const accent = type === "workout" ? "#FF5A1F" : "#3ED0C4";

  return (
    <div style={{ background: "white", color: "#111", minHeight: "100vh", padding: 48 }}>
      <button className="btn-ghost no-print" onClick={onClose} style={{ color: "#111", borderColor: "#111", marginBottom: 24 }}>← Back</button>
      <div className="fc-display" style={{ fontSize: 38, color: accent }}>{plan.title || (type === "workout" ? "WORKOUT PLAN" : "NUTRITION PLAN")}</div>
      <div style={{ fontSize: 14, color: "#555", marginTop: 4 }}>Prepared for {client.name}</div>
      <div style={{ height: 3, background: accent, width: 60, margin: "18px 0" }} />

      {type === "workout" ? (
        (plan.exercises || []).map((ex, i) => (
          <div key={i} style={{ padding: "10px 0", borderBottom: "1px solid #ddd" }}>
            <div style={{ fontWeight: 700, fontSize: 15 }}>{i + 1}. {ex.name}</div>
            <div className="fc-mono" style={{ fontSize: 13, color: "#333", marginTop: 2 }}>{ex.sets} sets × {ex.reps} reps — rest {ex.rest}</div>
            {ex.notes && <div style={{ fontSize: 13, color: "#666", marginTop: 2 }}>{ex.notes}</div>}
          </div>
        ))
      ) : (
        (plan.meals || []).map((m, i) => (
          <div key={i} style={{ padding: "10px 0", borderBottom: "1px solid #ddd" }}>
            <div style={{ fontWeight: 700, fontSize: 15 }}>{m.name}</div>
            <div style={{ fontSize: 13, color: "#333", marginTop: 2 }}>{m.items}</div>
            <div className="fc-mono" style={{ fontSize: 12, color: "#666", marginTop: 4 }}>{m.calories} kcal · P {m.protein}g · C {m.carbs}g · F {m.fat}g</div>
          </div>
        ))
      )}

      {plan.planNotes && (
        <div style={{ marginTop: 20 }}>
          <div style={{ fontWeight: 700, fontSize: 13, textTransform: "uppercase", letterSpacing: "0.05em" }}>Notes</div>
          <div style={{ fontSize: 13, color: "#333", marginTop: 4, lineHeight: 1.5 }}>{plan.planNotes}</div>
        </div>
      )}
    </div>
  );
}

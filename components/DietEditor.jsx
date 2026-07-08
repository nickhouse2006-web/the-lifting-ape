"use client";
import { useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function DietEditor({ plan, onChange, client }) {
  const update = (patch) => onChange({ ...plan, ...patch });
  const updateMeal = (i, patch) => {
    const meals = plan.meals.map((m, idx) => (idx === i ? { ...m, ...patch } : m));
    update({ meals });
  };
  const addMeal = () => update({ meals: [...plan.meals, { name: "", items: "", calories: "", protein: "", carbs: "", fat: "" }] });
  const removeMeal = (i) => update({ meals: plan.meals.filter((_, idx) => idx !== i) });

  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState("");

  const generateWithAI = async () => {
    setGenerating(true);
    setGenError("");
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) throw new Error("Not signed in");

      const res = await fetch("/api/generate-nutrition", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.access_token}` },
        body: JSON.stringify({
          goal: client.goal,
          experience: client.experience,
          daysAvailable: client.days_available,
          injuries: client.injuries,
          notes: client.notes,
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      const parsed = await res.json();
      update({
        title: parsed.title || plan.title,
        meals: Array.isArray(parsed.meals) ? parsed.meals : plan.meals,
        planNotes: parsed.planNotes || plan.planNotes,
      });
    } catch (e) {
      console.error(e);
      setGenError("Couldn't generate a draft — build it manually below, or try again.");
    }
    setGenerating(false);
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <label style={{ marginBottom: 0 }}>Plan title</label>
        <button className="btn-mint" onClick={generateWithAI} disabled={generating}>
          {generating ? "Generating..." : "✨ Generate draft with AI"}
        </button>
      </div>
      {genError && <p style={{ color: "#FF5A1F", fontSize: 12, marginBottom: 10 }}>{genError}</p>}
      <input value={plan.title} onChange={(e) => update({ title: e.target.value })} placeholder="e.g. Cutting Phase — 2100 kcal" />
      <p style={{ color: "#5B5C63", fontSize: 11, marginTop: 6 }}>AI draft is a starting point — review and edit every plan before sending it to a client.</p>

      <div style={{ marginTop: 18 }}>
        {plan.meals.map((m, i) => (
          <div key={i} style={{ background: "#1C1D22", border: "1px solid #33343B", borderRadius: 6, padding: 14, marginBottom: 10 }}>
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <input style={{ flex: 1 }} placeholder="Meal name (e.g. Breakfast)" value={m.name} onChange={(e) => updateMeal(i, { name: e.target.value })} />
              <button className="btn-x" onClick={() => removeMeal(i)}>✕</button>
            </div>
            <div style={{ marginTop: 10 }}>
              <label>Items</label>
              <textarea rows={2} value={m.items} onChange={(e) => updateMeal(i, { items: e.target.value })} placeholder="4 eggs, 1 cup oats, 1 banana..." />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 10, marginTop: 10 }}>
              <div><label>Cal</label><input value={m.calories} onChange={(e) => updateMeal(i, { calories: e.target.value })} /></div>
              <div><label>Protein</label><input value={m.protein} onChange={(e) => updateMeal(i, { protein: e.target.value })} /></div>
              <div><label>Carbs</label><input value={m.carbs} onChange={(e) => updateMeal(i, { carbs: e.target.value })} /></div>
              <div><label>Fat</label><input value={m.fat} onChange={(e) => updateMeal(i, { fat: e.target.value })} /></div>
            </div>
          </div>
        ))}
        <button className="btn-ghost" onClick={addMeal} style={{ borderColor: "#3ED0C4", color: "#3ED0C4" }}>+ Add meal</button>
      </div>

      <div style={{ marginTop: 18 }}>
        <label>Plan notes</label>
        <textarea rows={3} value={plan.planNotes} onChange={(e) => update({ planNotes: e.target.value })} placeholder="Hydration targets, supplement notes, meal timing..." />
      </div>
    </div>
  );
}

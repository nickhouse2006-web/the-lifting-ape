"use client";
import { useState } from "react";
import Link from "next/link";
import { supabase, PLANS } from "../../lib/supabaseClient";

const EXPERIENCE_LEVELS = ["Beginner", "Intermediate", "Advanced"];

export default function ApplyPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    goal: "",
    experience: EXPERIENCE_LEVELS[0],
    daysAvailable: "3",
    interestedPlan: PLANS[0].key,
    injuries: "",
    notes: "",
    liabilityAccepted: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const set = (patch) => setForm((f) => ({ ...f, ...patch }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.liabilityAccepted) {
      setError("You must accept the liability waiver to apply.");
      return;
    }
    setSubmitting(true);
    setError("");

    const { error: insertError } = await supabase.from("clients").insert({
      name: form.name,
      email: form.email,
      phone: form.phone,
      goal: form.goal,
      experience: form.experience,
      days_available: Number(form.daysAvailable) || null,
      interested_plan: form.interestedPlan,
      injuries: form.injuries,
      notes: form.notes,
      liability_accepted: form.liabilityAccepted,
      nutrition_included: form.interestedPlan === "pro",
    });

    if (insertError) {
      setError("Something went wrong submitting your application. Please try again.");
      console.error(insertError);
      setSubmitting(false);
      return;
    }

    setDone(true);
    setSubmitting(false);
  };

  if (done) {
    return (
      <div style={{ maxWidth: 480, margin: "160px auto", padding: "0 20px", textAlign: "center" }}>
        <div className="fc-display" style={{ fontSize: 32, color: "#FF5A1F" }}>APPLICATION RECEIVED</div>
        <p style={{ color: "#A8A6A0", marginTop: 12, lineHeight: 1.6 }}>
          Thanks, {form.name.split(" ")[0] || "there"} — Nick will review your application and
          reach out at {form.email} soon.
        </p>
        <Link href="/" className="btn-ghost" style={{ marginTop: 24, display: "inline-block", textDecoration: "none" }}>← Back home</Link>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 520, margin: "0 auto", padding: "48px 20px 80px" }}>
      <Link href="/" className="link-quiet">← Back</Link>
      <div className="fc-display" style={{ fontSize: 36, marginTop: 12 }}>APPLY TO TRAIN</div>
      <p style={{ color: "#A8A6A0", fontSize: 14, marginTop: 6, marginBottom: 28 }}>
        Tell us about yourself. Nick reviews every application personally.
      </p>

      <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div>
          <label>Name</label>
          <input required value={form.name} onChange={(e) => set({ name: e.target.value })} />
        </div>
        <div>
          <label>Email</label>
          <input required type="email" value={form.email} onChange={(e) => set({ email: e.target.value })} />
        </div>
        <div>
          <label>Phone</label>
          <input value={form.phone} onChange={(e) => set({ phone: e.target.value })} />
        </div>
        <div>
          <label>Plan you're interested in</label>
          <select value={form.interestedPlan} onChange={(e) => set({ interestedPlan: e.target.value })}>
            {PLANS.map((p) => (
              <option key={p.key} value={p.key}>{p.name} — ${p.price}{p.per}</option>
            ))}
          </select>
        </div>
        <div>
          <label>Goal</label>
          <textarea required rows={2} value={form.goal} onChange={(e) => set({ goal: e.target.value })} placeholder="e.g. Lose fat, build strength, train for a meet..." />
        </div>
        <div>
          <label>Experience level</label>
          <select value={form.experience} onChange={(e) => set({ experience: e.target.value })}>
            {EXPERIENCE_LEVELS.map((lvl) => <option key={lvl} value={lvl}>{lvl}</option>)}
          </select>
        </div>
        <div>
          <label>Days available per week</label>
          <input type="number" min="1" max="7" value={form.daysAvailable} onChange={(e) => set({ daysAvailable: e.target.value })} />
        </div>
        <div>
          <label>Injuries / limitations</label>
          <textarea rows={2} value={form.injuries} onChange={(e) => set({ injuries: e.target.value })} />
        </div>
        <div>
          <label>Anything else we should know?</label>
          <textarea rows={2} value={form.notes} onChange={(e) => set({ notes: e.target.value })} />
        </div>
        <label style={{ display: "flex", alignItems: "flex-start", gap: 8, textTransform: "none", letterSpacing: 0, fontSize: 13, color: "#A8A6A0" }}>
          <input
            type="checkbox"
            style={{ width: "auto", marginTop: 3 }}
            checked={form.liabilityAccepted}
            onChange={(e) => set({ liabilityAccepted: e.target.checked })}
          />
          I understand the physical risks of exercise and accept the liability waiver.
        </label>

        {error && <p style={{ color: "#FF5A1F", fontSize: 13 }}>{error}</p>}
        <button className="btn-primary" disabled={submitting}>{submitting ? "Submitting..." : "Submit application"}</button>
      </form>
    </div>
  );
}

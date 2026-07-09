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
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {PLANS.map((p) => {
              const selected = form.interestedPlan === p.key;
              return (
                <div
                  key={p.key}
                  onClick={() => set({ interestedPlan: p.key })}
                  style={{
                    cursor: "pointer",
                    background: selected ? "#1C1D22" : "transparent",
                    border: selected ? "1px solid #FF5A1F" : "1px solid #33343B",
                    borderRadius: 8, padding: 18, position: "relative",
                  }}
                >
                  {p.featured && <div style={{ position: "absolute", top: -11, left: 16, background: "#FF5A1F", color: "#121214", fontSize: 10, fontWeight: 700, padding: "2px 10px", borderRadius: 20, textTransform: "uppercase", letterSpacing: "0.05em" }}>Most popular</div>}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                    <div className="fc-display" style={{ fontSize: 22 }}>{p.name}</div>
                    <div>
                      <span className="fc-mono" style={{ fontSize: 20, fontWeight: 600 }}>${p.price}</span>
                      <span style={{ color: "#A8A6A0", fontSize: 12 }}>{p.per}</span>
                    </div>
                  </div>
                  <div style={{ color: "#A8A6A0", fontSize: 12, marginTop: 2, textTransform: "uppercase", letterSpacing: "0.04em" }}>{p.freq}</div>
                  <p style={{ color: "#A8A6A0", fontSize: 13, marginTop: 10, lineHeight: 1.5 }}>{p.desc}</p>
                  <ul style={{ listStyle: "none", padding: 0, margin: "10px 0 0", display: "flex", flexDirection: "column", gap: 6 }}>
                    {p.features.map((f) => (
                      <li key={f} style={{ fontSize: 13, color: "#ECE8E1", display: "flex", gap: 8, alignItems: "flex-start" }}>
                        <span style={{ color: "#3ED0C4" }}>✓</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={p.stripeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="btn-mint"
                    style={{ width: "100%", marginTop: 14, display: "block", textAlign: "center", textDecoration: "none", boxSizing: "border-box" }}
                  >
                    Subscribe with Stripe
                  </a>
                </div>
              );
            })}
          </div>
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

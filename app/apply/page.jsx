"use client";
import { useState } from "react";
import Link from "next/link";
import { supabase, GOALS, EXP_LEVELS, PLANS } from "../../lib/supabaseClient";

const WEB3FORMS_KEY = "5c257fc5-7854-4655-9208-c4462864b0ed";

const emptyForm = () => ({
  name: "", email: "", phone: "",
  goal: GOALS[0], experience: EXP_LEVELS[0], daysAvailable: "3", interestedPlan: "growth",
  injuries: "", notes: "", liabilityAccepted: false,
});

export default function Apply() {
  const [form, setForm] = useState(emptyForm());
  const [status, setStatus] = useState("idle");
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.liabilityAccepted) return;
    setStatus("saving");
    const { error } = await supabase.from("clients").insert({
      name: form.name,
      email: form.email,
      phone: form.phone,
      goal: form.goal,
      experience: form.experience,
      days_available: parseInt(form.daysAvailable, 10),
      interested_plan: form.interestedPlan,
      injuries: form.injuries,
      notes: form.notes,
      liability_accepted: form.liabilityAccepted,
      nutrition_included: form.interestedPlan === "pro",
      status: "lead",
      workout_plan: { title: "", planNotes: "", exercises: [] },
      diet_plan: { title: "", planNotes: "", meals: [] },
    });
    if (error) {
      console.error(error);
      setStatus("error");
      return;
    }
    try {
      await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `New Lifting Ape lead: ${form.name}`,
          name: form.name,
          email: form.email,
          phone: form.phone,
          message: `Goal: ${form.goal}\nExperience: ${form.experience}\nDays available: ${form.daysAvailable}\nInterested plan: ${form.interestedPlan}\nInjuries: ${form.injuries || "none"}\nNotes: ${form.notes || "none"}`,
        }),
      });
    } catch (emailErr) {
      console.error("Email alert failed (signup still saved fine):", emailErr);
    }
    setStatus("done");
  };

  if (status === "done") {
    const chosenPlan = PLANS.find((p) => p.key === form.interestedPlan);
    return (
      <div style={{ maxWidth: 560, margin: "120px auto", textAlign: "center", padding: "0 20px" }}>
        <div className="fc-display" style={{ fontSize: 44, color: "#FF5A1F" }}>YOU'RE IN.</div>
        <p style={{ color: "#A8A6A0", marginTop: 12, lineHeight: 1.6 }}>
          Got your info. Last step — lock in your spot with payment.
        </p>
        {chosenPlan && chosenPlan.stripeLink && (
          <a href={chosenPlan.stripeLink} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ display: "inline-block", marginTop: 20, textDecoration: "none" }}>
            Pay for {chosenPlan.name} — ${chosenPlan.price}/mo
          </a>
        )}
        <p style={{ color: "#5B5C63", fontSize: 12, marginTop: 16 }}>Not sure yet? No problem — I'll follow up directly.</p>
        <div style={{ marginTop: 20 }}><Link href="/" className="btn-ghost" style={{ display: "inline-block", textDecoration: "none" }}>← Back to site</Link></div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 640, margin: "0 auto", padding: "60px 20px 100px" }}>
      <Link href="/" className="link-quiet" style={{ display: "inline-block", marginBottom: 20 }}>← Back to site</Link>
      <div className="fc-display" style={{ fontSize: 56, lineHeight: 0.95 }}>
        START <span style={{ color: "#FF5A1F" }}>TRAINING</span>
      </div>
      <p style={{ color: "#A8A6A0", marginTop: 14, fontSize: 15, lineHeight: 1.6, maxWidth: 480 }}>
        Tell me where you're at and where you want to go. I'll build your program from there.
      </p>

      <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 28 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div><label>Full name</label><input required value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Jane Smith" /></div>
          <div><label>Phone</label><input value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="(405) 555-0192" /></div>
        </div>
        <div><label>Email</label><input required type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="jane@email.com" /></div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div><label>Primary goal</label>
            <select value={form.goal} onChange={(e) => set("goal", e.target.value)}>{GOALS.map((g) => <option key={g}>{g}</option>)}</select>
          </div>
          <div><label>Experience level</label>
            <select value={form.experience} onChange={(e) => set("experience", e.target.value)}>{EXP_LEVELS.map((g) => <option key={g}>{g}</option>)}</select>
          </div>
        </div>

        <div>
          <label>Choose a plan</label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
            {PLANS.map((p) => {
              const isSelected = form.interestedPlan === p.key;
              return (
                <button key={p.key} type="button" onClick={() => set("interestedPlan", p.key)}
                  style={{
                    textAlign: "left", padding: 14, borderRadius: 6, cursor: "pointer",
                    background: isSelected ? "#1C1D22" : "transparent",
                    border: isSelected ? "1px solid #FF5A1F" : "1px solid #33343B",
                  }}>
                  <div className="fc-display" style={{ fontSize: 20 }}>{p.name}</div>
                  <div style={{ fontSize: 11, color: "#A8A6A0", textTransform: "uppercase", letterSpacing: "0.03em", marginTop: 2 }}>{p.freq}</div>
                  <div style={{ marginTop: 8 }}>
                    <span className="fc-mono" style={{ fontSize: 20, fontWeight: 600 }}>${p.price}</span>
                    <span style={{ color: "#A8A6A0", fontSize: 11 }}>{p.per}</span>
                  </div>
                  <ul style={{ listStyle: "none", padding: 0, margin: "10px 0 0", display: "flex", flexDirection: "column", gap: 5 }}>
                    {p.features.map((f, i) => (
                      <li key={i} style={{ fontSize: 11, display: "flex", gap: 6, alignItems: "flex-start", color: f.startsWith("No ") ? "#5B5C63" : "#ECE8E1" }}>
                        <span style={{ color: f.startsWith("No ") ? "#5B5C63" : "#3ED0C4", flexShrink: 0 }}>{f.startsWith("No ") ? "–" : "✓"}</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>
          <button type="button" onClick={() => set("interestedPlan", "unsure")} className="link-quiet" style={{ marginTop: 10, background: "none", border: "none", textDecoration: form.interestedPlan === "unsure" ? "underline" : "none" }}>
            Not sure yet — I'll follow up
          </button>
        </div>

        <div>
          <label>Days per week you can train</label>
          <select value={form.daysAvailable} onChange={(e) => set("daysAvailable", e.target.value)}>
            {[1,2,3,4,5,6,7].map((n) => <option key={n} value={n}>{n} day{n > 1 ? "s" : ""}</option>)}
          </select>
        </div>

        <div><label>Injuries or physical limitations</label>
          <textarea rows={3} value={form.injuries} onChange={(e) => set("injuries", e.target.value)} placeholder="Bad left knee, lower back sensitivity, none, etc." />
        </div>
        <div><label>Anything else I should know</label>
          <textarea rows={3} value={form.notes} onChange={(e) => set("notes", e.target.value)} placeholder="Schedule constraints, equipment access, past programs, diet history..." />
        </div>

        <label style={{ display: "flex", alignItems: "flex-start", gap: 10, textTransform: "none", letterSpacing: 0, color: "#A8A6A0", fontSize: 12, lineHeight: 1.5 }}>
          <input type="checkbox" style={{ width: 16, height: 16, marginTop: 2, flexShrink: 0 }} checked={form.liabilityAccepted} onChange={(e) => set("liabilityAccepted", e.target.checked)} />
          I understand physical training carries inherent risk, confirm I have no undisclosed medical condition preventing exercise, and release Nick / The Lifting Ape from liability for injury to the extent permitted by law. *
        </label>

        <button className="btn-primary" style={{ marginTop: 10 }} disabled={status === "saving" || !form.liabilityAccepted}>
          {status === "saving" ? "Submitting..." : "Submit intake"}
        </button>
        {status === "error" && <p style={{ color: "#FF5A1F", fontSize: 13 }}>Something went wrong — try again.</p>}
      </form>
    </div>
  );
}

"use client";
import { useState, useEffect, useCallback } from "react";
import { supabase, STATUSES, planName } from "../../lib/supabaseClient";
import WorkoutEditor from "../../components/WorkoutEditor";
import DietEditor from "../../components/DietEditor";
import PrintView from "../../components/PrintView";

function Row({ label, value }) {
  return (
    <div>
      <label>{label}</label>
      <div style={{ fontSize: 14, color: "#ECE8E1", lineHeight: 1.5 }}>{value}</div>
    </div>
  );
}

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErr("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setErr(error.message);
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 360, margin: "160px auto", padding: "0 20px" }}>
      <div className="fc-display" style={{ fontSize: 32 }}>COACH LOGIN</div>
      <p style={{ color: "#A8A6A0", fontSize: 13, marginTop: 6, marginBottom: 20 }}>Sign in to view and manage clients.</p>
      <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <div><label>Email</label><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></div>
        <div><label>Password</label><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} /></div>
        {err && <p style={{ color: "#FF5A1F", fontSize: 12 }}>{err}</p>}
        <button className="btn-primary" disabled={loading}>{loading ? "Signing in..." : "Sign in"}</button>
      </form>
      <p style={{ color: "#5B5C63", fontSize: 11, marginTop: 16 }}>
        First time? Create your coach login in the Supabase dashboard under Authentication → Users → Add user.
      </p>
    </div>
  );
}

function Dashboard() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState(null);
  const [tab, setTab] = useState("info");
  const [printing, setPrinting] = useState(null);
  const [filter, setFilter] = useState("all");

  const loadAll = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase.from("clients").select("*").order("created_at", { ascending: false });
    if (!error) setClients(data || []);
    setLoading(false);
  }, []);

  useEffect(() => { loadAll(); }, [loadAll]);

  const selected = clients.find((c) => c.id === selectedId) || null;

  const saveClient = async (updated) => {
    setClients((cs) => cs.map((c) => (c.id === updated.id ? updated : c)));
    const { id, ...patch } = updated;
    await supabase.from("clients").update(patch).eq("id", id);
  };

  const deleteClient = async (id) => {
    if (!window.confirm("Delete this client and their plans? This can't be undone.")) return;
    await supabase.from("clients").delete().eq("id", id);
    setClients((cs) => cs.filter((c) => c.id !== id));
    if (selectedId === id) setSelectedId(null);
  };

  if (printing) {
    const c = clients.find((cl) => cl.id === printing.clientId);
    if (c) return <PrintView client={c} type={printing.type} onClose={() => setPrinting(null)} />;
  }

  const visibleClients = filter === "all" ? clients : clients.filter((c) => c.status === filter);

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <div className="no-print" style={{ width: 300, borderRight: "1px solid #33343B", padding: "24px 18px", flexShrink: 0 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div className="fc-display" style={{ fontSize: 26, color: "#FF5A1F" }}>CLIENTS</div>
          <button className="link-quiet" onClick={() => supabase.auth.signOut()}>Sign out</button>
        </div>
        <div style={{ display: "flex", gap: 6, marginTop: 14, marginBottom: 14, flexWrap: "wrap" }}>
          {["all", ...STATUSES].map((s) => (
            <button key={s} onClick={() => setFilter(s)} style={{
              background: filter === s ? "#FF5A1F" : "transparent", color: filter === s ? "#121214" : "#A8A6A0",
              border: "1px solid #33343B", borderRadius: 20, padding: "4px 11px", fontSize: 11, textTransform: "uppercase", letterSpacing: "0.04em",
            }}>{s}</button>
          ))}
        </div>

        {loading ? (
          <p style={{ color: "#A8A6A0", fontSize: 13 }}>Loading...</p>
        ) : visibleClients.length === 0 ? (
          <p style={{ color: "#A8A6A0", fontSize: 13 }}>No clients yet. Share your /apply link to start collecting signups.</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {visibleClients.map((c) => (
              <button key={c.id} onClick={() => { setSelectedId(c.id); setTab("info"); }} style={{
                textAlign: "left", background: selectedId === c.id ? "#232429" : "transparent",
                border: "1px solid " + (selectedId === c.id ? "#FF5A1F" : "#232429"), borderRadius: 6, padding: "10px 12px",
              }}>
                <div style={{ fontWeight: 600, fontSize: 14, color: "#ECE8E1" }}>{c.name || "(no name)"}</div>
                <div style={{ fontSize: 11, color: "#A8A6A0", marginTop: 2 }} className="fc-mono">{c.status} · {planName(c.interested_plan)}</div>
              </button>
            ))}
          </div>
        )}
        <button className="btn-ghost" style={{ width: "100%", marginTop: 16 }} onClick={loadAll}>Refresh</button>
      </div>

      <div style={{ flex: 1, padding: "32px 40px", maxWidth: 820 }}>
        {!selected ? (
          <p style={{ color: "#A8A6A0" }}>Select a client on the left, or wait for new intake submissions.</p>
        ) : (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <div className="fc-display" style={{ fontSize: 40 }}>{selected.name}</div>
                <div className="fc-mono" style={{ color: "#A8A6A0", fontSize: 13, marginTop: 2 }}>{selected.email} · {selected.phone || "no phone"}</div>
                <div style={{ color: "#A8A6A0", fontSize: 12, marginTop: 4 }}>Interested in: <strong style={{ color: "#ECE8E1" }}>{planName(selected.interested_plan)}</strong></div>
              </div>
              <select value={selected.status} onChange={(e) => saveClient({ ...selected, status: e.target.value })} style={{ width: 130 }}>
                {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div style={{ display: "flex", gap: 8, marginTop: 24, borderBottom: "1px solid #33343B" }}>
              {[["info", "Intake"], ["workout", "Workout plan"], ["diet", "Nutrition plan"]].map(([k, label]) => (
                <button key={k} onClick={() => setTab(k)} style={{
                  background: "transparent", border: "none", padding: "10px 4px", marginRight: 20,
                  color: tab === k ? "#ECE8E1" : "#A8A6A0", borderBottom: tab === k ? "2px solid #FF5A1F" : "2px solid transparent",
                  fontSize: 13, textTransform: "uppercase", letterSpacing: "0.04em", fontWeight: 600,
                }}>{label}</button>
              ))}
            </div>

            <div style={{ marginTop: 24 }}>
              {tab === "info" && (
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <Row label="Goal" value={selected.goal} />
                  <Row label="Experience" value={selected.experience} />
                  <Row label="Days available / week" value={selected.days_available} />
                  <Row label="Injuries / limitations" value={selected.injuries || "—"} />
                  <Row label="Additional notes" value={selected.notes || "—"} />
                  <Row label="Liability waiver accepted" value={selected.liability_accepted ? "Yes" : "No"} />
                  <Row label="Nutrition coaching" value={selected.nutrition_included ? "Included" : "Not included"} />
                  <Row label="Submitted" value={new Date(selected.created_at).toLocaleString()} />
                  <button className="btn-ghost" style={{ marginTop: 10, alignSelf: "flex-start", borderColor: "#FF5A1F", color: "#FF5A1F" }} onClick={() => deleteClient(selected.id)}>Delete client</button>
                </div>
              )}

              {tab === "workout" && (
                <>
                  <WorkoutEditor plan={selected.workout_plan} onChange={(wp) => saveClient({ ...selected, workout_plan: wp })} />
                  <button className="btn-primary" style={{ marginTop: 16 }} onClick={() => setPrinting({ clientId: selected.id, type: "workout" })}>Export / print workout plan</button>
                </>
              )}

              {tab === "diet" && (
                <>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18, padding: "10px 14px", background: "#1C1D22", borderRadius: 6, border: "1px solid #33343B" }}>
                    <div style={{ fontSize: 13 }}>Nutrition coaching: <strong style={{ color: selected.nutrition_included ? "#3ED0C4" : "#A8A6A0" }}>{selected.nutrition_included ? "Included" : "Not included"}</strong></div>
                    <button className="btn-ghost" onClick={() => saveClient({ ...selected, nutrition_included: !selected.nutrition_included })}>
                      {selected.nutrition_included ? "Mark as not included" : "Mark included (payment confirmed)"}
                    </button>
                  </div>
                  {selected.nutrition_included ? (
                    <>
                      <DietEditor plan={selected.diet_plan} client={selected} onChange={(dp) => saveClient({ ...selected, diet_plan: dp })} />
                      <button className="btn-mint" style={{ marginTop: 16 }} onClick={() => setPrinting({ clientId: selected.id, type: "diet" })}>Export / print nutrition plan</button>
                    </>
                  ) : (
                    <p style={{ color: "#A8A6A0", fontSize: 13 }}>This client didn't sign up for nutrition coaching. Flip the toggle above once they've paid for the Pro tier.</p>
                  )}
                </>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function CoachPage() {
  const [session, setSession] = useState(undefined); // undefined = loading

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => listener.subscription.unsubscribe();
  }, []);

  if (session === undefined) return <div style={{ padding: 60, color: "#A8A6A0" }}>Loading...</div>;
  return session ? <Dashboard /> : <Login />;
}

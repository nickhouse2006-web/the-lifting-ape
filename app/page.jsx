import Link from "next/link";
import { PLANS } from "../lib/supabaseClient";

function BarDivider() {
  return (
    <svg width="100%" height="14" viewBox="0 0 400 14" preserveAspectRatio="none" style={{ display: "block", margin: "28px 0" }}>
      <rect x="0" y="6" width="400" height="2" fill="#33343B" />
      <rect x="8" y="0" width="6" height="14" fill="#FF5A1F" />
      <rect x="18" y="2" width="4" height="10" fill="#FF5A1F" />
      <rect x="380" y="0" width="6" height="14" fill="#FF5A1F" />
      <rect x="370" y="2" width="4" height="10" fill="#FF5A1F" />
    </svg>
  );
}

export default function Home() {
  return (
    <div>
      <div className="no-print" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 24px", borderBottom: "1px solid #33343B" }}>
        <span className="fc-display" style={{ fontSize: 20, letterSpacing: "0.05em" }}>THE LIFTING APE</span>
        <Link href="/apply" className="btn-primary" style={{ textDecoration: "none" }}>Apply</Link>
      </div>

      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "60px 24px 20px", display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 48, alignItems: "center" }}>
        <div>
          <div className="fc-display" style={{ fontSize: 54, lineHeight: 0.95 }}>
            THE <span style={{ color: "#FF5A1F" }}>LIFTING APE</span>
          </div>
          <div style={{ fontSize: 13, color: "#A8A6A0", marginTop: 6, textTransform: "uppercase", letterSpacing: "0.12em" }}>Personal training · coached by Nick</div>
          <p style={{ color: "#A8A6A0", marginTop: 16, fontSize: 15, lineHeight: 1.7, maxWidth: 440 }}>
            Custom programming, real accountability, no cookie-cutter plans. Every client gets a
            program built around their goals, schedule, and starting point — and a coach who
            actually checks in.
          </p>
          <Link href="/apply" className="btn-primary" style={{ marginTop: 24, display: "inline-block", textDecoration: "none" }}>Apply to train →</Link>
        </div>
        <div>
          <img src="/hero.jpg" alt="Nick, The Lifting Ape" style={{ width: "100%", borderRadius: 8, border: "1px solid #33343B", display: "block" }} />
        </div>
      </div>

      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 24px" }}>
        <BarDivider />
      </div>

      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 24px 80px" }}>
        <div className="fc-display" style={{ fontSize: 32, marginBottom: 4 }}>PLANS</div>
        <p style={{ color: "#A8A6A0", fontSize: 14, marginBottom: 28 }}>Month-to-month. Cancel anytime. Every plan starts with a goals + intake review.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18 }}>
          {PLANS.map((p) => (
            <div key={p.key} style={{
              background: p.featured ? "#1C1D22" : "transparent",
              border: p.featured ? "1px solid #FF5A1F" : "1px solid #33343B",
              borderRadius: 8, padding: 24, position: "relative",
            }}>
              {p.featured && <div style={{ position: "absolute", top: -11, left: 20, background: "#FF5A1F", color: "#121214", fontSize: 10, fontWeight: 700, padding: "2px 10px", borderRadius: 20, textTransform: "uppercase", letterSpacing: "0.05em" }}>Most popular</div>}
              <div className="fc-display" style={{ fontSize: 26 }}>{p.name}</div>
              <div style={{ color: "#A8A6A0", fontSize: 12, marginTop: 2, textTransform: "uppercase", letterSpacing: "0.04em" }}>{p.freq}</div>
              <div style={{ marginTop: 14 }}>
                <span className="fc-mono" style={{ fontSize: 30, fontWeight: 600 }}>${p.price}</span>
                <span style={{ color: "#A8A6A0", fontSize: 12 }}>{p.per}</span>
              </div>
              <p style={{ color: "#A8A6A0", fontSize: 13, marginTop: 12, lineHeight: 1.5, minHeight: 56 }}>{p.desc}</p>
              <ul style={{ listStyle: "none", padding: 0, margin: "14px 0 0", display: "flex", flexDirection: "column", gap: 8 }}>
                {p.features.map((f) => (
                  <li key={f} style={{ fontSize: 13, color: "#ECE8E1", display: "flex", gap: 8, alignItems: "flex-start" }}>
                    <span style={{ color: "#3ED0C4" }}>✓</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link href="/apply" className="btn-ghost" style={{ width: "100%", marginTop: 16, display: "block", textAlign: "center", textDecoration: "none", boxSizing: "border-box" }}>Apply for this plan</Link>
              <a href={p.stripeLink} target="_blank" rel="noopener noreferrer" className="btn-mint" style={{ width: "100%", marginTop: 8, display: "block", textAlign: "center", textDecoration: "none", boxSizing: "border-box" }}>Subscribe with Stripe</a>
            </div>
          ))}
        </div>
      </div>

      <div className="no-print" style={{ textAlign: "center", padding: "0 24px 40px" }}>
        <Link href="/coach" className="link-quiet">Coach login</Link>
      </div>
    </div>
  );
}

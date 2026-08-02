"use client";

import { useState } from "react";
import type { NewsletterSubscriber } from "@/lib/db";

type LeadRow = {
  id: string;
  name: string;
  mobile: string;
  email?: string;
  product: string;
  size?: string;
  micron?: string;
  quantity?: string;
  industry?: string;
  message?: string;
  samplePhoto?: boolean;
  source: string;
  createdAt: string;
};

/** Minimal admin panel to view backend-submitted inquiries (token protected). */
export function AdminClient() {
  const [token, setToken] = useState("");
  const [authed, setAuthed] = useState(false);
  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [subs, setSubs] = useState<NewsletterSubscriber[]>([]);
  const [tab, setTab] = useState<"inquiries" | "newsletter">("inquiries");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/leads?token=${encodeURIComponent(token)}&type=inquiries`);
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setError(data?.error || "Invalid token.");
        setLoading(false);
        return;
      }
      const data = await res.json();
      setLeads(data.data);
      setAuthed(true);
    } catch {
      setError("Could not connect to the server.");
    }
    setLoading(false);
  };

  const loadNewsletter = async () => {
    setLoading(true);
    const res = await fetch(`/api/leads?token=${encodeURIComponent(token)}&type=newsletter`);
    const data = await res.json();
    if (data.data) setSubs(data.data);
    setLoading(false);
  };

  const switchTab = async (next: "inquiries" | "newsletter") => {
    setTab(next);
    if (next === "newsletter") await loadNewsletter();
  };

  const fmt = (iso: string) =>
    new Date(iso).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });

  if (!authed) {
    return (
      <main style={{ paddingTop: 160, paddingBottom: 120 }}>
        <section className="section" style={{ maxWidth: 440, margin: "0 auto" }}>
          <div className="eyebrow">Admin Access</div>
          <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 2.6rem)" }}>Inquiry Dashboard</h1>
          <p style={{ marginTop: 12, marginBottom: 28, color: "var(--muted)" }}>
            Enter the admin token to view website inquiries. The token is set via the{" "}
            <code>ADMIN_TOKEN</code> environment variable.
          </p>
          <form className="grid" style={{ gap: 16 }} onSubmit={login}>
            <div className="field">
              <label htmlFor="a-token">Admin Token</label>
              <input
                id="a-token"
                type="password"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Enter admin token"
              />
            </div>
            {error && <div className="form-error">{error}</div>}
            <button type="submit" className="button primary" disabled={loading}>
              {loading ? "Verifying…" : "Access Dashboard"}
            </button>
          </form>
        </section>
      </main>
    );
  }

  return (
    <main style={{ paddingTop: 150, paddingBottom: 120 }}>
      <section className="section">
        <div className="eyebrow">Admin</div>
        <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 2.6rem)" }}>Website Inquiries</h1>

        <div style={{ display: "flex", gap: 10, margin: "28px 0", flexWrap: "wrap" }}>
          <button
            className={`button ${tab === "inquiries" ? "primary" : ""}`}
            onClick={() => switchTab("inquiries")}
          >
            Inquiries ({leads.length})
          </button>
          <button
            className={`button ${tab === "newsletter" ? "primary" : ""}`}
            onClick={() => switchTab("newsletter")}
          >
            Newsletter ({subs.length})
          </button>
          <button className="button" onClick={() => setAuthed(false)}>Log out</button>
        </div>

        {tab === "inquiries" ? (
          <div className="admin-table-wrap">
            {loading ? (
              <p>Loading…</p>
            ) : leads.length === 0 ? (
              <p style={{ color: "var(--muted)" }}>No inquiries yet.</p>
            ) : (
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Received</th>
                    <th>Name</th>
                    <th>Mobile</th>
                    <th>Product</th>
                    <th>Size / Micron</th>
                    <th>Details</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead) => (
                    <tr key={lead.id}>
                      <td>{fmt(lead.createdAt)}</td>
                      <td>{lead.name}</td>
                      <td>{lead.mobile}</td>
                      <td>{lead.product}</td>
                      <td>
                        {[lead.size, lead.micron, lead.quantity].filter(Boolean).join(" · ") || "—"}
                      </td>
                      <td>
                        {[lead.industry, lead.message, lead.email]
                          .filter(Boolean)
                          .join(" · ") || "—"}
                        {lead.samplePhoto ? " · 📷 sample" : ""}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        ) : (
          <div className="admin-table-wrap">
            {loading ? (
              <p>Loading…</p>
            ) : subs.length === 0 ? (
              <p style={{ color: "var(--muted)" }}>No newsletter subscribers yet.</p>
            ) : (
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Subscribed</th>
                    <th>Email</th>
                  </tr>
                </thead>
                <tbody>
                  {subs.map((s) => (
                    <tr key={s.id}>
                      <td>{fmt(s.createdAt)}</td>
                      <td>{s.email}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </section>
    </main>
  );
}

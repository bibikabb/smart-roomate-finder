import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getRoommateById, sendRoommateRequest } from "../api/roommateApi";
import { useApp } from "../context/AppContext";

export default function Details() {
  const { id } = useParams();
  const { sentRequests, showToast, currentUser } = useApp();

  const [person, setPerson]   = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);
  const [sending, setSending] = useState(false);

  // ── AXIOS: GET single roommate by ID ─────────────────
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getRoommateById(id);   // GET /users/:id
        setPerson(data);
      } catch (err) {
        setError("Profile not found or failed to load.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [id]);

  const alreadySent = sentRequests.find((r) => r.roommateId === Number(id));

  // ── AXIOS: POST roommate request ──────────────────────
  const handleRequest = async () => {
    if (!currentUser) {
      showToast("Please login to send a request.", "error");
      return;
    }
    if (alreadySent) {
      showToast("You already sent a request to this person.", "error");
      return;
    }
    try {
      setSending(true);
      await sendRoommateRequest(currentUser.id || 1, Number(id));  // POST /posts
      showToast(`Request sent to ${person.name}! ✅`);
      // Also update local context so UI reflects it immediately
      sentRequests.push({ roommateId: Number(id), status: "pending" });
    } catch (err) {
      showToast("Failed to send request. Please try again.", "error");
      console.error(err);
    } finally {
      setSending(false);
    }
  };

  const infoRow = (label, value) => (
    <div style={{ display: "flex", justifyContent: "space-between", padding: "0.65rem 0", borderBottom: "1px solid var(--border)" }}>
      <span style={{ fontSize: "0.85rem", color: "var(--ink-muted)" }}>{label}</span>
      <span style={{ fontSize: "0.9rem", fontWeight: 500 }}>{value}</span>
    </div>
  );

  if (loading) return (
    <div className="loading-wrap"><div className="spinner" /></div>
  );

  if (error || !person) return (
    <div className="page-wrapper">
      <div className="empty-state">
        <div className="empty-icon">🔍</div>
        <h3>Roommate not found</h3>
        <p>{error || "The profile you're looking for doesn't exist."}</p>
        <Link to="/find">
          <button className="btn btn-primary" style={{ marginTop: "1rem" }}>Back to Find</button>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="page-wrapper">
      <Link to="/find" style={{ color: "var(--ink-muted)", fontSize: "0.88rem", marginBottom: "1rem", display: "inline-block" }}>
        ← Back to results
      </Link>

      <div className="details-layout">
        {/* Main Card */}
        <div className="details-main">
          <div className="details-header">
            <div className="details-avatar" style={{ background: person.avatarBg }}>
              {person.avatar}
            </div>
            <div className="details-name">
              <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
                <h2>{person.name}</h2>
                {person.verified && <span className="badge badge-teal">✓ Verified</span>}
              </div>
              <p>📍 {person.area}, {person.location} · {person.lifestyle} · Age {person.age}</p>
            </div>
          </div>

          <div className="details-body">
            <div className="details-stats">
              <div className="detail-stat">
                <h3>Rs {person.budget.toLocaleString()}</h3>
                <p>Monthly budget</p>
              </div>
              <div className="detail-stat">
                <h3>{person.habits}</h3>
                <p>Sleep schedule</p>
              </div>
              <div className="detail-stat">
                <h3>{person.smoking === "No" ? "🚭" : "🚬"}</h3>
                <p>{person.smoking === "No" ? "Non-smoker" : "Smoker"}</p>
              </div>
            </div>

            <div className="details-section">
              <h4>About</h4>
              <p>{person.bio}</p>
            </div>

            <div className="details-section">
              <h4>Contact info (from API)</h4>
              <p style={{ fontSize: "0.88rem", color: "var(--ink-light)" }}>
                📧 {person.email} &nbsp;·&nbsp; 📞 {person.phone}
              </p>
            </div>

            <div className="details-section">
              <h4>Lifestyle tags</h4>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                {person.tags.map((t) => (
                  <span key={t} className="badge badge-accent">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="details-sidebar">
          <div className="card" style={{ padding: "1.75rem" }}>
            <h3>Quick Info</h3>
            {infoRow("Location",  `${person.area}, ${person.location}`)}
            {infoRow("Budget",    `Rs ${person.budget.toLocaleString()}/mo`)}
            {infoRow("Gender",    person.gender)}
            {infoRow("Lifestyle", person.lifestyle)}
            {infoRow("Pets",      person.pets)}
            {infoRow("Smoking",   person.smoking)}
            {infoRow("Joined",    person.joined)}

            <div style={{ marginTop: "1.5rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <button
                className="btn btn-primary btn-full"
                onClick={handleRequest}
                disabled={!!alreadySent || sending}
                style={(alreadySent || sending) ? { opacity: 0.6, cursor: "default" } : {}}
              >
                {sending ? "Sending…" : alreadySent ? "✓ Request Sent" : "Send Roommate Request"}
              </button>
              <Link to="/find">
                <button className="btn btn-secondary btn-full">Back to Search</button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

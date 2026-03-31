import { useState } from "react";
import { useApp } from "../context/AppContext";
import { roommatesData } from "../data/roommates";
import { useNavigate } from "react-router-dom";

export default function Matches() {
  const [tab, setTab] = useState("received");
  const { sentRequests, receivedRequests, acceptRequest, rejectRequest, showToast, currentUser } = useApp();
  const navigate = useNavigate();

  if (!currentUser) return (
    <div className="page-wrapper">
      <div className="empty-state">
        <div className="empty-icon">🔐</div>
        <h3>Login required</h3>
        <p>Please log in to view your matches and requests.</p>
        <button className="btn btn-primary" style={{ marginTop: "1rem" }} onClick={() => navigate("/login")}>
          Go to Login
        </button>
      </div>
    </div>
  );

  const handleAccept = (id, name) => {
    acceptRequest(id);
    showToast(`Accepted request from ${name} ✅`);
  };

  const handleReject = (id, name) => {
    rejectRequest(id);
    showToast(`Rejected request from ${name}.`, "error");
  };

  const statusBadge = (status) => {
    if (status === "accepted") return <span className="badge badge-success">Accepted</span>;
    if (status === "rejected") return <span className="badge" style={{ background: "#FFEAEA", color: "#C62828" }}>Rejected</span>;
    return <span className="badge badge-pending">Pending</span>;
  };

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <h1>Matches & Requests</h1>
        <p>Manage your roommate connection requests</p>
      </div>

      <div className="matches-tabs">
        <button className={`tab-btn ${tab === "received" ? "active" : ""}`} onClick={() => setTab("received")}>
          Received ({receivedRequests.filter(r => r.status === "pending").length})
        </button>
        <button className={`tab-btn ${tab === "sent" ? "active" : ""}`} onClick={() => setTab("sent")}>
          Sent ({sentRequests.length})
        </button>
        <button className={`tab-btn ${tab === "matched" ? "active" : ""}`} onClick={() => setTab("matched")}>
          Matched ({receivedRequests.filter(r => r.status === "accepted").length})
        </button>
      </div>

      {/* Received Requests */}
      {tab === "received" && (
        <div>
          {receivedRequests.filter(r => r.status === "pending").length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📭</div>
              <h3>No pending requests</h3>
              <p>You haven't received any new roommate requests yet.</p>
            </div>
          ) : (
            <div className="request-list">
              {receivedRequests.filter(r => r.status === "pending").map((req) => (
                <div key={req.id} className="request-item">
                  <div className="req-avatar" style={{ background: req.avatarBg }}>{req.avatar}</div>
                  <div className="req-info">
                    <h4>{req.name}</h4>
                    <p>📍 {req.location} · Wants to connect with you</p>
                  </div>
                  <div className="req-actions">
                    <button className="btn btn-teal btn-sm" onClick={() => handleAccept(req.id, req.name)}>Accept</button>
                    <button className="btn btn-secondary btn-sm" onClick={() => handleReject(req.id, req.name)}>Decline</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Sent Requests */}
      {tab === "sent" && (
        <div>
          {sentRequests.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📤</div>
              <h3>No sent requests</h3>
              <p>You haven't sent any roommate requests yet.</p>
            </div>
          ) : (
            <div className="request-list">
              {sentRequests.map((req) => {
                const person = roommatesData.find(r => r.id === req.roommateId);
                if (!person) return null;
                return (
                  <div key={req.roommateId} className="request-item">
                    <div className="req-avatar" style={{ background: person.avatarBg }}>{person.avatar}</div>
                    <div className="req-info">
                      <h4>{person.name}</h4>
                      <p>📍 {person.area}, {person.location}</p>
                    </div>
                    {statusBadge(req.status)}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Matched */}
      {tab === "matched" && (
        <div>
          {receivedRequests.filter(r => r.status === "accepted").length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🤝</div>
              <h3>No matches yet</h3>
              <p>Accept received requests to see your matches here.</p>
            </div>
          ) : (
            <div className="request-list">
              {receivedRequests.filter(r => r.status === "accepted").map((req) => (
                <div key={req.id} className="request-item">
                  <div className="req-avatar" style={{ background: req.avatarBg }}>{req.avatar}</div>
                  <div className="req-info">
                    <h4>{req.name}</h4>
                    <p>📍 {req.location} · ✅ You're connected!</p>
                  </div>
                  <span className="badge badge-success">Matched</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

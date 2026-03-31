import { useState } from "react";
import { useApp } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const INITIAL = [
  { id: 1, text: "User_A sent you a roommate request",      time: "2 min ago",  read: false },
  { id: 2, text: "User_B accepted your roommate request",   time: "1 hr ago",   read: false },
  { id: 3, text: "Your profile was viewed 3 times today",   time: "3 hrs ago",  read: true  },
  { id: 4, text: "New roommates added in Kathmandu area",   time: "Yesterday",  read: true  },
  { id: 5, text: "Reminder: Complete your profile for better matches", time: "2 days ago", read: true },
];

export default function Messages() {
  const [notifications, setNotifications] = useState(INITIAL);
  const { currentUser } = useApp();
  const navigate = useNavigate();

  if (!currentUser) return (
    <div className="page-wrapper">
      <div className="empty-state">
        <div className="empty-icon">🔐</div>
        <h3>Login required</h3>
        <p>Please log in to view your notifications.</p>
        <button className="btn btn-primary" style={{ marginTop: "1rem" }} onClick={() => navigate("/login")}>
          Go to Login
        </button>
      </div>
    </div>
  );

  const markAllRead = () => setNotifications(notifications.map(n => ({ ...n, read: true })));
  const unread = notifications.filter(n => !n.read).length;

  return (
    <div className="page-wrapper">
      <div className="page-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <h1>Notifications</h1>
          <p>{unread > 0 ? `${unread} unread message${unread > 1 ? "s" : ""}` : "All caught up!"}</p>
        </div>
        {unread > 0 && (
          <button className="btn btn-secondary btn-sm" onClick={markAllRead}>Mark all as read</button>
        )}
      </div>

      <div className="notifications-list">
        {notifications.map((n) => (
          <div
            key={n.id}
            className="notification-item"
            style={{ background: n.read ? "white" : "var(--accent-pale)", cursor: "pointer" }}
            onClick={() => setNotifications(notifications.map(x => x.id === n.id ? { ...x, read: true } : x))}
          >
            <div className={`notif-dot ${n.read ? "read" : "unread"}`} />
            <div>
              <p className="notif-text" style={{ fontWeight: n.read ? 400 : 500 }}>{n.text}</p>
              <p className="notif-time">{n.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

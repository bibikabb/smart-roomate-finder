import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="page-wrapper">
      <div className="empty-state" style={{ paddingTop: "6rem" }}>
        <div style={{ fontSize: "5rem", marginBottom: "1rem" }}>🏠</div>
        <h3 style={{ fontSize: "2rem" }}>404 — Page not found</h3>
        <p style={{ marginBottom: "2rem" }}>The page you're looking for doesn't exist.</p>
        <Link to="/">
          <button className="btn btn-primary">Go Home</button>
        </Link>
      </div>
    </div>
  );
}

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAllRoommates } from "../api/roommateApi";

export default function Find() {
  const [filters, setFilters]       = useState({ location: "", gender: "", lifestyle: "", maxBudget: "" });
  const [search, setSearch]         = useState("");
  const [allRoommates, setAllRoommates] = useState([]);
  const [results, setResults]       = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState(null);

  // ── AXIOS: Fetch all roommates from the API on mount ──
  useEffect(() => {
    const fetchRoommates = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getAllRoommates();   // GET /users
        setAllRoommates(data);
        setResults(data);
      } catch (err) {
        setError("Failed to load roommates. Please try again.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchRoommates();
  }, []);

  // Apply filters whenever search / filters / allRoommates change
  useEffect(() => {
    let list = allRoommates;

    if (search)
      list = list.filter((r) =>
        r.name.toLowerCase().includes(search.toLowerCase()) ||
        r.location.toLowerCase().includes(search.toLowerCase()) ||
        r.area.toLowerCase().includes(search.toLowerCase())
      );

    if (filters.location)  list = list.filter((r) => r.location  === filters.location);
    if (filters.gender)    list = list.filter((r) => r.gender    === filters.gender);
    if (filters.lifestyle) list = list.filter((r) => r.lifestyle === filters.lifestyle);
    if (filters.maxBudget) list = list.filter((r) => r.budget    <= Number(filters.maxBudget));

    setResults(list);
  }, [search, filters, allRoommates]);

  const handleFilter = (e) => setFilters({ ...filters, [e.target.name]: e.target.value });

  const clearFilters = () => {
    setFilters({ location: "", gender: "", lifestyle: "", maxBudget: "" });
    setSearch("");
  };

  // ── Error state ───────────────────────────────────────
  if (error) return (
    <div className="page-wrapper">
      <div className="empty-state">
        <div className="empty-icon">⚠️</div>
        <h3>Could not load roommates</h3>
        <p>{error}</p>
        <button className="btn btn-primary" style={{ marginTop: "1rem" }} onClick={() => window.location.reload()}>
          Retry
        </button>
      </div>
    </div>
  );

  if (loading) return (
    <div className="loading-wrap">
      <div className="spinner" />
    </div>
  );

  return (
    <div className="page-wrapper">
      <div className="page-header">
        <h1>Find Roommates</h1>
        <p>Browse {allRoommates.length} profiles fetched from API — filter by your preferences</p>
      </div>

      {/* Search bar */}
      <div style={{ marginBottom: "1.5rem" }}>
        <input
          className="form-control"
          style={{ maxWidth: 440 }}
          type="text"
          placeholder="🔍  Search by name, city, or area..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="find-layout">
        {/* Filter Panel */}
        <aside className="filter-panel">
          <h3>Filters</h3>

          <div className="filter-group">
            <label>City</label>
            <select className="form-control" name="location" value={filters.location} onChange={handleFilter}>
              <option value="">All cities</option>
              <option>Kathmandu</option>
              <option>Pokhara</option>
              <option>Lalitpur</option>
              <option>Bhaktapur</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Gender</label>
            <select className="form-control" name="gender" value={filters.gender} onChange={handleFilter}>
              <option value="">Any</option>
              <option>Male</option>
              <option>Female</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Lifestyle</label>
            <select className="form-control" name="lifestyle" value={filters.lifestyle} onChange={handleFilter}>
              <option value="">Any</option>
              <option>Student</option>
              <option>Working</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Max Budget (Rs)</label>
            <input
              className="form-control"
              type="number"
              name="maxBudget"
              placeholder="e.g. 6000"
              value={filters.maxBudget}
              onChange={handleFilter}
            />
          </div>

          <button className="btn btn-secondary btn-full btn-sm" onClick={clearFilters}>
            Clear Filters
          </button>

          {results.length !== allRoommates.length && (
            <p style={{ textAlign: "center", marginTop: "1rem", fontSize: "0.82rem", color: "var(--accent)" }}>
              {results.length} of {allRoommates.length} shown
            </p>
          )}
        </aside>

        {/* Results */}
        <div className="profiles-grid">
          {results.length === 0 ? (
            <div className="no-results">
              <div style={{ fontSize: "2.5rem", marginBottom: "0.5rem" }}>🔍</div>
              <p style={{ fontWeight: 600, color: "var(--ink)", marginBottom: "0.25rem" }}>No roommates found</p>
              <p>Try adjusting your filters or search term.</p>
            </div>
          ) : (
            results.map((r) => (
              <div key={r.id} className="card profile-card">
                <div className="profile-card-avatar" style={{ background: r.avatarBg }}>
                  {r.avatar}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.2rem" }}>
                  <h3>{r.name}</h3>
                  {r.verified && <span title="Verified" style={{ color: "var(--teal)", fontSize: "0.9rem" }}>✓</span>}
                </div>
                <p className="location">📍 {r.area}, {r.location}</p>
                <p className="budget">Rs {r.budget.toLocaleString()}<span style={{ fontSize: "0.78rem", fontWeight: 400, color: "var(--ink-muted)" }}>/month</span></p>
                <div className="tags">
                  {r.tags.map((t) => <span key={t} className="tag">{t}</span>)}
                </div>
                <Link to={`/details/${r.id}`}>
                  <button className="btn btn-primary btn-full btn-sm">View Profile</button>
                </Link>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

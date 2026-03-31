import { Link } from "react-router-dom";
import { roommatesData } from "../data/roommates";

export default function Home() {
  const preview = roommatesData.slice(0, 3);

  const features = [
    { icon: "🔍", title: "Smart Filters",        desc: "Filter by location, budget, gender, lifestyle, and habits.",       bg: "#FFE8D6" },
    { icon: "👤", title: "Detailed Profiles",     desc: "View complete roommate profiles before reaching out.",             bg: "#D6F0FF" },
    { icon: "💬", title: "Easy Requests",         desc: "Send and receive roommate requests with one click.",               bg: "#D6FFE8" },
    { icon: "✅", title: "Verified Listings",     desc: "Verified badges help you identify trustworthy roommates.",         bg: "#FFF0D6" },
  ];

  return (
    <>
      {/* Hero */}
      <section className="hero-section">
        <div className="hero-text">
          <p className="badge badge-accent" style={{ marginBottom: "1rem" }}>🏠 Nepal's Roommate Platform</p>
          <h1>Find your <em>perfect</em> roommate match</h1>
          <p>
            Smart Roommate Finder connects people based on budget, lifestyle, and habits — making shared living easy across Kathmandu, Pokhara, and beyond.
          </p>
          <div className="hero-buttons">
            <Link to="/find" className="btn btn-primary">Explore Roommates</Link>
            <Link to="/register" className="btn btn-secondary">Create Profile</Link>
          </div>
          <div className="hero-stats">
            <div className="stat-item"><h3>120+</h3><p>Active profiles</p></div>
            <div className="stat-item"><h3>3</h3><p>Cities covered</p></div>
            <div className="stat-item"><h3>85%</h3><p>Match success</p></div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card-stack">
            {preview.map((r) => (
              <div key={r.id} className="card">
                <div className="mini-profile">
                  <div className="avatar" style={{ background: r.avatarBg }}>{r.avatar}</div>
                  <div className="mini-profile-info">
                    <h4>{r.name}</h4>
                    <p>📍 {r.location} · Rs {r.budget.toLocaleString()}/mo</p>
                  </div>
                </div>
                <div className="mini-tags">
                  {r.tags.map((t) => <span key={t} className="mini-tag">{t}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="features-inner">
          <h2>Everything you need to find the right roommate</h2>
          <p>A platform built with real college-living challenges in mind.</p>
          <div className="features-grid">
            {features.map((f) => (
              <div key={f.title} className="feature-item">
                <div className="feature-icon" style={{ background: f.bg }}>{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

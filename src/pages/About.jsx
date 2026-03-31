export default function About() {
  const steps = [
    { num: "1", title: "Create your profile",         desc: "Add your budget, location, lifestyle, and preferences." },
    { num: "2", title: "Browse roommates",            desc: "Use smart filters to find compatible matches near you." },
    { num: "3", title: "Send a request",              desc: "Reach out to roommates you'd like to connect with." },
    { num: "4", title: "Match and move in together",  desc: "Accept requests and coordinate your living arrangements." },
  ];

  const team = [
    { name: "Bibika Basnet",   role: "Frontend Developer",  avatar: "👩‍💻", bg: "#FFE8D6" },
    { name: "Alija Chaudhary", role: "UI/UX & React Dev",   avatar: "👨‍🎨", bg: "#D6F0FF" },
  ];

  return (
    <>
      {/* Hero */}
      <div className="about-hero">
        <h1>About Smart Roommate Finder</h1>
        <p>
          A React-based web application built to help individuals across Nepal find compatible
          roommates based on lifestyle, budget, and preferences.
        </p>
      </div>

      <div className="about-grid">
        {/* Left Column */}
        <div>
          <div className="about-section" style={{ marginBottom: "2.5rem" }}>
            <h2>Our Mission</h2>
            <p>
              Finding the right roommate can be stressful — especially for students and working
              professionals moving to a new city. Smart Roommate Finder simplifies the process by
              letting you filter and connect with people who match your lifestyle and budget.
            </p>
            <p>
              This project was built as part of our React development coursework, applying
              real-world concepts including component architecture, state management with Context API,
              React Router, and data filtering.
            </p>
          </div>

          <div className="about-section">
            <h2>How it works</h2>
            <ul className="steps-list">
              {steps.map((s) => (
                <li key={s.num}>
                  <div className="step-num">{s.num}</div>
                  <div>
                    <strong style={{ fontSize: "0.92rem" }}>{s.title}</strong>
                    <p style={{ fontSize: "0.83rem", color: "var(--ink-muted)", marginTop: "0.2rem" }}>{s.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column */}
        <div>
          <div className="about-section" style={{ marginBottom: "2.5rem" }}>
            <h2>Features</h2>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {[
                "User registration and login system",
                "Create and manage detailed roommate profiles",
                "Smart filters: budget, location, gender, lifestyle",
                "View detailed roommate profiles",
                "Send and receive roommate requests",
                "Match management with accept / decline",
                "In-app notifications",
                "Fully responsive design",
                "Data fetched from external API simulation",
              ].map((f) => (
                <li key={f} style={{ display: "flex", alignItems: "flex-start", gap: "0.6rem", fontSize: "0.9rem", color: "var(--ink-light)" }}>
                  <span style={{ color: "var(--teal)", marginTop: "1px", flexShrink: 0 }}>✓</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="about-section">
            <h2>Meet the team</h2>
            <div className="team-grid">
              {team.map((m) => (
                <div key={m.name} className="team-card">
                  <div className="team-avatar" style={{ background: m.bg }}>{m.avatar}</div>
                  <h4>{m.name}</h4>
                  <p>{m.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tech stack */}
      <div style={{ maxWidth: 1100, margin: "3rem auto", padding: "0 1.5rem" }}>
        <div style={{
          background: "white", border: "1px solid var(--border)", borderRadius: "var(--radius-lg)",
          padding: "2rem", display: "flex", alignItems: "center", gap: "2rem", flexWrap: "wrap"
        }}>
          <div>
            <p style={{ fontSize: "0.78rem", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ink-muted)", marginBottom: "0.5rem" }}>Built with</p>
            <div style={{ display: "flex", gap: "0.6rem", flexWrap: "wrap" }}>
              {["React 18", "React Router v6", "Context API", "Vite", "CSS Variables"].map((t) => (
                <span key={t} className="badge badge-accent">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

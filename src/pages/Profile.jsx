import { useState } from "react";
import { useApp } from "../context/AppContext";
import { useNavigate } from "react-router-dom";
import { createProfile, updateProfile } from "../api/roommateApi";

const EMPTY = { name: "", age: "", gender: "", location: "", area: "", budget: "", lifestyle: "", habits: "", smoking: "", pets: "", bio: "" };

export default function Profile() {
  const { currentUser, showToast } = useApp();
  const navigate = useNavigate();
  const [profile, setProfile] = useState({ ...EMPTY, name: currentUser?.name || "" });
  const [savedId, setSavedId] = useState(null);   // tracks if profile was already created
  const [errors, setErrors]   = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!profile.name)     e.name     = "Name is required";
    if (!profile.location) e.location = "City is required";
    if (!profile.budget)   e.budget   = "Budget is required";
    if (!profile.gender)   e.gender   = "Please select a gender";
    return e;
  };

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  // ── AXIOS: POST create or PUT update profile ──────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }

    try {
      setLoading(true);
      let saved;
      if (savedId) {
        // Already created before — UPDATE it
        saved = await updateProfile(savedId, profile);   // PUT /posts/:id
        showToast("Profile updated successfully ✅");
      } else {
        // First time — CREATE it
        saved = await createProfile(profile);            // POST /posts
        setSavedId(saved.id);
        showToast("Profile created successfully ✅");
      }
      console.log("Saved profile:", saved);
    } catch (err) {
      showToast("Failed to save profile. Please try again.", "error");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!currentUser) return (
    <div className="page-wrapper">
      <div className="empty-state">
        <div className="empty-icon">🔐</div>
        <h3>Login required</h3>
        <p>Please log in to create or edit your profile.</p>
        <button className="btn btn-primary" style={{ marginTop: "1rem" }} onClick={() => navigate("/login")}>
          Go to Login
        </button>
      </div>
    </div>
  );

  const field = (name, label, type = "text", placeholder = "") => (
    <div className="form-group">
      <label>{label}</label>
      <input
        className="form-control"
        type={type}
        name={name}
        placeholder={placeholder}
        value={profile[name]}
        onChange={handleChange}
        style={errors[name] ? { borderColor: "var(--accent)" } : {}}
      />
      {errors[name] && <span style={{ color: "var(--accent)", fontSize: "0.8rem" }}>{errors[name]}</span>}
    </div>
  );

  const sel = (name, label, opts) => (
    <div className="form-group">
      <label>{label}</label>
      <select
        className="form-control"
        name={name}
        value={profile[name]}
        onChange={handleChange}
        style={errors[name] ? { borderColor: "var(--accent)" } : {}}
      >
        <option value="">Select…</option>
        {opts.map((o) => <option key={o}>{o}</option>)}
      </select>
      {errors[name] && <span style={{ color: "var(--accent)", fontSize: "0.8rem" }}>{errors[name]}</span>}
    </div>
  );

  return (
    <div className="page-wrapper profile-page">
      <div className="page-header">
        <h1>{savedId ? "Edit Profile" : "Create Profile"}</h1>
        <p>
          {savedId
            ? "Update your details — changes are saved via API (PUT)"
            : "Fill in your details — profile will be submitted via API (POST)"}
        </p>
      </div>

      <div className="profile-form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            {field("name", "Full name", "text", "Your full name")}
            {field("age",  "Age",       "number", "e.g. 22")}
          </div>

          <div className="form-row">
            {sel("gender",    "Gender",    ["Male", "Female", "Other"])}
            {sel("lifestyle", "Lifestyle", ["Student", "Working", "Other"])}
          </div>

          <div className="form-row">
            {sel("location", "City", ["Kathmandu", "Pokhara", "Lalitpur", "Bhaktapur"])}
            {field("area", "Area / Neighbourhood", "text", "e.g. Baneshwor")}
          </div>

          {field("budget", "Monthly budget (Rs)", "number", "e.g. 5000")}

          <div className="form-row">
            {sel("habits",  "Sleep habits", ["Early riser", "Night owl", "Flexible"])}
            {sel("smoking", "Smoking",      ["No", "Yes"])}
          </div>

          {sel("pets", "Pets", ["No", "Yes"])}

          <div className="form-group">
            <label>Bio</label>
            <textarea
              className="form-control"
              name="bio"
              placeholder="Write a short intro about yourself..."
              value={profile.bio}
              onChange={handleChange}
            />
          </div>

          <div style={{ display: "flex", gap: "1rem" }}>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? "Saving…" : savedId ? "Update Profile" : "Save Profile"}
            </button>
            <button type="button" className="btn btn-secondary"
              onClick={() => setProfile({ ...EMPTY, name: currentUser?.name || "" })}>
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { loginUser } from "../api/roommateApi";

export default function Login() {
  const [form, setForm]     = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { login, showToast } = useApp();
  const navigate = useNavigate();

  const validate = () => {
    const e = {};
    if (!form.email)    e.email    = "Email is required";
    if (!form.password) e.password = "Password is required";
    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  // ── AXIOS: POST login credentials ────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }

    try {
      setLoading(true);
      const user = await loginUser(form.email, form.password);  // POST /posts
      login({ name: user.name, email: user.email, id: user.id });
      showToast("Welcome back! Login successful ✅");
      navigate("/find");
    } catch (err) {
      showToast("Login failed. Please try again.", "error");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h2>Welcome back</h2>
        <p className="auth-sub">Log in to manage your roommate profile</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email address</label>
            <input
              className="form-control"
              type="email"
              name="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              style={errors.email ? { borderColor: "var(--accent)" } : {}}
            />
            {errors.email && <span style={{ color: "var(--accent)", fontSize: "0.8rem" }}>{errors.email}</span>}
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              className="form-control"
              type="password"
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              style={errors.password ? { borderColor: "var(--accent)" } : {}}
            />
            {errors.password && <span style={{ color: "var(--accent)", fontSize: "0.8rem" }}>{errors.password}</span>}
          </div>

          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? "Logging in…" : "Login"}
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account? <Link to="/register">Sign up</Link>
        </p>
      </div>
    </div>
  );
}

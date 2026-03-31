import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { registerUser } from "../api/roommateApi";

export default function Register() {
  const [form, setForm]     = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { login, showToast } = useApp();
  const navigate = useNavigate();

  const validate = () => {
    const e = {};
    if (!form.name)    e.name    = "Name is required";
    if (!form.email)   e.email   = "Email is required";
    if (!form.password || form.password.length < 6) e.password = "Password must be at least 6 characters";
    if (form.password !== form.confirm) e.confirm = "Passwords do not match";
    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  // ── AXIOS: POST register new user ─────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }

    try {
      setLoading(true);
      const user = await registerUser(form.name, form.email, form.password);  // POST /posts
      login({ name: user.name, email: user.email, id: user.id });
      showToast("Account created! Welcome 🎉");
      navigate("/profile");
    } catch (err) {
      showToast("Registration failed. Please try again.", "error");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const field = (name, label, type = "text", placeholder = "") => (
    <div className="form-group">
      <label>{label}</label>
      <input
        className="form-control"
        type={type}
        name={name}
        placeholder={placeholder}
        value={form[name]}
        onChange={handleChange}
        style={errors[name] ? { borderColor: "var(--accent)" } : {}}
      />
      {errors[name] && <span style={{ color: "var(--accent)", fontSize: "0.8rem" }}>{errors[name]}</span>}
    </div>
  );

  return (
    <div className="auth-page">
      <div className="auth-box">
        <h2>Create account</h2>
        <p className="auth-sub">Start finding your perfect roommate today</p>

        <form onSubmit={handleSubmit}>
          {field("name",     "Full name",        "text",     "Bibika Basnet")}
          {field("email",    "Email address",    "email",    "you@example.com")}
          {field("password", "Password",         "password", "Min. 6 characters")}
          {field("confirm",  "Confirm password", "password", "Re-enter password")}

          <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
            {loading ? "Creating account…" : "Create Account"}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

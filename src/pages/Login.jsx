import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "../components/common/Button";
import { EyeIcon, EyeOffIcon, LockIcon } from "../components/common/Icons";
import Input from "../components/common/Input";
import Modal from "../components/common/Modal";
import { useAuth } from "../context/AuthContext";
import { useSeo } from "../hooks/useSeo";
import { isValidEmail } from "../utils/validators";
import "./Auth.css";

export default function Login() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { login } = useAuth();

  const [form, setForm] = useState({ email: "", password: "", remember: true });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);

  useSeo({
    title: "Sign In",
    description: "Sign in to your ShopZone account to view orders, saved addresses, and profile settings.",
    canonicalPath: "/login",
  });

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;

    if (!isValidEmail(form.email)) {
      setError("Enter a valid email address.");
      return;
    }
    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      await login({
        email: form.email.trim(),
        password: form.password,
        remember: form.remember,
      });
      const target = state?.from || (state?.fromProfile ? "/profile" : "/");
      navigate(target, { replace: Boolean(state?.from || state?.fromProfile) });
    } catch (err) {
      setError(err?.message || "Unable to sign in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="page-shell">
      <div className="sz-auth">
        <div className="sz-auth__banner">
          <Link to="/" className="sz-auth__brand">
            ShopZone
          </Link>
          <h2>Welcome back</h2>
          <p>
            Access your saved delivery addresses, review placed orders, and manage your shopping profile.
          </p>
          <div className="sz-auth__notice">
            <LockIcon size={16} />
            <span>
              Frontend session mode: passwords are never saved to LocalStorage. Full server-side security activates with backend API integration.
            </span>
          </div>
        </div>

        <div className="sz-auth__card">
          <h1>Sign in</h1>
          <p className="sz-auth__sub">Enter your email and password to continue.</p>

          {error && (
            <div className="sz-alert-error" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="sz-auth__form" noValidate aria-busy={submitting}>
            <Input
              label="Email Address"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              value={form.email}
              onChange={(e) => {
                setForm({ ...form, email: e.target.value });
                setError("");
              }}
            />

            <Input
              label="Password"
              type={showPassword ? "text" : "password"}
              name="password"
              autoComplete="current-password"
              placeholder="Minimum 8 characters"
              required
              value={form.password}
              onChange={(e) => {
                setForm({ ...form, password: e.target.value });
                setError("");
              }}
              rightElement={
                <button
                  type="button"
                  className="sz-pass-toggle"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((v) => !v)}
                >
                  {showPassword ? <EyeOffIcon size={17} /> : <EyeIcon size={17} />}
                </button>
              }
            />

            <div className="sz-auth__options">
              <label className="sz-checkbox-row">
                <input
                  type="checkbox"
                  checked={form.remember}
                  onChange={(e) => setForm({ ...form, remember: e.target.checked })}
                />
                <span>Remember session on this device</span>
              </label>

              <button
                type="button"
                className="sz-link-btn"
                onClick={() => setForgotOpen(true)}
              >
                Forgot password?
              </button>
            </div>

            <Button type="submit" variant="primary" size="lg" loading={submitting}>
              {submitting ? "Signing in..." : "Sign in"}
            </Button>
          </form>

          <p className="sz-auth__footer">
            New to ShopZone?{" "}
            <Link to="/signup" state={state}>
              Create an account
            </Link>
          </p>
        </div>
      </div>

      {forgotOpen && (
        <Modal title="Password Recovery" onClose={() => setForgotOpen(false)} size="sm">
          <p className="sz-confirm__text">
            Password reset emails and token verification require a connected Node.js/Express authentication backend. Until configured, you can sign in using any valid email format and an 8+ character password to preview session features.
          </p>
          <div className="sz-confirm__actions">
            <Button variant="primary" onClick={() => setForgotOpen(false)}>
              Got it
            </Button>
          </div>
        </Modal>
      )}
    </main>
  );
}

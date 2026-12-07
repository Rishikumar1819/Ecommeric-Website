import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Button from "../components/common/Button";
import { EyeIcon, EyeOffIcon, LockIcon } from "../components/common/Icons";
import Input from "../components/common/Input";
import { useAuth } from "../context/AuthContext";
import { useSeo } from "../hooks/useSeo";
import { isValidEmail, isValidName } from "../utils/validators";
import "./Auth.css";

export default function Signup() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { signup } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useSeo({
    title: "Create Account",
    description: "Create a ShopZone account to manage delivery addresses, wishlist, and order history.",
    canonicalPath: "/signup",
  });

  function updateField(name, value) {
    setForm((prev) => ({ ...prev, [name]: value }));
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;

    if (!isValidName(form.name)) {
      setError("Enter a valid full name using letters.");
      return;
    }
    if (!isValidEmail(form.email)) {
      setError("Enter a valid email address.");
      return;
    }
    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      await signup({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      });
      const target = state?.from || (state?.fromProfile ? "/profile" : "/");
      navigate(target, { replace: Boolean(state?.from || state?.fromProfile) });
    } catch (err) {
      setError(err?.message || "Unable to create account. Please try again.");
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
          <h2>Create your account</h2>
          <p>
            Keep your delivery addresses handy, track your placed orders, and sync your shopping experience.
          </p>
          <div className="sz-auth__notice">
            <LockIcon size={16} />
            <span>
              Frontend session mode: plaintext passwords are never stored in LocalStorage.
            </span>
          </div>
        </div>

        <div className="sz-auth__card">
          <h1>Create account</h1>
          <p className="sz-auth__sub">Fill in your details below to get started.</p>

          {error && (
            <div className="sz-alert-error" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="sz-auth__form" noValidate aria-busy={submitting}>
            <Input
              label="Full Name"
              name="name"
              autoComplete="name"
              placeholder="e.g. Aarav Sharma"
              required
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
            />

            <Input
              label="Email Address"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
            />

            <Input
              label="Password"
              type={showPassword ? "text" : "password"}
              name="password"
              autoComplete="new-password"
              placeholder="At least 8 characters"
              required
              value={form.password}
              onChange={(e) => updateField("password", e.target.value)}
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

            <Input
              label="Confirm Password"
              type={showPassword ? "text" : "password"}
              name="confirmPassword"
              autoComplete="new-password"
              placeholder="Re-enter password"
              required
              value={form.confirmPassword}
              onChange={(e) => updateField("confirmPassword", e.target.value)}
            />

            <Button type="submit" variant="primary" size="lg" loading={submitting}>
              {submitting ? "Creating account..." : "Create Account"}
            </Button>
          </form>

          <p className="sz-auth__footer">
            Already have an account?{" "}
            <Link to="/login" state={state}>
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

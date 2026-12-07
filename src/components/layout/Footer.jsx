import { useState } from "react";
import { Link } from "react-router-dom";
import { APP_CONFIG } from "../../constants/config";
import { FOOTER_SECTIONS } from "../../constants/navigation";
import { useToast } from "../../context/ToastContext";
import { isValidEmail } from "../../utils/validators";
import { readJsonStorage, writeJsonStorage } from "../../utils/storage";
import Button from "../common/Button";
import { MailIcon } from "../common/Icons";
import "./Footer.css";

export default function Footer() {
  const { showToast } = useToast();
  const [email, setEmail] = useState("");
  const [subscribedEmail, setSubscribedEmail] = useState(() =>
    readJsonStorage(APP_CONFIG.storageKeys.newsletter, "")
  );
  const [error, setError] = useState("");

  function handleSubscribe(event) {
    event.preventDefault();
    if (!isValidEmail(email)) {
      setError("Enter a valid email address.");
      return;
    }
    const clean = email.trim();
    writeJsonStorage(APP_CONFIG.storageKeys.newsletter, clean);
    setSubscribedEmail(clean);
    setEmail("");
    setError("");
    showToast("Newsletter preference saved locally", "success");
  }

  return (
    <footer className="sz-footer">
      <div className="container sz-footer__top">
        <div className="sz-footer__brand">
          <Link to="/" className="sz-logo">
            <span className="sz-logo__mark" aria-hidden="true">S</span>
            <span className="sz-logo__text">
              Shop<span>Zone</span>
            </span>
          </Link>
          <p className="sz-footer__desc">{APP_CONFIG.tagline}</p>

          <form className="sz-footer__newsletter" onSubmit={handleSubscribe} noValidate>
            <label htmlFor="footer-newsletter" className="sz-footer__news-label">
              Stay updated on new arrivals &amp; catalog drops
            </label>
            <div className="sz-footer__news-row">
              <input
                id="footer-newsletter"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
              />
              <Button type="submit" variant="primary" size="sm">
                <MailIcon size={15} /> Subscribe
              </Button>
            </div>
            {error && <p className="sz-footer__news-err" role="alert">{error}</p>}
            {subscribedEmail && !error && (
              <p className="sz-footer__news-ok">
                Saved {subscribedEmail} in your local preferences.
              </p>
            )}
          </form>
        </div>

        <div className="sz-footer__cols">
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title} className="sz-footer__col">
              <h3>{section.title}</h3>
              <ul>
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="sz-footer__bottom">
        <div className="container sz-footer__bottom-inner">
          <p>&copy; {new Date().getFullYear()} {APP_CONFIG.brandName}. Frontend storefront preview.</p>
          <div className="sz-footer__meta">
            <span>Cash on Delivery enabled</span>
            <Link to="/contact">Support &amp; Inquiries</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

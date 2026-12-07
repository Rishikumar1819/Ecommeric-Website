import { useState } from "react";
import Breadcrumb from "../components/common/Breadcrumb";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import { MailIcon, MapPinIcon } from "../components/common/Icons";
import { APP_CONFIG } from "../constants/config";
import { useToast } from "../context/ToastContext";
import { useSeo } from "../hooks/useSeo";
import { isValidEmail } from "../utils/validators";
import "./StaticPages.css";

export default function Contact() {
  const { showToast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", topic: "Order Inquiry", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useSeo({
    title: "Contact Us",
    description: "Reach ShopZone customer support for product, order, or general questions.",
    canonicalPath: "/contact",
  });

  function handleSubmit(event) {
    event.preventDefault();
    if (!form.name.trim() || !isValidEmail(form.email) || form.message.trim().length < 10) {
      setError("Please provide your name, a valid email, and a message of at least 10 characters.");
      return;
    }
    setError("");
    setSubmitted(true);
    showToast("Message validated locally. Connect backend email endpoint to send live tickets.", "info", 3800);
  }

  return (
    <main className="page-shell page-shell--narrow">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Contact Us" }]} />
      <div className="sz-contact-layout">
        <section className="sz-static-card">
          <h1>Contact ShopZone</h1>
          <p className="sz-static-lead">
            Have questions about an order, product specifications, or account access? Reach out using the form or support details.
          </p>
          <div className="sz-contact-info">
            <div>
              <MailIcon size={18} />
              <div>
                <strong>Support Email</strong>
                <span>{APP_CONFIG.supportEmail}</span>
              </div>
            </div>
            <div>
              <MapPinIcon size={18} />
              <div>
                <strong>Support Hours</strong>
                <span>{APP_CONFIG.supportHours}</span>
              </div>
            </div>
          </div>
          <p className="sz-policy-note">
            Note: In frontend-only mode without a connected backend mail service, inquiries are validated in the browser and not transmitted externally.
          </p>
        </section>

        <section className="sz-static-card">
          <h2>Send a message</h2>
          {submitted ? (
            <div className="sz-contact-done" role="status">
              <h3>Inquiry Prepared</h3>
              <p>
                Thank you, {form.name}. Your inquiry regarding <strong>{form.topic}</strong> has been recorded locally for preview.
              </p>
              <Button variant="secondary" onClick={() => { setSubmitted(false); setForm({ name: "", email: "", topic: "Order Inquiry", message: "" }); }}>
                Send another inquiry
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="sz-contact-form" noValidate>
              {error && <p className="sz-alert-error" role="alert">{error}</p>}
              <Input
                label="Full Name"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <Input
                label="Email Address"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              <div className="sz-field">
                <label htmlFor="contact-topic" className="sz-field__label">Topic</label>
                <select
                  id="contact-topic"
                  className="sz-select"
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                >
                  <option>Order Inquiry</option>
                  <option>Product Question</option>
                  <option>Shipping &amp; Delivery</option>
                  <option>Account Support</option>
                </select>
              </div>
              <div className="sz-field">
                <label htmlFor="contact-msg" className="sz-field__label">Message *</label>
                <textarea
                  id="contact-msg"
                  className="sz-textarea"
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>
              <Button type="submit" variant="primary">Submit Inquiry</Button>
            </form>
          )}
        </section>
      </div>
    </main>
  );
}

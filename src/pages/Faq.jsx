import Breadcrumb from "../components/common/Breadcrumb";
import Button from "../components/common/Button";
import { STORE_FAQS } from "../constants/policies";
import { useSeo } from "../hooks/useSeo";
import "./StaticPages.css";

export default function Faq() {
  useSeo({
    title: "Frequently Asked Questions",
    description: "Answers to common questions about ordering, checkout, cart persistence, and shipping on ShopZone.",
    canonicalPath: "/faq",
  });

  return (
    <main className="page-shell page-shell--narrow">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "FAQs" }]} />
      <article className="sz-static-card">
        <header className="sz-static-hero">
          <span className="sz-static-eyebrow">Support</span>
          <h1>Frequently Asked Questions</h1>
          <p>Clear answers about how ShopZone works today.</p>
        </header>

        <div className="sz-faq-list">
          {STORE_FAQS.map((faq) => (
            <details key={faq.question} className="sz-faq-item">
              <summary>
                <span className="sz-faq-cat">{faq.category}</span>
                <strong>{faq.question}</strong>
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>

        <div className="sz-static-cta">
          <Button to="/help" variant="secondary">Visit Help Center</Button>
          <Button to="/contact" variant="primary">Contact Us</Button>
        </div>
      </article>
    </main>
  );
}

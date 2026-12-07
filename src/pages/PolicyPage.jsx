import Breadcrumb from "../components/common/Breadcrumb";
import { AlertIcon } from "../components/common/Icons";
import { POLICY_APPROVAL_NOTICE } from "../constants/policies";
import { useSeo } from "../hooks/useSeo";
import "./StaticPages.css";

const POLICY_CONTENT = {
  privacy: {
    title: "Privacy Policy",
    description: "Draft Privacy Policy for the ShopZone storefront.",
    canonical: "/privacy-policy",
    sections: [
      {
        heading: "1. Local Data Storage",
        body: "In the current frontend-only configuration, ShopZone stores your cart, wishlist, recently viewed products, saved delivery addresses, and order history locally in your browser via LocalStorage.",
      },
      {
        heading: "2. Credentials & Security",
        body: "ShopZone never stores plaintext passwords in LocalStorage. Full server-side authentication, encrypted token handling, and database persistence require connecting the backend Node.js/Express API.",
      },
      {
        heading: "3. Business Approval Required",
        body: "Final data retention, cookie disclosures, third-party analytics clauses, and regional privacy compliance terms must be reviewed and approved by legal counsel prior to public launch.",
      },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    description: "Draft Terms and Conditions for ShopZone.",
    canonical: "/terms",
    sections: [
      {
        heading: "1. Storefront Usage",
        body: "This storefront displays product listings, prices in INR, and order placement via Cash on Delivery where configured.",
      },
      {
        heading: "2. Pricing & Availability",
        body: "Displayed product information reflects the active catalog configuration. Real-time inventory reservation and payment settlement require backend integration.",
      },
      {
        heading: "3. Business Approval Required",
        body: "Governing law, liability limitations, dispute resolution, and merchant terms require official business approval before commercial use.",
      },
    ],
  },
  shipping: {
    title: "Shipping Policy",
    description: "Draft Shipping Policy for ShopZone.",
    canonical: "/shipping-policy",
    sections: [
      {
        heading: "1. Shipping Charges",
        body: "Standard shipping is currently configured as Free in the shopping cart and checkout summary.",
      },
      {
        heading: "2. Delivery Estimates",
        body: "Exact dispatch times, courier SLAs, and PIN-code serviceability checks will be shown dynamically once integrated with a fulfillment backend.",
      },
      {
        heading: "3. Business Approval Required",
        body: "Official shipping zones, express delivery fees, and carrier cutoff times require operational and business approval.",
      },
    ],
  },
  returns: {
    title: "Return & Refund Policy",
    description: "Draft Return and Refund Policy for ShopZone.",
    canonical: "/return-policy",
    sections: [
      {
        heading: "1. Return Eligibility",
        body: "Return windows, unopened packaging rules, and category exclusions must be formally defined by the store operations team.",
      },
      {
        heading: "2. Refunds",
        body: "For Cash on Delivery orders, refund processing methods (bank transfer or store credit) require backend order verification.",
      },
      {
        heading: "3. Business Approval Required",
        body: "This policy outline is a structural placeholder and requires official business and legal approval before taking effect.",
      },
    ],
  },
};

export default function PolicyPage({ type = "privacy" }) {
  const doc = POLICY_CONTENT[type] || POLICY_CONTENT.privacy;

  useSeo({
    title: doc.title,
    description: doc.description,
    canonicalPath: doc.canonical,
  });

  return (
    <main className="page-shell page-shell--narrow">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: doc.title }]} />
      <article className="sz-static-card">
        <div className="sz-policy-banner" role="note">
          <AlertIcon size={18} />
          <span>{POLICY_APPROVAL_NOTICE}</span>
        </div>

        <header className="sz-static-hero">
          <h1>{doc.title}</h1>
          <p>{doc.description}</p>
        </header>

        <div className="sz-policy-sections">
          {doc.sections.map((section) => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              <p>{section.body}</p>
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}

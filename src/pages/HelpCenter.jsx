import { Link } from "react-router-dom";
import Breadcrumb from "../components/common/Breadcrumb";
import { PackageIcon, RefreshIcon, ShieldIcon, TruckIcon } from "../components/common/Icons";
import { useSeo } from "../hooks/useSeo";
import "./StaticPages.css";

const TOPICS = [
  { title: "My Orders", desc: "Review placed orders, items purchased, and delivery addresses.", to: "/orders", icon: PackageIcon },
  { title: "Shipping Policy", desc: "Review draft shipping coverage and Cash on Delivery guidelines.", to: "/shipping-policy", icon: TruckIcon },
  { title: "Returns & Refunds", desc: "Review draft return and refund terms pending business sign-off.", to: "/return-policy", icon: RefreshIcon },
  { title: "FAQs & Contact", desc: "Find answers to common storefront questions or contact support.", to: "/faq", icon: ShieldIcon },
];

export default function HelpCenter() {
  useSeo({
    title: "Help Center",
    description: "Find help with orders, shipping, returns, and account settings on ShopZone.",
    canonicalPath: "/help",
  });

  return (
    <main className="page-shell page-shell--narrow">
      <Breadcrumb items={[{ label: "Home", to: "/" }, { label: "Help Center" }]} />
      <article className="sz-static-card">
        <header className="sz-static-hero">
          <span className="sz-static-eyebrow">Help Center</span>
          <h1>How can we help you?</h1>
          <p>Browse quick links to order tracking, FAQs, and store policies.</p>
        </header>

        <div className="sz-help-grid">
          {TOPICS.map(({ title, desc, to, icon: Icon }) => (
            <Link key={title} to={to} className="sz-help-card">
              <Icon size={22} />
              <h2>{title}</h2>
              <p>{desc}</p>
            </Link>
          ))}
        </div>
      </article>
    </main>
  );
}

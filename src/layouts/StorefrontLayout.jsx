import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import ScrollToTop from "../components/common/ScrollToTop";
import StorefrontBoundary from "../components/common/StorefrontBoundary";
import Toast from "../components/common/Toast";
import Footer from "../components/layout/Footer";
import Navbar from "../components/layout/Navbar";

export default function StorefrontLayout({ children }) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <div id="main-content" className="sz-main-wrap">
        <StorefrontBoundary key={pathname}>{children}</StorefrontBoundary>
      </div>
      <Footer />
      <ScrollToTop />
      <Toast />
    </>
  );
}

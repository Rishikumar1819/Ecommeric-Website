export const POLICY_APPROVAL_NOTICE =
  "Draft storefront policy template — requires official legal and business sign-off before live commercial launch.";

export const STORE_FAQS = [
  {
    category: "Orders & Checkout",
    question: "How do I place an order on ShopZone?",
    answer:
      "Browse the catalog, add items to your cart, and proceed to checkout. Enter your delivery details, select an available payment method (currently Cash on Delivery), review your order summary, and confirm.",
  },
  {
    category: "Orders & Checkout",
    question: "Why are online card and UPI payments currently disabled?",
    answer:
      "Online payment processing requires a live backend and certified payment gateway integration. Until connected, ShopZone only enables Cash on Delivery so no unverified online payments are simulated.",
  },
  {
    category: "Cart & Wishlist",
    question: "Are my cart and wishlist saved if I refresh the browser?",
    answer:
      "Yes. Your shopping cart, wishlist items, recently viewed products, and placed orders are preserved in your browser's LocalStorage.",
  },
  {
    category: "Account",
    question: "How does authentication work right now?",
    answer:
      "The current sign-in and sign-up screens provide frontend session handling for previewing account features without storing plaintext passwords. Full account verification and token security will be backed by the Node.js/Express API.",
  },
  {
    category: "Shipping & Returns",
    question: "Where can I check shipping and return terms?",
    answer:
      "You can review our draft Shipping Policy and Return & Refund Policy pages linked in the footer. Final timelines and eligibility rules are pending business approval.",
  },
];

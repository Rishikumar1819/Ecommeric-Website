export const ROUTES = {
  HOME: "/",
  PRODUCTS: "/products",
  PRODUCT_DETAILS: "/product/:id",
  CART: "/cart",
  CHECKOUT: "/checkout",
  WISHLIST: "/wishlist",
  ORDERS: "/orders",
  PROFILE: "/profile",
  LOGIN: "/login",
  SIGNUP: "/signup",
  ADMIN: "/admin",
  ABOUT: "/about",
  CONTACT: "/contact",
  FAQ: "/faq",
  HELP: "/help",
  PRIVACY: "/privacy-policy",
  TERMS: "/terms",
  SHIPPING: "/shipping-policy",
  RETURNS: "/return-policy",
};

export const PRIMARY_CATEGORIES = [
  "Electronics",
  "Mobiles",
  "Fashion",
  "Accessories",
  "Home",
  "Beauty",
  "Fitness",
  "Sports",
  "Travel",
];

export const FOOTER_SECTIONS = [
  {
    title: "Shop",
    links: [
      { label: "All Products", to: "/products" },
      { label: "Electronics", to: "/products?category=Electronics" },
      { label: "Mobiles", to: "/products?category=Mobiles" },
      { label: "Fashion", to: "/products?category=Fashion" },
      { label: "Accessories", to: "/products?category=Accessories" },
    ],
  },
  {
    title: "Customer Care",
    links: [
      { label: "Help Center", to: "/help" },
      { label: "FAQs", to: "/faq" },
      { label: "Contact Us", to: "/contact" },
      { label: "Shipping Policy", to: "/shipping-policy" },
      { label: "Return & Refund Policy", to: "/return-policy" },
    ],
  },
  {
    title: "Account & Company",
    links: [
      { label: "My Account", to: "/profile" },
      { label: "My Orders", to: "/orders" },
      { label: "Wishlist", to: "/wishlist" },
      { label: "About ShopZone", to: "/about" },
      { label: "Admin Console (Preview)", to: "/admin" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", to: "/privacy-policy" },
      { label: "Terms & Conditions", to: "/terms" },
    ],
  },
];

import moto from "../assets/moto.jpg";
import headphones from "../assets/headphone.jpg";
import watch from "../assets/watch.jpg";
import football from "../assets/football.jpg";

// Existing ShopZone product catalog preserved with factual descriptions & curation tags.
// Note: Ratings, reviews, inventory counts, and discount pricing are intentionally omitted
// unless provided by a connected backend API.
export const products = [
  {
    id: 1,
    name: "Moto Power",
    brand: "Motorola",
    price: 25000,
    category: "Electronics",
    image: moto,
    description:
      "A Motorola smartphone with a touchscreen display and rear camera array. Product imagery shows both front and rear hardware finishes.",
    specifications: { Brand: "Motorola", "Product Type": "Smartphone" },
    isFeatured: true,
    isBestSeller: true,
  },
  {
    id: 2,
    name: "Apple Headphones",
    brand: "Apple",
    price: 30000,
    category: "Electronics",
    image: headphones,
    description:
      "Over-ear wireless headphones with cushioned ear cups and a breathable mesh headband designed for extended listening comfort.",
    specifications: { Brand: "Apple", Fit: "Over-ear" },
    isFeatured: true,
    isTrending: true,
    isBestSeller: true,
  },
  {
    id: 3,
    name: "Smart Watch",
    price: 20000,
    category: "Electronics",
    image: watch,
    description:
      "Modern wearable smartwatch with an everyday strap and digital display for notifications and daily activity tracking.",
    specifications: { "Product Type": "Smart Watch", Display: "Digital" },
    isFeatured: true,
    isNewArrival: true,
  },
  {
    id: 4,
    name: "Running Shoes",
    price: 2500,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    description:
      "Lightweight athletic running shoes built with a cushioned midsole and breathable upper for daily runs and training.",
    specifications: { Category: "Footwear", Style: "Running" },
    isFeatured: true,
    isTrending: true,
  },
  {
    id: 5,
    name: "Men's T-Shirt",
    price: 999,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
    description:
      "Classic crew-neck men's t-shirt tailored for everyday casual wear.",
    specifications: { Fit: "Regular", Neckline: "Crew Neck" },
    isBestSeller: true,
  },
  {
    id: 6,
    name: "Laptop",
    price: 55000,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
    description:
      "Slim portable notebook computer suitable for work, study, and everyday productivity.",
    specifications: { "Product Type": "Notebook Laptop" },
    isTrending: true,
  },
  {
    id: 7,
    name: "Camera",
    price: 45000,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500",
    description:
      "Interchangeable-lens digital camera for crisp photography and creative shooting.",
    specifications: { "Product Type": "Digital Camera" },
    isNewArrival: true,
  },
  {
    id: 8,
    name: "Backpack",
    price: 1800,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
    description:
      "Durable everyday backpack with spacious main storage for commute, campus, and short trips.",
    specifications: { "Product Type": "Carry Backpack" },
    isBestSeller: true,
  },
  {
    id: 9,
    name: "Sunglasses",
    price: 1500,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500",
    description:
      "Classic eyewear frames designed for bright outdoor conditions and everyday styling.",
    specifications: { "Product Type": "Sunglasses" },
    isNewArrival: true,
  },
  {
    id: 10,
    name: "Perfume",
    price: 2200,
    category: "Beauty",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500",
    description:
      "Signature eau de parfum bottled in a minimalist glass flacon for daily and evening wear.",
    specifications: { "Product Type": "Fragrance" },
    isTrending: true,
  },
  {
    id: 11,
    name: "Gaming Headset",
    price: 3500,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1599669454699-248893623440?w=500",
    description:
      "Closed-back gaming headset with padded ear cushions and boom microphone for clear voice chat.",
    specifications: { Fit: "Over-ear", Microphone: "Integrated Boom" },
  },
  {
    id: 12,
    name: "Travel Bottle",
    price: 800,
    category: "Home",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500",
    description:
      "Reusable insulated travel bottle built for daily hydration at the desk, gym, or outdoors.",
    specifications: { "Product Type": "Travel Bottle" },
  },
  {
    id: 13,
    name: "iPhone 17 Pro",
    brand: "Apple",
    price: 134900,
    category: "Mobiles",
    image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500",
    description:
      "Flagship Apple smartphone featuring a pro camera system and high-resolution edge-to-edge display.",
    specifications: { Brand: "Apple", "Product Type": "Smartphone" },
    isTrending: true,
    isNewArrival: true,
  },
  {
    id: 14,
    name: "Samsung Galaxy Phone",
    brand: "Samsung",
    price: 79999,
    category: "Mobiles",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
    description:
      "Samsung Galaxy smartphone with a sleek glass-and-metal profile for everyday multitasking.",
    specifications: { Brand: "Samsung", "Product Type": "Smartphone" },
    isBestSeller: true,
  },
  {
    id: 15,
    name: "Bluetooth Speaker",
    price: 2999,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500",
    description:
      "Compact wireless Bluetooth speaker designed for portable room-filling audio.",
    specifications: { Connectivity: "Bluetooth", "Product Type": "Portable Speaker" },
  },
  {
    id: 16,
    name: "Mechanical Keyboard",
    price: 4500,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500",
    description:
      "Tactile mechanical keyboard crafted for responsive typing and desk setups.",
    specifications: { "Switch Type": "Mechanical", Layout: "Compact / Desktop" },
    isNewArrival: true,
  },
  {
    id: 17,
    name: "Gaming Mouse",
    price: 1800,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500",
    description:
      "Ergonomic precision mouse built for responsive tracking across work and gaming.",
    specifications: { "Product Type": "Wired / Precision Mouse" },
  },
  {
    id: 18,
    name: "Men's Watch",
    price: 5500,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    description:
      "Clean minimalist analog wristwatch tailored for formal and everyday outfits.",
    specifications: { "Product Type": "Wristwatch", Display: "Analog" },
    isTrending: true,
  },
  {
    id: 19,
    name: "Women's Handbag",
    price: 3500,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500",
    description:
      "Structured everyday handbag with top handles and clean silhouette.",
    specifications: { "Product Type": "Handbag" },
    isNewArrival: true,
  },
  {
    id: 20,
    name: "Women's Shoes",
    price: 2800,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500",
    description:
      "Classic women's footwear designed for polished occasions and daily comfort.",
    specifications: { Category: "Footwear" },
  },
  {
    id: 21,
    name: "Denim Jacket",
    price: 3200,
    category: "Fashion",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
    description:
      "Versatile outerwear jacket with button-front closure and structured collar.",
    specifications: { Category: "Outerwear" },
    isBestSeller: true,
  },
  {
    id: 22,
    name: "Travel Suitcase",
    price: 6500,
    category: "Travel",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
    description:
      "Structured travel carry-on built to organize essentials for weekend and business trips.",
    specifications: { "Product Type": "Travel Luggage" },
  },
  {
    id: 24,
    name: "Tablet",
    price: 25000,
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500",
    description:
      "Lightweight touchscreen tablet ideal for reading, streaming, sketching, and mobile work.",
    specifications: { "Product Type": "Touchscreen Tablet" },
  },
  {
    id: 25,
    name: "Sofa",
    price: 35000,
    category: "Home",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500",
    description:
      "Modern upholstered living-room sofa with clean tailored cushions.",
    specifications: { Category: "Living Room Furniture" },
  },
  {
    id: 26,
    name: "Coffee Maker",
    price: 4500,
    category: "Home",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500",
    description:
      "Countertop coffee brewer designed for rich morning pours at home.",
    specifications: { Category: "Kitchen Appliances" },
  },
  {
    id: 28,
    name: "Perfume Gift Set",
    price: 3999,
    category: "Beauty",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=500",
    description:
      "Curated fragrance gift presentation suitable for gifting and special occasions.",
    specifications: { Category: "Fragrance Gift Set" },
  },
  {
    id: 29,
    name: "Skin Care Set",
    price: 2200,
    category: "Beauty",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500",
    description:
      "Daily skincare essentials kit packaged for clean morning and evening routines.",
    specifications: { Category: "Skincare" },
  },
  {
    id: 30,
    name: "Yoga Mat",
    price: 1200,
    category: "Fitness",
    image: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=500",
    description:
      "Non-slip cushioned exercise mat for yoga, stretching, and home workouts.",
    specifications: { Category: "Training & Yoga" },
  },
  {
    id: 31,
    name: "Football",
    price: 999,
    category: "Sports",
    image: football,
    description:
      "Classic stitched match-style football for outdoor turf and practice sessions.",
    specifications: { Category: "Team Sports" },
  },
  {
    id: 40,
    name: "Modern Table Lamp",
    price: 1800,
    category: "Home & Living",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80",
    description:
      "Minimalist desk and bedside lamp casting warm focused illumination.",
    specifications: { Category: "Lighting" },
  },
];

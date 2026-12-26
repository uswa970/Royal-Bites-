import { useEffect, useMemo, useState } from "react";
import {
  Menu, X, ShoppingBag, Clock, MapPin, Phone, ArrowRight,
  ChefHat, Utensils, Heart, Plus, Minus, Trash2, Search,
  ShieldCheck, CheckCircle2, Flame, Sparkles, Truck, Star
} from "lucide-react";

const menuItems = [
  { id: 1, name: "Royal Beef Burger", category: "Burgers", price: 650, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900", description: "Juicy beef patty, melted cheese and fresh vegetables.", tag: "Bestseller" },
  { id: 2, name: "Loaded Cheese Pizza", category: "Pizza", price: 1200, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900", description: "Oven-baked pizza loaded with cheese and toppings.", tag: "Popular" },
  { id: 3, name: "Creamy Alfredo Pasta", category: "Pasta", price: 850, image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900", description: "Creamy sauce, herbs and perfectly cooked pasta.", tag: "Chef's Pick" },
  { id: 4, name: "Crispy French Fries", category: "Sides", price: 350, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=900", description: "Golden, crispy fries with special seasoning.", tag: "Crispy" },
  { id: 5, name: "Chicken Sandwich", category: "Sandwiches", price: 550, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMB9-mBtGc2iDedwLrqHwl6soPhIIsXIYVBVZpEcwxJA&s=10", description: "Toasted sandwich with tender chicken and fresh salad.", tag: "Fresh" },
  { id: 6, name: "Crispy Chicken", category: "Chicken", price: 780, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMJ23J3MWOJGx4_iCSFi6SyDfhNDjYSdizWGHMErkbjA&s=10", description: "Crunchy golden chicken with flavorful coating.", tag: "Crunchy" },
  { id: 7, name: "Fresh Club Sandwich", category: "Sandwiches", price: 600, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFHSIC3j8uhYlRC0HYnM62RJQ_GCjxgpuiAHF8GpyZGg&s=10", description: "A delicious layered sandwich for any time of day.", tag: "Classic" },
  { id: 8, name: "Chocolate Dessert", category: "Desserts", price: 450, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900", description: "A rich and indulgent sweet treat.", tag: "Sweet" },
  { id: 9, name: "Pepperoni Pizza", category: "Pizza", price: 1350, image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=900", description: "A cheesy classic with delicious toppings.", tag: "Favourite" },
  { id: 10, name: "Chicken Wings", category: "Chicken", price: 720, image: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=900", description: "Tender wings tossed in signature seasoning.", tag: "Hot Pick" },
  { id: 11, name: "Onion Rings", category: "Sides", price: 390, image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=900", description: "Golden crunchy rings, perfect for sharing.", tag: "Side Dish" },
  { id: 12, name: "Chocolate Shake", category: "Drinks", price: 420, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=900", description: "Thick and chilled chocolate shake.", tag: "Chilled" }
];

const comboDeals = [
  { id: 101, name: "Royal Duo Feast", category: "Deals", price: 1499, oldPrice: 1750, image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=900", description: "2 Beef Burgers + Large Fries + 2 Drinks", tag: "Save Rs. 251" },
  { id: 102, name: "Family Pizza Party", category: "Deals", price: 2499, oldPrice: 2950, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900", description: "2 Large Pizzas + 8 Chicken Wings + Shake", tag: "Best Value" },
  { id: 103, name: "Crispy Crunch Box", category: "Deals", price: 1150, oldPrice: 1390, image: "https://images.unsplash.com/photo-1626082927389-6cd097c2b9c4?w=900", description: "Crispy Chicken + Club Sandwich + Fries", tag: "Hot Deal" }
];

const categories = ["All", ...new Set(menuItems.map(item => item.category))];
const money = amount => `Rs. ${Math.round(amount).toLocaleString("en-PK")}`;
const WA_NUMBER = "923285515537";
const DELIVERY_FEE = 150;

function Home() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("royal-bites-cart") || "[]");
    } catch {
      return [];
    }
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [couponInput, setCouponInput] = useState("");
  const [coupon, setCoupon] = useState("");
  const [toast, setToast] = useState("");
  const [customer, setCustomer] = useState({
    name: "", phone: "", address: "", notes: "",
    payment: "Cash on Delivery"
  });

  useEffect(() => {
    localStorage.setItem("royal-bites-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleTilt = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 16;
    const rotateX = ((y / rect.height) - 0.5) * -16;
    card.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-12px) scale(1.03)`;
  };

  const resetTilt = (e) => {
    e.currentTarget.style.transform = "";
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = coupon === "ROYAL10"
    ? Math.round(subtotal * 0.1)
    : coupon === "BITE150"
      ? Math.min(150, subtotal)
      : 0;
  const delivery = cart.length ? (subtotal >= 2000 ? 0 : DELIVERY_FEE) : 0;
  const total = Math.max(0, subtotal - discount + delivery);
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const filteredItems = useMemo(() => menuItems.filter(item =>
    (category === "All" || item.category === category) &&
    `${item.name} ${item.description}`.toLowerCase().includes(search.toLowerCase())
  ), [category, search]);

  const addToCart = item => {
    setCart(prev => {
      const found = prev.find(food => food.id === item.id);
      return found
        ? prev.map(food => food.id === item.id
          ? { ...food, quantity: food.quantity + 1 }
          : food)
        : [...prev, { ...item, quantity: 1 }];
    });
    setToast(`${item.name} added to your cart`);
  };

  const updateQuantity = (id, amount) => {
    setCart(prev => prev.map(item =>
      item.id === id ? { ...item, quantity: item.quantity + amount } : item
    ).filter(item => item.quantity > 0));
  };

  const removeItem = id => {
    setCart(prev => prev.filter(item => item.id !== id));
    setToast("Item removed from cart");
  };

  const applyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (code === "ROYAL10" || code === "BITE150") {
      setCoupon(code);
      setToast(`${code} coupon applied!`);
    } else {
      setCoupon("");
      setToast("Invalid coupon code");
    }
  };

  const sendOrder = event => {
    event.preventDefault();
    if (!cart.length) return;

    const lines = cart.map(item =>
      `• ${item.name} x ${item.quantity} — ${money(item.price * item.quantity)}`
    ).join("\n");

    const message = `Hello Royal Bites! I want to place an order.\n\n${lines}\n\nSubtotal: ${money(subtotal)}\nDiscount: -${money(discount)}\nDelivery: ${delivery === 0 ? "FREE" : money(delivery)}\nTOTAL: ${money(total)}\n\nCustomer: ${customer.name}\nPhone: ${customer.phone}\nAddress: ${customer.address}\nPayment: ${customer.payment}\nNotes: ${customer.notes || "None"}`;

    window.open(
      `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );

    setToast("Order details opened in WhatsApp");
    setCheckoutOpen(false);
  };

  return (
    <div className="royal-home">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Outfit:wght@500;600;700;800;900&display=swap');

        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; scroll-padding-top: 84px; }
        body { margin: 0; font-family: 'DM Sans', sans-serif; }
        button, input, textarea, select { font: inherit; }
        button { cursor: pointer; border: 0; }
        a { text-decoration: none; color: inherit; }

        :root {
          --blue: #139bd2;
          --blue2: #087db7;
          --ink: #12394d;
          --muted: #668293;
          --pale: #eaf8ff;
        }

        @keyframes float3D {
          0%, 100% { transform: translateY(0px) rotateX(0deg) rotateY(0deg); }
          50% { transform: translateY(-14px) rotateX(4deg) rotateY(-4deg); }
        }
        @keyframes pulseGlow3D {
          0%, 100% { box-shadow: 0 14px 30px rgba(19, 155, 210, 0.35); }
          50% { box-shadow: 0 22px 45px rgba(19, 155, 210, 0.55), 0 0 28px rgba(39, 186, 255, 0.45); }
        }
        @keyframes flipIn3D {
          0% { opacity: 0; transform: perspective(1000px) rotateX(-20deg) translateY(30px) scale(0.95); }
          100% { opacity: 1; transform: perspective(1000px) rotateX(0deg) translateY(0) scale(1); }
        }
        @keyframes foodScroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes slideIn {
          from { opacity: 0.4; transform: perspective(1200px) translateX(100%) rotateY(-18deg); }
          to { opacity: 1; transform: perspective(1200px) translateX(0) rotateY(0); }
        }
        @keyframes popIn {
          from { opacity: 0; transform: perspective(1000px) translateY(20px) scale(.96); }
          to { opacity: 1; transform: none; }
        }

        .royal-home {
          background: var(--pale);
          color: var(--ink);
          min-height: 100vh;
          overflow-x: hidden;
          perspective: 1400px;
        }

        .section { padding: 92px 8%; position: relative; }
        .eyebrow {
          display: inline-flex; align-items: center; gap: 8px;
          color: var(--blue2); font-size: 12px; font-weight: 900;
          letter-spacing: 2px; text-transform: uppercase;
        }
        .section-heading { text-align: center; margin: 0 auto 48px; max-width: 700px; }
        .section-heading h2, .about-content h2, .contact-info h2 {
          font: 900 clamp(32px,4.2vw,52px)/1.08 Outfit,sans-serif;
          letter-spacing: -1.6px; margin: 12px 0;
        }
        .section-heading p, .muted { color: var(--muted); line-height: 1.8; }
        .blue-text { color: var(--blue); }

        /* NAVBAR */
        .navbar {
          height: 80px; padding: 12px 8%; display: flex; align-items: center; justify-content: space-between;
          background: rgba(242,251,255,.92); backdrop-filter: blur(18px);
          position: sticky; top: 0; z-index: 60; border-bottom: 1px solid #139bd222;
          box-shadow: 0 8px 35px #0d5b8012;
        }
        .logo { font: 900 28px Outfit; color: var(--blue2); letter-spacing: -1.2px; }
        .logo span { color: var(--ink); }
        .nav-links { display: flex; gap: 22px; align-items: center; font-size: 13px; font-weight: 800; }
        .nav-links a { transition: .25s; }
        .nav-links a:hover { color: var(--blue); transform: translateY(-2px); }
        .nav-actions { display: flex; gap: 12px; align-items: center; }
        .cart-icon {
          position: relative; width: 46px; height: 46px; border-radius: 16px;
          background: linear-gradient(135deg,#19b7ed,#087db7); color: white;
          display: grid; place-items: center; box-shadow: 0 5px 0 #066392, 0 12px 24px #139bd255;
        }
        .cart-icon span {
          position: absolute; right: -6px; top: -6px; background: #ff8a42; color: white;
          border: 2px solid white; border-radius: 30px; min-width: 21px; height: 21px;
          padding: 0 5px; font-size: 11px; font-weight: 900; display: grid; place-items: center;
        }
        .mobile-toggle { display: none; background: white; color: var(--ink); width: 42px; height: 42px; border-radius: 13px; }

        /* HERO SECTION */
        .hero {
          position: relative;
          min-height: 670px;
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          align-items: center;
          gap: 48px;
          padding: 80px 8%;
          overflow: hidden;
          isolation: isolate;
          background: #072233;
        }
        .hero-video {
          position: absolute; inset: 0; width: 100%; height: 100%;
          object-fit: cover; z-index: -2;
        }
        .hero-overlay {
          position: absolute; inset: 0; z-index: -1;
          background: linear-gradient(
            90deg,
            rgba(4, 24, 38, 0.92) 0%,
            rgba(4, 24, 38, 0.72) 52%,
            rgba(4, 24, 38, 0.35) 100%
          );
        }
        .hero-content {
          max-width: 560px; color: white; text-align: left;
          transform-style: preserve-3d;
          animation: flipIn3D 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .hero-kicker {
          display: inline-flex; align-items: center; gap: 8px; padding: 10px 16px; border-radius: 40px;
          background: rgba(255,255,255,0.16); border: 1px solid rgba(255,255,255,0.45);
          color: white; font-size: 11px; letter-spacing: 2px; font-weight: 900; backdrop-filter: blur(10px);
        }
        .hero h1 {
          font: 900 clamp(48px,6vw,80px)/1.0 Outfit,sans-serif;
          letter-spacing: -3.5px; margin: 22px 0 18px; color: white;
          text-shadow: 0 12px 30px rgba(0,0,0,0.4);
        }
        .hero h1 span { color: #72d8ff; text-shadow: 0 8px 30px #139bd288; }
        .hero-content > p { font-size: 16px; line-height: 1.85; color: #e5f7ff; max-width: 470px; }
        .hero-actions { display: flex; gap: 15px; align-items: center; flex-wrap: wrap; margin-top: 28px; }

        .hero-media {
          position: relative;
          perspective: 1200px;
          display: flex;
          justify-content: flex-end;
        }
        .hero-image-card {
          position: relative;
          width: min(460px, 100%);
          border-radius: 32px;
          overflow: hidden;
          border: 2px solid rgba(114, 216, 255, 0.55);
          box-shadow: 0 30px 70px rgba(0, 0, 0, 0.55), 0 0 35px rgba(19, 155, 210, 0.45);
          animation: float3D 5.5s ease-in-out infinite;
          transform-style: preserve-3d;
        }
        .hero-image-card img { width: 100%; height: 420px; object-fit: cover; display: block; }
        .hero-floating-tag {
          position: absolute; bottom: 18px; left: 18px;
          background: rgba(9, 47, 70, 0.88); backdrop-filter: blur(10px);
          color: #fff; padding: 12px 16px; border-radius: 18px;
          border: 1px solid rgba(114, 216, 255, 0.4); font-size: 13px; font-weight: 800;
        }
        .hero-floating-tag strong { color: #72d8ff; display: block; font-size: 15px; }

        .primary-btn, .hero-btn {
          display: inline-flex; align-items: center; justify-content: center; gap: 10px;
          padding: 15px 24px; border-radius: 16px;
          background: linear-gradient(135deg,#1bb8ee,#087eb9); color: white; font-weight: 900;
          box-shadow: 0 6px 0 #066392, 0 15px 30px rgba(19, 155, 210, 0.45);
          transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.25s;
        }
        .primary-btn:hover, .hero-btn:hover {
          transform: translateY(-5px) scale(1.03);
          box-shadow: 0 10px 0 #066392, 0 24px 40px rgba(19, 155, 210, 0.6);
        }
        .text-btn { font-weight: 900; color: white; transition: .25s; }
        .text-btn:hover { color: #72d8ff; }

        /* AUTO FOOD SCROLL MARQUEE */
        .food-marquee {
          width: 100%; overflow: hidden; padding: 60px 0;
          background: linear-gradient(135deg,#eaf8ff,#fff,#d9f3ff);
          border-top: 1px solid #bdeaff; border-bottom: 1px solid #bdeaff; perspective: 1200px;
        }
        .marquee-heading { text-align: center; margin-bottom: 32px; }
        .marquee-heading > span { color: #087db7; font-size: 11px; font-weight: 900; letter-spacing: 3px; }
        .marquee-heading h2 { font: 900 clamp(28px,4vw,42px) Outfit,sans-serif; margin: 10px 0 0; }
        .marquee-heading h2 span { color: #139bd2; }
        .marquee-track { display: flex; width: max-content; gap: 24px; padding: 15px 0 25px; animation: foodScroll 38s linear infinite; }
        .marquee-food {
          width: 210px; flex-shrink: 0; padding: 12px; text-align: center;
          border-radius: 24px; background: white; border: 1px solid #cceeff;
          box-shadow: 0 10px 25px #087db71c; transition: .4s; transform-style: preserve-3d;
        }
        .marquee-food:hover {
          transform: translateY(-16px) rotateY(12deg) rotateX(5deg) scale(1.07);
          box-shadow: -10px 22px 38px rgba(8, 125, 183, 0.3), 0 0 22px rgba(39, 186, 255, 0.45);
        }
        .marquee-image { height: 140px; overflow: hidden; border-radius: 16px; }
        .marquee-image img { width: 100%; height: 100%; object-fit: cover; transition: .6s; }
        .marquee-food:hover img { transform: scale(1.16) rotate(2deg); }
        .marquee-food h3 { font: 800 15px Outfit; margin: 12px 0 5px; }
        .marquee-food > span { color: #087db7; font-weight: 900; font-size: 14px; }
        .food-marquee:hover .marquee-track { animation-play-state: paused; }

        /* FEATURES */
        .features {
          background: white; padding: 54px 8%;
          display: grid; grid-template-columns: repeat(4,1fr); gap: 24px; perspective: 1000px;
        }
        .feature-card { text-align: center; padding: 20px 12px; border-radius: 23px; transition: .4s; }
        .feature-card:hover { transform: perspective(900px) translateY(-12px) rotateX(6deg) scale(1.04); box-shadow: 0 20px 38px #087db726; }
        .feature-icon {
          width: 64px; height: 64px; margin: auto; display: grid; place-items: center;
          background: linear-gradient(145deg,#e8f9ff,#c9efff); border-radius: 20px;
          color: var(--blue); box-shadow: 0 10px 22px #1687b522; transition: .45s;
        }
        .feature-card:hover .feature-icon { transform: rotateY(180deg) scale(1.1); }
        .feature-card h3 { font: 800 17px Outfit; margin: 16px 0 7px; }
        .feature-card p { font-size: 12px; color: var(--muted); }

        /* ABOUT */
        .about { display: grid; grid-template-columns: 1fr 1fr; gap: 70px; align-items: center; }
        .about-image { perspective: 1200px; position: relative; }
        .about-image img {
          width: 100%; height: 460px; object-fit: cover; border-radius: 35px;
          box-shadow: 22px 24px 0 #bdeaff, 0 35px 65px #12516e33; animation: float3D 6s ease-in-out infinite;
        }
        .about-badge {
          position: absolute; right: -18px; bottom: 25px; background: white; border-radius: 20px;
          padding: 18px 22px; font-weight: 900; color: var(--blue2); animation: pulseGlow3D 3.5s ease-in-out infinite;
        }
        .about-content p { color: var(--muted); line-height: 1.9; margin: 20px 0 27px; }

        /* MENU */
        .menu-section, .reviews-section { background: white; }
        .menu-tools { display: flex; justify-content: space-between; gap: 15px; align-items: center; flex-wrap: wrap; margin-bottom: 30px; }
        .category-list { display: flex; gap: 9px; flex-wrap: wrap; }
        .category-btn {
          padding: 10px 16px; border-radius: 30px; background: #eaf8ff; color: #557487;
          font-size: 12px; font-weight: 900; transition: .25s;
        }
        .category-btn.active, .category-btn:hover { background: var(--blue); color: white; box-shadow: 0 8px 20px #139bd244; }
        .search-box {
          display: flex; align-items: center; gap: 9px; background: #eaf8ff;
          border: 1px solid #cdefff; border-radius: 30px; padding: 10px 15px; color: var(--blue);
        }
        .search-box input { border: 0; outline: 0; background: transparent; width: 180px; color: var(--ink); }

        .menu-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 24px; perspective: 1400px; }
        .food-card {
          background: #f0faff; border: 1px solid #d8f2ff; border-radius: 25px; overflow: hidden;
          transform-style: preserve-3d; will-change: transform; box-shadow: 0 10px 25px #1a759415;
          transition: transform 0.2s ease-out, box-shadow 0.35s ease, border-color 0.35s ease;
        }
        .food-card:hover { border-color: #31baff; box-shadow: 0 28px 50px rgba(8, 125, 183, 0.32), 0 0 20px rgba(39, 186, 255, 0.4); }
        .food-image-wrap { height: 210px; overflow: hidden; position: relative; }
        .food-image-wrap img { width: 100%; height: 100%; object-fit: cover; transition: transform .7s; }
        .food-card:hover .food-image-wrap img { transform: scale(1.12) rotate(2deg); }
        .food-tag {
          position: absolute; top: 13px; left: 13px; background: #ffffffed; color: var(--blue2);
          border-radius: 30px; padding: 7px 11px; font-size: 10px; font-weight: 900;
        }
        .food-info { padding: 19px; }
        .food-info > span { color: var(--blue); font-size: 11px; font-weight: 900; text-transform: uppercase; letter-spacing: 1px; }
        .food-info h3 { font: 800 18px Outfit; margin: 7px 0; }
        .food-info p { font-size: 12px; line-height: 1.65; color: var(--muted); min-height: 40px; }
        .food-bottom { display: flex; justify-content: space-between; align-items: center; margin-top: 17px; }
        .food-bottom strong { font: 900 20px Outfit; color: var(--blue2); }
        .old-price { font-size: 12px; color: #8ea5b3; text-decoration: line-through; display: block; font-weight: 700; }
        .add-btn {
          width: 42px; height: 42px; border-radius: 14px;
          background: linear-gradient(135deg,#1bb8ee,#087eb9); color: white;
          display: grid; place-items: center; box-shadow: 0 5px 0 #066392, 0 10px 20px rgba(19, 155, 210, 0.4);
          transition: .3s;
        }
        .add-btn:hover { transform: translateY(-4px) rotate(90deg) scale(1.12); }

        /* OFFER, SPECIALS, DEALS, STEPS, REVIEWS, GALLERY, FAQ, CONTACT, FOOTER */
        .offer-section {
          margin: 80px 8%; padding: 58px; border-radius: 35px;
          background: linear-gradient(120deg,#087db7,#18b6e9); color: white;
          display: flex; justify-content: space-between; align-items: center; gap: 30px;
          box-shadow: 0 25px 55px #087db744;
        }
        .offer-section h2 { font: 900 clamp(34px,5vw,56px) Outfit; margin: 10px 0; }
        .offer-btn {
          background: white; color: var(--blue2); padding: 16px 23px; border-radius: 15px;
          font-weight: 900; display: inline-flex; gap: 10px; align-items: center;
          box-shadow: 0 6px 0 #d0ecfa; transition: .3s; white-space: nowrap;
        }
        .offer-btn:hover { transform: translateY(-5px) scale(1.03); }

        .special-grid { display: grid; grid-template-columns: 1.2fr .8fr; gap: 24px; perspective: 1200px; }
        .special-card { min-height: 300px; border-radius: 30px; overflow: hidden; position: relative; box-shadow: 0 18px 40px #12394d22; transition: .4s; }
        .special-card:hover { transform: perspective(1200px) rotateY(-6deg) translateY(-10px); }
        .special-card img { width: 100%; height: 100%; position: absolute; inset: 0; object-fit: cover; transition: .6s; }
        .special-card:hover img { transform: scale(1.07); }
        .special-card:after { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg,#092f46d9,transparent); }
        .special-copy { position: absolute; z-index: 1; left: 30px; bottom: 30px; color: white; max-width: 320px; }
        .special-copy h3 { font: 900 30px Outfit; margin: 8px 0; }

        .deals-section { background: linear-gradient(180deg, #f3fbff, #e5f6ff); }
        .deals-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; perspective: 1200px; }

        .steps-section { background: white; }
        .steps-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 26px; perspective: 1000px; }
        .step-card { background: #eef9ff; border: 1px solid #d1eeff; border-radius: 26px; padding: 34px 26px; text-align: center; transition: .4s; }
        .step-card:hover { transform: perspective(900px) translateY(-12px) rotateX(6deg); box-shadow: 0 22px 42px #087db725; }
        .step-num {
          width: 56px; height: 56px; margin: 0 auto 18px; border-radius: 18px;
          background: linear-gradient(135deg,#1bb8ee,#087eb9); color: white;
          display: grid; place-items: center; font: 900 22px Outfit; box-shadow: 0 6px 0 #066392;
        }
        .step-card h3 { font: 800 20px Outfit; margin: 0 0 10px; }
        .step-card p { color: var(--muted); font-size: 13px; line-height: 1.7; margin: 0; }

        .reviews-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 22px; perspective: 1200px; }
        .review-card { background: #eaf8ff; border: 1px solid #d4efff; border-radius: 25px; padding: 28px; box-shadow: 0 14px 35px #1b769c12; transition: .4s; }
        .review-card:hover { transform: perspective(1000px) translateY(-10px) rotateX(5deg); }
        .review-stars { color: #f5a623; letter-spacing: 3px; }
        .review-card p { color: #607b8b; line-height: 1.8; margin: 17px 0 22px; }
        .review-person { display: flex; align-items: center; gap: 13px; }
        .review-avatar { width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center; background: linear-gradient(135deg,#19b7ed,#087db7); color: white; font-weight: 900; }

        .gallery-grid { display: grid; grid-template-columns: repeat(4,1fr); gap: 17px; perspective: 1200px; }
        .gallery-grid img { width: 100%; height: 230px; object-fit: cover; border-radius: 23px; box-shadow: 0 12px 28px #12394d20; transition: .45s; cursor: pointer; }
        .gallery-grid img:hover { transform: translateY(-12px) rotateX(6deg) scale(1.06); }

        .faq-section { background: linear-gradient(180deg,#eaf8ff,#f8fdff); }
        .faq-list { max-width: 850px; margin: auto; display: grid; gap: 13px; }
        .faq-item { background: white; border: 1px solid #d5efff; border-radius: 18px; padding: 20px 23px; }
        .faq-item summary { cursor: pointer; font-weight: 900; list-style: none; display: flex; justify-content: space-between; }
        .faq-item summary::-webkit-details-marker { display: none; }
        .faq-item summary:after { content: "+"; color: var(--blue); font-size: 22px; }
        .faq-item[open] summary:after { content: "−"; }
        .faq-item p { color: var(--muted); line-height: 1.8; margin: 13px 0 0; }

        .contact { display: grid; grid-template-columns: 1fr 1fr; gap: 65px; align-items: center; }
        .contact-detail { display: flex; align-items: center; gap: 15px; margin-top: 20px; }
        .contact-detail > svg { width: 48px; height: 48px; padding: 12px; color: var(--blue); background: white; border-radius: 15px; }
        .contact-form { padding: 32px; background: white; border: 1px solid #d7f0ff; border-radius: 28px; display: flex; flex-direction: column; gap: 15px; box-shadow: 0 22px 50px #1687b51a; }
        .contact-form input, .contact-form textarea { width: 100%; padding: 16px; border: 1px solid #d7effa; outline: 0; border-radius: 13px; background: #f1faff; }

        .footer { background: #10384e; color: white; padding: 65px 8% 25px; }
        .footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 55px; }
        .footer .logo span { color: white; }
        .footer-grid p { color: #b1cbd8; line-height: 1.8; margin-top: 17px; max-width: 330px; }
        .footer-links { display: flex; flex-direction: column; gap: 13px; }
        .footer-links a { color: #b1cbd8; }
        .footer-links a:hover { color: white; }
        .social-links { display: flex; gap: 10px; }
        .social-links a { width: 42px; height: 42px; border-radius: 13px; background: #24516a; display: grid; place-items: center; }
        .copyright { border-top: 1px solid #31596d; text-align: center; margin-top: 45px; padding-top: 23px; color: #b1cbd8; font-size: 12px; }

        /* FIXED CART & CHECKOUT */
        .cart-overlay, .checkout-overlay { position: fixed; inset: 0; z-index: 120; }
        .cart-backdrop, .checkout-backdrop {
          position: absolute; inset: 0; background: rgba(6, 28, 43, 0.82); backdrop-filter: blur(6px);
        }
        .cart-drawer {
          position: absolute; right: 0; top: 0; height: 100%; width: min(480px, 100%);
          background: linear-gradient(180deg, #f8fdff, #eaf8ff); padding: 25px; overflow: hidden;
          box-shadow: -25px 0 70px rgba(0, 26, 42, 0.35);
          animation: slideIn .38s cubic-bezier(0.22, 1, 0.36, 1);
          display: flex; flex-direction: column;
        }
        .cart-header, .cart-progress { flex-shrink: 0; }
        .cart-header {
          display: flex; justify-content: space-between; align-items: center;
          padding-bottom: 18px; border-bottom: 1px solid #cfeaf8;
        }
        .cart-header h2 { font: 900 25px Outfit, sans-serif; margin: 4px 0 0; }
        .icon-close {
          width: 40px; height: 40px; border-radius: 13px; background: white; color: var(--ink);
          display: grid; place-items: center; box-shadow: 0 6px 16px rgba(18, 57, 77, 0.08);
        }
        .cart-progress {
          margin: 18px 0; padding: 13px 15px; background: white; border-radius: 15px;
          color: #557487; font-size: 12px; display: flex; align-items: center; gap: 8px;
        }
        .cart-progress strong { color: var(--blue2); }
        .cart-items {
          flex: 1; min-height: 0; overflow-y: auto; display: grid; gap: 14px;
          padding-right: 4px; align-content: start;
        }
        .cart-item {
          display: grid; grid-template-columns: 82px 1fr auto; gap: 12px; align-items: center;
          padding: 12px; background: white; border: 1px solid #d9f1fc; border-radius: 18px;
        }
        .cart-item img { width: 82px; height: 82px; object-fit: cover; border-radius: 13px; }
        .cart-item h3 { font: 800 14px Outfit, sans-serif; margin: 0 0 5px; }
        .cart-item small { color: var(--blue2); font-weight: 800; }
        .cart-item-right { display: flex; flex-direction: column; align-items: flex-end; gap: 6px; }
        .quantity { display: flex; align-items: center; gap: 10px; margin-top: 9px; }
        .quantity button {
          width: 27px; height: 27px; border-radius: 9px; background: #e3f6ff; color: var(--blue2);
          display: grid; place-items: center;
        }
        .quantity span { font-size: 13px; font-weight: 900; min-width: 16px; text-align: center; }
        .remove-btn { background: transparent; color: #e16d6d; padding: 5px; display: grid; place-items: center; }
        .empty-cart { text-align: center; margin: 75px 15px; color: var(--muted); }
        .empty-cart-icon {
          width: 100px; height: 100px; margin: 0 auto 18px; border-radius: 35px;
          background: white; display: grid; place-items: center; color: #6cc9ed;
        }
        .empty-cart h3 { font: 900 22px Outfit, sans-serif; color: var(--ink); margin: 0 0 8px; }
        .cart-summary {
          flex-shrink: 0; margin-top: 14px; padding: 18px 20px; background: white;
          border-radius: 20px; border: 1px solid #d9f1fc;
        }
        .coupon-row { display: flex; gap: 8px; margin: 12px 0 14px; }
        .coupon-row input {
          min-width: 0; flex: 1; border: 1px solid #d5edf9; background: #f5fbff;
          border-radius: 11px; padding: 11px; outline: 0; color: var(--ink);
        }
        .coupon-row button { background: #10384e; color: white; border-radius: 11px; padding: 0 14px; font-size: 12px; font-weight: 900; }
        .coupon-remove { background: transparent; color: #d36c6c; font-size: 12px; font-weight: 800; padding: 0; }
        .price-line { display: flex; justify-content: space-between; color: #668293; font-size: 13px; margin: 10px 0; gap: 10px; }
        .price-line.total-line {
          border-top: 1px dashed #c8e3f0; padding-top: 14px; margin-top: 14px;
          color: var(--ink); font-size: 17px; font-weight: 900;
        }
        .discount-line { color: #149b68; font-weight: 700; }
        .checkout-btn {
          width: 100%; margin-top: 13px; padding: 16px; border-radius: 14px; color: white; font-weight: 900;
          background: linear-gradient(135deg, #1bb8ee, #087eb9); box-shadow: 0 5px 0 #066392;
          display: inline-flex; align-items: center; justify-content: center; gap: 8px;
        }
        .clear-cart {
          display: inline-flex; align-items: center; justify-content: center; gap: 6px;
          width: 100%; margin-top: 14px; background: transparent; color: #d36c6c; font-size: 12px; font-weight: 800;
        }

        .checkout-panel {
          position: absolute; top: 3%; left: 50%; transform: translateX(-50%); width: min(560px,94%);
          max-height: 94%; overflow: auto; background: #f7fcff; border-radius: 25px; padding: 27px;
          animation: popIn .3s;
        }
        .checkout-title { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
        .checkout-form { display: grid; gap: 13px; }
        .checkout-form label { display: grid; gap: 7px; color: #476779; font-size: 12px; font-weight: 900; }
        .checkout-form input, .checkout-form textarea, .checkout-form select {
          width: 100%; border: 1px solid #d6edf8; background: white; border-radius: 12px; padding: 13px; outline: 0;
        }
        .checkout-note { padding: 13px; background: #e8f8ff; border-radius: 13px; font-size: 12px; display: flex; align-items: center; gap: 8px; }

        .toast {
          position: fixed; z-index: 150; left: 50%; bottom: 28px; transform: translateX(-50%);
          display: flex; align-items: center; gap: 10px; background: #10384e; color: white;
          padding: 14px 20px; border-radius: 40px; font-size: 13px; font-weight: 800; animation: popIn .25s;
        }
        .whatsapp-button {
          position: fixed; bottom: 25px; right: 25px; z-index: 45; padding: 14px 19px;
          background: #20c76a; color: white; font-weight: 900; border-radius: 50px;
          box-shadow: 0 5px 0 #16944e, 0 12px 28px #20c76a55;
        }

        @media(max-width:1100px) {
          .menu-grid { grid-template-columns: repeat(3,1fr); }
          .hero { grid-template-columns: 1fr; text-align: left; }
          .hero-media { justify-content: flex-start; }
        }
        @media(max-width:850px) {
          .mobile-toggle { display: grid; place-items: center; }
          .nav-links { display: none; position: absolute; top: 80px; left: 0; width: 100%; padding: 23px 6%; background: #f0faff; flex-direction: column; align-items: flex-start; }
          .nav-links.active { display: flex; }
          .about, .contact, .special-grid { grid-template-columns: 1fr; }
          .features, .menu-grid, .deals-grid, .steps-grid, .reviews-grid, .gallery-grid, .footer-grid { grid-template-columns: repeat(2,1fr); }
        }
        @media(max-width:560px) {
          .section { padding: 70px 6%; }
          .hero { min-height: 580px; padding: 60px 6%; }
          .hero-image-card img { height: 280px; }
          .menu-grid, .deals-grid, .steps-grid, .reviews-grid, .footer-grid { grid-template-columns: 1fr; }
          .offer-section { margin: 45px 5%; padding: 35px 25px; flex-direction: column; align-items: flex-start; }
          .cart-summary { max-height: 46vh; overflow-y: auto; }
        }
      `}</style>

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">Royal<span>Bites.</span></a>
        <div className={`nav-links ${mobileMenu ? "active" : ""}`}>
          {["Home","About","Menu","Deals","Steps","Reviews","Gallery","Contact"].map(label => (
            <a key={label} href={`#${label.toLowerCase()}`} onClick={() => setMobileMenu(false)}>{label}</a>
          ))}
        </div>
        <div className="nav-actions">
          <button className="cart-icon" onClick={() => setCartOpen(true)} aria-label="Open shopping cart">
            <ShoppingBag size={21}/><span>{itemCount}</span>
          </button>
          <button className="mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu">
            {mobileMenu ? <X/> : <Menu/>}
          </button>
        </div>
      </nav>

      {/* HERO SECTION: TEXT LEFT + 3D IMAGE RIGHT OVER VIDEO */}
      <section className="hero" id="home">
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          poster="https://images.unsplash.com/photo-1550547660-d9450f859349?w=1600"
        >
          <source src="https://videos.pexels.com/video-files/3298733/3298733-hd_1920_1080_25fps.mp4" type="video/mp4"/>
          <source src="https://videos.pexels.com/video-files/4253331/4253331-hd_1920_1080_25fps.mp4" type="video/mp4"/>
        </video>
        <div className="hero-overlay"/>

        <div className="hero-content">
          <span className="hero-kicker"><Flame size={14}/> ROYAL BITES • FRESH FAST FOOD</span>
          <h1>Fresh Taste.<br/><span>Royal Bites.</span></h1>
          <p>Juicy burgers, oven-baked cheesy pizzas, and crispy sides prepared hot and delivered fresh right to your doorstep.</p>
          <div className="hero-actions">
            <a href="#menu" className="hero-btn">Explore Our Menu <ArrowRight size={18}/></a>
            <a href="#deals" className="text-btn">View Hot Deals ↗</a>
          </div>
        </div>

        <div className="hero-media">
          <div className="hero-image-card" onMouseMove={handleTilt} onMouseLeave={resetTilt}>
            <img
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200"
              alt="Royal Beef Burger"
            />
            <div className="hero-floating-tag">
              <span>Signature Bestseller</span>
              <strong>Royal Beef Burger • Rs. 650</strong>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="food-marquee">
        <div className="marquee-heading">
          <span>✦ ROYAL BITES SPECIAL ✦</span>
          <h2>Our Delicious <span>Collection</span></h2>
        </div>
        <div className="marquee-track">
          {[...menuItems, ...menuItems].map((item, index) => (
            <div className="marquee-food" key={`${item.id}-${index}`}>
              <div className="marquee-image"><img src={item.image} alt={item.name}/></div>
              <h3>{item.name}</h3>
              <span>{money(item.price)}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="features" id="features">
        {[
          [ChefHat, "Expert Chefs", "Prepared by professionals"],
          [Utensils, "Fresh Food", "100% quality ingredients"],
          [Clock, "Fast Delivery", "Quick & reliable service"],
          [Heart, "Made With Love", "Every meal made with care"]
        ].map(([Icon, title, desc]) => (
          <div className="feature-card" key={title}>
            <div className="feature-icon"><Icon/></div>
            <h3>{title}</h3>
            <p>{desc}</p>
          </div>
        ))}
      </section>

      {/* ABOUT */}
      <section className="about section" id="about">
        <div className="about-image">
          <img src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1000" alt="Restaurant interior"/>
          <div className="about-badge">✦ Made fresh, served royal</div>
        </div>
        <div className="about-content">
          <span className="eyebrow">ABOUT ROYAL BITES</span>
          <h2>We Serve The Best Food <span className="blue-text">In Town.</span></h2>
          <p>Royal Bites is all about great taste, fresh ingredients and wonderful food experiences. From juicy burgers to cheesy pizzas, every meal is crafted to bring a smile to your table.</p>
          <a href="#menu" className="primary-btn">Discover Our Menu <ArrowRight size={17}/></a>
        </div>
      </section>

      {/* MENU */}
      <section className="menu-section section" id="menu">
        <div className="section-heading">
          <span className="eyebrow">OUR MENU</span>
          <h2>Explore Our <span className="blue-text">Delicious Food</span></h2>
          <p>Choose your favourites and add them to your Royal Bites cart.</p>
        </div>
        <div className="menu-tools">
          <div className="category-list">
            {categories.map(cat => (
              <button key={cat} className={`category-btn ${category === cat ? "active" : ""}`} onClick={() => setCategory(cat)}>{cat}</button>
            ))}
          </div>
          <label className="search-box">
            <Search size={17}/>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search delicious food..."/>
          </label>
        </div>
        <div className="menu-grid">
          {filteredItems.map(item => (
            <article className="food-card" key={item.id} onMouseMove={handleTilt} onMouseLeave={resetTilt}>
              <div className="food-image-wrap">
                <img src={item.image} alt={item.name} loading="lazy"/>
                <span className="food-tag">{item.tag}</span>
              </div>
              <div className="food-info">
                <span>{item.category}</span>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <div className="food-bottom">
                  <strong>{money(item.price)}</strong>
                  <button className="add-btn" onClick={() => addToCart(item)} aria-label={`Add ${item.name} to cart`}><Plus/></button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* OFFER */}
      <section className="offer-section" id="offers">
        <div>
          <span>✦ LIMITED TIME OFFER</span>
          <h2>Get 10% OFF</h2>
          <p>Use coupon <strong>ROYAL10</strong> or <strong>BITE150</strong> at checkout. Free delivery on orders above Rs. 2,000.</p>
        </div>
        <a href="#menu" className="offer-btn">Order Your Favourites <ArrowRight size={18}/></a>
      </section>

      {/* SPECIALS */}
      <section className="section" id="specials">
        <div className="section-heading">
          <span className="eyebrow">MADE TO IMPRESS</span>
          <h2>Royal <span className="blue-text">Chef's Specials</span></h2>
          <p>Hand-picked favourites for your next delicious moment.</p>
        </div>
        <div className="special-grid">
          <article className="special-card">
            <img src={menuItems[1].image} alt="Loaded cheese pizza"/>
            <div className="special-copy">
              <span>CHEESY • FRESH • HOT</span>
              <h3>Loaded Cheese Pizza</h3>
              <p>Extra cheese, delicious toppings and a golden baked crust.</p>
            </div>
          </article>
          <article className="special-card">
            <img src={menuItems[5].image} alt="Crispy chicken"/>
            <div className="special-copy">
              <span>CRUNCH INTO JOY</span>
              <h3>Crispy Chicken</h3>
              <p>Golden crunch with flavour in every bite.</p>
            </div>
          </article>
        </div>
      </section>

      {/* DEALS */}
      <section className="deals-section section" id="deals">
        <div className="section-heading">
          <span className="eyebrow"><Sparkles size={14}/> EXCLUSIVE BUNDLES</span>
          <h2>Royal <span className="blue-text">Combo Deals</span></h2>
          <p>More taste, bigger savings — perfect for friends and family.</p>
        </div>
        <div className="deals-grid">
          {comboDeals.map(deal => (
            <article className="food-card" key={deal.id} onMouseMove={handleTilt} onMouseLeave={resetTilt}>
              <div className="food-image-wrap">
                <img src={deal.image} alt={deal.name} loading="lazy"/>
                <span className="food-tag">{deal.tag}</span>
              </div>
              <div className="food-info">
                <span>COMBO DEAL</span>
                <h3>{deal.name}</h3>
                <p>{deal.description}</p>
                <div className="food-bottom">
                  <div>
                    <span className="old-price">{money(deal.oldPrice)}</span>
                    <strong>{money(deal.price)}</strong>
                  </div>
                  <button className="add-btn" onClick={() => addToCart(deal)} aria-label={`Add ${deal.name} to cart`}><Plus/></button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* STEPS */}
      <section className="steps-section section" id="steps">
        <div className="section-heading">
          <span className="eyebrow"><Truck size={14}/> SIMPLE & FAST</span>
          <h2>How Ordering <span className="blue-text">Works</span></h2>
          <p>From craving to doorstep in three simple steps.</p>
        </div>
        <div className="steps-grid">
          <div className="step-card"><div className="step-num">1</div><h3>Pick Your Meal</h3><p>Browse our burgers, pizzas, pasta, and combo deals and add them to your cart.</p></div>
          <div className="step-card"><div className="step-num">2</div><h3>Confirm on WhatsApp</h3><p>Enter your delivery address and send your pre-filled order directly on WhatsApp.</p></div>
          <div className="step-card"><div className="step-num">3</div><h3>Enjoy Hot Food</h3><p>We prepare your food fresh and deliver it steaming hot right to your door.</p></div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="reviews-section section" id="reviews">
        <div className="section-heading">
          <span className="eyebrow"><Star size={14}/> HAPPY FOOD LOVERS</span>
          <h2>What Our Customers <span className="blue-text">Say</span></h2>
        </div>
        <div className="reviews-grid">
          {[
            ["A", "Ayesha Khan", "The burger was fresh, juicy and full of flavour. Loved it!"],
            ["U", "Usman Ali", "Quick service and crispy fries. Definitely ordering again."],
            ["S", "Sara Ahmed", "Beautiful presentation and delicious food. Highly recommended!"]
          ].map(([initial, name, quote]) => (
            <article className="review-card" key={name}>
              <div className="review-stars">★★★★★</div>
              <p>“{quote}”</p>
              <div className="review-person">
                <div className="review-avatar">{initial}</div>
                <div><strong>{name}</strong><br/><span style={{fontSize:12,color:"#7a929f"}}>Royal Bites customer</span></div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section className="section" id="gallery">
        <div className="section-heading">
          <span className="eyebrow">A FEAST FOR YOUR EYES</span>
          <h2>Our Food <span className="blue-text">Gallery</span></h2>
        </div>
        <div className="gallery-grid">
          {[menuItems[1], menuItems[0], menuItems[2], menuItems[3], menuItems[5], menuItems[6], menuItems[7], menuItems[11]].map(item => (
            <img key={item.id} src={item.image} alt={item.name} loading="lazy"/>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="faq-section section" id="faq">
        <div className="section-heading">
          <span className="eyebrow">NEED TO KNOW?</span>
          <h2>Frequently Asked <span className="blue-text">Questions</span></h2>
        </div>
        <div className="faq-list">
          <details className="faq-item"><summary>How can I place an order?</summary><p>Add your favourite dishes to the cart, continue to checkout, enter your details and send the order through WhatsApp.</p></details>
          <details className="faq-item"><summary>How much is delivery?</summary><p>Delivery is Rs. 150. Orders of Rs. 2,000 or more qualify for free delivery.</p></details>
          <details className="faq-item"><summary>Which payment methods are available?</summary><p>Cash on Delivery or Bank Transfer (confirm on WhatsApp).</p></details>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact section" id="contact">
        <div className="contact-info">
          <span className="eyebrow">GET IN TOUCH</span>
          <h2>Let's Talk <span className="blue-text">Food.</span></h2>
          <p className="muted">Have a question or ready to order? Our team is happy to help you.</p>
          <div className="contact-detail"><Phone/><div><strong>Phone / WhatsApp</strong><br/><span className="muted">0328 5515537</span></div></div>
          <div className="contact-detail"><MapPin/><div><strong>Location</strong><br/><span className="muted">Pakistan</span></div></div>
          <div className="contact-detail"><Clock/><div><strong>Opening hours</strong><br/><span className="muted">Contact us for today's timings</span></div></div>
        </div>
        <form
          className="contact-form"
          onSubmit={e => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            const msg = `Name: ${data.get("name")}\nPhone: ${data.get("phone")}\nMessage: ${data.get("message")}`;
            window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
            e.currentTarget.reset();
          }}
        >
          <input name="name" placeholder="Your Name" required/>
          <input name="phone" placeholder="Your Phone Number" required/>
          <textarea name="message" rows="5" placeholder="Your Message" required/>
          <button className="primary-btn" type="submit">Send on WhatsApp <ArrowRight size={17}/></button>
        </form>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-grid">
          <div>
            <a href="#home" className="logo">Royal<span>Bites.</span></a>
            <p>Delicious food and unforgettable taste. Welcome to Royal Bites — where every bite feels royal.</p>
          </div>
          <div className="footer-links">
            <h3>Quick Links</h3>
            <a href="#home">Home</a><a href="#about">About</a><a href="#menu">Menu</a><a href="#deals">Deals</a><a href="#contact">Contact</a>
          </div>
          <div>
            <h3>Follow & Contact</h3>
            <div className="social-links">
              <a href="https://facebook.com" target="_blank" rel="noreferrer">f</a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">IG</a>
            </div>
            <p>WhatsApp: 0328 5515537</p>
          </div>
        </div>
        <div className="copyright">© {new Date().getFullYear()} Royal Bites. All Rights Reserved.</div>
      </footer>

      {/* FIXED CART */}
      {cartOpen && (
        <div className="cart-overlay" role="dialog" aria-modal="true">
          <div className="cart-backdrop" onClick={() => setCartOpen(false)} />
          <aside className="cart-drawer">
            <div className="cart-header">
              <div>
                <span className="eyebrow">YOUR ORDER</span>
                <h2>Shopping Cart ({itemCount})</h2>
              </div>
              <button className="icon-close" onClick={() => setCartOpen(false)} aria-label="Close cart">
                <X />
              </button>
            </div>

            <div className="cart-progress">
              {subtotal >= 2000
                ? <><CheckCircle2 size={15} /> <strong>You've unlocked free delivery!</strong></>
                : <>Add {money(2000 - subtotal)} more for <strong>free delivery</strong>.</>
              }
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <div className="empty-cart-icon"><ShoppingBag size={42} /></div>
                <h3>Your cart is waiting!</h3>
                <p>Looks like you haven't added any delicious food yet.</p>
                <button className="primary-btn" style={{ marginTop: 20 }} onClick={() => setCartOpen(false)}>
                  Explore Menu <ArrowRight size={16} />
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map(item => (
                    <div className="cart-item" key={item.id}>
                      <img src={item.image} alt={item.name} />
                      <div>
                        <h3>{item.name}</h3>
                        <small>{money(item.price)} each</small>
                        <div className="quantity">
                          <button type="button" onClick={() => updateQuantity(item.id, -1)} aria-label="Decrease quantity">
                            <Minus size={13} />
                          </button>
                          <span>{item.quantity}</span>
                          <button type="button" onClick={() => updateQuantity(item.id, 1)} aria-label="Increase quantity">
                            <Plus size={13} />
                          </button>
                        </div>
                      </div>
                      <div className="cart-item-right">
                        <strong>{money(item.price * item.quantity)}</strong>
                        <button type="button" className="remove-btn" onClick={() => removeItem(item.id)} aria-label="Remove item">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <strong style={{ fontFamily: "Outfit, sans-serif", fontSize: 17 }}>Coupon code</strong>
                  <div className="coupon-row">
                    <input
                      value={couponInput}
                      onChange={e => setCouponInput(e.target.value)}
                      onKeyDown={e => e.key === "Enter" && applyCoupon()}
                      placeholder="ROYAL10 or BITE150"
                    />
                    <button type="button" onClick={applyCoupon}>Apply</button>
                  </div>

                  {coupon && (
                    <div className="price-line discount-line">
                      <span>Applied: {coupon}</span>
                      <button
                        type="button"
                        className="coupon-remove"
                        onClick={() => {
                          setCoupon("");
                          setCouponInput("");
                          setToast("Coupon removed");
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  )}

                  <div className="price-line"><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
                  <div className="price-line discount-line"><span>Discount</span><strong>- {money(discount)}</strong></div>
                  <div className="price-line"><span>Delivery</span><strong>{delivery === 0 ? "FREE" : money(delivery)}</strong></div>
                  <div className="price-line total-line"><span>Total</span><strong>{money(total)}</strong></div>

                  <button
                    type="button"
                    className="checkout-btn"
                    onClick={() => {
                      setCartOpen(false);
                      setCheckoutOpen(true);
                    }}
                  >
                    Proceed to Checkout <ArrowRight size={17} />
                  </button>

                  <button
                    type="button"
                    className="clear-cart"
                    onClick={() => {
                      setCart([]);
                      setCoupon("");
                      setCouponInput("");
                      setToast("Your cart has been cleared");
                    }}
                  >
                    <Trash2 size={13} /> Clear all items
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {/* CHECKOUT */}
      {checkoutOpen && (
        <div className="checkout-overlay" role="dialog" aria-modal="true">
          <div className="checkout-backdrop" onClick={() => setCheckoutOpen(false)}/>
          <div className="checkout-panel">
            <div className="checkout-title">
              <div><span className="eyebrow">ALMOST THERE</span><h2>Delivery Details</h2></div>
              <button className="icon-close" onClick={() => setCheckoutOpen(false)} aria-label="Close checkout"><X/></button>
            </div>
            <form className="checkout-form" onSubmit={sendOrder}>
              <label>Full name<input required value={customer.name} onChange={e => setCustomer({ ...customer, name: e.target.value })} placeholder="Enter your name"/></label>
              <label>Phone number<input required type="tel" value={customer.phone} onChange={e => setCustomer({ ...customer, phone: e.target.value })} placeholder="03XX XXXXXXX"/></label>
              <label>Delivery address<textarea required rows="3" value={customer.address} onChange={e => setCustomer({ ...customer, address: e.target.value })} placeholder="House, street, area and city"/></label>
              <label>Payment method
                <select value={customer.payment} onChange={e => setCustomer({ ...customer, payment: e.target.value })}>
                  <option>Cash on Delivery</option>
                  <option>Bank Transfer (confirm on WhatsApp)</option>
                </select>
              </label>
              <label>Notes (optional)<textarea rows="2" value={customer.notes} onChange={e => setCustomer({ ...customer, notes: e.target.value })}/></label>
              <div className="checkout-note"><ShieldCheck size={15}/> Your order details will open in WhatsApp.</div>
              <div className="price-line total-line"><span>Payable total</span><strong>{money(total)}</strong></div>
              <button className="checkout-btn" type="submit">Confirm & Send Order on WhatsApp <ArrowRight size={17}/></button>
            </form>
          </div>
        </div>
      )}

      {toast && <div className="toast"><CheckCircle2 size={17}/>{toast}</div>}
      <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noreferrer" className="whatsapp-button">WhatsApp Order ↗</a>
    </div>
  );
}

export default Home;
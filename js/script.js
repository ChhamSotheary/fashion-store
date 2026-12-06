/* ============================================================
   FASHION STORE - MAIN JAVASCRIPT
   Complete functionality for Cambodian Fashion E-Commerce
   ============================================================ */

// ============================================================
// CONFIGURATION & CONSTANTS
// ============================================================
const CONFIG = {
  exchangeRate: 4000, // 1 USD = 4000 KHR
  defaultCurrency: "USD",
  freeShippingThreshold: 50.0,

  deliveryZones: {
    "Phnom Penh": { fee: 1.5, name: "Phnom Penh", eta: "1–2 business days" },
    Kandal: { fee: 2.5, name: "Nearby Provinces", eta: "2–3 business days" },
    Takeo: { fee: 2.5, name: "Nearby Provinces", eta: "2–3 business days" },
    "Kampong Speu": {
      fee: 2.5,
      name: "Nearby Provinces",
      eta: "2–3 business days",
    },
    "Prey Veng": {
      fee: 2.5,
      name: "Nearby Provinces",
      eta: "2–3 business days",
    },
    "Svay Rieng": {
      fee: 2.5,
      name: "Nearby Provinces",
      eta: "2–3 business days",
    },
    default: { fee: 3.5, name: "Other Provinces", eta: "3–5 business days" },
  },

  promoCodes: {
    WELCOME10: {
      discount: 10,
      type: "percent",
      description: "10% off for new customers",
    },
    FASHION20: {
      discount: 20,
      type: "percent",
      description: "20% off your order",
    },
    FREESHIP: {
      discount: 0,
      type: "free_shipping",
      description: "Free shipping nationwide",
    },
  },

  storageKeys: {
    cart: "fashion_store_cart",
    orders: "fashion_store_orders",
    currency: "fashion_store_currency",
    wishlist: "fashion_store_wishlist",
  },
};

const CAMBODIAN_PROVINCES = [
  "Phnom Penh",
  "Banteay Meanchey",
  "Battambang",
  "Kampong Cham",
  "Kampong Chhnang",
  "Kampong Speu",
  "Kampong Thom",
  "Kampot",
  "Kandal",
  "Kep",
  "Koh Kong",
  "Kratie",
  "Mondulkiri",
  "Oddar Meanchey",
  "Pailin",
  "Preah Vihear",
  "Prey Veng",
  "Pursat",
  "Ratanakiri",
  "Siem Reap",
  "Sihanoukville",
  "Stung Treng",
  "Svay Rieng",
  "Takeo",
  "Tbong Khmum",
];

// ============================================================
// PRODUCT DATA
// ============================================================
const PRODUCTS = [
  {
    id: 1,
    name: "Classic Cotton T-Shirt",
    category: "T-Shirts",
    price: 15.0,
    salePrice: 12.0,
    image: "../images/product1.jpg",
    images: ["../images/product1.jpg"],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "White", code: "#FFFFFF", border: "#D4CCC0" },
      { name: "Black", code: "#1E1D1B" },
      { name: "Navy", code: "#1B2A4A" },
      { name: "Gray", code: "#808080" },
    ],
    stock: 50,
    isNew: true,
    isSale: true,
    fabric: "100% Combed Ring-Spun Cotton (210gsm)",
    care: "Machine wash cold, tumble dry low.",
    description:
      "Premium 100% combed cotton t-shirt with a breathable, tailored everyday fit designed for Cambodia's warm climate.",
  },
  {
    id: 2,
    name: "Slim Fit Denim Jeans",
    category: "Pants",
    price: 35.0,
    salePrice: null,
    image: "../images/product2.jpg",
    images: ["../images/product2.jpg"],
    sizes: ["28", "30", "32", "34", "36"],
    colors: [
      { name: "Light Blue", code: "#9EC5E0" },
      { name: "Dark Blue", code: "#1B2A4A" },
      { name: "Black", code: "#1E1D1B" },
    ],
    stock: 30,
    isNew: false,
    isSale: false,
    fabric: "98% Cotton, 2% Elastane Stretch Denim",
    care: "Wash inside out with similar colors.",
    description:
      "Modern slim fit jeans crafted from soft-stretch denim that moves effortlessly with you from day to night.",
  },
  {
    id: 3,
    name: "Linen Button-Up Shirt",
    category: "Shirts",
    price: 28.0,
    salePrice: 22.0,
    image: "../images/product3.jpg",
    images: ["../images/product3.jpg"],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "White", code: "#FFFFFF", border: "#D4CCC0" },
      { name: "Beige", code: "#EFE6D5" },
      { name: "Light Blue", code: "#9EC5E0" },
      { name: "Olive", code: "#6B8E5C" },
    ],
    stock: 25,
    isNew: true,
    isSale: true,
    fabric: "70% Linen, 30% Breathable Cotton",
    care: "Gentle wash, hang dry in shade.",
    description:
      "Airy linen-blend button-up shirt engineered for tropical comfort with a clean collar and relaxed drape.",
  },
  {
    id: 4,
    name: "Chino Shorts",
    category: "Shorts",
    price: 22.0,
    salePrice: null,
    image: "../images/product4.jpg",
    images: ["../images/product4.jpg"],
    sizes: ["28", "30", "32", "34"],
    colors: [
      { name: "Khaki", code: "#C3B091" },
      { name: "Navy", code: "#1B2A4A" },
      { name: "Olive", code: "#6B8E5C" },
      { name: "Stone", code: "#A89F91" },
    ],
    stock: 40,
    isNew: false,
    isSale: false,
    fabric: "100% Cotton Twill",
    care: "Machine wash warm, iron medium.",
    description:
      "Clean-cut 7-inch chino shorts in soft washed twill. Ideal for weekend errands, campus, or coastal trips.",
  },
  {
    id: 5,
    name: "Oversized Hoodie",
    category: "T-Shirts",
    price: 45.0,
    salePrice: 38.0,
    image: "../images/product5.jpg",
    images: ["../images/product5.jpg"],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Black", code: "#1E1D1B" },
      { name: "Gray", code: "#808080" },
      { name: "Cream", code: "#F5EFE2", border: "#D4CCC0" },
      { name: "Forest Green", code: "#2D5016" },
    ],
    stock: 20,
    isNew: true,
    isSale: true,
    fabric: "80% Cotton, 20% French Terry Fleece",
    care: "Cold gentle wash, do not bleach.",
    description:
      "Cozy dropped-shoulder oversized hoodie in plush mid-weight French terry. Unisex relaxed silhouette.",
  },
  {
    id: 6,
    name: "Polo Shirt",
    category: "Shirts",
    price: 25.0,
    salePrice: null,
    image: "../images/product6.jpg",
    images: ["../images/product6.jpg"],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "White", code: "#FFFFFF", border: "#D4CCC0" },
      { name: "Navy", code: "#1B2A4A" },
      { name: "Black", code: "#1E1D1B" },
      { name: "Maroon", code: "#800000" },
    ],
    stock: 35,
    isNew: false,
    isSale: false,
    fabric: "100% Breathable Piqué Cotton",
    care: "Machine wash cold, reshape while damp.",
    description:
      "Refined piqué knit polo with tonal embroidery and a structured collar suited for both work and casual outings.",
  },
  {
    id: 7,
    name: "Jogger Pants",
    category: "Pants",
    price: 30.0,
    salePrice: 25.0,
    image: "../images/product7.jpg",
    images: ["../images/product7.jpg"],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Black", code: "#1E1D1B" },
      { name: "Gray", code: "#808080" },
      { name: "Navy", code: "#1B2A4A" },
    ],
    stock: 15,
    isNew: true,
    isSale: true,
    fabric: "Cotton-Poly Interlock Knit",
    care: "Machine wash cold, line dry.",
    description:
      "Tapered athletic-inspired jogger pants with soft drawstring waist, deep pockets, and ribbed ankle cuffs.",
  },
  {
    id: 8,
    name: "Denim Jacket",
    category: "Shirts",
    price: 55.0,
    salePrice: 45.0,
    image: "../images/product8.jpg",
    images: ["../images/product8.jpg"],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Light Blue", code: "#9EC5E0" },
      { name: "Dark Blue", code: "#1B2A4A" },
    ],
    stock: 4,
    isNew: false,
    isSale: true,
    fabric: "12oz Heavyweight Washed Denim",
    care: "Spot clean or cold wash infrequently.",
    description:
      "Timeless trucker denim jacket with antique brass hardware and dual chest pockets for effortless layering.",
  },
];

// ============================================================
// BESPOKE EDITORIAL SVG FALLBACKS (when local images are absent)
// ============================================================
const SVG_CACHE = {};

function createGarmentSvgDataUri(
  type,
  title = "",
  subtitle = "",
  accentColor = "#8F4A2B",
) {
  const cacheKey = `${type}|${title}|${accentColor}`;
  if (SVG_CACHE[cacheKey]) return SVG_CACHE[cacheKey];

  let silhouette = "";
  switch (type) {
    case "T-Shirts":
      silhouette = `
        <path d="M105 98 L145 78 Q170 96 195 78 L235 98 L260 142 L228 158 L216 135 L216 270 L124 270 L124 135 L112 158 L80 142 Z" fill="#FFFFFF" stroke="#8F4A2B" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M145 78 Q170 102 195 78" fill="none" stroke="#8F4A2B" stroke-width="2.5"/>
        <line x1="124" y1="252" x2="216" y2="252" stroke="#E5DDD2" stroke-width="2"/>`;
      break;
    case "Shirts":
      silhouette = `
        <path d="M102 95 L146 74 L170 90 L194 74 L238 95 L264 185 L234 195 L218 134 L218 274 L122 274 L122 134 L106 195 L76 185 Z" fill="#FFFFFF" stroke="#8F4A2B" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M146 74 L170 105 L194 74" fill="#F9EFEA" stroke="#8F4A2B" stroke-width="2"/>
        <line x1="170" y1="105" x2="170" y2="274" stroke="#CFC4B4" stroke-width="2"/>
        <circle cx="170" cy="135" r="2.5" fill="#8F4A2B"/>
        <circle cx="170" cy="170" r="2.5" fill="#8F4A2B"/>
        <circle cx="170" cy="205" r="2.5" fill="#8F4A2B"/>
        <rect x="134" y="130" width="24" height="28" rx="3" fill="none" stroke="#CFC4B4" stroke-width="1.8"/>`;
      break;
    case "Pants":
      silhouette = `
        <path d="M126 82 L214 82 L226 278 L184 278 L170 156 L156 278 L114 278 Z" fill="#FFFFFF" stroke="#8F4A2B" stroke-width="2.5" stroke-linejoin="round"/>
        <line x1="124" y1="102" x2="216" y2="102" stroke="#CFC4B4" stroke-width="2"/>
        <line x1="170" y1="82" x2="170" y2="128" stroke="#CFC4B4" stroke-width="2"/>`;
      break;
    case "Shorts":
      silhouette = `
        <path d="M120 98 L220 98 L234 238 L184 238 L170 170 L156 238 L106 238 Z" fill="#FFFFFF" stroke="#8F4A2B" stroke-width="2.5" stroke-linejoin="round"/>
        <line x1="118" y1="118" x2="222" y2="118" stroke="#CFC4B4" stroke-width="2"/>
        <line x1="170" y1="98" x2="170" y2="145" stroke="#CFC4B4" stroke-width="2"/>`;
      break;
    case "Hero":
      silhouette = `
        <rect x="45" y="45" width="250" height="330" rx="18" fill="#FAF7F2" stroke="#CFC4B4" stroke-width="1.5"/>
        <circle cx="245" cy="105" r="46" fill="#F2ECE3"/>
        <path d="M98 150 L138 130 Q170 148 202 130 L242 150 L262 195 L234 210 L220 185 L220 310 L120 310 L120 185 L106 210 L78 195 Z" fill="#8F4A2B" opacity="0.92"/>
        <path d="M138 130 Q170 152 202 130" fill="none" stroke="#FAF7F2" stroke-width="3"/>
        <text x="170" y="346" font-family="Georgia, serif" font-size="16" font-weight="bold" fill="#1E1D1B" text-anchor="middle">PHNOM PENH EDIT</text>`;
      break;
    case "KHQR":
      silhouette = `
        <rect x="20" y="20" width="240" height="240" rx="14" fill="#FFFFFF" stroke="#E5DDD2" stroke-width="2"/>
        <rect x="20" y="20" width="240" height="44" rx="14" fill="#B82E2E"/>
        <text x="140" y="48" font-family="sans-serif" font-size="16" font-weight="bold" fill="#FFFFFF" text-anchor="middle">KHQR</text>
        <g fill="#1E1D1B" transform="translate(55, 82)">
          <rect x="0" y="0" width="48" height="48" fill="none" stroke="#1E1D1B" stroke-width="6"/>
          <rect x="14" y="14" width="20" height="20"/>
          <rect x="122" y="0" width="48" height="48" fill="none" stroke="#1E1D1B" stroke-width="6"/>
          <rect x="136" y="14" width="20" height="20"/>
          <rect x="0" y="110" width="48" height="48" fill="none" stroke="#1E1D1B" stroke-width="6"/>
          <rect x="14" y="124" width="20" height="20"/>
          <rect x="64" y="6" width="14" height="14"/>
          <rect x="88" y="6" width="18" height="14"/>
          <rect x="64" y="30" width="28" height="14"/>
          <rect x="64" y="60" width="42" height="14"/>
          <rect x="120" y="62" width="18" height="32"/>
          <rect x="146" y="62" width="24" height="14"/>
          <rect x="64" y="88" width="16" height="34"/>
          <rect x="92" y="88" width="22" height="22"/>
          <rect x="126" y="110" width="44" height="16"/>
          <rect x="96" y="126" width="18" height="30"/>
          <rect x="126" y="138" width="26" height="18"/>
        </g>`;
      break;
    default:
      silhouette = `
        <circle cx="170" cy="160" r="64" fill="#FFFFFF" stroke="#8F4A2B" stroke-width="2.5"/>
        <text x="170" y="168" font-family="Georgia, serif" font-size="28" font-weight="bold" fill="#8F4A2B" text-anchor="middle">FS</text>`;
  }

  const width = type === "KHQR" ? 280 : 340;
  const height = type === "KHQR" ? 280 : 420;
  const bgGradient =
    type === "Hero"
      ? `<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#F6EFE6"/><stop offset="100%" stop-color="#E8DDD0"/></linearGradient>`
      : `<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FAF7F2"/><stop offset="100%" stop-color="#EDE4D8"/></linearGradient>`;

  const caption =
    type !== "Hero" && type !== "KHQR" && title
      ? `<text x="170" y="348" font-family="sans-serif" font-size="13" font-weight="600" fill="#1E1D1B" text-anchor="middle">${escapeHtml(title)}</text>
       <text x="170" y="370" font-family="sans-serif" font-size="11" fill="#66615B" text-anchor="middle">${escapeHtml(subtitle || "Fashion Store Cambodia")}</text>`
      : "";

  const svg = `<svg xmlns="http&#58;//www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
    <defs>${bgGradient}</defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    ${silhouette}
    ${caption}
  </svg>`;

  const uri = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  SVG_CACHE[cacheKey] = uri;
  return uri;
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getProductFallbackImage(product) {
  return createGarmentSvgDataUri(
    product.category,
    product.name,
    product.category,
  );
}

function getProductImageSrc(product) {
  return product.image || getProductFallbackImage(product);
}

// ============================================================
// UTILITY FUNCTIONS
// ============================================================
function formatPrice(price, currency = null) {
  const curr = currency || getCurrentCurrency();
  if (curr === "KHR") {
    const khrPrice = Math.round(price * CONFIG.exchangeRate);
    return `${khrPrice.toLocaleString("en-US")} ៛`;
  }
  return `$${Number(price).toFixed(2)}`;
}

function getCurrentCurrency() {
  return (
    localStorage.getItem(CONFIG.storageKeys.currency) || CONFIG.defaultCurrency
  );
}

function setCurrentCurrency(currency) {
  localStorage.setItem(CONFIG.storageKeys.currency, currency);
  updateCurrencyDisplay();

  if ($("#shop-product-grid")) {
    applyFiltersAndRender();
  } else {
    initHomePage();
  }

  if (typeof renderCart === "function") renderCart();
  if (typeof renderWishlistDrawer === "function") renderWishlistDrawer();
  if (
    typeof updateCheckoutTotals === "function" &&
    ($("#checkout-form") || document.body.classList.contains("checkout-page"))
  ) {
    renderCheckoutItems();
    updateCheckoutTotals();
    renderOrderHistory();
  }
}

function generateId(prefix = "") {
  return (
    prefix +
    Date.now().toString(36).toUpperCase() +
    Math.random().toString(36).substring(2, 6).toUpperCase()
  );
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

function showToast(message, type = "info", title = null) {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const icons = {
    success: "bi-check-circle-fill",
    error: "bi-x-circle-fill",
    warning: "bi-exclamation-triangle-fill",
    info: "bi-info-circle-fill",
  };

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.setAttribute("role", "status");
  toast.innerHTML = `
    <i class="bi ${icons[type] || icons.info} toast-icon" aria-hidden="true"></i>
    <div class="toast-content">
      ${title ? `<div class="toast-title">${escapeHtml(title)}</div>` : ""}
      <div class="toast-message">${escapeHtml(message)}</div>
    </div>
    <button class="toast-close" type="button" aria-label="Close notification"><i class="bi bi-x-lg"></i></button>
  `;

  container.appendChild(toast);

  const dismiss = () => {
    if (toast.classList.contains("hiding")) return;
    toast.classList.add("hiding");
    setTimeout(() => toast.remove(), 260);
  };

  const timer = setTimeout(dismiss, 3600);
  toast.querySelector(".toast-close").addEventListener("click", () => {
    clearTimeout(timer);
    dismiss();
  });
}

function $(selector, context = document) {
  return context.querySelector(selector);
}

function $$(selector, context = document) {
  return Array.from(context.querySelectorAll(selector));
}

// ============================================================
// CART MANAGEMENT
// ============================================================
const Cart = {
  getCart() {
    try {
      const cart = localStorage.getItem(CONFIG.storageKeys.cart);
      return cart ? JSON.parse(cart) : [];
    } catch (e) {
      return [];
    }
  },

  saveCart(cart) {
    try {
      localStorage.setItem(CONFIG.storageKeys.cart, JSON.stringify(cart));
      this.updateCartCount();
      window.dispatchEvent(new CustomEvent("cartUpdated", { detail: cart }));
    } catch (e) {
      console.error("Error saving cart:", e);
    }
  },

  add(productId, quantity = 1, size = null, color = null) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) {
      showToast("Product not found", "error");
      return false;
    }

    if (product.stock <= 0) {
      showToast("This product is out of stock", "error");
      return false;
    }

    const chosenSize = size || (product.sizes && product.sizes[0]) || null;
    const chosenColor =
      color || (product.colors && product.colors[0]?.name) || null;

    const cart = this.getCart();
    const existingIndex = cart.findIndex(
      (item) =>
        item.productId === productId &&
        item.size === chosenSize &&
        item.color === chosenColor,
    );

    if (existingIndex > -1) {
      const newQuantity = cart[existingIndex].quantity + quantity;
      if (newQuantity > product.stock) {
        showToast(`Only ${product.stock} items available in stock`, "warning");
        return false;
      }
      cart[existingIndex].quantity = newQuantity;
    } else {
      if (quantity > product.stock) {
        showToast(`Only ${product.stock} items available in stock`, "warning");
        return false;
      }
      cart.push({
        id: generateId("cart_"),
        productId,
        size: chosenSize,
        color: chosenColor,
        quantity,
        addedAt: new Date().toISOString(),
      });
    }

    this.saveCart(cart);
    showToast(
      `${product.name} (${[chosenSize, chosenColor].filter(Boolean).join(", ")}) added to bag`,
      "success",
    );
    return true;
  },

  remove(cartItemId) {
    const cart = this.getCart();
    const item = cart.find((i) => i.id === cartItemId);
    const product = item ? PRODUCTS.find((p) => p.id === item.productId) : null;

    const newCart = cart.filter((i) => i.id !== cartItemId);
    this.saveCart(newCart);

    if (product) {
      showToast(`${product.name} removed from bag`, "info");
    }

    renderCart();
    if ($("#checkout-items")) {
      renderCheckoutItems();
      updateCheckoutTotals();
    }
  },

  updateQuantity(cartItemId, quantity) {
    if (quantity < 1) {
      this.remove(cartItemId);
      return false;
    }

    const cart = this.getCart();
    const item = cart.find((i) => i.id === cartItemId);
    if (!item) return false;

    const product = PRODUCTS.find((p) => p.id === item.productId);
    if (!product) return false;

    if (quantity > product.stock) {
      showToast(`Only ${product.stock} items available in stock`, "warning");
      return false;
    }

    item.quantity = quantity;
    this.saveCart(cart);
    return true;
  },

  getSubtotal() {
    return this.getCart().reduce((total, item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      if (!product) return total;
      const price = product.salePrice || product.price;
      return total + price * item.quantity;
    }, 0);
  },

  getCount() {
    return this.getCart().reduce((count, item) => count + item.quantity, 0);
  },

  clear() {
    this.saveCart([]);
  },

  updateCartCount() {
    const count = this.getCount();
    $$(".cart-count").forEach((el) => {
      el.textContent = count;
      el.style.display = count > 0 ? "inline-flex" : "none";
    });
  },

  getCartWithDetails() {
    return this.getCart()
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        if (!product) return null;
        const price = product.salePrice || product.price;
        return {
          ...item,
          product,
          price,
          total: price * item.quantity,
        };
      })
      .filter(Boolean);
  },
};

// ============================================================
// WISHLIST MANAGEMENT
// ============================================================
const Wishlist = {
  getWishlist() {
    try {
      const wishlist = localStorage.getItem(CONFIG.storageKeys.wishlist);
      return wishlist ? JSON.parse(wishlist) : [];
    } catch (e) {
      return [];
    }
  },

  saveWishlist(wishlist) {
    try {
      localStorage.setItem(
        CONFIG.storageKeys.wishlist,
        JSON.stringify(wishlist),
      );
      this.updateWishlistCount();
      window.dispatchEvent(
        new CustomEvent("wishlistUpdated", { detail: wishlist }),
      );
    } catch (e) {
      console.error("Error saving wishlist:", e);
    }
  },

  toggle(productId) {
    const wishlist = this.getWishlist();
    const index = wishlist.indexOf(productId);
    const product = PRODUCTS.find((p) => p.id === productId);

    if (index > -1) {
      wishlist.splice(index, 1);
      showToast(
        `${product ? product.name : "Item"} removed from wishlist`,
        "info",
      );
    } else {
      wishlist.push(productId);
      showToast(
        `${product ? product.name : "Item"} saved to wishlist`,
        "success",
      );
    }

    this.saveWishlist(wishlist);
    this.updateWishlistButtons();
    renderWishlistDrawer();
  },

  isInWishlist(productId) {
    return this.getWishlist().includes(productId);
  },

  updateWishlistCount() {
    const count = this.getWishlist().length;
    $$(".wishlist-count").forEach((el) => {
      el.textContent = count;
      el.style.display = count > 0 ? "inline-flex" : "none";
    });
  },

  updateWishlistButtons() {
    $$(".product-wishlist").forEach((btn) => {
      const productId = parseInt(btn.dataset.productId, 10);
      const active = this.isInWishlist(productId);
      btn.classList.toggle("active", active);
      btn.setAttribute(
        "aria-label",
        active ? "Remove from wishlist" : "Add to wishlist",
      );
      const icon = btn.querySelector("i");
      if (icon) {
        icon.className = active ? "bi bi-heart-fill" : "bi bi-heart";
      }
    });
  },
};

// ============================================================
// SHARED MODALS INJECTION (Wishlist, Quick View, Utility Info)
// ============================================================
function ensureGlobalModals() {
  // 1. Wishlist Drawer Modal
  if (!$("#wishlistModal")) {
    document.body.insertAdjacentHTML(
      "beforeend",
      `
      <div class="modal fade drawer-modal" id="wishlistModal" tabindex="-1" aria-labelledby="wishlistModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog-scrollable">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title" id="wishlistModalLabel"><i class="bi bi-heart text-terracotta me-2"></i>Saved Items</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body">
              <div id="wishlist-empty" class="cart-empty" style="display: none;">
                <i class="bi bi-heart"></i>
                <h5>Your wishlist is empty</h5>
                <p class="text-muted small">Tap the heart icon on any piece to save it for later.</p>
                <a href="shop.html" class="btn btn-primary btn-sm mt-2" data-bs-dismiss="modal">Browse Collection</a>
              </div>
              <div id="wishlist-items" class="cart-items"></div>
            </div>
          </div>
        </div>
      </div>
    `,
    );
  }

  // 2. Product Quick View Modal
  if (!$("#quickViewModal")) {
    document.body.insertAdjacentHTML(
      "beforeend",
      `
      <div class="modal fade quick-view-modal" id="quickViewModal" tabindex="-1" aria-labelledby="qv-title" aria-hidden="true">
        <div class="modal-dialog modal-lg modal-dialog-centered">
          <div class="modal-content">
            <div class="modal-header border-0 pb-0">
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body pt-2 pb-4 px-4" id="quick-view-body"></div>
          </div>
        </div>
      </div>
    `,
    );
  }

  // 3. Utility Info Modal (Size Guide, Shipping, Returns, Legal)
  if (!$("#infoModal")) {
    document.body.insertAdjacentHTML(
      "beforeend",
      `
      <div class="modal fade utility-modal" id="infoModal" tabindex="-1" aria-labelledby="infoModalTitle" aria-hidden="true">
        <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title" id="infoModalTitle">Information</h5>
              <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body p-4" id="infoModalBody"></div>
          </div>
        </div>
      </div>
    `,
    );
  }
}

const INFO_MODAL_CONTENT = {
  "size-guide": {
    title: "Size Guide (Cambodia & International)",
    html: `
      <p class="text-muted small mb-3">Measurements are in centimeters (cm) and inches. For an oversized drape, choose one size up.</p>
      <h6 class="fw-semibold mb-2">Tops, T-Shirts & Shirts</h6>
      <div class="table-responsive mb-4">
        <table class="table size-guide-table mb-0">
          <thead><tr><th>Size</th><th>Chest (cm)</th><th>Length (cm)</th><th>Shoulder (cm)</th><th>Suggested Weight</th></tr></thead>
          <tbody>
            <tr><td><strong>S</strong></td><td>96 – 100</td><td>67</td><td>43</td><td>48 – 58 kg</td></tr>
            <tr><td><strong>M</strong></td><td>102 – 106</td><td>69</td><td>45</td><td>58 – 68 kg</td></tr>
            <tr><td><strong>L</strong></td><td>108 – 112</td><td>72</td><td>47</td><td>68 – 78 kg</td></tr>
            <tr><td><strong>XL</strong></td><td>114 – 120</td><td>74</td><td>49</td><td>78 – 90 kg</td></tr>
          </tbody>
        </table>
      </div>
      <h6 class="fw-semibold mb-2">Pants & Shorts (Waist)</h6>
      <div class="table-responsive">
        <table class="table size-guide-table mb-0">
          <thead><tr><th>Waist Size</th><th>Waist (cm)</th><th>Hip (cm)</th><th>Suggested Weight</th></tr></thead>
          <tbody>
            <tr><td><strong>28 (S)</strong></td><td>72 – 75</td><td>92</td><td>50 – 58 kg</td></tr>
            <tr><td><strong>30 (M)</strong></td><td>76 – 79</td><td>96</td><td>58 – 66 kg</td></tr>
            <tr><td><strong>32 (L)</strong></td><td>81 – 84</td><td>100</td><td>66 – 75 kg</td></tr>
            <tr><td><strong>34 (XL)</strong></td><td>86 – 89</td><td>104</td><td>75 – 84 kg</td></tr>
            <tr><td><strong>36</strong></td><td>91 – 94</td><td>108</td><td>84 – 94 kg</td></tr>
          </tbody>
        </table>
      </div>`,
  },
  "shipping-info": {
    title: "Nationwide Shipping & Delivery",
    html: `
      <p class="text-muted small">We deliver across all 25 provinces in Cambodia with trusted local couriers.</p>
      <div class="row g-3 my-2">
        <div class="col-md-4"><div class="p-3 bg-light rounded-3 border"><strong>Phnom Penh</strong><div class="text-terracotta fw-bold my-1">$1.50</div><small class="text-muted">1–2 business days</small></div></div>
        <div class="col-md-4"><div class="p-3 bg-light rounded-3 border"><strong>Nearby Provinces</strong><div class="text-terracotta fw-bold my-1">$2.50</div><small class="text-muted">Kandal, Takeo, Kampong Speu, Prey Veng, Svay Rieng (2–3 days)</small></div></div>
        <div class="col-md-4"><div class="p-3 bg-light rounded-3 border"><strong>Other Provinces</strong><div class="text-terracotta fw-bold my-1">$3.50</div><small class="text-muted">Siem Reap, Battambang, Kampot & all provinces (3–5 days)</small></div></div>
      </div>
      <div class="alert alert-success mt-3 mb-0 small"><i class="bi bi-truck me-2"></i><strong>Free Delivery:</strong> Orders over <strong>$50.00</strong> qualify for complimentary nationwide shipping!</div>`,
  },
  returns: {
    title: "7-Day Easy Returns & Exchanges",
    html: `
      <p class="small text-muted">Need a different size or color? We make exchanges simple within 7 days of delivery:</p>
      <ul class="small text-muted ps-3" style="list-style: disc;">
        <li class="mb-2">Items must be unworn, unwashed, and have original tags attached.</li>
        <li class="mb-2">Message us on Telegram (<strong>@fashionstore_kh</strong>) with your order ID (e.g., ORD-...).</li>
        <li class="mb-2">Size exchanges in Phnom Penh are picked up within 24–48 hours.</li>
        <li>Refunds are processed back to KHQR/ABA or as store credit within 2 business days of inspection.</li>
      </ul>`,
  },
  privacy: {
    title: "Privacy Policy",
    html: `<p class="small text-muted">Fashion Store Cambodia only collects the contact and delivery details needed to fulfill your order, arrange local delivery, and support returns. Your cart, wishlist, and order history on this storefront are stored locally in your browser.</p>`,
  },
  terms: {
    title: "Terms of Service",
    html: `<p class="small text-muted">Prices are displayed in USD ($) and KHR (៛) at 1 USD = 4,000 KHR. Cash on Delivery (COD) is paid directly to our delivery partner upon inspection; KHQR payments are verified by our team prior to dispatch.</p>`,
  },
};

function openInfoModal(key) {
  const data = INFO_MODAL_CONTENT[key];
  if (!data) return;
  ensureGlobalModals();
  $("#infoModalTitle").textContent = data.title;
  $("#infoModalBody").innerHTML = data.html;
  new bootstrap.Modal($("#infoModal")).show();
}

function initInfoLinks() {
  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-info-modal]");
    if (!trigger) return;
    e.preventDefault();
    openInfoModal(trigger.dataset.infoModal);
  });

  document.addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy-code]");
    if (!copyBtn) return;
    const code = copyBtn.dataset.copyCode;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    showToast(`Promo code "${code}" copied! Apply it at checkout.`, "success");
  });
}

// ============================================================
// CURRENCY MANAGEMENT
// ============================================================
function updateCurrencyDisplay() {
  const currency = getCurrentCurrency();
  $$("[data-currency-selector]").forEach((select) => {
    select.value = currency;
  });

  $$("[data-price-usd]").forEach((el) => {
    const usdPrice = parseFloat(el.dataset.priceUsd);
    if (!isNaN(usdPrice)) el.textContent = formatPrice(usdPrice, currency);
  });

  $$("[data-price-usd-original]").forEach((el) => {
    const usdPrice = parseFloat(el.dataset.priceUsdOriginal);
    if (!isNaN(usdPrice)) el.textContent = formatPrice(usdPrice, currency);
  });
}

function initCurrencySelector() {
  $$("[data-currency-selector]").forEach((select) => {
    select.value = getCurrentCurrency();
    select.addEventListener("change", (e) => {
      setCurrentCurrency(e.target.value);
    });
  });
}

// ============================================================
// PRODUCT RENDERING & QUICK VIEW
// ============================================================
function createProductCard(product, options = {}) {
  const { showAddToCart = true, showWishlist = true } = options;
  const price = product.salePrice || product.price;
  const hasSale = Boolean(
    product.salePrice && product.salePrice < product.price,
  );
  const discountPct = hasSale
    ? Math.round(((product.price - product.salePrice) / product.price) * 100)
    : 0;
  const isNew = product.isNew;
  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;
  const inWishlist = Wishlist.isInWishlist(product.id);
  const fallbackSrc = getProductFallbackImage(product);
  const imageSrc = getProductImageSrc(product);

  const badges = [];
  if (isNew) badges.push('<span class="badge badge-new">New</span>');
  if (hasSale)
    badges.push(`<span class="badge badge-sale">-${discountPct}%</span>`);

  const defaultColor = product.colors?.[0]?.name || "";
  const defaultSize = product.sizes?.[0] || "";

  return `
    <article class="product-card" data-product-id="${product.id}" role="listitem">
      <div class="product-image-wrapper" data-action="quick-view" data-product-id="${product.id}">
        <div class="product-badges">${badges.join("")}</div>
        <img src="${imageSrc}" alt="${escapeHtml(product.name)}" loading="lazy"
             onerror="this.onerror=null;this.src='${fallbackSrc}'">
      </div>
      <div class="product-info">
        <div class="product-meta-top">
          <span class="product-category">${escapeHtml(product.category)}</span>
          ${isOutOfStock ? '<span class="product-stock out-of-stock">Sold Out</span>' : isLowStock ? `<span class="product-stock low-stock">Only ${product.stock} left</span>` : ""}
        </div>
        <h3 class="product-title" data-action="quick-view" data-product-id="${product.id}">${escapeHtml(product.name)}</h3>
        <div class="product-price">
          <span class="price-current" data-price-usd="${price}">${formatPrice(price)}</span>
          ${hasSale ? `<span class="price-original" data-price-usd-original="${product.price}">${formatPrice(product.price)}</span>` : ""}
        </div>

        ${
          product.colors && product.colors.length > 0
            ? `
          <div class="product-colors">
            <span class="product-colors-label">
              <span>Color</span>
              <span class="selected-variant-name" data-color-label>${escapeHtml(defaultColor)}</span>
            </span>
            <div class="color-options">
              ${product.colors
                .map(
                  (color, idx) => `
                <button type="button"
                        class="color-option ${idx === 0 ? "selected" : ""}"
                        style="background-color: ${color.code}${color.border ? `; border-color: ${color.border}` : ""}"
                        data-color="${escapeHtml(color.name)}"
                        data-product-id="${product.id}"
                        aria-label="Select color ${escapeHtml(color.name)}"
                        title="${escapeHtml(color.name)}"></button>
              `,
                )
                .join("")}
            </div>
          </div>
        `
            : ""
        }

        ${
          product.sizes && product.sizes.length > 0
            ? `
          <div class="product-sizes">
            <span class="product-sizes-label">
              <span>Size</span>
              <span class="selected-variant-name" data-size-label>${escapeHtml(defaultSize)}</span>
            </span>
            <div class="size-options">
              ${product.sizes
                .map(
                  (size, idx) => `
                <button type="button"
                        class="size-option ${idx === 0 ? "selected" : ""} ${isOutOfStock ? "disabled" : ""}"
                        data-size="${escapeHtml(size)}"
                        data-product-id="${product.id}"
                        ${isOutOfStock ? "disabled" : ""}
                        aria-label="Select size ${escapeHtml(size)}">
                  ${escapeHtml(size)}
                </button>
              `,
                )
                .join("")}
            </div>
          </div>
        `
            : ""
        }

        ${
          showAddToCart
            ? `
          <div class="product-actions">
            <button type="button"
                    class="btn btn-primary ${isOutOfStock ? "disabled" : ""}"
                    data-action="add-to-cart"
                    data-product-id="${product.id}"
                    ${isOutOfStock ? "disabled" : ""}>
              Add to Bag
            </button>
          </div>
        `
            : ""
        }
      </div>
    </article>
  `;
}

function openQuickView(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  ensureGlobalModals();
  const body = $("#quick-view-body");
  const price = product.salePrice || product.price;
  const hasSale = Boolean(
    product.salePrice && product.salePrice < product.price,
  );
  const inWishlist = Wishlist.isInWishlist(product.id);
  const fallbackSrc = getProductFallbackImage(product);
  const imageSrc = getProductImageSrc(product);

  body.innerHTML = `
    <div class="row g-4 align-items-center">
      <div class="col-md-5">
        <div class="quick-view-image">
          <img src="${imageSrc}" alt="${escapeHtml(product.name)}" onerror="this.onerror=null;this.src='${fallbackSrc}'">
        </div>
      </div>
      <div class="col-md-7">
        <span class="section-eyebrow">${escapeHtml(product.category)}</span>
        <h3 id="qv-title" class="display-serif fw-bold mb-2">${escapeHtml(product.name)}</h3>
        <div class="product-price mb-3">
          <span class="price-current fs-4" data-price-usd="${price}">${formatPrice(price)}</span>
          ${hasSale ? `<span class="price-original" data-price-usd-original="${product.price}">${formatPrice(product.price)}</span>` : ""}
        </div>
        <p class="small text-muted mb-3">${escapeHtml(product.description)}</p>
        <div class="p-2 px-3 bg-light rounded-3 border small mb-3">
          <div><strong>Fabric:</strong> ${escapeHtml(product.fabric || "Premium cotton blend")}</div>
          <div><strong>Care:</strong> ${escapeHtml(product.care || "Machine wash cold")}</div>
        </div>

        <div class="product-colors mb-3">
          <span class="product-colors-label">
            <span>Color</span>
            <span class="selected-variant-name" id="qv-color-name">${escapeHtml(product.colors?.[0]?.name || "")}</span>
          </span>
          <div class="color-options">
            ${(product.colors || [])
              .map(
                (color, idx) => `
              <button type="button"
                      class="color-option qv-color-option ${idx === 0 ? "selected" : ""}"
                      style="background-color: ${color.code}${color.border ? `; border-color: ${color.border}` : ""}"
                      data-color="${escapeHtml(color.name)}"
                      aria-label="Color ${escapeHtml(color.name)}"
                      title="${escapeHtml(color.name)}"></button>
            `,
              )
              .join("")}
          </div>
        </div>

        <div class="product-sizes mb-3">
          <span class="product-sizes-label">
            <span>Size <a href="#" class="ms-2 small text-decoration-underline" data-info-modal="size-guide">Size Guide</a></span>
            <span class="selected-variant-name" id="qv-size-name">${escapeHtml(product.sizes?.[0] || "")}</span>
          </span>
          <div class="size-options">
            ${(product.sizes || [])
              .map(
                (size, idx) => `
              <button type="button"
                      class="size-option qv-size-option ${idx === 0 ? "selected" : ""}"
                      data-size="${escapeHtml(size)}">${escapeHtml(size)}</button>
            `,
              )
              .join("")}
          </div>
        </div>

        <div class="d-flex align-items-center gap-2 mt-4">
          <div class="quantity-control">
            <button type="button" class="quantity-btn" id="qv-qty-dec" aria-label="Decrease quantity"><i class="bi bi-dash"></i></button>
            <input type="number" class="quantity-input" id="qv-qty" value="1" min="1" max="${product.stock}" readonly>
            <button type="button" class="quantity-btn" id="qv-qty-inc" aria-label="Increase quantity"><i class="bi bi-plus"></i></button>
          </div>
          <button type="button" class="btn btn-primary flex-grow-1" id="qv-add-btn">
            <i class="bi bi-bag-plus"></i> Add to Bag
          </button>
          <button type="button" class="btn btn-secondary" id="qv-wish-btn" aria-label="Toggle wishlist">
            <i class="bi bi-heart${inWishlist ? "-fill text-danger" : ""}"></i>
          </button>
        </div>
      </div>
    </div>
  `;

  $$(".qv-color-option", body).forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".qv-color-option", body).forEach((b) =>
        b.classList.remove("selected"),
      );
      btn.classList.add("selected");
      $("#qv-color-name").textContent = btn.dataset.color;
    });
  });

  $$(".qv-size-option", body).forEach((btn) => {
    btn.addEventListener("click", () => {
      $$(".qv-size-option", body).forEach((b) =>
        b.classList.remove("selected"),
      );
      btn.classList.add("selected");
      $("#qv-size-name").textContent = btn.dataset.size;
    });
  });

  const qtyInput = $("#qv-qty", body);
  $("#qv-qty-dec", body).addEventListener("click", () => {
    const val = parseInt(qtyInput.value, 10) || 1;
    if (val > 1) qtyInput.value = val - 1;
  });
  $("#qv-qty-inc", body).addEventListener("click", () => {
    const val = parseInt(qtyInput.value, 10) || 1;
    if (val < product.stock) qtyInput.value = val + 1;
  });

  const modalEl = $("#quickViewModal");
  const modal = bootstrap.Modal.getOrCreateInstance(modalEl);

  $("#qv-add-btn", body).addEventListener("click", () => {
    const size = $(".qv-size-option.selected", body)?.dataset.size || null;
    const color = $(".qv-color-option.selected", body)?.dataset.color || null;
    const qty = parseInt(qtyInput.value, 10) || 1;
    if (Cart.add(product.id, qty, size, color)) {
      modal.hide();
    }
  });

  $("#qv-wish-btn", body).addEventListener("click", () => {
    Wishlist.toggle(product.id);
    const active = Wishlist.isInWishlist(product.id);
    $("#qv-wish-btn i", body).className = active
      ? "bi bi-heart-fill text-danger"
      : "bi bi-heart";
  });

  modal.show();
}

function renderProducts(
  products = PRODUCTS,
  containerSelector = ".product-grid",
) {
  const container = $(containerSelector);
  if (!container) return;

  if (products.length === 0) {
    container.innerHTML = `
      <div class="empty-products-state">
        <i class="bi bi-search display-4 text-muted"></i>
        <h4 class="mt-3">No matching products found</h4>
        <p class="text-muted small mb-3">Try clearing one of your filters or searching another keyword.</p>
        <button type="button" class="btn btn-outline btn-sm" id="empty-reset-filters">
          <i class="bi bi-arrow-counterclockwise"></i> Reset All Filters
        </button>
      </div>
    `;
    const resetBtn = $("#empty-reset-filters", container);
    if (resetBtn) resetBtn.addEventListener("click", resetAllShopFilters);
    return;
  }

  container.innerHTML = products.map((p) => createProductCard(p)).join("");
  attachProductCardEvents(container);
  Wishlist.updateWishlistButtons();
}

function attachProductCardEvents(scope = document) {
  $$('[data-action="add-to-cart"]', scope).forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const productId = parseInt(btn.dataset.productId, 10);
      const card = btn.closest(".product-card");
      const size =
        card?.querySelector(".size-option.selected")?.dataset.size || null;
      const color =
        card?.querySelector(".color-option.selected")?.dataset.color || null;

      if (Cart.add(productId, 1, size, color)) {
        const originalHtml = btn.innerHTML;
        btn.innerHTML = '<i class="bi bi-check2"></i> Added';
        btn.classList.add("btn-success");
        setTimeout(() => {
          btn.innerHTML = originalHtml;
          btn.classList.remove("btn-success");
        }, 1000);
      }
    });
  });

  $$('[data-action="quick-view"]', scope).forEach((el) => {
    el.addEventListener("click", (e) => {
      if (
        e.target.closest(".product-wishlist") ||
        e.target.closest(".product-quick-view-btn")
      ) {
        if (!el.classList.contains("product-quick-view-btn")) return;
      }
      e.preventDefault();
      e.stopPropagation();
      const productId = parseInt(el.dataset.productId, 10);
      openQuickView(productId);
    });
  });

  $$(".product-wishlist", scope).forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const productId = parseInt(btn.dataset.productId, 10);
      Wishlist.toggle(productId);
    });
  });

  $$(".color-option", scope).forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const card = btn.closest(".product-card");
      card
        ?.querySelectorAll(".color-option")
        .forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      const label = card?.querySelector("[data-color-label]");
      if (label) label.textContent = btn.dataset.color;
    });
  });

  $$(".size-option:not(.disabled)", scope).forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const card = btn.closest(".product-card");
      card
        ?.querySelectorAll(".size-option")
        .forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      const label = card?.querySelector("[data-size-label]");
      if (label) label.textContent = btn.dataset.size;
    });
  });
}

// ============================================================
// SHOP PAGE FUNCTIONALITY
// ============================================================
const shopState = {
  searchQuery: "",
  selectedCategory: "all",
  selectedSizes: [],
  selectedColors: [],
  priceRange: { min: 0, max: 100 },
  sortBy: "default",
};

function initShopPage() {
  const shopGrid = $("#shop-product-grid");
  if (!shopGrid) return;

  updateDynamicCategoryCounts();
  initCategoryFilters();
  initSizeFilters();
  initColorFilters();
  initPriceFilter();
  initSorting();
  initSearch();
  initMobileFilters();

  const clearBtn = $("#clear-filters");
  if (clearBtn) {
    clearBtn.addEventListener("click", resetAllShopFilters);
  }

  // Handle URL params before initial render
  const urlParams = new URLSearchParams(window.location.search);
  const categoryParam = urlParams.get("category");
  const filterParam = urlParams.get("filter");

  if (categoryParam) {
    const radio = $(
      `input[data-filter-category="${CSS.escape(categoryParam)}"]`,
    );
    if (radio) {
      radio.checked = true;
      shopState.selectedCategory = categoryParam;
    }
  }
  if (filterParam === "newest") {
    shopState.sortBy = "newest";
    const sortSelect = $("#sort-select");
    if (sortSelect) sortSelect.value = "newest";
  }

  applyFiltersAndRender();
}

function updateDynamicCategoryCounts() {
  const counts = { all: PRODUCTS.length };
  PRODUCTS.forEach((p) => {
    counts[p.category] = (counts[p.category] || 0) + 1;
  });
  const map = {
    "count-all": counts.all,
    "count-tshirts": counts["T-Shirts"] || 0,
    "count-shirts": counts["Shirts"] || 0,
    "count-pants": counts["Pants"] || 0,
    "count-shorts": counts["Shorts"] || 0,
  };
  Object.entries(map).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  });
}

function initCategoryFilters() {
  $$("input[data-filter-category]").forEach((radio) => {
    radio.addEventListener("change", () => {
      shopState.selectedCategory = radio.value;
      applyFiltersAndRender();
    });
  });
}

function initSizeFilters() {
  $$("[data-filter-size]").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      shopState.selectedSizes = $$("[data-filter-size]:checked").map(
        (cb) => cb.value,
      );
      applyFiltersAndRender();
    });
  });
}

function initColorFilters() {
  $$("[data-filter-color]").forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      shopState.selectedColors = $$("[data-filter-color]:checked").map(
        (cb) => cb.value,
      );
      applyFiltersAndRender();
    });
  });
}

function initPriceFilter() {
  const minInput = $("#price-min");
  const maxInput = $("#price-max");
  const sliderMin = $("#price-slider-min");
  const sliderMax = $("#price-slider-max");

  if (!minInput || !maxInput) return;

  const syncAndApply = debounce(() => {
    let minVal = Math.max(0, parseFloat(minInput.value) || 0);
    let maxVal = parseFloat(maxInput.value);
    if (isNaN(maxVal)) maxVal = 100;
    if (minVal > maxVal) [minVal, maxVal] = [maxVal, minVal];

    shopState.priceRange.min = minVal;
    shopState.priceRange.max = maxVal;
    if (sliderMin) sliderMin.value = minVal;
    if (sliderMax) sliderMax.value = maxVal;
    $$(".price-preset-btn").forEach((b) => b.classList.remove("active"));
    applyFiltersAndRender();
  }, 220);

  minInput.addEventListener("input", syncAndApply);
  maxInput.addEventListener("input", syncAndApply);

  if (sliderMin && sliderMax) {
    sliderMin.addEventListener("input", () => {
      if (parseFloat(sliderMin.value) > parseFloat(sliderMax.value)) {
        sliderMin.value = sliderMax.value;
      }
      minInput.value = sliderMin.value;
      syncAndApply();
    });
    sliderMax.addEventListener("input", () => {
      if (parseFloat(sliderMax.value) < parseFloat(sliderMin.value)) {
        sliderMax.value = sliderMin.value;
      }
      maxInput.value = sliderMax.value;
      syncAndApply();
    });
  }

  $$(".price-preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const min = parseFloat(btn.dataset.min) || 0;
      const max = parseFloat(btn.dataset.max) || 100;
      minInput.value = min;
      maxInput.value = max;
      if (sliderMin) sliderMin.value = min;
      if (sliderMax) sliderMax.value = max;
      shopState.priceRange = { min, max };
      $$(".price-preset-btn").forEach((b) =>
        b.classList.toggle("active", b === btn),
      );
      applyFiltersAndRender();
    });
  });
}

function initSorting() {
  const sortSelect = $("#sort-select");
  if (!sortSelect) return;

  sortSelect.addEventListener("change", (e) => {
    shopState.sortBy = e.target.value;
    applyFiltersAndRender();
  });
}

function initSearch() {
  const searchInput = $("#search-input");
  const clearSearchBtn = $("#search-clear");
  if (!searchInput) return;

  const debouncedSearch = debounce((query) => {
    shopState.searchQuery = query.toLowerCase().trim();
    applyFiltersAndRender();
  }, 220);

  searchInput.addEventListener("input", (e) => {
    if (clearSearchBtn) {
      clearSearchBtn.classList.toggle("visible", e.target.value.length > 0);
    }
    debouncedSearch(e.target.value);
  });

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
      searchInput.value = "";
      clearSearchBtn.classList.remove("visible");
      shopState.searchQuery = "";
      applyFiltersAndRender();
      searchInput.focus();
    });
  }
}

function initMobileFilters() {
  const toggleBtn = $("#mobile-filters-toggle");
  const sidebar = $("#filters-sidebar");
  const overlay = $("#filters-overlay");
  const closeBtn = $("#filters-close");

  if (!toggleBtn || !sidebar) return;

  const setOpen = (isOpen) => {
    sidebar.classList.toggle("open", isOpen);
    if (overlay) overlay.classList.toggle("open", isOpen);
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  };

  toggleBtn.addEventListener("click", () =>
    setOpen(!sidebar.classList.contains("open")),
  );
  if (overlay) overlay.addEventListener("click", () => setOpen(false));
  if (closeBtn) closeBtn.addEventListener("click", () => setOpen(false));
}

function resetAllShopFilters() {
  shopState.searchQuery = "";
  shopState.selectedCategory = "all";
  shopState.selectedSizes = [];
  shopState.selectedColors = [];
  shopState.priceRange = { min: 0, max: 100 };
  shopState.sortBy = "default";

  const searchInput = $("#search-input");
  if (searchInput) searchInput.value = "";
  const clearSearchBtn = $("#search-clear");
  if (clearSearchBtn) clearSearchBtn.classList.remove("visible");

  const allRadio = $('input[data-filter-category="all"]');
  if (allRadio) allRadio.checked = true;

  $$("[data-filter-size], [data-filter-color]").forEach((cb) => {
    cb.checked = false;
  });

  const minInput = $("#price-min");
  const maxInput = $("#price-max");
  const sliderMin = $("#price-slider-min");
  const sliderMax = $("#price-slider-max");
  if (minInput) minInput.value = "0";
  if (maxInput) maxInput.value = "100";
  if (sliderMin) sliderMin.value = "0";
  if (sliderMax) sliderMax.value = "100";
  $$(".price-preset-btn").forEach((b) => b.classList.remove("active"));

  const sortSelect = $("#sort-select");
  if (sortSelect) sortSelect.value = "default";

  applyFiltersAndRender();
}

function renderActiveFilterPills() {
  const container = $("#active-filters");
  const clearBtn = $("#clear-filters");
  const mobileBadge = $("#mobile-filter-count");

  const pills = [];
  if (shopState.selectedCategory !== "all") {
    pills.push({
      type: "category",
      value: shopState.selectedCategory,
      label: `Category: ${shopState.selectedCategory}`,
    });
  }
  shopState.selectedSizes.forEach((s) =>
    pills.push({ type: "size", value: s, label: `Size: ${s}` }),
  );
  shopState.selectedColors.forEach((c) =>
    pills.push({ type: "color", value: c, label: `Color: ${c}` }),
  );
  if (shopState.priceRange.min > 0 || shopState.priceRange.max < 100) {
    pills.push({
      type: "price",
      value: "price",
      label: `Price: $${shopState.priceRange.min} – $${shopState.priceRange.max}`,
    });
  }
  if (shopState.searchQuery) {
    pills.push({
      type: "search",
      value: "search",
      label: `"${shopState.searchQuery}"`,
    });
  }

  if (clearBtn)
    clearBtn.style.display = pills.length > 0 ? "inline-flex" : "none";
  if (mobileBadge) {
    mobileBadge.textContent = pills.length;
    mobileBadge.style.display = pills.length > 0 ? "inline-block" : "none";
  }

  if (!container) return;
  if (pills.length === 0) {
    container.style.display = "none";
    container.innerHTML = "";
    return;
  }

  container.style.display = "flex";
  container.innerHTML =
    pills
      .map(
        (pill) => `
    <button type="button" class="active-filter-pill" data-remove-type="${pill.type}" data-remove-value="${escapeHtml(pill.value)}">
      <span>${escapeHtml(pill.label)}</span>
      <i class="bi bi-x-lg" aria-hidden="true"></i>
    </button>
  `,
      )
      .join("") +
    `<button type="button" class="btn btn-ghost btn-sm text-decoration-underline" id="pills-clear-all">Clear all</button>`;

  $$(".active-filter-pill", container).forEach((btn) => {
    btn.addEventListener("click", () => {
      const { removeType, removeValue } = btn.dataset;
      if (removeType === "category") {
        shopState.selectedCategory = "all";
        const allRadio = $('input[data-filter-category="all"]');
        if (allRadio) allRadio.checked = true;
      } else if (removeType === "size") {
        shopState.selectedSizes = shopState.selectedSizes.filter(
          (s) => s !== removeValue,
        );
        const cb = $(`[data-filter-size][value="${CSS.escape(removeValue)}"]`);
        if (cb) cb.checked = false;
      } else if (removeType === "color") {
        shopState.selectedColors = shopState.selectedColors.filter(
          (c) => c !== removeValue,
        );
        const cb = $(`[data-filter-color][value="${CSS.escape(removeValue)}"]`);
        if (cb) cb.checked = false;
      } else if (removeType === "price") {
        shopState.priceRange = { min: 0, max: 100 };
        if ($("#price-min")) $("#price-min").value = "0";
        if ($("#price-max")) $("#price-max").value = "100";
        if ($("#price-slider-min")) $("#price-slider-min").value = "0";
        if ($("#price-slider-max")) $("#price-slider-max").value = "100";
        $$(".price-preset-btn").forEach((b) => b.classList.remove("active"));
      } else if (removeType === "search") {
        shopState.searchQuery = "";
        if ($("#search-input")) $("#search-input").value = "";
        if ($("#search-clear")) $("#search-clear").classList.remove("visible");
      }
      applyFiltersAndRender();
    });
  });

  const clearAllBtn = $("#pills-clear-all", container);
  if (clearAllBtn) clearAllBtn.addEventListener("click", resetAllShopFilters);
}

function applyFiltersAndRender() {
  let filtered = [...PRODUCTS];

  if (shopState.searchQuery) {
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(shopState.searchQuery) ||
        p.category.toLowerCase().includes(shopState.searchQuery) ||
        p.description.toLowerCase().includes(shopState.searchQuery),
    );
  }

  if (shopState.selectedCategory !== "all") {
    filtered = filtered.filter(
      (p) => p.category === shopState.selectedCategory,
    );
  }

  if (shopState.selectedSizes.length > 0) {
    filtered = filtered.filter(
      (p) =>
        p.sizes && p.sizes.some((s) => shopState.selectedSizes.includes(s)),
    );
  }

  if (shopState.selectedColors.length > 0) {
    filtered = filtered.filter(
      (p) =>
        p.colors &&
        p.colors.some((c) => shopState.selectedColors.includes(c.name)),
    );
  }

  filtered = filtered.filter((p) => {
    const price = p.salePrice || p.price;
    return (
      price >= shopState.priceRange.min && price <= shopState.priceRange.max
    );
  });

  filtered = sortProducts(filtered, shopState.sortBy);

  const resultsInfo = $("#results-info");
  if (resultsInfo) {
    resultsInfo.textContent = `Showing ${filtered.length} of ${PRODUCTS.length} products`;
  }

  renderActiveFilterPills();
  renderProducts(filtered, "#shop-product-grid");
}

function sortProducts(products, sortBy) {
  const sorted = [...products];
  switch (sortBy) {
    case "price-low":
      return sorted.sort(
        (a, b) => (a.salePrice || a.price) - (b.salePrice || b.price),
      );
    case "price-high":
      return sorted.sort(
        (a, b) => (b.salePrice || b.price) - (a.salePrice || a.price),
      );
    case "newest":
      return sorted.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    case "name-az":
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    case "name-za":
      return sorted.sort((a, b) => b.name.localeCompare(a.name));
    default:
      return sorted;
  }
}

// ============================================================
// CART DRAWER & WISHLIST DRAWER
// ============================================================
function renderCart() {
  const container = $("#cart-items");
  const emptyState = $("#cart-empty");
  const summary = $("#cart-summary");
  const subtotalEl = $("#cart-subtotal");
  const totalEl = $("#cart-total");
  const progressWrap = $("#cart-shipping-progress");

  if (!container) return;

  const cartItems = Cart.getCartWithDetails();
  const subtotal = Cart.getSubtotal();

  if (progressWrap) {
    if (cartItems.length === 0) {
      progressWrap.style.display = "none";
    } else {
      progressWrap.style.display = "block";
      const remaining = Math.max(0, CONFIG.freeShippingThreshold - subtotal);
      const pct = Math.min(
        100,
        Math.round((subtotal / CONFIG.freeShippingThreshold) * 100),
      );
      const textEl = $("#cart-shipping-text");
      const fillEl = $("#cart-shipping-fill");
      if (textEl) {
        textEl.innerHTML =
          remaining === 0
            ? '<i class="bi bi-check-circle-fill text-success"></i> <span>You unlocked <strong>FREE delivery</strong> nationwide!</span>'
            : `<i class="bi bi-truck"></i> <span>Add <strong>${formatPrice(remaining)}</strong> more for free delivery</span>`;
      }
      if (fillEl) fillEl.style.width = `${pct}%`;
    }
  }

  if (cartItems.length === 0) {
    container.innerHTML = "";
    if (emptyState) emptyState.style.display = "flex";
    if (summary) summary.style.display = "none";
    return;
  }

  if (emptyState) emptyState.style.display = "none";
  if (summary) summary.style.display = "flex";

  container.innerHTML = cartItems
    .map((item) => {
      const fallbackSrc = getProductFallbackImage(item.product);
      const imageSrc = getProductImageSrc(item.product);
      return `
      <div class="cart-item" data-cart-id="${item.id}">
        <div class="cart-item-image">
          <img src="${imageSrc}" alt="${escapeHtml(item.product.name)}" loading="lazy"
               onerror="this.onerror=null;this.src='${fallbackSrc}'">
        </div>
        <div class="cart-item-details">
          <h4 class="cart-item-title">${escapeHtml(item.product.name)}</h4>
          <div class="cart-item-meta">
            ${item.size ? `<span>Size: ${escapeHtml(item.size)}</span>` : ""}
            ${item.color ? `<span>Color: ${escapeHtml(item.color)}</span>` : ""}
          </div>
          <div class="cart-item-price" data-price-usd="${item.total}">${formatPrice(item.total)}</div>
          <div class="cart-item-actions">
            <div class="quantity-control">
              <button type="button" class="quantity-btn" data-action="decrease" aria-label="Decrease quantity"><i class="bi bi-dash"></i></button>
              <input type="number" class="quantity-input" value="${item.quantity}" min="1" max="${item.product.stock}" data-action="quantity" aria-label="Quantity" readonly>
              <button type="button" class="quantity-btn" data-action="increase" aria-label="Increase quantity"><i class="bi bi-plus"></i></button>
            </div>
            <button type="button" class="cart-item-remove" data-action="remove" aria-label="Remove ${escapeHtml(item.product.name)}"><i class="bi bi-trash3"></i></button>
          </div>
        </div>
      </div>
    `;
    })
    .join("");

  if (subtotalEl) subtotalEl.textContent = formatPrice(subtotal);
  if (totalEl) totalEl.textContent = formatPrice(subtotal);

  attachCartEvents();
}

function attachCartEvents() {
  $$('[data-action="increase"]', $("#cart-items")).forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".cart-item");
      const cartId = item.dataset.cartId;
      const input = item.querySelector('[data-action="quantity"]');
      const newQty = parseInt(input.value, 10) + 1;
      if (Cart.updateQuantity(cartId, newQty)) {
        renderCart();
        if ($("#checkout-items")) {
          renderCheckoutItems();
          updateCheckoutTotals();
        }
      }
    });
  });

  $$('[data-action="decrease"]', $("#cart-items")).forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".cart-item");
      const cartId = item.dataset.cartId;
      const input = item.querySelector('[data-action="quantity"]');
      const newQty = parseInt(input.value, 10) - 1;
      if (Cart.updateQuantity(cartId, newQty)) {
        renderCart();
        if ($("#checkout-items")) {
          renderCheckoutItems();
          updateCheckoutTotals();
        }
      }
    });
  });

  $$('[data-action="remove"]', $("#cart-items")).forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".cart-item");
      Cart.remove(item.dataset.cartId);
    });
  });
}

function initCartModal() {
  const cartModal = $("#cartModal");
  if (!cartModal) return;

  // Inject free shipping progress bar above cart items if not present
  const modalBody = cartModal.querySelector(".modal-body");
  if (modalBody && !$("#cart-shipping-progress", modalBody)) {
    modalBody.insertAdjacentHTML(
      "afterbegin",
      `
      <div id="cart-shipping-progress" class="free-shipping-progress" style="display: none;">
        <div id="cart-shipping-text" class="free-shipping-text"></div>
        <div class="free-shipping-bar"><div id="cart-shipping-fill" class="free-shipping-fill" style="width: 0%;"></div></div>
      </div>
    `,
    );
  }

  cartModal.addEventListener("show.bs.modal", renderCart);

  const checkoutBtn = $("#cart-checkout-btn");
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      const cart = Cart.getCart();
      if (cart.length === 0) {
        showToast("Your cart is empty", "warning");
        return;
      }
      const modal = bootstrap.Modal.getInstance(cartModal);
      if (modal) modal.hide();
      window.location.href = "checkout.html";
    });
  }
}

function renderWishlistDrawer() {
  const container = $("#wishlist-items");
  const empty = $("#wishlist-empty");
  if (!container || !empty) return;

  const ids = Wishlist.getWishlist();
  const products = ids
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  if (products.length === 0) {
    container.innerHTML = "";
    empty.style.display = "flex";
    return;
  }

  empty.style.display = "none";
  container.innerHTML = products
    .map((p) => {
      const price = p.salePrice || p.price;
      const fallbackSrc = getProductFallbackImage(p);
      const imageSrc = getProductImageSrc(p);
      return `
      <div class="cart-item" data-product-id="${p.id}">
        <div class="cart-item-image">
          <img src="${imageSrc}" alt="${escapeHtml(p.name)}" onerror="this.onerror=null;this.src='${fallbackSrc}'">
        </div>
        <div class="cart-item-details">
          <h4 class="cart-item-title">${escapeHtml(p.name)}</h4>
          <div class="cart-item-price" data-price-usd="${price}">${formatPrice(price)}</div>
          <div class="d-flex gap-2 mt-2">
            <button type="button" class="btn btn-primary btn-sm flex-grow-1" data-wish-add="${p.id}">
              <i class="bi bi-bag-plus"></i> Move to Bag
            </button>
            <button type="button" class="cart-item-remove" data-wish-remove="${p.id}" aria-label="Remove from wishlist">
              <i class="bi bi-trash3"></i>
            </button>
          </div>
        </div>
      </div>
    `;
    })
    .join("");

  $$("[data-wish-add]", container).forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.wishAdd, 10);
      Cart.add(id, 1);
    });
  });

  $$("[data-wish-remove]", container).forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.wishRemove, 10);
      Wishlist.toggle(id);
    });
  });
}

function initWishlistModal() {
  ensureGlobalModals();
  const modalEl = $("#wishlistModal");
  if (modalEl) {
    modalEl.addEventListener("show.bs.modal", renderWishlistDrawer);
  }
}

// ============================================================
// CHECKOUT PAGE FUNCTIONALITY
// ============================================================
const checkoutState = {
  promoCode: null,
  promoDiscount: 0,
  freeShipping: false,
  selectedPayment: "cod",
  deliveryZone: "default",
  previewReference: generateId("ORD-"),
};

function initCheckoutPage() {
  const checkoutPage =
    document.body.classList.contains("checkout-page") || $("#checkout-form");
  if (!checkoutPage) return;

  renderCheckoutItems();
  initCheckoutSteps();
  initPromoCode();
  initPaymentMethods();
  initDeliveryCalculation();
  initCheckoutForm();
  updateCheckoutTotals();

  window.addEventListener("cartUpdated", () => {
    renderCheckoutItems();
    updateCheckoutTotals();
  });
}

function renderCheckoutItems() {
  const container = $("#checkout-items");
  if (!container) return;

  const cartItems = Cart.getCartWithDetails();
  const nextBtn = $("[data-checkout-next]");

  if (cartItems.length === 0) {
    container.innerHTML = `
      <div class="text-center py-4">
        <i class="bi bi-bag-x fs-2 text-muted"></i>
        <p class="small text-muted mt-2 mb-3">Your shopping bag is currently empty.</p>
        <a href="shop.html" class="btn btn-primary btn-sm">Browse Products</a>
      </div>
    `;
    if (nextBtn) nextBtn.disabled = true;
    return;
  }

  if (nextBtn) nextBtn.disabled = false;

  container.innerHTML = cartItems
    .map((item) => {
      const fallbackSrc = getProductFallbackImage(item.product);
      const imageSrc = getProductImageSrc(item.product);
      return `
      <div class="order-item" data-cart-id="${item.id}">
        <div class="order-item-image">
          <img src="${imageSrc}" alt="${escapeHtml(item.product.name)}" loading="lazy"
               onerror="this.onerror=null;this.src='${fallbackSrc}'">
        </div>
        <div class="order-item-details">
          <h5 class="order-item-title">${escapeHtml(item.product.name)}</h5>
          <div class="order-item-meta">
            ${item.size ? `Size: ${escapeHtml(item.size)}` : ""}
            ${item.color ? ` • ${escapeHtml(item.color)}` : ""}
            • Qty: ${item.quantity}
          </div>
        </div>
        <div class="order-item-price" data-price-usd="${item.total}">${formatPrice(item.total)}</div>
      </div>
    `;
    })
    .join("");
}

function initCheckoutSteps() {
  const steps = $$(".checkout-steps .step");
  const sections = $$(".checkout-form-section");
  if (steps.length === 0 || sections.length === 0) return;

  let currentStep = 0;

  function showStep(stepIndex) {
    steps.forEach((step, i) => {
      step.classList.remove("active", "completed");
      if (i < stepIndex) step.classList.add("completed");
      if (i === stepIndex) {
        step.classList.add("active");
        step.setAttribute("aria-current", "step");
      } else {
        step.removeAttribute("aria-current");
      }
    });

    sections.forEach((section, i) => {
      section.classList.toggle("d-none", i !== stepIndex);
      section.style.display = i === stepIndex ? "block" : "none";
    });

    currentStep = stepIndex;

    if (stepIndex === 1) updateKhqrDetails();
    if (stepIndex === 2) updateOrderReview();

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  $$("[data-checkout-next]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      if (Cart.getCount() === 0) {
        showToast(
          "Your cart is empty. Add items before checking out.",
          "warning",
        );
        return;
      }
      if (!validateCheckoutStep(currentStep)) return;
      if (currentStep < sections.length - 1) {
        showStep(currentStep + 1);
      }
    });
  });

  $$("[data-checkout-prev]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      if (currentStep > 0) {
        showStep(currentStep - 1);
      }
    });
  });

  steps.forEach((step, idx) => {
    step.addEventListener("click", () => {
      if (idx < currentStep) showStep(idx);
    });
  });

  const placeOrderBtn = $("#place-order-btn");
  if (placeOrderBtn) {
    placeOrderBtn.addEventListener("click", (e) => {
      e.preventDefault();
      if (Cart.getCount() === 0) {
        showToast("Your cart is empty", "warning");
        return;
      }
      placeOrder();
    });
  }

  showStep(0);
}

function validateCheckoutStep(stepIndex) {
  const sections = $$(".checkout-form-section");
  const currentSection = sections[stepIndex];
  if (!currentSection) return true;

  const inputs = currentSection.querySelectorAll(
    "input[required], select[required], textarea[required]",
  );
  let valid = true;
  let firstInvalidInput = null;

  inputs.forEach((input) => {
    const isOk = input.checkValidity() && Boolean(input.value.trim());
    input.classList.toggle("is-invalid", !isOk);
    input.classList.toggle("is-valid", isOk);
    if (!isOk) {
      valid = false;
      if (!firstInvalidInput) firstInvalidInput = input;
    }
  });

  if (stepIndex === 1) {
    const paymentSelected = currentSection.querySelector(
      'input[name="paymentMethod"]:checked',
    );
    if (!paymentSelected) {
      showToast("Please select a payment method", "error");
      return false;
    }
    checkoutState.selectedPayment = paymentSelected.value;
  }

  if (!valid) {
    showToast("Please complete all required fields accurately", "error");
    firstInvalidInput.focus();
    firstInvalidInput.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  return valid;
}

function initPromoCode() {
  const promoForm = $("#promo-form");
  const promoInput = $("#promo-code");
  if (!promoForm || !promoInput) return;

  promoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    applyPromoCode(promoInput.value.trim().toUpperCase());
  });

  $$("[data-promo-pill]").forEach((pill) => {
    pill.addEventListener("click", () => {
      const code = pill.dataset.promoPill;
      promoInput.value = code;
      applyPromoCode(code);
    });
  });
}

function recalculatePromoDiscount() {
  if (!checkoutState.promoCode) {
    checkoutState.promoDiscount = 0;
    checkoutState.freeShipping = false;
    return;
  }
  const promo = CONFIG.promoCodes[checkoutState.promoCode];
  if (!promo) return;
  if (promo.type === "percent") {
    checkoutState.promoDiscount = Cart.getSubtotal() * (promo.discount / 100);
    checkoutState.freeShipping = false;
  } else if (promo.type === "free_shipping") {
    checkoutState.promoDiscount = 0;
    checkoutState.freeShipping = true;
  }
}

function applyPromoCode(code) {
  const promoMessage = $("#promo-message");
  const promo = CONFIG.promoCodes[code];

  if (!code) return;

  if (!promo) {
    if (promoMessage) {
      promoMessage.textContent =
        "Invalid promo code. Try WELCOME10, FASHION20, or FREESHIP.";
      promoMessage.className = "promo-message error";
    }
    checkoutState.promoCode = null;
    checkoutState.promoDiscount = 0;
    checkoutState.freeShipping = false;
    updateCheckoutTotals();
    return;
  }

  checkoutState.promoCode = code;
  recalculatePromoDiscount();

  if (promoMessage) {
    promoMessage.innerHTML = `<span><i class="bi bi-tag-fill me-1"></i> ${escapeHtml(code)}: ${escapeHtml(promo.description)}</span>
      <button type="button" class="btn btn-link btn-sm p-0 text-danger" id="remove-promo-btn">Remove</button>`;
    promoMessage.className = "promo-message success";

    const removeBtn = $("#remove-promo-btn", promoMessage);
    if (removeBtn) {
      removeBtn.addEventListener("click", () => {
        checkoutState.promoCode = null;
        checkoutState.promoDiscount = 0;
        checkoutState.freeShipping = false;
        $("#promo-code").value = "";
        promoMessage.className = "promo-message";
        promoMessage.textContent = "";
        updateCheckoutTotals();
      });
    }
  }

  showToast(`Promo code "${code}" applied!`, "success");
  updateCheckoutTotals();
}

function initPaymentMethods() {
  const khqrSection = $("#khqr-section");

  $$('input[name="paymentMethod"]').forEach((radio) => {
    radio.addEventListener("change", (e) => {
      checkoutState.selectedPayment = e.target.value;

      if (khqrSection) {
        const showKhqr = e.target.value === "khqr";
        khqrSection.classList.toggle("d-none", !showKhqr);
        if (showKhqr) updateKhqrDetails();
      }

      $$(".payment-option").forEach((opt) => {
        const input = opt.querySelector("input");
        opt.classList.toggle("selected", Boolean(input && input.checked));
      });
    });
  });
}

function updateKhqrDetails() {
  const subtotal = Cart.getSubtotal();
  const discount = checkoutState.promoDiscount || 0;
  const shipping = calculateDeliveryFee();
  const total = Math.max(0, subtotal - discount + shipping);

  const amountEl = $("#khqr-amount");
  const refEl = $("#khqr-reference");
  if (amountEl) {
    amountEl.textContent = `${formatPrice(total, "USD")} (${formatPrice(total, "KHR")})`;
  }
  if (refEl) {
    refEl.textContent = checkoutState.previewReference;
  }
}

function initDeliveryCalculation() {
  const provinceSelect = $("#province");
  if (!provinceSelect) return;

  provinceSelect.innerHTML =
    '<option value="">Select Province</option>' +
    CAMBODIAN_PROVINCES.map((p) => `<option value="${p}">${p}</option>`).join(
      "",
    );

  provinceSelect.addEventListener("change", () => {
    const province = provinceSelect.value;
    checkoutState.deliveryZone = province || "default";
    const zone = CONFIG.deliveryZones[province] || CONFIG.deliveryZones.default;

    const etaEl = $("#delivery-estimate");
    if (etaEl) etaEl.textContent = zone.eta || "2–5 business days";

    updateCheckoutTotals();
  });
}

function calculateDeliveryFee() {
  const subtotal = Cart.getSubtotal();
  if (subtotal <= 0) return 0;
  if (checkoutState.freeShipping || subtotal >= CONFIG.freeShippingThreshold)
    return 0;

  const zone =
    CONFIG.deliveryZones[checkoutState.deliveryZone] ||
    CONFIG.deliveryZones.default;
  return zone.fee;
}

function updateCheckoutTotals() {
  recalculatePromoDiscount();

  const subtotal = Cart.getSubtotal();
  const discount = checkoutState.promoDiscount || 0;
  const shipping = calculateDeliveryFee();
  const total = Math.max(0, subtotal - discount + shipping);

  const setText = (selector, value) => {
    const el = $(selector);
    if (el) el.textContent = value;
  };

  setText("#checkout-subtotal", formatPrice(subtotal));
  setText("#checkout-discount", `-${formatPrice(discount)}`);
  setText(
    "#checkout-shipping",
    shipping === 0 && subtotal > 0 ? "Free" : formatPrice(shipping),
  );
  setText("#checkout-total", formatPrice(total));

  const progressMessage = $("#shipping-progress-message");
  const progressTrack = $(".shipping-progress-track");
  const progressBar = $("#shipping-progress-bar");
  const progressContainer = $(".shipping-progress");
  const isFreeDelivery = subtotal > 0 && shipping === 0;
  const progress = isFreeDelivery
    ? 100
    : Math.min((subtotal / CONFIG.freeShippingThreshold) * 100, 100);

  if (progressMessage) {
    progressMessage.textContent = isFreeDelivery
      ? "Free delivery unlocked"
      : subtotal > 0
        ? `Add ${formatPrice(CONFIG.freeShippingThreshold - subtotal)} more to unlock free delivery`
        : `Free delivery on orders over ${formatPrice(CONFIG.freeShippingThreshold)}`;
  }
  if (progressTrack) {
    progressTrack.setAttribute("aria-valuenow", String(Math.round(progress)));
  }
  if (progressBar) progressBar.style.width = `${progress}%`;
  if (progressContainer) {
    progressContainer.classList.toggle("is-unlocked", isFreeDelivery);
  }

  const discountRow = $("#checkout-discount-row");
  if (discountRow) {
    discountRow.classList.toggle("d-none", discount <= 0);
    discountRow.style.display = discount > 0 ? "flex" : "none";
  }

  const promoLabel = $("#checkout-promo-code");
  if (promoLabel) {
    promoLabel.textContent = checkoutState.promoCode
      ? `(${checkoutState.promoCode})`
      : "";
  }

  updateKhqrDetails();
}

function updateOrderReview() {
  const reviewContainer = $("#order-review");
  if (!reviewContainer) return;

  const formData = getFormData();
  const cartItems = Cart.getCartWithDetails();
  const khqrRef = ($("#khqrTransactionId")?.value || "").trim();

  reviewContainer.innerHTML = `
    <div class="review-section">
      <h6 class="review-section-title"><i class="bi bi-person-fill"></i> Customer Information</h6>
      <p class="mb-1"><strong>${escapeHtml(formData.firstName)} ${escapeHtml(formData.lastName)}</strong></p>
      <p class="mb-1 text-muted small">${escapeHtml(formData.email)}</p>
      <p class="mb-0 text-muted small">${escapeHtml(formData.phone)}</p>
    </div>
    <div class="review-section">
      <h6 class="review-section-title"><i class="bi bi-geo-alt-fill"></i> Delivery Address</h6>
      <p class="mb-1 text-muted small">${escapeHtml(formData.address)}</p>
      <p class="mb-0 text-muted small">${escapeHtml(formData.province)}${formData.district ? `, ${escapeHtml(formData.district)}` : ""}${formData.village ? `, ${escapeHtml(formData.village)}` : ""}</p>
    </div>
    <div class="review-section">
      <h6 class="review-section-title"><i class="bi bi-credit-card-fill"></i> Payment Method</h6>
      <p class="mb-0 text-muted small">${escapeHtml(getPaymentMethodLabel(checkoutState.selectedPayment))}${khqrRef ? ` • Ref: ${escapeHtml(khqrRef)}` : ""}</p>
    </div>
    <div class="review-section">
      <h6 class="review-section-title"><i class="bi bi-bag-fill"></i> Order Items (${cartItems.reduce((s, i) => s + i.quantity, 0)})</h6>
      ${cartItems
        .map(
          (item) => `
        <div class="d-flex justify-content-between py-2 border-bottom">
          <div>
            <div class="small fw-semibold">${escapeHtml(item.product.name)}</div>
            <div class="text-muted" style="font-size: 0.75rem;">${item.size ? `Size: ${escapeHtml(item.size)}` : ""} ${item.color ? `• ${escapeHtml(item.color)}` : ""} • Qty: ${item.quantity}</div>
          </div>
          <div class="small fw-semibold" data-price-usd="${item.total}">${formatPrice(item.total)}</div>
        </div>
      `,
        )
        .join("")}
    </div>
  `;
}

function getPaymentMethodLabel(method) {
  const labels = {
    cod: "Cash on Delivery (COD)",
    khqr: "KHQR (Scan to Pay)",
  };
  return labels[method] || method;
}

function getFormData() {
  const form = $("#checkout-form");
  if (!form) return {};

  const data = new FormData(form);
  const result = {};
  for (const [key, value] of data.entries()) {
    result[key] = value;
  }
  return result;
}

function initCheckoutForm() {
  const form = $("#checkout-form");
  if (!form) return;

  form.querySelectorAll("input, select, textarea").forEach((input) => {
    input.addEventListener("blur", () => {
      if (input.hasAttribute("required")) {
        const ok = input.checkValidity() && Boolean(input.value.trim());
        input.classList.toggle("is-invalid", !ok);
        input.classList.toggle("is-valid", ok);
      } else if (input.value.trim()) {
        input.classList.remove("is-invalid");
        input.classList.add("is-valid");
      }
    });

    input.addEventListener("input", () => {
      if (
        input.classList.contains("is-invalid") &&
        input.checkValidity() &&
        input.value.trim()
      ) {
        input.classList.remove("is-invalid");
        input.classList.add("is-valid");
      }
    });
  });

  const phoneInput = $("#phone");
  if (phoneInput) {
    phoneInput.addEventListener("input", (e) => {
      let value = e.target.value.replace(/\D/g, "");
      if (value.startsWith("855")) value = value.slice(3);
      if (value.startsWith("0")) value = value.slice(1);
      if (value.length > 9) value = value.slice(0, 9);
      e.target.value = value ? `+855 ${value}` : "";
    });
  }
}

function placeOrder() {
  const formData = getFormData();
  const cartItems = Cart.getCartWithDetails();
  const subtotal = Cart.getSubtotal();
  const discount = checkoutState.promoDiscount || 0;
  const shipping = calculateDeliveryFee();
  const total = Math.max(0, subtotal - discount + shipping);
  const khqrRef = ($("#khqrTransactionId")?.value || "").trim();

  const order = {
    id: checkoutState.previewReference || generateId("ORD-"),
    date: new Date().toISOString(),
    status: "pending",
    customer: {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      province: formData.province,
      district: formData.district,
      village: formData.village,
      notes: formData.notes,
    },
    items: cartItems.map((item) => ({
      productId: item.product.id,
      name: item.product.name,
      category: item.product.category,
      image: getProductImageSrc(item.product),
      size: item.size,
      color: item.color,
      quantity: item.quantity,
      price: item.price,
      total: item.total,
    })),
    payment: {
      method: checkoutState.selectedPayment,
      methodLabel: getPaymentMethodLabel(checkoutState.selectedPayment),
      transactionRef: khqrRef || null,
    },
    pricing: {
      subtotal,
      discount,
      shipping,
      total,
      currency: getCurrentCurrency(),
      exchangeRate: CONFIG.exchangeRate,
      promoCode: checkoutState.promoCode,
    },
  };

  saveOrder(order);
  Cart.clear();
  checkoutState.previewReference = generateId("ORD-");
  renderOrderHistory();
  renderCheckoutItems();
  updateCheckoutTotals();
  showReceiptModal(order);
}

function saveOrder(order) {
  try {
    const orders = getOrders();
    orders.unshift(order);
    localStorage.setItem(CONFIG.storageKeys.orders, JSON.stringify(orders));
  } catch (e) {
    console.error("Error saving order:", e);
  }
}

function getOrders() {
  try {
    const orders = localStorage.getItem(CONFIG.storageKeys.orders);
    return orders ? JSON.parse(orders) : [];
  } catch (e) {
    return [];
  }
}

function showReceiptModal(order) {
  const modalHtml = `
    <div class="modal fade receipt-modal" id="receiptModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
        <div class="modal-content">
          <div class="modal-header receipt-header">
            <div class="receipt-icon"><i class="bi bi-check-circle-fill"></i></div>
            <h4 class="receipt-title">Order Confirmed!</h4>
            <p class="receipt-order-id">${escapeHtml(order.id)}</p>
          </div>
          <div class="modal-body receipt-body">
            <div class="receipt-section">
              <h6 class="receipt-section-title"><i class="bi bi-person-fill"></i> Customer</h6>
              <div class="receipt-row"><span>${escapeHtml(order.customer.firstName)} ${escapeHtml(order.customer.lastName)}</span></div>
              <div class="receipt-row"><span>${escapeHtml(order.customer.email)}</span></div>
              <div class="receipt-row"><span>${escapeHtml(order.customer.phone)}</span></div>
            </div>
            <div class="receipt-section">
              <h6 class="receipt-section-title"><i class="bi bi-geo-alt-fill"></i> Delivery Address</h6>
              <div class="receipt-row"><span>${escapeHtml(order.customer.address)}</span></div>
              <div class="receipt-row"><span>${escapeHtml(order.customer.province)}${order.customer.district ? `, ${escapeHtml(order.customer.district)}` : ""}${order.customer.village ? `, ${escapeHtml(order.customer.village)}` : ""}</span></div>
            </div>
            <div class="receipt-section">
              <h6 class="receipt-section-title"><i class="bi bi-bag-fill"></i> Order Items</h6>
              <div class="receipt-items">
                ${order.items
                  .map(
                    (item) => `
                  <div class="receipt-item">
                    <div class="receipt-item-image">
                      <img src="${item.image}" alt="${escapeHtml(item.name)}"
                           onerror="this.onerror=null;this.src='${createGarmentSvgDataUri(item.category || "T-Shirts", item.name)}'">
                    </div>
                    <div class="receipt-item-details">
                      <div class="receipt-item-title">${escapeHtml(item.name)}</div>
                      <div class="receipt-item-meta">${item.size ? `Size: ${escapeHtml(item.size)}` : ""} ${item.color ? `• ${escapeHtml(item.color)}` : ""} • Qty: ${item.quantity}</div>
                    </div>
                    <div class="receipt-item-price" data-price-usd="${item.total}">${formatPrice(item.total)}</div>
                  </div>
                `,
                  )
                  .join("")}
              </div>
            </div>
            <div class="receipt-section">
              <h6 class="receipt-section-title"><i class="bi bi-cash-stack"></i> Payment & Total</h6>
              <div class="receipt-row"><span>Method</span><span>${escapeHtml(order.payment.methodLabel)}</span></div>
              <div class="receipt-row"><span>Subtotal</span><span>${formatPrice(order.pricing.subtotal)}</span></div>
              ${order.pricing.discount > 0 ? `<div class="receipt-row text-success"><span>Discount (${escapeHtml(order.pricing.promoCode)})</span><span>-${formatPrice(order.pricing.discount)}</span></div>` : ""}
              <div class="receipt-row"><span>Shipping</span><span>${order.pricing.shipping === 0 ? "Free" : formatPrice(order.pricing.shipping)}</span></div>
              <div class="receipt-row total"><span>Total</span><span>${formatPrice(order.pricing.total)}</span></div>
            </div>
          </div>
          <div class="modal-footer receipt-footer">
            <p class="text-muted small mb-0">Thank you for shopping with Fashion Store Cambodia! We will message you shortly to confirm delivery.</p>
            <div class="d-flex gap-2 mt-3 justify-content-center flex-wrap">
              <a href="shop.html" class="btn btn-primary">Continue Shopping</a>
              <button type="button" class="btn btn-outline" id="receipt-view-orders-btn">View Order History</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  const existingModal = $("#receiptModal");
  if (existingModal) existingModal.remove();

  document.body.insertAdjacentHTML("beforeend", modalHtml);
  const modalEl = $("#receiptModal");
  const modal = new bootstrap.Modal(modalEl);
  modal.show();

  const viewOrdersBtn = $("#receipt-view-orders-btn", modalEl);
  if (viewOrdersBtn) {
    viewOrdersBtn.addEventListener("click", () => {
      modal.hide();
      const historyEl = $("#order-history-section") || $(".order-history");
      if (historyEl) {
        historyEl.scrollIntoView({ behavior: "smooth" });
      }
    });
  }

  modalEl.addEventListener("hidden.bs.modal", () => modalEl.remove());
}

// ============================================================
// ORDER HISTORY
// ============================================================
function renderOrderHistory() {
  const container = $("#order-history-list");
  if (!container) return;

  const orders = getOrders();

  if (orders.length === 0) {
    container.innerHTML = `
      <div class="empty-orders">
        <i class="bi bi-bag-x"></i>
        <h4>No Orders Yet</h4>
        <p class="small">You haven't placed any orders yet. Once you order, your receipt and status will appear here.</p>
        <a href="shop.html" class="btn btn-primary btn-sm mt-2">Start Shopping</a>
      </div>
    `;
    return;
  }

  container.innerHTML = orders
    .map(
      (order) => `
    <div class="order-card" data-order-id="${escapeHtml(order.id)}">
      <div class="order-card-info">
        <div class="order-card-id">${escapeHtml(order.id)}</div>
        <div class="order-card-meta">
          <span><i class="bi bi-calendar3"></i> ${formatDate(order.date)}</span>
          <span><i class="bi bi-bag"></i> ${order.items.length} item${order.items.length > 1 ? "s" : ""}</span>
          <span><i class="bi bi-credit-card"></i> ${escapeHtml(order.payment.methodLabel)}</span>
        </div>
      </div>
      <div class="order-card-total" data-price-usd="${order.pricing.total}">${formatPrice(order.pricing.total)}</div>
      <span class="order-status ${escapeHtml(order.status)}">${escapeHtml(order.status)}</span>
      <div class="order-card-actions">
        <button type="button" class="btn btn-sm btn-outline" data-action="view-order" data-order-id="${escapeHtml(order.id)}">
          <i class="bi bi-eye"></i> View
        </button>
      </div>
    </div>
  `,
    )
    .join("");

  $$('[data-action="view-order"]', container).forEach((btn) => {
    btn.addEventListener("click", () => showOrderDetail(btn.dataset.orderId));
  });
}

function showOrderDetail(orderId) {
  const order = getOrders().find((o) => o.id === orderId);
  if (!order) return;

  const modalHtml = `
    <div class="modal fade" id="orderDetailModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Order Details — ${escapeHtml(order.id)}</h5>
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <div class="row mb-3 g-3">
              <div class="col-md-6">
                <h6 class="fw-semibold">Customer Information</h6>
                <p class="mb-1 small"><strong>${escapeHtml(order.customer.firstName)} ${escapeHtml(order.customer.lastName)}</strong></p>
                <p class="mb-1 text-muted small">${escapeHtml(order.customer.email)}</p>
                <p class="mb-0 text-muted small">${escapeHtml(order.customer.phone)}</p>
              </div>
              <div class="col-md-6">
                <h6 class="fw-semibold">Delivery Address</h6>
                <p class="mb-1 text-muted small">${escapeHtml(order.customer.address)}</p>
                <p class="mb-0 text-muted small">${escapeHtml(order.customer.province)}${order.customer.district ? `, ${escapeHtml(order.customer.district)}` : ""}</p>
              </div>
            </div>
            <hr>
            <h6 class="fw-semibold">Order Items</h6>
            <div class="receipt-items">
              ${order.items
                .map(
                  (item) => `
                <div class="receipt-item">
                  <div class="receipt-item-image">
                    <img src="${item.image}" alt="${escapeHtml(item.name)}"
                         onerror="this.onerror=null;this.src='${createGarmentSvgDataUri(item.category || "T-Shirts", item.name)}'">
                  </div>
                  <div class="receipt-item-details">
                    <div class="receipt-item-title">${escapeHtml(item.name)}</div>
                    <div class="receipt-item-meta">${item.size ? `Size: ${escapeHtml(item.size)}` : ""} ${item.color ? `• ${escapeHtml(item.color)}` : ""} • Qty: ${item.quantity}</div>
                  </div>
                  <div class="receipt-item-price" data-price-usd="${item.total}">${formatPrice(item.total)}</div>
                </div>
              `,
                )
                .join("")}
            </div>
            <hr>
            <div class="row g-3">
              <div class="col-md-6">
                <h6 class="fw-semibold">Payment & Status</h6>
                <p class="mb-1 text-muted small">${escapeHtml(order.payment.methodLabel)}</p>
                <p class="mb-0 text-muted small">Placed: ${formatDate(order.date)}</p>
              </div>
              <div class="col-md-6">
                <h6 class="fw-semibold">Order Summary</h6>
                <div class="receipt-row"><span>Subtotal</span><span>${formatPrice(order.pricing.subtotal)}</span></div>
                ${order.pricing.discount > 0 ? `<div class="receipt-row text-success"><span>Discount</span><span>-${formatPrice(order.pricing.discount)}</span></div>` : ""}
                <div class="receipt-row"><span>Shipping</span><span>${order.pricing.shipping === 0 ? "Free" : formatPrice(order.pricing.shipping)}</span></div>
                <div class="receipt-row total"><span>Total</span><span>${formatPrice(order.pricing.total)}</span></div>
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
          </div>
        </div>
      </div>
    </div>
  `;

  const existingModal = $("#orderDetailModal");
  if (existingModal) existingModal.remove();

  document.body.insertAdjacentHTML("beforeend", modalHtml);
  const modalEl = $("#orderDetailModal");
  const modal = new bootstrap.Modal(modalEl);
  modal.show();
  modalEl.addEventListener("hidden.bs.modal", () => modalEl.remove());
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// ============================================================
// CONTACT FORM, FAQ, NEWSLETTER
// ============================================================
function initContactForm() {
  const form = $("#contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.classList.add("was-validated");
      showToast("Please fill in all required fields correctly", "error");
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML =
      '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';

    setTimeout(() => {
      showToast(
        "Message sent successfully! We'll reply within 24 hours.",
        "success",
      );
      form.reset();
      form.classList.remove("was-validated");
      form
        .querySelectorAll(".is-valid, .is-invalid")
        .forEach((el) => el.classList.remove("is-valid", "is-invalid"));
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
    }, 900);
  });

  form.querySelectorAll("input, select, textarea").forEach((input) => {
    input.addEventListener("blur", () => {
      if (input.checkValidity()) {
        input.classList.remove("is-invalid");
        input.classList.add("is-valid");
      } else {
        input.classList.remove("is-valid");
        input.classList.add("is-invalid");
      }
    });
  });
}

function initFAQ() {
  $$(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const answer = btn.nextElementSibling;
      const isOpen = btn.getAttribute("aria-expanded") === "true";

      $$(".faq-question").forEach((otherBtn) => {
        if (otherBtn !== btn) {
          otherBtn.setAttribute("aria-expanded", "false");
          otherBtn.nextElementSibling.classList.remove("open");
        }
      });

      btn.setAttribute("aria-expanded", String(!isOpen));
      answer.classList.toggle("open", !isOpen);
    });
  });
}

function initNewsletter() {
  $$("[data-newsletter-form]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const email = (input?.value || "").trim();

      if (!email || !email.includes("@")) {
        showToast("Please enter a valid email address", "error");
        return;
      }

      showToast(
        "Subscribed! Use code WELCOME10 for 10% off your first order.",
        "success",
      );
      form.reset();
    });
  });
}

// ============================================================
// SMOOTH SCROLL, NAVBAR, MOBILE MENU
// ============================================================
function initMobileNavigation() {
  if ($("#mobile-bottom-nav")) return;

  const path = window.location.pathname.toLowerCase();
  const page = path.substring(path.lastIndexOf("/") + 1) || "index.html";
  const nav = document.createElement("nav");
  nav.id = "mobile-bottom-nav";
  nav.className = "mobile-bottom-nav";
  nav.setAttribute("aria-label", "Mobile navigation");
  nav.innerHTML = `
    <a href="index.html" class="mobile-nav-item ${page === "index.html" ? "active" : ""}" aria-label="Home">
      <i class="bi bi-house"></i><span>Home</span>
    </a>
    <a href="shop.html" class="mobile-nav-item ${page === "shop.html" ? "active" : ""}" aria-label="Shop">
      <i class="bi bi-grid"></i><span>Shop</span>
    </a>
    <button type="button" class="mobile-nav-item" data-bs-toggle="modal" data-bs-target="#wishlistModal" aria-label="Wishlist">
      <span class="mobile-nav-icon">
        <i class="bi bi-heart"></i><span class="wishlist-count" style="display:none;">0</span>
      </span>
      <span>Wishlist</span>
    </button>
    <button type="button" class="mobile-nav-item" data-bs-toggle="modal" data-bs-target="#cartModal" aria-label="Shopping bag">
      <span class="mobile-nav-icon">
        <i class="bi bi-bag"></i><span class="cart-count" style="display:none;">0</span>
      </span>
      <span>Bag</span>
    </button>
  `;
  document.body.appendChild(nav);
  Cart.updateCartCount();
  Wishlist.updateWishlistCount();
}

function initSmoothScroll() {
  $$('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const target = $(targetId);
      if (target) {
        e.preventDefault();
        const navbarHeight = $(".navbar")?.offsetHeight || 0;
        const targetPosition =
          target.getBoundingClientRect().top +
          window.pageYOffset -
          navbarHeight -
          12;
        window.scrollTo({ top: targetPosition, behavior: "smooth" });
      }
    });
  });
}

function initNavbarScroll() {
  const navbar = $(".navbar");
  if (!navbar) return;

  window.addEventListener(
    "scroll",
    () => {
      navbar.classList.toggle("scrolled", window.pageYOffset > 24);
    },
    { passive: true },
  );
}

function initMobileMenu() {
  const toggler = $(".navbar-toggler");
  const collapse = $("#navbarNav");
  if (!toggler || !collapse) return;

  collapse.addEventListener("shown.bs.collapse", () =>
    toggler.setAttribute("aria-expanded", "true"),
  );
  collapse.addEventListener("hidden.bs.collapse", () =>
    toggler.setAttribute("aria-expanded", "false"),
  );
}

// ============================================================
// HOME PAGE SPECIFIC
// ============================================================
function initHomePage() {
  const featuredContainer = $("#featured-products-grid");
  if (featuredContainer) {
    const featured = PRODUCTS.filter((p) => p.isNew || p.isSale).slice(0, 4);
    featuredContainer.innerHTML = featured
      .map((p) => createProductCard(p))
      .join("");
    attachProductCardEvents(featuredContainer);
  }

  const newArrivalsContainer = $("#new-arrivals-grid");
  if (newArrivalsContainer) {
    const newArrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 4);
    newArrivalsContainer.innerHTML = newArrivals
      .map((p) => createProductCard(p))
      .join("");
    attachProductCardEvents(newArrivalsContainer);
  }

  const categoryContainer = $("#category-cards");
  if (categoryContainer) {
    const categories = [
      { name: "T-Shirts", image: "../images/product1.jpg" },
      { name: "Shirts", image: "../images/product3.jpg" },
      { name: "Pants", image: "../images/product2.jpg" },
      { name: "Shorts", image: "../images/product4.jpg" },
    ].map((cat) => ({
      ...cat,
      count: PRODUCTS.filter((p) => p.category === cat.name).length,
    }));

    categoryContainer.innerHTML = categories
      .map((cat) => {
        const fallbackSrc = createGarmentSvgDataUri(
          cat.name,
          cat.name,
          `${cat.count} styles`,
        );
        return `
        <a href="shop.html?category=${encodeURIComponent(cat.name)}" class="category-card" role="listitem">
          <img src="${cat.image || fallbackSrc}" alt="${escapeHtml(cat.name)}" loading="lazy"
               onerror="this.onerror=null;this.src='${fallbackSrc}'">
          <div class="category-overlay">
            <h3 class="category-name">${escapeHtml(cat.name)}</h3>
            <p class="category-count"><span>${cat.count} ${cat.count === 1 ? "style" : "styles"}</span> <i class="bi bi-arrow-right"></i></p>
          </div>
        </a>
      `;
      })
      .join("");
  }
}

// ============================================================
// ABOUT PAGE
// ============================================================
function initAboutPage() {
  const aboutPage = $(".about-page");
  if (!aboutPage) return;

  $$(".gallery-item").forEach((item) => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      if (!img) return;

      const modalHtml = `
        <div class="modal fade" id="galleryModal" tabindex="-1" aria-hidden="true">
          <div class="modal-dialog modal-lg modal-dialog-centered">
            <div class="modal-content bg-transparent border-0">
              <div class="modal-body p-0 position-relative text-center">
                <button type="button" class="btn-close btn-close-white position-absolute top-0 end-0 m-3" data-bs-dismiss="modal" aria-label="Close" style="z-index: 1060;"></button>
                <img src="${img.src}" alt="${escapeHtml(img.alt)}" class="img-fluid rounded-4 shadow-lg">
              </div>
            </div>
          </div>
        </div>
      `;

      const existingModal = $("#galleryModal");
      if (existingModal) existingModal.remove();

      document.body.insertAdjacentHTML("beforeend", modalHtml);
      const modalEl = $("#galleryModal");
      const modal = new bootstrap.Modal(modalEl);
      modal.show();
      modalEl.addEventListener("hidden.bs.modal", () => modalEl.remove());
    });
  });
}

// ============================================================
// SCROLL ANIMATIONS & IMAGE FALLBACKS
// ============================================================
function initScrollAnimations() {
  const animatedEls = $$("[data-animate]");
  if (animatedEls.length === 0) return;

  if (!("IntersectionObserver" in window)) {
    animatedEls.forEach((el) => el.classList.add("animate-in"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: "40px 0px" },
  );

  animatedEls.forEach((el) => observer.observe(el));
}

function applyEditorialImageFallbacks() {
  $$("img[data-fallback-type]").forEach((img) => {
    const type = img.dataset.fallbackType;
    const title = img.dataset.fallbackTitle || "";
    const subtitle = img.dataset.fallbackSubtitle || "";
    const fallback = createGarmentSvgDataUri(type, title, subtitle);

    img.addEventListener("error", () => {
      if (img.src !== fallback) img.src = fallback;
    });

    if (img.complete && img.naturalWidth === 0) {
      img.src = fallback;
    }
  });
}

// ============================================================
// INITIALIZATION
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
  ensureGlobalModals();
  initCurrencySelector();
  Cart.updateCartCount();
  Wishlist.updateWishlistCount();
  Wishlist.updateWishlistButtons();
  initCartModal();
  initWishlistModal();
  initInfoLinks();
  initNavbarScroll();
  initMobileMenu();
  initSmoothScroll();
  initNewsletter();
  initFAQ();
  initContactForm();
  initMobileNavigation();

  initHomePage();
  initShopPage();
  initCheckoutPage();
  initAboutPage();

  if ($("#order-history-list")) {
    renderOrderHistory();
  }

  updateCurrencyDisplay();
  initScrollAnimations();
  applyEditorialImageFallbacks();
});

window.FashionStore = {
  Cart,
  Wishlist,
  PRODUCTS,
  CONFIG,
  formatPrice,
  getCurrentCurrency,
  setCurrentCurrency,
  showToast,
  generateId,
  openQuickView,
  openInfoModal,
};

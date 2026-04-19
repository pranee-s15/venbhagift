const body = document.body;
const header = document.querySelector(".site-header");
const page = body.dataset.page;
const navPageLinks = document.querySelectorAll("[data-nav-page]");
const searchTriggers = document.querySelectorAll('.icon-links a[aria-label="Search"]');
const cartTriggers = document.querySelectorAll('.icon-links a[aria-label="Cart"]');

const WHATSAPP_NUMBER = "919787617717";

const PRODUCT_DATA = {
  "henna-candle-set": {
    name: "Henna Candle Set",
    category: "Wedding",
    price: 529,
    image: "assets/velas decorativas henna.jpg",
    shortNote: "Elegant handcrafted gifting detail",
    description:
      "A graceful henna-themed candle set designed for premium wedding gifting. The finish is soft, festive, and ideal for guest hampers or return gift edits."
  },
  "wooden-ganesha-idol": {
    name: "Wooden Ganesha Idol",
    category: "Wedding",
    price: 899,
    image: "assets/Hand Carved Wooden Ganesha Statue _ 10 Inch Ganpati Idol, Indian Home Decor.jpg",
    shortNote: "Traditional decor with temple charm",
    description:
      "A carved Ganesha idol with a rich traditional look that works beautifully as a premium spiritual keepsake. Ideal for wedding gifting and festive family events."
  },
  "festive-gift-hamper": {
    name: "Festive Gift Hamper",
    category: "Engagement",
    price: 749,
    image: "assets/download (5).jpg",
    shortNote: "Curated gifting with a soft luxury feel",
    description:
      "A thoughtfully arranged hamper with a premium presentation style. Best suited for engagement gifting, family celebrations, and festive return gift packs."
  },
  "bridal-favor-tin": {
    name: "Bridal Favor Tin",
    category: "Wedding",
    price: 399,
    image: "assets/download (6).jpg",
    shortNote: "Graceful favors for wedding celebrations",
    description:
      "A charming wedding favor piece with a delicate visual style and festive detail. Designed for compact gifting with a polished presentation."
  },
  "doll-kumkum-favor": {
    name: "Doll Kumkum Favor",
    category: "Birthday",
    price: 249,
    image: "assets/download7.jpg",
    shortNote: "Colorful return gifts for joyful birthdays",
    description:
      "A bright and playful kumkum-themed favor with a cheerful look, perfect for birthday gifting and small celebration return packs."
  },
  "princess-bracelet-pack": {
    name: "Princess Bracelet Pack",
    category: "Baby Shower",
    price: 279,
    image: "assets/download8.jpg",
    shortNote: "Cute keepsakes for baby shower guests",
    description:
      "A sweet bracelet favor set with a soft pastel presentation. Ideal for baby showers, kids celebrations, and charming guest giveaways."
  },
  "couple-keepsake-tin": {
    name: "Couple Keepsake Tin",
    category: "Engagement",
    price: 469,
    image: "assets/download9.jpg",
    shortNote: "Elegant gifting with celebration detail",
    description:
      "A printed keepsake tin with a romantic celebration feel, created for engagement events and couple-themed guest gifting."
  },
  "lakshmi-jewel-box": {
    name: "Lakshmi Jewel Box",
    category: "Puberty",
    price: 589,
    image: "assets/download10.jpg",
    shortNote: "Traditional pieces with festive accents",
    description:
      "A decorative Lakshmi-inspired jewel box with rich detailing and a classic festive finish. Suitable for puberty functions and traditional ceremonies."
  },
  "brass-tray-hamper": {
    name: "Brass Tray Hamper",
    category: "Wedding",
    price: 599,
    image: "assets/download11.jpg",
    shortNote: "Temple-inspired gifting set",
    description:
      "A brass-toned hamper arrangement created with a refined South Indian festive touch. Ideal for premium wedding and family celebration gifting."
  },
  "silk-favor-box": {
    name: "Silk Favor Box",
    category: "Wedding",
    price: 349,
    image: "assets/download12.jpg",
    shortNote: "Elegant keepsake packaging",
    description:
      "A compact favor box with a rich ceremonial mood and polished presentation, suited to wedding guests and elevated festive giveaways."
  },
  "festive-pooja-set": {
    name: "Festive Pooja Set",
    category: "Puberty",
    price: 699,
    image: "assets/download13.jpg",
    shortNote: "Traditional return gift edit",
    description:
      "A pooja-inspired gifting piece with devotional character and festive detail. It makes a beautiful traditional return gift for ceremonial occasions."
  },
  "premium-gift-bag": {
    name: "Premium Gift Bag",
    category: "Birthday",
    price: 289,
    image: "assets/download14.jpg",
    shortNote: "Minimal finish with festive touch",
    description:
      "A bright festive bag with a lively color palette and decorative finish, ideal for birthdays, kids events, and compact gifting edits."
  },
  "haldi-hamper": {
    name: "Haldi Hamper",
    category: "Wedding",
    price: 459,
    image: "assets/download15.jpg",
    shortNote: "Warm festive gifting accent",
    description:
      "A warm-toned hamper concept with an intimate keepsake feel, suited to haldi celebrations, couple gifting, and wedding memory boxes."
  },
  "mehendi-tray": {
    name: "Mehendi Tray",
    category: "Wedding",
    price: 549,
    image: "assets/download16.jpg",
    shortNote: "Styled for celebratory rituals",
    description:
      "A decorative tray arrangement designed for mehendi and festive pre-wedding functions, finished with a premium handcrafted look."
  },
  "kids-favor-kit": {
    name: "Kids Favor Kit",
    category: "Birthday",
    price: 299,
    image: "assets/download17.jpg",
    shortNote: "Playful and neatly packed",
    description:
      "A playful return gift set created for children’s celebrations. Bright, fun, and neatly presented for party giveaways."
  },
  "couple-keepsake-box": {
    name: "Couple Keepsake Box",
    category: "Engagement",
    price: 629,
    image: "assets/download18.jpg",
    shortNote: "Premium finish for gifting moments",
    description:
      "A premium keepsake box with a romantic presentation, suited to engagement functions, couple gifting, and celebration memory pieces."
  },
  "wedding-favor-boxes": {
    name: "Wedding Favor Boxes",
    category: "Wedding",
    price: 399,
    image: "assets/download19.jpg",
    shortNote: "Curated tins for premium guest gifting",
    description:
      "Decorative favor tins with detailed festive artwork and a premium finish. A refined choice for wedding guest return gifts."
  },
  "festive-tray-edit": {
    name: "Festive Tray Edit",
    category: "Puberty",
    price: 679,
    image: "assets/download20.jpg",
    shortNote: "Decorative tray with subtle gold work",
    description:
      "A decorative tray concept finished with subtle gold accents and a ceremonial mood, ideal for traditional family events and puberty gifting."
  },
  "return-gift-bags": {
    name: "Return Gift Bags",
    category: "Birthday",
    price: 259,
    image: "assets/download21.jpg",
    shortNote: "Bright festive pouches for guest gifting",
    description:
      "Colorful return gift bags with a bright festive look and compact utility, made for birthdays, kids celebrations, and cheerful gifting."
  }
};

let searchPanel;
let searchInput;
let searchResults;
let cartBackdrop;
let cartDrawer;
let cartItems;
let cartTotal;
let cartCheckout;

function getCart() {
  return JSON.parse(window.localStorage.getItem("venbha-cart") || "[]");
}

function setCart(cart) {
  window.localStorage.setItem("venbha-cart", JSON.stringify(cart));
}

function cartCount(cart = getCart()) {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function setActiveNav() {
  const activePage = page === "product-detail" ? "products" : page;

  navPageLinks.forEach((link) => {
    const isActive = link.dataset.navPage === activePage;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function updateHeaderState() {
  if (!header) {
    return;
  }

  header.classList.toggle("is-scrolled", window.scrollY > 24);
}

function startHeroAnimation() {
  if (page !== "home" && page !== "contact") {
    return;
  }

  window.requestAnimationFrame(() => {
    body.classList.add("hero-animate-in");
  });
}

function startRevealAnimations() {
  const items = document.querySelectorAll(".reveal-on-scroll");
  if (!items.length) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");

        const pop = entry.target.querySelector(".reveal-pop");
        if (pop) {
          pop.classList.add("is-visible");
        }

        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.18,
      rootMargin: "0px 0px -8% 0px"
    }
  );

  items.forEach((item) => observer.observe(item));
}

function createHeaderTools() {
  searchPanel = document.createElement("section");
  searchPanel.className = "search-panel";
  searchPanel.innerHTML = `
    <div class="search-panel-inner">
      <div class="search-panel-head">
        <p>Search Products</p>
        <button type="button" class="search-panel-close" aria-label="Close search">Close</button>
      </div>
      <input type="search" class="search-panel-input" placeholder="Search return gifts..." />
      <div class="search-results"></div>
    </div>
  `;

  cartBackdrop = document.createElement("div");
  cartBackdrop.className = "cart-backdrop";

  cartDrawer = document.createElement("aside");
  cartDrawer.className = "cart-drawer";
  cartDrawer.innerHTML = `
    <div class="cart-drawer-head">
      <div>
        <p class="cart-drawer-kicker">Your Cart</p>
        <h2>Selected Gifts</h2>
      </div>
      <button type="button" class="cart-drawer-close" aria-label="Close cart">Close</button>
    </div>
    <div class="cart-items"></div>
    <div class="cart-drawer-foot">
      <div class="cart-total-line">
        <span>Total</span>
        <strong>₹0</strong>
      </div>
      <a class="button button-primary cart-checkout-button" href="#" target="_blank" rel="noopener noreferrer">Checkout on WhatsApp</a>
    </div>
  `;

  document.body.append(searchPanel, cartBackdrop, cartDrawer);

  searchInput = searchPanel.querySelector(".search-panel-input");
  searchResults = searchPanel.querySelector(".search-results");
  cartItems = cartDrawer.querySelector(".cart-items");
  cartTotal = cartDrawer.querySelector(".cart-total-line strong");
  cartCheckout = cartDrawer.querySelector(".cart-checkout-button");

  searchPanel.querySelector(".search-panel-close").addEventListener("click", closeSearchPanel);
  cartDrawer.querySelector(".cart-drawer-close").addEventListener("click", closeCartDrawer);
  cartBackdrop.addEventListener("click", closeCartDrawer);

  searchInput.addEventListener("input", () => {
    renderSearchResults(searchInput.value);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeSearchPanel();
      closeCartDrawer();
    }
  });
}

function renderSearchResults(query = "") {
  if (!searchResults) {
    return;
  }

  const normalized = query.trim().toLowerCase();
  const items = Object.entries(PRODUCT_DATA).filter(([, product]) => {
    if (!normalized) {
      return true;
    }

    return (
      product.name.toLowerCase().includes(normalized) ||
      product.category.toLowerCase().includes(normalized) ||
      product.shortNote.toLowerCase().includes(normalized)
    );
  });

  const visibleItems = items.slice(0, 8);

  if (!visibleItems.length) {
    searchResults.innerHTML = '<p class="search-empty">No matching products found.</p>';
    return;
  }

  searchResults.innerHTML = visibleItems
    .map(
      ([id, product]) => `
        <a class="search-result-item" href="product-detail.html?id=${encodeURIComponent(id)}">
          <img src="${product.image}" alt="${product.name}" />
          <div>
            <strong>${product.name}</strong>
            <span>${product.category} · ₹${product.price}</span>
          </div>
        </a>
      `
    )
    .join("");
}

function openSearchPanel() {
  if (!searchPanel) {
    return;
  }

  searchPanel.classList.add("is-open");
  renderSearchResults(searchInput ? searchInput.value : "");
  if (searchInput) {
    window.setTimeout(() => searchInput.focus(), 120);
  }
}

function closeSearchPanel() {
  if (searchPanel) {
    searchPanel.classList.remove("is-open");
  }
}

function buildWhatsAppCheckoutLink(cart) {
  if (!cart.length) {
    return "#";
  }

  const lines = cart.map((item) => `- ${item.name} x${item.quantity} (₹${item.price})`);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const message = `Hello Venbha Gifts, I would like to place an order.%0A%0A${lines.join("%0A")}%0A%0ATotal: ₹${total}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
}

function renderCartDrawer() {
  if (!cartItems || !cartTotal || !cartCheckout) {
    return;
  }

  const cart = getCart();

  if (!cart.length) {
    cartItems.innerHTML = '<p class="cart-empty">Your cart is currently empty.</p>';
    cartTotal.textContent = "₹0";
    cartCheckout.setAttribute("href", "#");
    cartCheckout.classList.add("is-disabled");
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  cartItems.innerHTML = cart
    .map(
      (item) => `
        <article class="cart-item">
          <img src="${item.image}" alt="${item.name}" />
          <div class="cart-item-copy">
            <strong>${item.name}</strong>
            <span>₹${item.price} · Qty ${item.quantity}</span>
          </div>
          <button type="button" class="cart-remove" data-remove-id="${item.id}" aria-label="Remove ${item.name}">Remove</button>
        </article>
      `
    )
    .join("");

  cartTotal.textContent = `₹${total}`;
  cartCheckout.setAttribute("href", buildWhatsAppCheckoutLink(cart));
  cartCheckout.classList.remove("is-disabled");

  cartItems.querySelectorAll("[data-remove-id]").forEach((button) => {
    button.addEventListener("click", () => {
      removeFromCart(button.dataset.removeId);
    });
  });
}

function updateCartBadges() {
  const count = cartCount();

  cartTriggers.forEach((trigger) => {
    let badge = trigger.querySelector(".cart-count-badge");
    if (!badge) {
      badge = document.createElement("span");
      badge.className = "cart-count-badge";
      trigger.appendChild(badge);
    }

    badge.textContent = String(count);
    badge.classList.toggle("is-visible", count > 0);
  });

  renderCartDrawer();
}

function addToCart(productId, quantity) {
  const product = PRODUCT_DATA[productId];
  if (!product) {
    return;
  }

  const cart = getCart();
  const existing = cart.find((item) => item.id === productId);

  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({
      id: productId,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity
    });
  }

  setCart(cart);
  updateCartBadges();
}

function removeFromCart(productId) {
  const cart = getCart().filter((item) => item.id !== productId);
  setCart(cart);
  updateCartBadges();
}

function openCartDrawer() {
  if (!cartDrawer || !cartBackdrop) {
    return;
  }

  renderCartDrawer();
  cartDrawer.classList.add("is-open");
  cartBackdrop.classList.add("is-open");
}

function closeCartDrawer() {
  if (cartDrawer) {
    cartDrawer.classList.remove("is-open");
  }
  if (cartBackdrop) {
    cartBackdrop.classList.remove("is-open");
  }
}

function setupHeaderInteractions() {
  createHeaderTools();

  searchTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      openSearchPanel();
    });
  });

  cartTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      openCartDrawer();
    });
  });

  updateCartBadges();
}

function injectProductFrames() {
  const cards = document.querySelectorAll(".product-card, .offer-card");

  cards.forEach((card) => {
    if (card.querySelector(".mahal-frame")) {
      return;
    }

    const frame = document.createElement("span");
    frame.className = "mahal-frame";
    frame.setAttribute("aria-hidden", "true");
    card.appendChild(frame);
  });
}

function setupLinkedProductCards() {
  const cards = Array.from(
    document.querySelectorAll(
      ".product-card[data-product-id]:not(.product-catalog-card), .offer-card[data-product-id]"
    )
  );

  cards.forEach((card) => {
    card.setAttribute("tabindex", "0");

    const openProduct = () => {
      const productId = card.dataset.productId;
      if (productId) {
        window.location.href = `product-detail.html?id=${encodeURIComponent(productId)}`;
      }
    };

    card.addEventListener("click", openProduct);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openProduct();
      }
    });
  });
}

function setupCollectionCards() {
  const cards = Array.from(document.querySelectorAll(".collection-card[data-collection-category]"));

  cards.forEach((card) => {
    card.setAttribute("tabindex", "0");

    const openCollection = () => {
      const category = card.dataset.collectionCategory;
      if (category) {
        window.location.href = `products.html?category=${encodeURIComponent(category)}`;
      }
    };

    card.addEventListener("click", openCollection);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openCollection();
      }
    });
  });
}

function setupProductsPage() {
  if (page !== "products") {
    return;
  }

  const grid = document.querySelector(".products-grid-shell");
  const cards = Array.from(document.querySelectorAll(".product-catalog-card"));
  const categoryFilter = document.querySelector("#category-filter");
  const priceFilter = document.querySelector("#price-filter");
  const params = new URLSearchParams(window.location.search);
  const initialCategory = params.get("category");

  cards.forEach((card, index) => {
    card.style.setProperty("--stagger-index", String(index));
    card.setAttribute("tabindex", "0");

    const openProduct = () => {
      const productId = card.dataset.productId;
      if (productId) {
        window.location.href = `product-detail.html?id=${encodeURIComponent(productId)}`;
      }
    };

    card.addEventListener("click", openProduct);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openProduct();
      }
    });
  });

  window.requestAnimationFrame(() => {
    body.classList.add("products-animate-in");
    if (grid) {
      grid.classList.add("is-visible");
    }
  });

  function matchesPrice(priceValue, priceFilterValue) {
    const price = Number(priceValue);

    if (priceFilterValue === "all") {
      return true;
    }

    if (priceFilterValue === "under-350") {
      return price < 350;
    }

    if (priceFilterValue === "350-600") {
      return price >= 350 && price <= 600;
    }

    if (priceFilterValue === "above-600") {
      return price > 600;
    }

    return true;
  }

  function applyFilters() {
    const selectedCategory = categoryFilter ? categoryFilter.value : "all";
    const selectedPrice = priceFilter ? priceFilter.value : "all";

    cards.forEach((card) => {
      const matchesCategory =
        selectedCategory === "all" || card.dataset.category === selectedCategory;
      const priceMatch = matchesPrice(card.dataset.price, selectedPrice);

      card.classList.toggle("is-filtered-out", !(matchesCategory && priceMatch));
    });
  }

  if (categoryFilter) {
    categoryFilter.addEventListener("change", applyFilters);
  }

  if (priceFilter) {
    priceFilter.addEventListener("change", applyFilters);
  }

  if (categoryFilter && initialCategory) {
    const matchingOption = Array.from(categoryFilter.options).some(
      (option) => option.value === initialCategory
    );

    if (matchingOption) {
      categoryFilter.value = initialCategory;
    }
  }

  applyFilters();
}

function setupProductDetailPage() {
  if (page !== "product-detail") {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const productId = params.get("id") || "brass-tray-hamper";
  const product = PRODUCT_DATA[productId] || PRODUCT_DATA["brass-tray-hamper"];

  const image = document.querySelector("#detail-image");
  const category = document.querySelector("#detail-category");
  const name = document.querySelector("#detail-name");
  const price = document.querySelector("#detail-price");
  const shortNote = document.querySelector("#detail-short-note");
  const description = document.querySelector("#detail-description");
  const quantityInput = document.querySelector("#detail-quantity");
  const addToCartButton = document.querySelector("#detail-add-to-cart");
  const quantityButtons = document.querySelectorAll("[data-quantity-action]");

  if (image) {
    image.src = product.image;
    image.alt = product.name;
  }

  if (category) {
    category.textContent = product.category;
  }

  if (name) {
    name.textContent = product.name;
    document.title = `Venbha Gifts | ${product.name}`;
  }

  if (price) {
    price.textContent = `₹${product.price}`;
  }

  if (shortNote) {
    shortNote.textContent = product.shortNote;
  }

  if (description) {
    description.textContent = product.description;
  }

  quantityButtons.forEach((button) => {
    button.addEventListener("click", () => {
      if (!quantityInput) {
        return;
      }

      const current = Math.max(1, Number(quantityInput.value) || 1);
      const next =
        button.dataset.quantityAction === "increase" ? current + 1 : Math.max(1, current - 1);

      quantityInput.value = String(next);
    });
  });

  if (addToCartButton && quantityInput) {
    addToCartButton.addEventListener("click", () => {
      const quantity = Math.max(1, Number(quantityInput.value) || 1);
      addToCart(productId, quantity);

      const originalText = addToCartButton.textContent;
      addToCartButton.textContent = "Added to Cart";
      addToCartButton.disabled = true;

      window.setTimeout(() => {
        addToCartButton.textContent = originalText;
        addToCartButton.disabled = false;
      }, 1400);
    });
  }
}

function setupContactPage() {
  if (page !== "contact") {
    return;
  }

  const form = document.querySelector("#contact-form");
  if (!form) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const fullName = String(formData.get("fullName") || "").trim();
    const phoneNumber = String(formData.get("phoneNumber") || "").trim();
    const emailAddress = String(formData.get("emailAddress") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const requirements = String(formData.get("requirements") || "").trim();

    const lines = [
      "Hello Venbha Gifts, I would like to enquire about an order.",
      "",
      `Full Name: ${fullName}`,
      `Phone Number: ${phoneNumber}`,
      `Email Address: ${emailAddress}`,
      `Message: ${message}`
    ];

    if (requirements) {
      lines.push(`Requirements: ${requirements}`);
    }

    const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;

    window.location.href = whatsappLink;
  });
}

function injectWhatsAppWidget() {
  const existing = document.querySelector(".whatsapp-widget");
  if (existing) {
    return;
  }

  const link = document.createElement("a");
  link.className = "whatsapp-widget";
  link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Venbha%20Gifts%2C%20I%20would%20like%20to%20know%20more%20about%20your%20products.`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", "Chat on WhatsApp");
  link.innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .14 5.35.14 11.93c0 2.1.55 4.15 1.6 5.95L0 24l6.29-1.65a11.86 11.86 0 0 0 5.77 1.48h.01c6.56 0 11.92-5.35 11.92-11.93c0-3.19-1.24-6.19-3.47-8.42Zm-8.46 18.3h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.73.98 1-3.64-.23-.37a9.86 9.86 0 0 1-1.52-5.23c0-5.45 4.43-9.88 9.89-9.88c2.64 0 5.12 1.03 6.99 2.89a9.8 9.8 0 0 1 2.9 6.99c0 5.45-4.44 9.88-9.89 9.88Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97c-.27-.1-.47-.15-.66.15c-.2.3-.76.97-.94 1.17c-.17.2-.35.22-.65.08c-.3-.15-1.27-.47-2.41-1.48c-.89-.79-1.48-1.76-1.66-2.06c-.17-.3-.02-.46.13-.61c.14-.14.3-.35.45-.52c.15-.17.2-.3.3-.5c.1-.2.05-.37-.02-.52c-.08-.15-.67-1.62-.92-2.22c-.24-.58-.48-.5-.66-.5h-.56c-.2 0-.52.08-.8.37c-.27.3-1.04 1.02-1.04 2.48c0 1.46 1.06 2.87 1.2 3.07c.15.2 2.08 3.18 5.04 4.46c.71.31 1.26.5 1.7.64c.71.23 1.35.2 1.86.12c.57-.08 1.76-.72 2.01-1.42c.25-.7.25-1.31.17-1.43c-.07-.12-.27-.2-.57-.35Z"/></svg><span>WhatsApp</span>';
  document.body.appendChild(link);
}

setActiveNav();
updateHeaderState();
startHeroAnimation();
startRevealAnimations();
setupHeaderInteractions();
injectProductFrames();
setupLinkedProductCards();
setupCollectionCards();
setupProductsPage();
setupProductDetailPage();
setupContactPage();
injectWhatsAppWidget();

window.addEventListener("scroll", updateHeaderState, { passive: true });

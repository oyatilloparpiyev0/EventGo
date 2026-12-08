/* ==========================================================================
   EventGo — Full Interactive Application Logic (120 Events, Cart, QR, Auth)
   ========================================================================== */

const CATEGORIES = [
  "Konsertlar",
  "Sport musobaqalari",
  "Seminarlar",
  "Ko'rgazmalar",
  "Festivallar",
  "Teatr tomoshalari"
];

const CATEGORY_MEDIA = {
  "Konsertlar": {
    img: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=900&q=80",
    venues: ["Humo Arena", "Turkiston Saroyi", "Xalqlar Do'stligi", "Silk Road Amphitheater", "Milliy Bog' Sahna"]
  },
  "Sport musobaqalari": {
    img: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80",
    venues: ["Bunyodkor Stadioni", "Humo Arena", "Yunusobod Sport Majmuasi", "Olympic City", "Tashkent Tennis Center"]
  },
  "Seminarlar": {
    img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80",
    venues: ["IT Park Kongress Zali", "Tashkent City Congress Hall", "Hyatt Regency Forum", "Inha Biznes Markazi", "Digital Hub"]
  },
  "Ko'rgazmalar": {
    img: "https://images.unsplash.com/photo-1531243269054-5ebf6f34081e?auto=format&fit=crop&w=900&q=80",
    venues: ["O'zbekiston Tasviriy San'at Galereyasi", "Zamonaviy San'at Markazi", "Amir Temur Muzeyi", "Art Space Tashkent", "Expo Center"]
  },
  "Festivallar": {
    img: "https://images.unsplash.com/photo-1533174072543-7a7ac694dce5?auto=format&fit=crop&w=900&q=80",
    venues: ["Central Park", "Magic City Maydoni", "Samarqand Registon Atrofi", "AncHor Park", "Botanika Bog'i"]
  },
  "Teatr tomoshalari": {
    img: "https://images.unsplash.com/photo-1507924538820-ede94a04019d?auto=format&fit=crop&w=900&q=80",
    venues: ["Alisher Navoiy Nomidagi Opera Teatri", "O'zbek Milliy Akademik Drama Teatri", "Ilhom Teatri", "Yosh Tomoshabinlar Teatri", "Muqimiy Teatri"]
  }
};

const EVENT_TOPICS = {
  "Konsertlar": [
    "Simfonik Jazz Kecha", "Synthwave & Indie Live", "Akustik Gitara Tunlari", "Electro Pop Shou",
    "Sharqona Ovozlar Konserti", "Filarmoniya Kino-Musiqa", "Piano & Strings Gala", "Urban Beat Session",
    "Retro Hitlar Marafoni", "Kuzgi Akustik Konsert", "Vokal Va Orkestr", "Neon Night Live",
    "Klassik Rock Tribute", "Qishki Melodiyalar", "Kamera Musiqasi Oqshomi", "World Music Live",
    "Soul & Funk Session", "Yangi Yil Musiqiy Shou", "Indi-Folk Oqshomi", "Mega Jonli Ijro"
  ],
  "Sport musobaqalari": [
    "Professional Boks Kechasi", "Futbol Super-Derbi", "3x3 Basketbol Turniri", "Xalqaro Tennis Kubogi",
    "MMA Chempionat", "Suzish Bo'yicha Gran-Pri", "Kibersport Arena Final", "Yengil Atletika Kechasi",
    "Voleybol Oliy Liga", "Dzyudo Gran-Slam", "Velosport Shosse Poygasi", "Stol Tennisi Masters",
    "Gimnastika Ko'rgazmali Shou", "Futzal Kubogi", "Kurash Milliy Turniri", "Badminton Open",
    "Shaxmat Blitz Turniri", "Triatlon Challenge", "Qilichbozlik Kubogi", "Yakuniy Sport Finali"
  ],
  "Seminarlar": [
    "AI & Machine Learning Forum", "Mahsulot Menejmenti Intensiv", "FinTech va Raqamli To'lovlar", "Startup Pitch & Venture",
    "Kiberxavfsizlik Amaliyoti", "Data Analytics Konferensiya", "Cloud & DevOps Summit", "UI/UX Dizayn Arxitekturasi",
    "Eksport Va Xalqaro Savdo", "Leadership & Agile Kuni", "E-Commerce O'sish Strategiyasi", "Blockchain & Web3 Forum",
    "HR & Talent Brending", "Marketing Analitikasi", "Python & Backend Arxitektura", "Soliq Va Huquqiy Seminar",
    "Yashil Energetika Forumi", "Media & Kontent Strategiya", "B2B Savdo Texnikalari", "Yil Yakuni Biznes Sammiti"
  ],
  "Ko'rgazmalar": [
    "Raqamli San'at Va Light Art", "Zamonaviy Rangtasvir Ko'rgazmasi", "Fotografiya: Shahar Ritmi", "Haykaltaroshlik Va Shakl",
    "Arxitektura Va Urbanizm", "Milliy Hunarmandchilik Galereyasi", "Interaktiv Media Ko'rgazma", "Grafik Dizayn Arxivi",
    "Kino Va Kostyumlar Tarixi", "Abstrakt Geometrik San'at", "Yangi Avlod Rassomlari", "Keramika Va Dekorativ San'at",
    "Kosmos Va Ilm-Fan Ko'rgazmasi", "Moda Va To'qimachilik Tarixi", "Minimalizm Fotoko'rgazma", "Kalligrafiya Va Yozuv San'ati",
    "Ekologiya Vizual Loyihasi", "Portretlar Galereyasi", "3D Vizualizatsiya Kuni", "Xalqaro Art Expo"
  ],
  "Festivallar": [
    "Street Food & Grill Festivali", "Kino Va Animatsiya Festivali", "Kitobxonlik Va Adabiyot Kuni", "Ranrang Chiroqlar Festivali",
    "Hunarmandlar Va Dizayn Market", "Qahva Va Desertlar Festivali", "Yoshlar Madaniyat Festivali", "Kuzgi Hosil Va Musiqa Kuni",
    "Eco & Outdoor Festival", "Teatr Va Ko'cha San'ati", "Texno Va Robototexnika Kuni", "Retro Avto Va Moto Fest",
    "Milliy Taomlar Sayli", "Xalqaro Folklory Festivali", "Ijodkorlar Bahor Festivali", "Musiqa Va Piknik Kuni",
    "Anime & Pop Culture Fest", "Yozgi Open-Air Festival", "Hunarmand Qahramonlar Kuni", "Yangi Yil Bayram Festivali"
  ],
  "Teatr tomoshalari": [
    "Hamlet: Zamonaviy Talqin", "Romeo Va Julyetta", "Komediyalar Kechasi", "Otello Drama",
    "Sehrli Naycha Opera", "Oq Kema Sahna Asari", "Cho'lpon Xotirasi", "G'aroyib Oqshom Komediyasi",
    "Shum Bola Spektakli", "Bahor Oromgohi Drama", "Yangi Dramaturgiya Kechasi", "Alpomish Sahna Talqini",
    "Psixologik Triller Sahna", "Bolalar Ertak Tomoshasi", "She'riyat Va Drama", "Zamonaviy Xoreografiya",
    "Qora Kvadrat Metafora", "Tarixiy Xronika Spektakli", "Oilaviy Komediya Kechasi", "Yakuniy Premyera Tomoshasi"
  ]
};

function generateEvents(count = 120) {
  const list = [];
  const baseDate = new Date("2026-12-10T18:00:00");

  for (let i = 0; i < count; i++) {
    const category = CATEGORIES[i % CATEGORIES.length];
    const catIndex = Math.floor(i / CATEGORIES.length);
    const topics = EVENT_TOPICS[category];
    const topic = topics[catIndex % topics.length];
    const media = CATEGORY_MEDIA[category];
    const venue = media.venues[i % media.venues.length];

    const eventDate = new Date(baseDate.getTime() + i * 24 * 60 * 60 * 1000);
    const isoDate = eventDate.toISOString().split("T")[0];
    const timeStr = `${17 + (i % 4)}:00`;

    const basePrice = ((i * 35000) % 260000) + 65000;
    const roundedBase = Math.round(basePrice / 5000) * 5000;

    list.push({
      id: `EVT-${1001 + i}`,
      title: `${topic} #${i + 1}`,
      category,
      venue,
      date: isoDate,
      time: timeStr,
      image: media.img,
      description: `${venue} majmuasida bo'lib o'tadigan "${topic}" dasturi sizga yuqori darajadagi sahna, ovoz va qulay tashkiliy muhitni taqdim etadi. Elektron chipta orqali navbatsiz kiring.`,
      tiers: [
        { id: "standard", name: "Standart", price: roundedBase },
        { id: "vip", name: "VIP", price: Math.round((roundedBase * 1.65) / 5000) * 5000 },
        { id: "vvip", name: "VVIP Lounge", price: Math.round((roundedBase * 2.4) / 5000) * 5000 }
      ]
    });
  }

  return list;
}

const ALL_EVENTS = generateEvents(120);

const STORAGE_KEYS = {
  THEME: "eventgo_theme_v1",
  CART: "eventgo_cart_v1",
  USER: "eventgo_user_v1",
  USERS_DB: "eventgo_users_db_v1",
  ORDERS: "eventgo_orders_v1"
};

const state = {
  theme: localStorage.getItem(STORAGE_KEYS.THEME) || "dark",
  category: "Barchasi",
  search: "",
  date: "",
  sort: "featured",
  page: 1,
  perPage: 9,
  cart: JSON.parse(localStorage.getItem(STORAGE_KEYS.CART) || "[]"),
  currentUser: JSON.parse(localStorage.getItem(STORAGE_KEYS.USER) || "null"),
  usersDb: JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS_DB) || "[]"),
  orders: JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || "null") || [
    {
      orderId: "ORD-2026-901",
      createdAt: "2026-12-05 14:20",
      customerName: "Jasur Karimov",
      customerPhone: "+998 90 123 45 67",
      total: 330000,
      tickets: [
        {
          ticketCode: "EG-2026-8841",
          eventId: "EVT-1001",
          eventTitle: "Simfonik Jazz Kecha #1",
          category: "Konsertlar",
          venue: "Humo Arena",
          date: "2026-12-10",
          time: "17:00",
          tierName: "VIP",
          price: 165000,
          qty: 2
        }
      ]
    }
  ],
  selectedEventId: ALL_EVENTS[0].id,
  selectedTierId: "vip",
  authTab: "login"
};

function saveState() {
  localStorage.setItem(STORAGE_KEYS.THEME, state.theme);
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(state.cart));
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(state.currentUser));
  localStorage.setItem(STORAGE_KEYS.USERS_DB, JSON.stringify(state.usersDb));
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(state.orders));
}

function formatUZS(amount) {
  return `${Number(amount).toLocaleString("uz-UZ")} so'm`;
}

function showToast(message) {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = "toast-item";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3200);
}

/* ==========================================================================
   Theme Management
   ========================================================================== */
function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  const iconEl = document.getElementById("themeIcon");
  if (iconEl) {
    iconEl.textContent = state.theme === "dark" ? "☀️" : "🌙";
  }
  saveState();
}

/* ==========================================================================
   Filtering & Sorting
   ========================================================================== */
function getFilteredEvents() {
  const q = state.search.trim().toLowerCase();

  let filtered = ALL_EVENTS.filter((ev) => {
    const matchCategory = state.category === "Barchasi" || ev.category === state.category;
    const matchDate = !state.date || ev.date === state.date;
    const matchQuery =
      !q ||
      ev.title.toLowerCase().includes(q) ||
      ev.venue.toLowerCase().includes(q) ||
      ev.category.toLowerCase().includes(q);
    return matchCategory && matchDate && matchQuery;
  });

  if (state.sort === "date-asc") {
    filtered = [...filtered].sort((a, b) => a.date.localeCompare(b.date));
  } else if (state.sort === "price-asc") {
    filtered = [...filtered].sort((a, b) => a.tiers[0].price - b.tiers[0].price);
  } else if (state.sort === "price-desc") {
    filtered = [...filtered].sort((a, b) => b.tiers[0].price - a.tiers[0].price);
  }

  return filtered;
}

/* ==========================================================================
   Render Hero Spotlight, Categories, Events & Pagination
   ========================================================================== */
function renderSpotlight() {
  const container = document.getElementById("featuredSpotlight");
  const featured = ALL_EVENTS[0];
  container.innerHTML = `
    <article class="spotlight-card">
      <div class="spotlight-media">
        <img src="${featured.image}" alt="${featured.title}" loading="lazy" />
        <span class="spotlight-tag">MAXSUS AFISHA • ${featured.category}</span>
      </div>
      <div class="spotlight-body">
        <div class="spotlight-meta">
          <span>📅 ${featured.date} • ${featured.time}</span>
          <span>📍 ${featured.venue}</span>
        </div>
        <h3>${featured.title}</h3>
        <div class="spotlight-footer">
          <div>
            <span class="price-label">Boshlang'ich narx</span>
            <div class="price-value">${formatUZS(featured.tiers[0].price)}</div>
          </div>
          <button type="button" class="pill-btn primary-btn btn-sm" onclick="openEventModal('${featured.id}')">
            Chipta olish
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderCategories() {
  const pillsEl = document.getElementById("categoryPills");
  const allCats = ["Barchasi", ...CATEGORIES];

  pillsEl.innerHTML = allCats
    .map((cat) => {
      const activeClass = state.category === cat ? "active" : "";
      return `<button type="button" class="cat-pill ${activeClass}" onclick="selectCategory('${cat.replace(/'/g, "\\'")}')">${cat}</button>`;
    })
    .join("");
}

function selectCategory(cat) {
  state.category = cat;
  state.page = 1;
  renderCategories();
  renderEvents();
}

function renderEvents() {
  const filtered = getFilteredEvents();
  const totalPages = Math.max(1, Math.ceil(filtered.length / state.perPage));
  if (state.page > totalPages) state.page = 1;

  const startIdx = (state.page - 1) * state.perPage;
  const pageItems = filtered.slice(startIdx, startIdx + state.perPage);

  const gridEl = document.getElementById("eventsGrid");
  const emptyEl = document.getElementById("emptyState");
  const summaryEl = document.getElementById("resultCountText");
  const paginationEl = document.getElementById("paginationBar");

  summaryEl.textContent = `${filtered.length} ta tadbir topildi (${state.page}/${totalPages} sahifa)`;

  if (pageItems.length === 0) {
    gridEl.innerHTML = "";
    emptyEl.classList.remove("hidden");
    paginationEl.innerHTML = "";
    return;
  }

  emptyEl.classList.add("hidden");

  gridEl.innerHTML = pageItems
    .map(
      (ev) => `
      <article class="event-card">
        <div class="event-thumb">
          <img src="${ev.image}" alt="${ev.title}" loading="lazy" />
          <span class="event-cat-badge">${ev.category}</span>
          <span class="event-date-pill">${ev.date} • ${ev.time}</span>
        </div>
        <div class="event-body">
          <h3 class="event-title">${ev.title}</h3>
          <p class="event-venue">📍 ${ev.venue}</p>
          <div class="event-footer">
            <div class="event-price">
              <small>dan boshlab</small>
              ${formatUZS(ev.tiers[0].price)}
            </div>
            <div class="card-actions">
              <button type="button" class="pill-btn ghost-btn btn-sm" onclick="openEventModal('${ev.id}')">
                Batafsil
              </button>
              <button type="button" class="pill-btn primary-btn btn-sm" onclick="quickAddStandard('${ev.id}')">
                + Savat
              </button>
            </div>
          </div>
        </div>
      </article>
    `
    )
    .join("");

  // Pagination buttons
  let pagesHtml = "";
  const windowSize = 5;
  let startP = Math.max(1, state.page - 2);
  let endP = Math.min(totalPages, startP + windowSize - 1);
  if (endP - startP < windowSize - 1) {
    startP = Math.max(1, endP - windowSize + 1);
  }

  if (state.page > 1) {
    pagesHtml += `<button type="button" class="page-btn" onclick="goToPage(${state.page - 1})">‹</button>`;
  }
  for (let p = startP; p <= endP; p++) {
    pagesHtml += `<button type="button" class="page-btn ${p === state.page ? "active" : ""}" onclick="goToPage(${p})">${p}</button>`;
  }
  if (state.page < totalPages) {
    pagesHtml += `<button type="button" class="page-btn" onclick="goToPage(${state.page + 1})">›</button>`;
  }

  paginationEl.innerHTML = pagesHtml;
}

function goToPage(p) {
  state.page = p;
  renderEvents();
  document.getElementById("categoriesSection").scrollIntoView({ behavior: "smooth" });
}

/* ==========================================================================
   Event Modal, Ticket Tiers & Cart
   ========================================================================== */
function openEventModal(eventId) {
  const ev = ALL_EVENTS.find((item) => item.id === eventId);
  if (!ev) return;

  state.selectedEventId = ev.id;
  state.selectedTierId = ev.tiers[0].id;

  const backdrop = document.getElementById("eventModalBackdrop");
  const body = document.getElementById("eventModalBody");

  body.innerHTML = `
    <div style="display:grid; gap:18px;">
      <img src="${ev.image}" alt="${ev.title}" style="width:100%; height:230px; object-fit:cover; border-radius:16px;" />
      <div>
        <span class="eyebrow">${ev.category} • ${ev.id}</span>
        <h2 id="eventModalTitle" style="font-family:var(--font-display); font-size:1.6rem; margin:4px 0 8px;">${ev.title}</h2>
        <p style="color:var(--text-secondary); font-size:0.9rem;">📅 ${ev.date} &nbsp;|&nbsp; 🕒 ${ev.time} &nbsp;|&nbsp; 📍 ${ev.venue}</p>
      </div>
      <p style="color:var(--text-secondary);">${ev.description}</p>

      <div>
        <strong style="display:block; margin-bottom:6px;">Chipta turini tanlang:</strong>
        <div class="tier-list" id="modalTierList">
          ${ev.tiers
            .map(
              (tier, idx) => `
            <button type="button" class="tier-option ${idx === 0 ? "selected" : ""}" data-tier-id="${tier.id}" onclick="selectModalTier('${tier.id}')">
              <div style="font-weight:700;">${tier.name}</div>
              <div style="color:var(--accent-secondary); font-weight:700; margin-top:4px;">${formatUZS(tier.price)}</div>
            </button>
          `
            )
            .join("")}
        </div>
      </div>

      <div style="display:flex; justify-content:flex-end; gap:12px; flex-wrap:wrap;">
        <button type="button" class="pill-btn ghost-btn" onclick="closeModal('eventModalBackdrop')">Bekor qilish</button>
        <button type="button" class="pill-btn primary-btn" onclick="addSelectedTierToCart()">Savatchaga qo'shish</button>
      </div>
    </div>
  `;

  backdrop.classList.remove("hidden");
}

function selectModalTier(tierId) {
  state.selectedTierId = tierId;
  document.querySelectorAll("#modalTierList .tier-option").forEach((btn) => {
    btn.classList.toggle("selected", btn.getAttribute("data-tier-id") === tierId);
  });
}

function addSelectedTierToCart() {
  const ev = ALL_EVENTS.find((item) => item.id === state.selectedEventId);
  if (!ev) return;
  const tier = ev.tiers.find((t) => t.id === state.selectedTierId) || ev.tiers[0];
  addToCart(ev, tier, 1);
  closeModal("eventModalBackdrop");
}

function quickAddStandard(eventId) {
  const ev = ALL_EVENTS.find((item) => item.id === eventId);
  if (!ev) return;
  addToCart(ev, ev.tiers[0], 1);
}

function addToCart(ev, tier, qty = 1) {
  const key = `${ev.id}__${tier.id}`;
  const existing = state.cart.find((item) => item.key === key);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({
      key,
      eventId: ev.id,
      eventTitle: ev.title,
      category: ev.category,
      venue: ev.venue,
      date: ev.date,
      time: ev.time,
      tierId: tier.id,
      tierName: tier.name,
      unitPrice: tier.price,
      qty
    });
  }
  saveState();
  updateCartBadge();
  showToast(`"${ev.title}" (${tier.name}) savatchaga qo'shildi`);
}

function updateCartBadge() {
  const totalQty = state.cart.reduce((acc, item) => acc + item.qty, 0);
  document.getElementById("cartBadge").textContent = totalQty;
}

function openCartModal() {
  renderCartModal();
  document.getElementById("cartModalBackdrop").classList.remove("hidden");
}

function renderCartModal() {
  const body = document.getElementById("cartModalBody");
  if (state.cart.length === 0) {
    body.innerHTML = `
      <div style="text-align:center; padding:28px 10px;">
        <p style="color:var(--text-secondary); margin-bottom:16px;">Savatchangiz hozircha bo'sh.</p>
        <button type="button" class="pill-btn primary-btn" onclick="closeModal('cartModalBackdrop')">Tadbirlarni ko'rish</button>
      </div>
    `;
    return;
  }

  const totalAmount = state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const defaultName = state.currentUser ? state.currentUser.name : "";
  const defaultPhone = state.currentUser ? state.currentUser.phone : "+998 ";

  body.innerHTML = `
    <div style="margin-top:12px;">
      ${state.cart
        .map(
          (item) => `
        <div class="cart-item-row">
          <div>
            <div style="font-weight:700;">${item.eventTitle}</div>
            <div style="font-size:0.82rem; color:var(--text-secondary);">${item.tierName} • ${item.date} • ${formatUZS(item.unitPrice)}</div>
          </div>
          <div class="qty-controls">
            <button type="button" class="qty-btn" onclick="changeCartQty('${item.key}', -1)">-</button>
            <span style="min-width:20px; text-align:center; font-weight:700;">${item.qty}</span>
            <button type="button" class="qty-btn" onclick="changeCartQty('${item.key}', 1)">+</button>
          </div>
        </div>
      `
        )
        .join("")}

      <div style="display:flex; justify-content:space-between; align-items:center; padding:16px 0; font-family:var(--font-display); font-size:1.15rem;">
        <span>Jami to'lov:</span>
        <strong style="color:var(--accent-secondary);">${formatUZS(totalAmount)}</strong>
      </div>

      <form class="form-stack" id="checkoutForm" onsubmit="submitOrder(event)">
        <div class="input-group">
          <label for="buyerName">Xaridor ism-familiyasi</label>
          <input type="text" id="buyerName" value="${defaultName}" placeholder="Masalan: Azizbek Rustamov" required />
        </div>
        <div class="input-group">
          <label for="buyerPhone">Telefon raqami</label>
          <input type="tel" id="buyerPhone" value="${defaultPhone}" placeholder="+998 90 123 45 67" required />
        </div>
        <button type="submit" class="pill-btn primary-btn" style="width:100%; margin-top:4px;">
          Buyurtmani tasdiqlash va chipta olish
        </button>
      </form>
    </div>
  `;
}

function changeCartQty(key, delta) {
  const idx = state.cart.findIndex((i) => i.key === key);
  if (idx === -1) return;
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) {
    state.cart.splice(idx, 1);
  }
  saveState();
  updateCartBadge();
  renderCartModal();
}

function submitOrder(e) {
  e.preventDefault();
  const buyerName = document.getElementById("buyerName").value.trim();
  const buyerPhone = document.getElementById("buyerPhone").value.trim();
  if (!buyerName || !buyerPhone) return;

  const total = state.cart.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
  const nowStr = new Date().toISOString().replace("T", " ").slice(0, 16);
  const orderId = `ORD-2026-${Math.floor(1000 + Math.random() * 9000)}`;

  const tickets = state.cart.map((item) => ({
    ticketCode: `EG-2026-${Math.floor(1000 + Math.random() * 9000)}`,
    eventId: item.eventId,
    eventTitle: item.eventTitle,
    category: item.category,
    venue: item.venue,
    date: item.date,
    time: item.time,
    tierName: item.tierName,
    price: item.unitPrice * item.qty,
    qty: item.qty
  }));

  const newOrder = {
    orderId,
    createdAt: nowStr,
    customerName: buyerName,
    customerPhone: buyerPhone,
    total,
    tickets
  };

  state.orders.unshift(newOrder);
  state.cart = [];
  saveState();
  updateCartBadge();
  closeModal("cartModalBackdrop");
  renderCabinet();
  showToast(`Buyurtma (${orderId}) rasmiylashtirildi! Elektron chipta tayyor.`);

  if (tickets[0]) {
    openTicketModal(tickets[0].ticketCode);
  }
}

/* ==========================================================================
   E-Ticket View & QR Demo Scanner
   ========================================================================== */
function getAllTickets() {
  const list = [];
  state.orders.forEach((ord) => {
    ord.tickets.forEach((t) => {
      list.push({
        ...t,
        orderId: ord.orderId,
        holderName: ord.customerName
      });
    });
  });
  return list;
}

function generateQrMatrix(seedText) {
  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const cells = [];
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      // Corner finder pattern
      const isCorner =
        (r < 3 && c < 3) || (r < 3 && c > 5) || (r > 5 && c < 3);
      if (isCorner) {
        const border = r === 0 || r === 2 || r === 6 || r === 8 || c === 0 || c === 2 || c === 6 || c === 8;
        const center = (r === 1 && c === 1) || (r === 1 && c === 7) || (r === 7 && c === 1);
        cells.push(border || center);
      } else {
        const bit = ((hash >>> ((r * 9 + c) % 24)) + r * 3 + c) % 2 === 0;
        cells.push(bit);
      }
    }
  }
  return cells;
}

function openTicketModal(ticketCode) {
  const ticket = getAllTickets().find((t) => t.ticketCode === ticketCode);
  if (!ticket) return;

  const matrix = generateQrMatrix(ticket.ticketCode);
  const body = document.getElementById("ticketModalBody");

  body.innerHTML = `
    <div class="eticket-pass">
      <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:12px;">
        <span class="status-pill status-valid">✓ RASMIY ELEKTRON CHIPTA</span>
        <strong style="font-family:var(--font-display); color:var(--accent-secondary);">${ticket.ticketCode}</strong>
      </div>
      <h3 style="font-family:var(--font-display); font-size:1.3rem; margin-bottom:6px;">${ticket.eventTitle}</h3>
      <p style="font-size:0.88rem; color:var(--text-secondary); margin-bottom:14px;">
        📍 ${ticket.venue} • 📅 ${ticket.date} (${ticket.time}) • 🎟️ ${ticket.tierName} (${ticket.qty} dona)
      </p>
      <div class="qr-visual-box" style="margin-bottom:0;">
        <div class="qr-matrix" aria-label="QR kod">
          ${matrix.map((on) => `<span class="qr-cell ${on ? "on" : "off"}"></span>`).join("")}
        </div>
        <div style="font-size:0.85rem; color:var(--text-secondary);">
          <div><strong>Egasi:</strong> ${ticket.holderName}</div>
          <div><strong>Buyurtma:</strong> ${ticket.orderId}</div>
          <div style="margin-top:8px;">
            <button type="button" class="pill-btn ghost-btn btn-sm" onclick="closeModal('ticketModalBackdrop'); verifyQrCode('${ticket.ticketCode}'); document.getElementById('qrDemoSection').scrollIntoView({behavior:'smooth'});">
              QR Demo'da tekshirish
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  document.getElementById("ticketModalBackdrop").classList.remove("hidden");
}

function renderQrDemo() {
  const chipsContainer = document.getElementById("qrSampleChips");
  const tickets = getAllTickets();
  const samples = tickets.slice(0, 3).map((t) => t.ticketCode);
  if (!samples.includes("EG-2026-8841")) samples.push("EG-2026-8841");

  chipsContainer.innerHTML = samples
    .map(
      (code) => `<button type="button" class="sample-chip" onclick="verifyQrCode('${code}')">${code}</button>`
    )
    .join("");

  verifyQrCode(samples[0] || "EG-2026-8841");
}

function verifyQrCode(codeInput) {
  const cleanCode = (codeInput || "").trim().toUpperCase();
  const inputEl = document.getElementById("qrCodeInput");
  if (inputEl) inputEl.value = cleanCode;

  const found = getAllTickets().find((t) => t.ticketCode.toUpperCase() === cleanCode);
  const matrix = generateQrMatrix(cleanCode || "EVENTGO-DEMO");
  const resultBox = document.getElementById("qrScannerResult");

  if (found) {
    resultBox.innerHTML = `
      <div class="qr-visual-box">
        <div class="qr-matrix">
          ${matrix.map((on) => `<span class="qr-cell ${on ? "on" : "off"}"></span>`).join("")}
        </div>
        <div>
          <span class="status-pill status-valid">● HAQIQIY CHIPTA TASDIQLANDI</span>
          <h3 style="font-family:var(--font-display); margin:8px 0 4px;">${found.eventTitle}</h3>
          <p style="font-size:0.86rem; color:var(--text-secondary);">Kod: <strong>${found.ticketCode}</strong> • ${found.tierName}</p>
          <p style="font-size:0.86rem; color:var(--text-secondary);">📍 ${found.venue} • 📅 ${found.date}</p>
        </div>
      </div>
    `;
  } else {
    resultBox.innerHTML = `
      <div class="qr-visual-box">
        <div class="qr-matrix">
          ${matrix.map((on) => `<span class="qr-cell ${on ? "on" : "off"}"></span>`).join("")}
        </div>
        <div>
          <span class="status-pill status-demo">◈ DEMO QR SIMULYATSIYA</span>
          <h3 style="font-family:var(--font-display); margin:8px 0 4px;">Kod: ${cleanCode || "DEMO-CODE"}</h3>
          <p style="font-size:0.86rem; color:var(--text-secondary);">
            Demo skaner formati tekshirildi. Haqiqiy buyurtma chiptalari avtomatik bazadan topiladi.
          </p>
        </div>
      </div>
    `;
  }
}

/* ==========================================================================
   Authentication (Login / Register) & Personal Cabinet
   ========================================================================== */
function openAuthModal(tab = "login") {
  state.authTab = tab;
  renderAuthModal();
  document.getElementById("authModalBackdrop").classList.remove("hidden");
}

function renderAuthModal() {
  document.querySelectorAll(".auth-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-auth-tab") === state.authTab);
  });

  const titleEl = document.getElementById("authModalTitle");
  const bodyEl = document.getElementById("authModalBody");

  if (state.authTab === "login") {
    titleEl.textContent = "EventGo akkauntga kirish";
    bodyEl.innerHTML = `
      <form class="form-stack" onsubmit="handleLogin(event)">
        <div class="input-group">
          <label for="loginEmail">Email manzil</label>
          <input type="email" id="loginEmail" placeholder="name@example.com" required />
        </div>
        <div class="input-group">
          <label for="loginPassword">Parol</label>
          <input type="password" id="loginPassword" placeholder="••••••••" required />
        </div>
        <button type="submit" class="pill-btn primary-btn" style="width:100%;">Kirish</button>
      </form>
    `;
  } else {
    titleEl.textContent = "Yangi akkaunt yaratish";
    bodyEl.innerHTML = `
      <form class="form-stack" onsubmit="handleRegister(event)">
        <div class="input-group">
          <label for="regName">To'liq ism-familiya</label>
          <input type="text" id="regName" placeholder="Masalan: Madina Abdullayeva" required />
        </div>
        <div class="input-group">
          <label for="regPhone">Telefon raqami</label>
          <input type="tel" id="regPhone" placeholder="+998 90 123 45 67" required />
        </div>
        <div class="input-group">
          <label for="regEmail">Email manzil</label>
          <input type="email" id="regEmail" placeholder="name@example.com" required />
        </div>
        <div class="input-group">
          <label for="regPassword">Parol</label>
          <input type="password" id="regPassword" placeholder="Kamida 6 belgi" minlength="6" required />
        </div>
        <button type="submit" class="pill-btn primary-btn" style="width:100%;">Ro'yxatdan o'tish</button>
      </form>
    `;
  }
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const existing = state.usersDb.find((u) => u.email.toLowerCase() === email);

  state.currentUser = existing || {
    name: email.split("@")[0] || "Foydalanuvchi",
    email,
    phone: "+998 90 000 00 00"
  };

  saveState();
  closeModal("authModalBackdrop");
  updateAuthUI();
  renderCabinet();
  showToast(`Xush kelibsiz, ${state.currentUser.name}!`);
}

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById("regName").value.trim();
  const phone = document.getElementById("regPhone").value.trim();
  const email = document.getElementById("regEmail").value.trim().toLowerCase();
  const password = document.getElementById("regPassword").value;

  const newUser = { name, phone, email, password };
  state.usersDb.push(newUser);
  state.currentUser = { name, phone, email };

  saveState();
  closeModal("authModalBackdrop");
  updateAuthUI();
  renderCabinet();
  showToast(`Akkaunt yaratildi! Xush kelibsiz, ${name}.`);
}

function logoutUser() {
  state.currentUser = null;
  saveState();
  updateAuthUI();
  renderCabinet();
  showToast("Akkauntdan chiqildi.");
}

function updateAuthUI() {
  const btnLabel = document.getElementById("authBtnLabel");
  const logoutBtn = document.getElementById("logoutBtn");
  const openAuthBtn = document.getElementById("openAuthModalBtn");

  if (state.currentUser) {
    btnLabel.textContent = state.currentUser.name.split(" ")[0];
    logoutBtn.classList.remove("hidden");
    openAuthBtn.classList.add("hidden");
  } else {
    btnLabel.textContent = "Kirish";
    logoutBtn.classList.add("hidden");
    openAuthBtn.classList.remove("hidden");
  }
}

function renderCabinet() {
  const panel = document.getElementById("cabinetPanel");
  const userInfo = state.currentUser
    ? `
      <div class="profile-box">
        <h3>${state.currentUser.name}</h3>
        <div class="profile-meta">
          <div>📧 ${state.currentUser.email}</div>
          <div>📱 ${state.currentUser.phone}</div>
        </div>
        <span class="status-pill status-valid">✓ Faol profil</span>
      </div>
    `
    : `
      <div class="profile-box">
        <h3>Mehmon rejim</h3>
        <p class="profile-meta">
          Shaxsiy profilingizni saqlash uchun tizimga kiring yoki ro'yxatdan o'ting. Buyurtmalar tarixi quyida ko'rsatilgan.
        </p>
        <button type="button" class="pill-btn primary-btn btn-sm" onclick="openAuthModal('login')">Kirish / Ro'yxatdan o'tish</button>
      </div>
    `;

  const ordersHtml =
    state.orders.length === 0
      ? `<p style="color:var(--text-secondary);">Hozircha buyurtmalar mavjud emas.</p>`
      : state.orders
          .map(
            (ord) => `
          <div class="order-card">
            <div class="order-head">
              <div>
                <strong>${ord.orderId}</strong>
                <span style="color:var(--text-muted); font-size:0.84rem;"> • ${ord.createdAt}</span>
              </div>
              <strong style="color:var(--accent-secondary);">${formatUZS(ord.total)}</strong>
            </div>
            <div style="font-size:0.85rem; color:var(--text-secondary);">
              Xaridor: ${ord.customerName} (${ord.customerPhone})
            </div>
            <div class="order-items-list">
              ${ord.tickets
                .map(
                  (t) => `
                <button type="button" class="ticket-chip" onclick="openTicketModal('${t.ticketCode}')">
                  <span>🎟️ ${t.eventTitle} (${t.tierName} x${t.qty})</span>
                  <span style="color:var(--accent-primary);">${t.ticketCode}</span>
                </button>
              `
                )
                .join("")}
            </div>
          </div>
        `
          )
          .join("");

  panel.innerHTML = `
    <div class="cabinet-top-grid">
      ${userInfo}
      <div>
        <h3 style="font-family:var(--font-display); margin-bottom:12px;">Buyurtmalar tarixi (${state.orders.length})</h3>
        <div class="orders-list">${ordersHtml}</div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   Modals & Event Listeners
   ========================================================================== */
function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}

function bindEvents() {
  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme();
  });

  document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    document.getElementById("mainNav").classList.toggle("mobile-open");
  });

  document.querySelectorAll(".main-nav .nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      document.querySelectorAll(".main-nav .nav-link").forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
      document.getElementById("mainNav").classList.remove("mobile-open");

      const target = link.getAttribute("data-nav");
      if (target === "explore") {
        document.getElementById("eventsSection").scrollIntoView({ behavior: "smooth" });
      } else if (target === "categories") {
        document.getElementById("categoriesSection").scrollIntoView({ behavior: "smooth" });
      } else if (target === "qr-demo") {
        document.getElementById("qrDemoSection").scrollIntoView({ behavior: "smooth" });
      } else if (target === "cabinet") {
        document.getElementById("cabinetSection").scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  document.getElementById("searchInput").addEventListener("input", (e) => {
    state.search = e.target.value;
    state.page = 1;
    renderEvents();
  });

  document.getElementById("dateFilterInput").addEventListener("change", (e) => {
    state.date = e.target.value;
    state.page = 1;
    renderEvents();
  });

  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sort = e.target.value;
    state.page = 1;
    renderEvents();
  });

  const resetAllFilters = () => {
    state.category = "Barchasi";
    state.search = "";
    state.date = "";
    state.sort = "featured";
    state.page = 1;
    document.getElementById("searchInput").value = "";
    document.getElementById("dateFilterInput").value = "";
    document.getElementById("sortSelect").value = "featured";
    renderCategories();
    renderEvents();
  };

  document.getElementById("resetFiltersBtn").addEventListener("click", resetAllFilters);
  document.getElementById("emptyResetBtn").addEventListener("click", resetAllFilters);

  document.getElementById("cartOpenBtn").addEventListener("click", openCartModal);
  document.getElementById("closeCartModalBtn").addEventListener("click", () => closeModal("cartModalBackdrop"));
  document.getElementById("closeEventModalBtn").addEventListener("click", () => closeModal("eventModalBackdrop"));
  document.getElementById("closeTicketModalBtn").addEventListener("click", () => closeModal("ticketModalBackdrop"));
  document.getElementById("closeAuthModalBtn").addEventListener("click", () => closeModal("authModalBackdrop"));

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) {
        backdrop.classList.add("hidden");
      }
    });
  });

  document.getElementById("qrQuickBtn").addEventListener("click", () => {
    document.getElementById("qrDemoSection").scrollIntoView({ behavior: "smooth" });
  });

  document.getElementById("qrVerifyForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const code = document.getElementById("qrCodeInput").value;
    verifyQrCode(code);
  });

  document.getElementById("authOrCabinetBtn").addEventListener("click", () => {
    if (state.currentUser) {
      document.getElementById("cabinetSection").scrollIntoView({ behavior: "smooth" });
    } else {
      openAuthModal("login");
    }
  });

  document.getElementById("openAuthModalBtn").addEventListener("click", () => openAuthModal("login"));
  document.getElementById("logoutBtn").addEventListener("click", logoutUser);

  document.querySelectorAll(".auth-tab").forEach((tabBtn) => {
    tabBtn.addEventListener("click", () => {
      state.authTab = tabBtn.getAttribute("data-auth-tab");
      renderAuthModal();
    });
  });
}

/* ==========================================================================
   Initial Boot
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("totalEventsStat").textContent = ALL_EVENTS.length;
  applyTheme();
  renderSpotlight();
  renderCategories();
  renderEvents();
  updateCartBadge();
  renderQrDemo();
  updateAuthUI();
  renderCabinet();
  bindEvents();
});
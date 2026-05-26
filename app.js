/**
 * WARUNG APPS REDESIGN STATE CONTROLLER
 * High-Performance Vanilla JS for Luxury Elegant Ecosystem
 */

// 1. Initial Master Application Catalog
const defaultAppsData = [
  { id: 1, name: "BisnisPro ERP", cat: "umkm", catLabel: "UMKM", icon: "📊", desc: "Sistem ERP komprehensif untuk mengelola inventaris, rantai pasok, pembukuan keuangan, dan pelaporan multi-cabang secara realtime.", features: ["ERP", "Inventaris", "Multi-cabang", "Laporan Pajak"], price: 250, rating: 4.8, reviews: 142, pop: 9, creator: "PT. Global Solusindo" },
  { id: 2, name: "EduSekolah LMS", cat: "edu", catLabel: "Pendidikan", icon: "🎓", desc: "Platform pembelajaran terintegrasi untuk guru dan siswa. Kelola materi, tugas online, presensi digital, serta pengisian rapor kurikulum merdeka.", features: ["LMS", "E-Rapor", "Presensi Online", "Materi Video"], price: 180, rating: 4.9, reviews: 203, pop: 10, creator: "Yayasan Edukasi Nusa" },
  { id: 3, name: "WarungKasir POS", cat: "umkm", catLabel: "Ritel", icon: "🧾", desc: "Aplikasi kasir berbasis cloud dengan navigasi cepat, cetak struk thermal, integrasi scanner barcode, dan laporan laba-rugi harian.", features: ["POS Kasir", "Struk Thermal", "Laporan Laba Ruong", "QRIS Dinamis"], price: 120, rating: 4.7, reviews: 318, pop: 10, creator: "Mitra Retail Digital" },
  { id: 4, name: "HR GajiKu", cat: "hr", catLabel: "HR", icon: "👥", desc: "Sistem manajemen karyawan handal. Otomatisasi penggajian (payroll), penghitungan BPJS, PPh 21, dan pengajuan cuti digital via web.", features: ["Payroll otomatis", "Slip Gaji", "Klaim Reimbursement", "Manajemen Cuti"], price: 210, rating: 4.6, reviews: 87, pop: 7, creator: "PT. Talenta Raya" },
  { id: 5, name: "DonasiYuk", cat: "social", catLabel: "Sosial", icon: "🤝", desc: "Platform crowdfunding dan penggalangan dana terpercaya untuk yayasan, panti asuhan, dan program kemanusiaan dengan transparansi penuh.", features: ["Penggalangan Dana", "Payment Gateway", "Laporan Audit", "Email Blast"], price: 50, rating: 4.8, reviews: 56, pop: 5, creator: "CV. Sosial Abadi" },
  { id: 6, name: "AkunsiPro", cat: "finance", catLabel: "Keuangan", icon: "💰", desc: "Aplikasi akuntansi standar akrual Indonesia. Jurnal otomatis, buku besar, neraca keuangan, dan neraca saldo sekali klik.", features: ["Akuntansi Akrual", "Invoice Otomatis", "Rekonsiliasi Bank", "Neraca Saldo"], price: 160, rating: 4.7, reviews: 94, pop: 8, creator: "Mitra Pajak Mandiri" },
  { id: 7, name: "JadwalHub", cat: "manage", catLabel: "Manajemen", icon: "📅", desc: "Sistem kolaborasi tim dan penjadwalan proyek. Kanban board interaktif, bagan Gantt, tenggat waktu, dan sistem notifikasi pengingat email.", features: ["Kanban Board", "Gantt Chart", "Notifikasi Kalender", "Alokasi Kerja"], price: 95, rating: 4.5, reviews: 71, pop: 6, creator: "Digital Worklab" },
  { id: 8, name: "TokoOnline+", cat: "umkm", catLabel: "E-Commerce", icon: "🛒", desc: "Buat website toko online profesional premium dalam 5 menit. Sudah terintegrasi kalkulator ongkir kurir nasional dan payment gateway.", features: ["Landing Page", "Hitung Ongkir", "Metode Pembayaran", "Desain Kustom"], price: 200, rating: 4.8, reviews: 167, pop: 9, creator: "Mitra Retail Digital" }
];

// App reviews mock database
const defaultReviews = {
  1: [
    { user: "Hendra Wijaya", rating: 5, comment: "Fitur ERP terlengkap! Laporan neraca langsung tercetak otomatis tanpa selisih." },
    { user: "Diana L.", rating: 4, comment: "Sangat baik untuk mengelola multi-cabang ritel busana saya." }
  ],
  2: [
    { user: "Bambang Pamungkas", rating: 5, comment: "Sangat membantu pengisian rapor semesteran. Terima kasih!" },
    { user: "Dr. Rita Lestari", rating: 5, comment: "E-Rapor terintegrasi dengan baik, antarmuka elegan sekali." }
  ],
  3: [
    { user: "Suryo Utomo", rating: 5, comment: "Kasir berjalan mulus di tablet android. Integrasi QRIS sangat membantu." },
    { user: "Warung Kopi Jaya", rating: 4, comment: "Fitur pencatatan stok bekerja sangat presisi." }
  ]
};

// 2. Application State Management Object
const state = {
  appsData: [],
  reviewsDb: {},
  userBalance: 350,
  activeSubscriptions: [],
  developerApps: [],
  currentFilter: "all",
  searchQuery: "",
  sortBy: "pop",
  
  selectedPackTokens: 250,
  selectedPackPrice: 99000,
  paymentMethod: "qris",
  selectedVaBank: "Mandiri",
  isSimulatingPayment: false,
  
  selectedStarRating: 5
};

const STORAGE_KEYS = {
  BALANCE: "warung_apps_balance_v1",
  SUBSCRIPTIONS: "warung_apps_subs_v1",
  DEV_APPS: "warung_apps_dev_v1",
  THEME: "warung_apps_theme_v1",
  REVIEWS: "warung_apps_reviews_v1"
};

// 3. Core Initialization Flow
window.addEventListener("DOMContentLoaded", () => {
  initLocalStorage();
  setupTheme();
  setupEventListeners();
  renderApps();
  renderDevAppsConsole();
  updateWalletUI();
  initDashboardTabs();
});

function initLocalStorage() {
  if (localStorage.getItem(STORAGE_KEYS.BALANCE) !== null) {
    state.userBalance = parseInt(localStorage.getItem(STORAGE_KEYS.BALANCE));
  } else {
    localStorage.setItem(STORAGE_KEYS.BALANCE, state.userBalance);
  }

  if (localStorage.getItem(STORAGE_KEYS.SUBSCRIPTIONS) !== null) {
    state.activeSubscriptions = JSON.parse(localStorage.getItem(STORAGE_KEYS.SUBSCRIPTIONS));
  } else {
    localStorage.setItem(STORAGE_KEYS.SUBSCRIPTIONS, JSON.stringify(state.activeSubscriptions));
  }

  if (localStorage.getItem(STORAGE_KEYS.DEV_APPS) !== null) {
    state.developerApps = JSON.parse(localStorage.getItem(STORAGE_KEYS.DEV_APPS));
  } else {
    localStorage.setItem(STORAGE_KEYS.DEV_APPS, JSON.stringify(state.developerApps));
  }

  if (localStorage.getItem(STORAGE_KEYS.REVIEWS) !== null) {
    state.reviewsDb = JSON.parse(localStorage.getItem(STORAGE_KEYS.REVIEWS));
  } else {
    state.reviewsDb = defaultReviews;
    localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(state.reviewsDb));
  }

  state.appsData = [...defaultAppsData, ...state.developerApps];
}

// 4. Elegant Theme Management System (Light / Dark)
function setupTheme() {
  const currentTheme = localStorage.getItem(STORAGE_KEYS.THEME) || "dark-theme";
  document.body.className = currentTheme;
  updateThemeIcon(currentTheme);

  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    let nextTheme = "dark-theme";
    if (document.body.classList.contains("dark-theme")) {
      nextTheme = "light-theme";
    }
    document.body.className = nextTheme;
    localStorage.setItem(STORAGE_KEYS.THEME, nextTheme);
    updateThemeIcon(nextTheme);
    createToast(`Mode ${nextTheme === "dark-theme" ? "Gelap" : "Terang"} diaktifkan`, "info");
  });
}

function updateThemeIcon(theme) {
  const icon = document.querySelector("#themeToggleBtn i");
  if (theme === "dark-theme") {
    icon.className = "fa-solid fa-sun";
  } else {
    icon.className = "fa-solid fa-moon";
  }
}

// 5. Dashboard Tab Navigation Flow
function initDashboardTabs() {
  const tabs = document.querySelectorAll(".tab-btn");
  const panels = document.querySelectorAll(".tab-content-panel");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-target");
      
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      panels.forEach(panel => {
        panel.classList.remove("active");
        if (panel.id === target) {
          panel.classList.add("active");
        }
      });

      if (target === "subscriptionsSection") {
        renderSubscriptions();
      }

      if (window.scrollY > 200) {
        document.getElementById("heroHeader").scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  document.querySelectorAll(".tab-trigger-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-target");
      const matchTab = document.querySelector(`.tab-btn[data-target="${target}"]`);
      if (matchTab) matchTab.click();
    });
  });
}

// 6. UI Updates: Wallet and Badges
function updateWalletUI() {
  document.getElementById("balanceDisplay").innerText = state.userBalance.toLocaleString("id-ID");
  document.getElementById("balanceValue").innerText = state.userBalance.toLocaleString("id-ID");
  localStorage.setItem(STORAGE_KEYS.BALANCE, state.userBalance);

  const count = state.activeSubscriptions.length;
  const badge = document.getElementById("subCountBadge");
  if (count > 0) {
    badge.innerText = count;
    badge.style.display = "inline-block";
  } else {
    badge.style.display = "none";
  }
}

// 7. Core Catalog Rendering Logic (Searching, Filtering, Sorting)
function renderApps() {
  const container = document.getElementById("appsList");
  const noResultDiv = document.getElementById("noResults");
  
  let filtered = state.appsData.filter(app => {
    const matchesFilter = state.currentFilter === "all" || app.cat === state.currentFilter;
    const matchesSearch = app.name.toLowerCase().includes(state.searchQuery) ||
                          app.desc.toLowerCase().includes(state.searchQuery) ||
                          app.creator.toLowerCase().includes(state.searchQuery) ||
                          app.features.some(f => f.toLowerCase().includes(state.searchQuery));
    return matchesFilter && matchesSearch;
  });

  if (state.sortBy === "priceAsc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (state.sortBy === "priceDesc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (state.sortBy === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  } else {
    filtered.sort((a, b) => b.pop - a.pop);
  }

  if (filtered.length === 0) {
    container.innerHTML = "";
    noResultDiv.style.display = "block";
    return;
  }
  noResultDiv.style.display = "none";

  container.innerHTML = filtered.map(app => {
    const isSubscribed = state.activeSubscriptions.includes(app.id);
    return `
      <div class="app-card animate-on-scroll">
        <div>
          <div class="card-header-row">
            <div class="icon-box-premium">${app.icon}</div>
            <span class="app-card-cat">${app.catLabel}</span>
          </div>
          
          <div class="rating-badge">
            <i class="fa-solid fa-star"></i>
            <span>${app.rating.toFixed(1)}</span>
            <span class="rating-count">(${app.reviews} ulasan)</span>
          </div>
          
          <h3 class="app-card-title serif" onclick="openAppDetails(${app.id})">${app.name}</h3>
          <p class="app-card-desc">${app.desc}</p>
          
          <div class="app-card-tags">
            ${app.features.slice(0, 3).map(f => `<span class="tag-mini">${f}</span>`).join("")}
          </div>
        </div>

        <div class="card-footer-row">
          <div class="price-indicator">
            <span class="lbl">Biaya Akses</span>
            <div class="amount-row">
              <strong>${app.price}</strong>
              <span class="unit">Token/bln</span>
            </div>
          </div>
          
          ${isSubscribed ? `
            <button class="btn btn-secondary btn-sm tab-trigger-btn" data-target="subscriptionsSection">
              <i class="fa-solid fa-circle-check text-gold"></i> Aktif
            </button>
          ` : `
            <button class="btn btn-premium-glow btn-sm" onclick="confirmSubscription(${app.id}, ${app.price})">
              <i class="fa-solid fa-rocket"></i> Gunakan
            </button>
          `}
        </div>
      </div>
    `;
  }).join("");

  document.getElementById("statApps").innerText = `${state.appsData.length}+`;
}

// 8. Active Subscriptions Dashboard Rendering Logic
function renderSubscriptions() {
  const container = document.getElementById("subscriptionsList");
  const noSubsDiv = document.getElementById("noSubscriptions");

  if (state.activeSubscriptions.length === 0) {
    container.innerHTML = "";
    noSubsDiv.style.display = "block";
    return;
  }
  noSubsDiv.style.display = "none";

  const subscribedApps = state.appsData.filter(app => state.activeSubscriptions.includes(app.id));

  container.innerHTML = subscribedApps.map(app => {
    return `
      <div class="app-card">
        <div>
          <div class="card-header-row">
            <div class="icon-box-premium">${app.icon}</div>
            <span class="app-card-cat">${app.catLabel}</span>
          </div>
          
          <h3 class="app-card-title serif" onclick="openAppDetails(${app.id})">${app.name}</h3>
          <p class="app-card-desc">${app.desc}</p>
          
          <div class="subscription-status-row">
            <div class="status-label-group">
              <span class="status-active-badge">
                <span class="pulse-dot"></span> Langganan Aktif
              </span>
              <span class="status-time-left">Sisa 29 Hari</span>
            </div>
            <div class="progress-timeline-bar">
              <div class="progress-timeline-fill" style="width: 96%;"></div>
            </div>
          </div>
        </div>

        <div class="card-footer-row" style="gap: 0.5rem; flex-wrap: wrap;">
          <button class="btn btn-premium-glow" style="flex: 1; min-width: 140px;" onclick="launchSandbox(${app.id})">
            <i class="fa-solid fa-play"></i> Buka Aplikasi
          </button>
          <button class="btn btn-danger btn-sm" onclick="cancelSubscription(${app.id}, '${app.name}')" title="Berhentikan Langganan">
            <i class="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </div>
    `;
  }).join("");
}

// 9. Interactive Subscription Purchase Core
function confirmSubscription(appId, tokenPrice) {
  if (state.userBalance >= tokenPrice) {
    state.userBalance -= tokenPrice;
    state.activeSubscriptions.push(appId);
    
    localStorage.setItem(STORAGE_KEYS.SUBSCRIPTIONS, JSON.stringify(state.activeSubscriptions));
    updateWalletUI();
    renderApps();
    
    createToast(`Sukses berlangganan! Saldo didebit ${tokenPrice} token.`, "success");
  } else {
    createToast(`Token Anda tidak mencukupi. Butuh ${tokenPrice} token.`, "danger");
    document.getElementById("tokenSection").scrollIntoView({ behavior: "smooth" });
    
    const packs = document.getElementById("tokenPacks");
    packs.style.animation = "float 0.5s ease 2";
    setTimeout(() => packs.style.animation = "", 1500);
  }
}

function cancelSubscription(appId, appName) {
  state.activeSubscriptions = state.activeSubscriptions.filter(id => id !== appId);
  
  localStorage.setItem(STORAGE_KEYS.SUBSCRIPTIONS, JSON.stringify(state.activeSubscriptions));
  updateWalletUI();
  renderSubscriptions();
  renderApps();

  createToast(`Langganan ${appName} telah diberhentikan.`, "info");
}

// 10. Slide-out App Details Drawer Flow
function openAppDetails(appId) {
  const app = state.appsData.find(a => a.id === appId);
  if (!app) return;

  const overlay = document.getElementById("detailDrawerOverlay");
  const container = document.getElementById("drawerContent");
  
  const reviews = state.reviewsDb[appId] || [];
  const totalStars = reviews.reduce((acc, curr) => acc + curr.rating, 0);
  const avgStars = reviews.length > 0 ? (totalStars / reviews.length).toFixed(1) : app.rating.toFixed(1);

  container.innerHTML = `
    <div class="drawer-app-meta-box">
      <div class="icon-box-premium" style="width: 80px; height: 80px; font-size: 2.8rem;">${app.icon}</div>
      <div class="drawer-app-title-group">
        <h2 class="serif">${app.name}</h2>
        <span class="app-card-cat">${app.catLabel}</span>
        <span style="font-size: 0.8rem; color: var(--text-muted); display: block; margin-top: 0.25rem;">
          Pengembang: <strong>${app.creator}</strong>
        </span>
      </div>
    </div>

    <div>
      <h3 class="serif drawer-section-title">Tentang Aplikasi</h3>
      <p style="font-size: 0.95rem; line-height: 1.7; color: var(--text-muted);">${app.desc}</p>
    </div>

    <div class="drawer-spec-grid">
      <div class="drawer-spec-item">
        <span class="lbl">Biaya Bulanan</span>
        <span class="val text-gold">${app.price} Token</span>
      </div>
      <div class="drawer-spec-item">
        <span class="lbl">Skor Rating</span>
        <span class="val"><i class="fa-solid fa-star text-gold"></i> ${avgStars} (${reviews.length + app.reviews} Klien)</span>
      </div>
      <div class="drawer-spec-item">
        <span class="lbl">Status Lisensi</span>
        <span class="val">${state.activeSubscriptions.includes(app.id) ? "AKTIF" : "BELUM AKTIF"}</span>
      </div>
      <div class="drawer-spec-item">
        <span class="lbl">Kompatibilitas</span>
        <span class="val">Semua Browser (PWA)</span>
      </div>
    </div>

    <div>
      <h3 class="serif drawer-section-title">Fitur Premium Unggulan</h3>
      <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.6rem;">
        ${app.features.map(f => `
          <li style="display: flex; align-items: center; gap: 0.75rem; font-size: 0.9rem; color: var(--text-muted);">
            <i class="fa-solid fa-circle-check text-gold"></i> ${f}
          </li>
        `).join("")}
      </ul>
    </div>

    <div>
      <h3 class="serif drawer-section-title">Ulasan Pengguna</h3>
      
      <div class="review-input-box">
        <h4 style="font-size: 0.9rem; margin-bottom: 0.6rem;">Tulis Ulasan Anda</h4>
        
        <div class="star-rating-selector" id="feedbackStars">
          <i class="fa-solid fa-star active" data-val="1"></i>
          <i class="fa-solid fa-star active" data-val="2"></i>
          <i class="fa-solid fa-star active" data-val="3"></i>
          <i class="fa-solid fa-star active" data-val="4"></i>
          <i class="fa-solid fa-star active" data-val="5"></i>
        </div>
        
        <input type="text" id="reviewerName" placeholder="Nama Anda (Contoh: Budi Santoso)" style="width: 100%; margin-bottom: 0.75rem;" class="feedback-textarea">
        <textarea id="feedbackComment" rows="2" class="feedback-textarea" placeholder="Bagikan pengalaman menggunakan aplikasi ini..."></textarea>
        
        <button class="btn btn-premium-glow btn-sm" onclick="submitUserReview(${app.id})">
          Kirim Ulasan
        </button>
      </div>

      <div class="reviews-list-panel" id="drawerReviewsList">
        ${reviews.map(r => `
          <div class="review-item-card">
            <div class="review-item-header">
              <span class="review-item-user">${r.user}</span>
              <div class="review-item-stars">
                ${Array.from({ length: 5 }, (_, i) => `<i class="fa-${i < r.rating ? 'solid' : 'regular'} fa-star"></i>`).join("")}
              </div>
            </div>
            <p class="review-item-comment">"${r.comment}"</p>
          </div>
        `).join("")}
        <div class="review-item-card">
          <div class="review-item-header">
            <span class="review-item-user">Sari Handayani, M.Pd.</span>
            <div class="review-item-stars"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></div>
          </div>
          <p class="review-item-comment">"Integrasi sistem bekerja dengan luar biasa, sangat halus dijalankan!"</p>
        </div>
      </div>
    </div>
  `;

  overlay.classList.add("open");

  state.selectedStarRating = 5;
  document.querySelectorAll("#feedbackStars i").forEach(star => {
    star.addEventListener("click", function() {
      const val = parseInt(this.getAttribute("data-val"));
      state.selectedStarRating = val;
      
      document.querySelectorAll("#feedbackStars i").forEach((s, idx) => {
        if (idx < val) s.classList.add("active");
        else s.classList.remove("active");
      });
    });
  });
}

function closeDrawer() {
  document.getElementById("detailDrawerOverlay").classList.remove("open");
}

function submitUserReview(appId) {
  const nameInput = document.getElementById("reviewerName");
  const commentInput = document.getElementById("feedbackComment");

  const name = nameInput.value.trim();
  const comment = commentInput.value.trim();

  if (!name || !comment) {
    createToast("Silakan isi nama dan ulasan komentar Anda.", "warning");
    return;
  }

  const newReview = {
    user: name,
    rating: state.selectedStarRating,
    comment: comment
  };

  if (!state.reviewsDb[appId]) {
    state.reviewsDb[appId] = [];
  }
  state.reviewsDb[appId].unshift(newReview);

  localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(state.reviewsDb));

  const app = state.appsData.find(a => a.id === appId);
  if (app) {
    const list = state.reviewsDb[appId];
    const total = list.reduce((acc, curr) => acc + curr.rating, 0);
    app.rating = total / list.length;
    app.reviews = list.length + 10;
  }

  openAppDetails(appId);
  renderApps();

  createToast("Terima kasih atas ulasan berharga Anda!", "success");
}

// 11. Token Packs Checkout & Gateways Core
function openCheckoutDrawer() {
  const overlay = document.getElementById("checkoutDrawerOverlay");
  
  document.getElementById("checkoutPackName").innerText = `${state.selectedPackTokens} Token Aktif`;
  document.getElementById("checkoutPackPrice").innerText = `Rp${state.selectedPackPrice.toLocaleString("id-ID")}`;

  state.isSimulatingPayment = false;
  document.getElementById("simStatusText").innerText = "Menunggu Pembayaran...";
  document.getElementById("simStatusText").className = "badge-status-simulating";
  document.getElementById("simProgressFill").style.width = "0%";
  
  overlay.classList.add("open");
}

function closeCheckoutDrawer() {
  document.getElementById("checkoutDrawerOverlay").classList.remove("open");
}

function triggerPaymentSimulation() {
  if (state.isSimulatingPayment) return;
  state.isSimulatingPayment = true;

  const statusText = document.getElementById("simStatusText");
  const fill = document.getElementById("simProgressFill");
  
  statusText.innerText = "Memproses Pembayaran...";
  statusText.className = "badge-status-simulating";
  
  let progress = 0;
  const interval = setInterval(() => {
    progress += 20;
    fill.style.width = `${progress}%`;

    if (progress === 40) {
      statusText.innerText = "Menyelesaikan Transaksi...";
    }
    
    if (progress === 80) {
      statusText.innerText = "Verifikasi Rekening...";
    }

    if (progress >= 100) {
      clearInterval(interval);
      
      statusText.innerText = "Sukses Terverifikasi! ✓";
      statusText.className = "badge-status-simulating success";
      
      state.userBalance += state.selectedPackTokens;
      updateWalletUI();
      renderApps();
      
      setTimeout(() => {
        closeCheckoutDrawer();
        createToast(`Pembayaran sukses! Tambah ${state.selectedPackTokens} Token ke saldo akun Anda.`, "success");
      }, 800);
    }
  }, 350);
}

// 12. Developer Portal Submission Console Form
function renderDevAppsConsole() {
  const container = document.getElementById("devAppsList");
  
  if (state.developerApps.length === 0) {
    container.innerHTML = `<div class="no-dev-apps">Belum ada aplikasi yang Anda unggah. Silakan gunakan formulir untuk mendaftarkan aplikasi baru Anda.</div>`;
    return;
  }

  container.innerHTML = state.developerApps.map(app => {
    return `
      <div class="dev-app-row">
        <div class="dev-app-meta">
          <span class="dev-app-icon">${app.icon}</span>
          <div>
            <span class="dev-app-name">${app.name}</span>
            <span class="dev-app-price-tag">${app.price} Token/bln</span>
          </div>
        </div>
        <button class="btn-delete-app" onclick="deleteDeveloperApp(${app.id})" title="Hapus Aplikasi"><i class="fa-solid fa-trash-can"></i></button>
      </div>
    `;
  }).join("");
}

function handleDeveloperSubmission(e) {
  e.preventDefault();

  const name = document.getElementById("appName").value.trim();
  const cat = document.getElementById("appCategory").value;
  const icon = document.getElementById("appIcon").value.trim();
  const price = parseInt(document.getElementById("appPrice").value);
  const desc = document.getElementById("appDesc").value.trim();
  const featuresText = document.getElementById("appFeatures").value.trim();
  const rating = parseFloat(document.getElementById("appRating").value) || 4.8;
  const creator = document.getElementById("appCreator").value.trim();

  const features = featuresText.split(",").map(f => f.trim()).filter(f => f.length > 0);
  
  const categoryLabels = {
    umkm: "UMKM",
    edu: "Pendidikan",
    hr: "HR",
    finance: "Keuangan",
    social: "Sosial",
    manage: "Manajemen"
  };

  const newApp = {
    id: Date.now(),
    name,
    cat,
    catLabel: categoryLabels[cat] || "Aplikasi",
    icon: icon || "💻",
    desc,
    features,
    price,
    rating,
    reviews: 0,
    pop: 1,
    creator
  };

  state.developerApps.unshift(newApp);
  localStorage.setItem(STORAGE_KEYS.DEV_APPS, JSON.stringify(state.developerApps));
  
  state.appsData = [...defaultAppsData, ...state.developerApps];
  
  document.getElementById("developerAppForm").reset();
  renderApps();
  renderDevAppsConsole();

  createToast(`Aplikasi "${name}" berhasil diunggah dan terpublikasi ke katalog!`, "success");
}

function deleteDeveloperApp(appId) {
  if (!confirm("Apakah Anda yakin ingin menghapus aplikasi ini dari katalog publik?")) return;

  state.developerApps = state.developerApps.filter(a => a.id !== appId);
  localStorage.setItem(STORAGE_KEYS.DEV_APPS, JSON.stringify(state.developerApps));
  
  state.appsData = [...defaultAppsData, ...state.developerApps];
  
  state.activeSubscriptions = state.activeSubscriptions.filter(id => id !== appId);
  localStorage.setItem(STORAGE_KEYS.SUBSCRIPTIONS, JSON.stringify(state.activeSubscriptions));

  updateWalletUI();
  renderApps();
  renderDevAppsConsole();

  createToast("Aplikasi berhasil diturunkan dari katalog.", "info");
}

// 13. System Event Listeners setups
function setupEventListeners() {
  document.getElementById("resetFiltersBtn").addEventListener("click", () => {
    document.getElementById("searchInput").value = "";
    state.searchQuery = "";
    
    const allTab = document.querySelector('.category-chip[data-cat="all"]');
    if (allTab) allTab.click();
  });

  const searchInput = document.getElementById("searchInput");
  const clearBtn = document.getElementById("clearSearchBtn");

  searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value.toLowerCase().trim();
    if (state.searchQuery.length > 0) {
      clearBtn.style.display = "block";
    } else {
      clearBtn.style.display = "none";
    }
    renderApps();
  });

  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    state.searchQuery = "";
    clearBtn.style.display = "none";
    renderApps();
  });

  document.querySelectorAll(".category-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".category-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      state.currentFilter = chip.getAttribute("data-cat");
      renderApps();
    });
  });

  document.getElementById("sortSelect").addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderApps();
  });

  document.getElementById("logoBtn").addEventListener("click", () => {
    const mainTab = document.querySelector('.tab-btn[data-target="catalogSection"]');
    if (mainTab) mainTab.click();
  });

  document.getElementById("walletBadgeBtn").addEventListener("click", () => {
    document.getElementById("tokenSection").scrollIntoView({ behavior: "smooth" });
  });

  document.querySelectorAll(".pack-card").forEach(card => {
    card.addEventListener("click", function() {
      document.querySelectorAll(".pack-card").forEach(c => c.classList.remove("active"));
      this.classList.add("active");
      state.selectedPackTokens = parseInt(this.getAttribute("data-token"));
      state.selectedPackPrice = parseInt(this.getAttribute("data-price"));
    });
  });

  document.getElementById("buyTokenBtn").addEventListener("click", openCheckoutDrawer);
  document.getElementById("closeCheckoutBtn").addEventListener("click", closeCheckoutDrawer);
  document.getElementById("simulatePaymentBtn").addEventListener("click", triggerPaymentSimulation);

  document.getElementById("closeDrawerBtn").addEventListener("click", closeDrawer);
  
  document.getElementById("detailDrawerOverlay").addEventListener("click", (e) => {
    if (e.target.id === "detailDrawerOverlay") closeDrawer();
  });
  
  document.getElementById("checkoutDrawerOverlay").addEventListener("click", (e) => {
    if (e.target.id === "checkoutDrawerOverlay") closeCheckoutDrawer();
  });

  document.querySelectorAll(".pay-method-btn").forEach(btn => {
    btn.addEventListener("click", function() {
      document.querySelectorAll(".pay-method-btn").forEach(b => b.classList.remove("active"));
      this.classList.add("active");
      
      const method = this.getAttribute("data-method");
      state.paymentMethod = method;
      
      document.querySelectorAll(".payment-method-details").forEach(el => el.classList.remove("active"));
      document.getElementById(`method-${method}`).classList.add("active");
    });
  });

  document.querySelectorAll(".va-bank-card").forEach(card => {
    card.addEventListener("click", function() {
      document.querySelectorAll(".va-bank-card").forEach(c => c.classList.remove("active"));
      this.classList.add("active");
      
      const bank = this.getAttribute("data-bank");
      state.selectedVaBank = bank;
      
      document.getElementById("selectedBankVA").innerText = bank;
      const codes = {
        Mandiri: "8801902991827730",
        BCA: "390199182772091",
        BRI: "1280902991827731"
      };
      document.getElementById("vaNumberDisplay").innerText = codes[bank] || "8801902991827730";
    });
  });

  document.getElementById("copyVaBtn").addEventListener("click", () => {
    const code = document.getElementById("vaNumberDisplay").innerText;
    navigator.clipboard.writeText(code).then(() => {
      createToast("Kode Virtual Account berhasil disalin ke papan klip!", "success");
    }).catch(() => {
      createToast("Gagal menyalin kode.", "danger");
    });
  });

  document.getElementById("developerAppForm").addEventListener("submit", handleDeveloperSubmission);

  document.getElementById("loginBtn").addEventListener("click", () => {
    createToast("Fitur integrasi akun & login akan segera dirilis di versi cloud berikutnya!", "info");
  });

  document.getElementById("closeSandboxBtn").addEventListener("click", closeSandbox);
  document.getElementById("restartSandboxBtn").addEventListener("click", () => {
    const activeAppId = state.currentActiveSandboxAppId;
    if (activeAppId) {
      launchSandbox(activeAppId);
      createToast("Sandbox berhasil di-restart!", "info");
    }
  });
}

// 14. Professional Toast Notification Engine
function createToast(message, type = "success") {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = `toast-msg`;
  
  let iconClass = "fa-solid fa-circle-check toast-icon-success";
  if (type === "danger") {
    iconClass = "fa-solid fa-triangle-exclamation toast-icon-danger";
  } else if (type === "warning") {
    iconClass = "fa-solid fa-circle-exclamation text-gold";
  } else if (type === "info") {
    iconClass = "fa-solid fa-bell text-gold";
  }

  toast.innerHTML = `
    <i class="${iconClass}"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = "fadeIn 0.3s ease reverse forwards";
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3500);
}

// 15. INTERACTIVE APP SANDBOX SIMULATORS FLOW
function launchSandbox(appId) {
  const app = state.appsData.find(a => a.id === appId);
  if (!app) return;

  state.currentActiveSandboxAppId = appId;
  const overlay = document.getElementById("sandboxOverlay");
  const viewport = document.getElementById("sandboxViewport");
  
  document.getElementById("sandboxAppName").innerText = `${app.icon} ${app.name}`;
  
  let htmlContent = "";
  
  if (appId === 3 || app.name.toLowerCase().includes("kasir") || app.name.toLowerCase().includes("pos")) {
    htmlContent = getPOSSimulatorHTML();
  } else if (appId === 2 || app.name.toLowerCase().includes("sekolah") || app.name.toLowerCase().includes("lms")) {
    htmlContent = getLMSSimulatorHTML();
  } else if (appId === 1 || app.name.toLowerCase().includes("erp") || app.name.toLowerCase().includes("bisnis")) {
    htmlContent = getERPSimulatorHTML();
  } else {
    htmlContent = getGeneralSimulatorHTML(app);
  }

  viewport.innerHTML = htmlContent;
  overlay.classList.add("open");

  if (appId === 3 || app.name.toLowerCase().includes("kasir") || app.name.toLowerCase().includes("pos")) {
    initPOSSimulatorLogic();
  } else if (appId === 2 || app.name.toLowerCase().includes("sekolah") || app.name.toLowerCase().includes("lms")) {
    initLMSSimulatorLogic();
  } else if (appId === 1 || app.name.toLowerCase().includes("erp") || app.name.toLowerCase().includes("bisnis")) {
    initERPSimulatorLogic();
  }
}

function closeSandbox() {
  document.getElementById("sandboxOverlay").classList.remove("open");
  state.currentActiveSandboxAppId = null;
}

// ================= SIMULATOR: WARUNGKASIR POS (ID: 3) =================
function getPOSSimulatorHTML() {
  return `
    <div class="sim-container">
      <div class="sim-nav">
        <span class="sim-brand"><i class="fa-solid fa-cash-register text-gold"></i> WarungKasir POS Enterprise v1.2</span>
        <span style="font-size: 0.85rem; opacity: 0.8;">Kasir: <strong>Pratama (ID: 08)</strong></span>
      </div>
      
      <div class="sim-grid-pos">
        <div>
          <h3 class="serif" style="font-size: 1.4rem; margin-bottom: 1rem;">Menu Hidangan Cepat Saji</h3>
          <div class="pos-items-grid">
            <div class="pos-item-card" onclick="addPosItemToCart('Nasi Goreng Spesial', 25000, '🍛')">
              <div class="pos-item-emoji">🍛</div>
              <div class="pos-item-name">Nasi Goreng</div>
              <div class="pos-item-price">Rp25.000</div>
            </div>
            <div class="pos-item-card" onclick="addPosItemToCart('Ayam Geprek Sambal', 22000, '🍗')">
              <div class="pos-item-emoji">🍗</div>
              <div class="pos-item-name">Ayam Geprek</div>
              <div class="pos-item-price">Rp22.000</div>
            </div>
            <div class="pos-item-card" onclick="addPosItemToCart('Kopi Susu Gula Aren', 15000, '☕')">
              <div class="pos-item-emoji">☕</div>
              <div class="pos-item-name">Kopi Susu Aren</div>
              <div class="pos-item-price">Rp15.000</div>
            </div>
            <div class="pos-item-card" onclick="addPosItemToCart('Roti Bakar Cokelat', 18000, '🍞')">
              <div class="pos-item-emoji">🍞</div>
              <div class="pos-item-name">Roti Bakar</div>
              <div class="pos-item-price">Rp18.000</div>
            </div>
            <div class="pos-item-card" onclick="addPosItemToCart('Es Teh Manis', 6000, '🥤')">
              <div class="pos-item-emoji">🥤</div>
              <div class="pos-item-name">Es Teh Manis</div>
              <div class="pos-item-price">Rp6.000</div>
            </div>
            <div class="pos-item-card" onclick="addPosItemToCart('Indomie Rebus Telur', 12000, '🍜')">
              <div class="pos-item-emoji">🍜</div>
              <div class="pos-item-name">Indomie Rebus</div>
              <div class="pos-item-price">Rp12.000</div>
            </div>
          </div>
        </div>

        <div class="pos-bill-sidebar">
          <div>
            <h4 class="pos-bill-title serif"><i class="fa-solid fa-receipt text-gold"></i> Rincian Tagihan Kasir</h4>
            <div class="pos-bill-items" id="posCartItems">
              <div style="text-align: center; color: var(--text-muted); font-size: 0.85rem; margin-top: 3rem;">
                Keranjang masih kosong.<br>Klik item makanan/minuman di samping untuk menambahkan.
              </div>
            </div>
          </div>

          <div>
            <div class="pos-bill-summary">
              <div class="summary-bill-row">
                <span>Subtotal</span>
                <span id="posSubtotal">Rp0</span>
              </div>
              <div class="summary-bill-row">
                <span>Pajak Resto (10%)</span>
                <span id="posTax">Rp0</span>
              </div>
              <div class="summary-bill-row total">
                <span>TOTAL AKHIR</span>
                <span id="posTotal">Rp0</span>
              </div>
            </div>

            <button class="btn btn-premium-glow btn-full" id="btnPosPay" onclick="triggerPOSCheckoutPayment()" disabled>
              <i class="fa-solid fa-hand-holding-dollar"></i> Selesaikan & Cetak Struk
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="receipt-overlay" id="posReceiptOverlay" style="display: none;">
      <div class="pos-receipt-paper">
        <div class="receipt-header">
          <strong style="font-size: 1.1rem;">KAFE NUSA DIGITAL</strong><br>
          <span style="font-size: 0.75rem;">Citarasa Indonesia Klasik</span><br>
          <span style="font-size: 0.7rem;">Jl. Sudirman No. 24, Jakarta</span>
        </div>
        
        <div class="receipt-line"></div>
        <div style="font-size: 0.75rem;">
          <span>Struk: #TX902919</span><br>
          <span>Kasir: Pratama</span><br>
          <span id="receiptTimestamp">Waktu: -</span>
        </div>
        <div class="receipt-line"></div>

        <div id="receiptItemsBox"></div>

        <div class="receipt-line"></div>
        <div class="receipt-item-row">
          <strong>Subtotal:</strong>
          <span id="receiptSubtotal">Rp0</span>
        </div>
        <div class="receipt-item-row">
          <strong>Pajak (10%):</strong>
          <span id="receiptTax">Rp0</span>
        </div>
        <div class="receipt-item-row" style="font-size: 0.95rem;">
          <strong>TOTAL:</strong>
          <strong id="receiptTotal">Rp0</strong>
        </div>
        <div class="receipt-line"></div>
        
        <div class="receipt-item-row">
          <span>Metode Bayar:</span>
          <span>TUNAI</span>
        </div>
        <div class="receipt-item-row">
          <span>Uang Dibayar:</span>
          <span id="receiptCashPaid">Rp0</span>
        </div>
        <div class="receipt-item-row">
          <strong>Kembalian:</strong>
          <strong id="receiptChange">Rp0</strong>
        </div>
        
        <div class="receipt-line"></div>
        <div style="text-align: center; font-size: 0.75rem; margin-top: 1rem;">
          Terima Kasih Atas Kunjungan Anda!<br>
          Powered by Warung APPS POS
        </div>
        
        <button class="btn btn-secondary btn-full btn-sm" style="margin-top: 1.5rem;" onclick="closeReceiptPaper()">
          Tutup & Reset Struk
        </button>
      </div>
    </div>
  `;
}

let posCart = {};

function initPOSSimulatorLogic() {
  posCart = {};
}

function addPosItemToCart(name, price, emoji) {
  if (posCart[name]) {
    posCart[name].qty += 1;
  } else {
    posCart[name] = { price, qty: 1, emoji };
  }
  
  updatePOSCartUI();
  createToast(`Ditambahkan: ${emoji} ${name}`, "success");
}

function changePosQty(name, amount) {
  if (!posCart[name]) return;
  posCart[name].qty += amount;
  if (posCart[name].qty <= 0) {
    delete posCart[name];
  }
  updatePOSCartUI();
}

function updatePOSCartUI() {
  const container = document.getElementById("posCartItems");
  const keys = Object.keys(posCart);
  
  if (keys.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; color: var(--text-muted); font-size: 0.85rem; margin-top: 3rem;">
        Keranjang masih kosong.<br>Klik item makanan/minuman di samping untuk menambahkan.
      </div>
    `;
    document.getElementById("posSubtotal").innerText = "Rp0";
    document.getElementById("posTax").innerText = "Rp0";
    document.getElementById("posTotal").innerText = "Rp0";
    document.getElementById("btnPosPay").disabled = true;
    return;
  }

  let subtotal = 0;
  container.innerHTML = keys.map(name => {
    const item = posCart[name];
    const cost = item.price * item.qty;
    subtotal += cost;

    return `
      <div class="bill-item-row">
        <div>
          <span>${item.emoji} <strong>${name}</strong></span>
          <div class="bill-item-meta">
            <span>Rp${item.price.toLocaleString("id-ID")}</span>
            <span>x${item.qty}</span>
          </div>
        </div>
        <div style="display: flex; align-items: center; gap: 0.75rem;">
          <strong>Rp${cost.toLocaleString("id-ID")}</strong>
          <div style="display: flex; gap: 0.25rem;">
            <button class="btn btn-secondary btn-sm" style="padding: 0.1rem 0.4rem; font-size:0.65rem;" onclick="changePosQty('${name}', 1)"><i class="fa-solid fa-plus"></i></button>
            <button class="btn btn-secondary btn-sm" style="padding: 0.1rem 0.4rem; font-size:0.65rem;" onclick="changePosQty('${name}', -1)"><i class="fa-solid fa-minus"></i></button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  document.getElementById("posSubtotal").innerText = `Rp${subtotal.toLocaleString("id-ID")}`;
  document.getElementById("posTax").innerText = `Rp${tax.toLocaleString("id-ID")}`;
  document.getElementById("posTotal").innerText = `Rp${total.toLocaleString("id-ID")}`;
  
  const payBtn = document.getElementById("btnPosPay");
  payBtn.disabled = false;
  
  state.posSubtotalVal = subtotal;
  state.posTaxVal = tax;
  state.posTotalVal = total;
}

function triggerPOSCheckoutPayment() {
  const overlay = document.getElementById("posReceiptOverlay");
  const itemsContainer = document.getElementById("receiptItemsBox");
  
  itemsContainer.innerHTML = Object.keys(posCart).map(name => {
    const item = posCart[name];
    return `
      <div class="receipt-item-row">
        <span>${name} x${item.qty}</span>
        <span>Rp${(item.price * item.qty).toLocaleString("id-ID")}</span>
      </div>
    `;
  }).join("");

  document.getElementById("receiptSubtotal").innerText = `Rp${state.posSubtotalVal.toLocaleString("id-ID")}`;
  document.getElementById("receiptTax").innerText = `Rp${state.posTaxVal.toLocaleString("id-ID")}`;
  document.getElementById("receiptTotal").innerText = `Rp${state.posTotalVal.toLocaleString("id-ID")}`;
  
  const cashPaid = Math.ceil(state.posTotalVal / 50000) * 50000;
  const change = cashPaid - state.posTotalVal;
  
  document.getElementById("receiptCashPaid").innerText = `Rp${cashPaid.toLocaleString("id-ID")}`;
  document.getElementById("receiptChange").innerText = `Rp${change.toLocaleString("id-ID")}`;
  
  const now = new Date();
  document.getElementById("receiptTimestamp").innerText = `Waktu: ${now.toLocaleDateString("id-ID")} ${now.toLocaleTimeString()}`;

  overlay.style.display = "flex";
}

function closeReceiptPaper() {
  document.getElementById("posReceiptOverlay").style.display = "none";
  posCart = {};
  updatePOSCartUI();
  createToast("Transaksi berhasil disimpan ke awan!", "success");
}


// ================= SIMULATOR: EDUSEKOLAH LMS (ID: 2) =================
function getLMSSimulatorHTML() {
  return `
    <div class="sim-container">
      <div class="sim-nav">
        <span class="sim-brand"><i class="fa-solid fa-graduation-cap text-gold"></i> EduSekolah LMS Dashboard v4.0</span>
        <span style="font-size: 0.85rem; opacity: 0.8;">Guru: <strong>Bpk. Rahmat Kartolo, S.Kom</strong></span>
      </div>

      <div class="lms-grid">
        <div class="lms-card">
          <h3 class="serif" style="font-size: 1.4rem; margin-bottom: 0.5rem;"><i class="fa-solid fa-users text-gold"></i> Nilai Rapor Kelas 8A</h3>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1.5rem;">
            Masukkan nilai tugas dan ujian siswa di bawah. Rata-rata kelas akan dihitung live.
          </p>

          <table class="lms-table">
            <thead>
              <tr>
                <th>Nama Siswa</th>
                <th style="text-align: center;">Matematika</th>
                <th style="text-align: center;">IPA</th>
                <th style="text-align: center;">B. Inggris</th>
                <th style="text-align: center;">Rata-rata</th>
                <th style="text-align: right;">Aksi</th>
              </tr>
            </thead>
            <tbody id="lmsStudentRows"></tbody>
          </table>
        </div>
      </div>
    </div>

    <div class="receipt-overlay" id="lmsReportOverlay" style="display: none;">
      <div class="report-card-paper animate-on-scroll">
        <div class="report-header">
          <h3 class="serif" style="font-size: 1.6rem; margin-bottom: 0.25rem;">LAPORAN HASIL BELAJAR SISWA (RAPOR)</h3>
          <span style="font-size: 0.9rem; font-weight: 500;">SEKOLAH MENENGAH PERTAMA (SMP) HARAPAN BANGSA</span><br>
          <span style="font-size: 0.8rem; color: #555;">NPSN: 20299102 · Terakreditasi A</span>
        </div>

        <div class="report-meta-grid">
          <div>Nama Siswa: <strong id="reportStudentName">-</strong></div>
          <div>Kelas: <strong>VIII - A (Delapan A)</strong></div>
          <div>NIS / NISN: <strong id="reportStudentNis">-</strong></div>
          <div>Semester: <strong>Genap / 2025-2026</strong></div>
        </div>

        <table class="lms-table" style="color: #1A1A2E; margin-bottom: 2rem;">
          <thead>
            <tr style="border-bottom: 2px solid #1A1A2E;">
              <th style="color: #1A1A2E;">Mata Pelajaran</th>
              <th style="text-align: center; color: #1A1A2E;">Nilai KKM</th>
              <th style="text-align: center; color: #1A1A2E;">Nilai Akhir</th>
              <th style="text-align: right; color: #1A1A2E;">Predikat</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Matematika</td>
              <td style="text-align: center;">75</td>
              <td style="text-align: center;"><strong id="scoreMath">-</strong></td>
              <td style="text-align: right;" id="predMath">-</td>
            </tr>
            <tr>
              <td>Ilmu Pengetahuan Alam (IPA)</td>
              <td style="text-align: center;">75</td>
              <td style="text-align: center;"><strong id="scoreIpa">-</strong></td>
              <td style="text-align: right;" id="predIpa">-</td>
            </tr>
            <tr>
              <td>Bahasa Inggris</td>
              <td style="text-align: center;">75</td>
              <td style="text-align: center;"><strong id="scoreEng">-</strong></td>
              <td style="text-align: right;" id="predEng">-</td>
            </tr>
            <tr style="border-top: 2px solid #1A1A2E; font-weight: 700;">
              <td>RATA-RATA NILAI</td>
              <td style="text-align: center;">-</td>
              <td style="text-align: center;"><strong id="scoreAvg">-</strong></td>
              <td style="text-align: right;" id="predAvg">-</td>
            </tr>
          </tbody>
        </table>

        <div style="display: grid; grid-template-columns: 1fr 1fr; font-size: 0.85rem; margin-top: 3rem; text-align: center;">
          <div>
            <span>Mengetahui,</span><br>
            <span>Orang Tua/Wali</span>
            <div style="height: 60px;"></div>
            <span>_________________</span>
          </div>
          <div>
            <span>Jakarta, 26 Mei 2026</span><br>
            <span>Wali Kelas VIII-A</span>
            <div style="height: 60px;"></div>
            <strong>Rahmat Kartolo, S.Kom</strong>
          </div>
        </div>

        <button class="btn btn-secondary btn-full btn-sm" style="margin-top: 2rem;" onclick="closeReportCard()">
          Tutup Laporan Rapor
        </button>
      </div>
    </div>
  `;
}

const lmsStudents = [
  { id: 101, name: "Budi Santoso", nis: "899182771", math: 80, ipa: 85, eng: 90 },
  { id: 102, name: "Ani Wijaya", nis: "899182772", math: 95, ipa: 90, eng: 92 },
  { id: 103, name: "Rian Hidayat", nis: "899182773", math: 70, ipa: 75, eng: 68 },
  { id: 104, name: "Siti Aminah", nis: "899182774", math: 88, ipa: 82, eng: 85 }
];

function initLMSSimulatorLogic() {
  renderLMSStudentsTable();
}

function renderLMSStudentsTable() {
  const container = document.getElementById("lmsStudentRows");
  
  container.innerHTML = lmsStudents.map((std, idx) => {
    const avg = ((std.math + std.ipa + std.eng) / 3).toFixed(1);
    
    return `
      <tr>
        <td>
          <strong style="color: #FFFFFF;">${std.name}</strong><br>
          <span style="font-size: 0.75rem; color: var(--text-muted);">NIS: ${std.nis}</span>
        </td>
        <td style="text-align: center;">
          <input type="number" class="grade-input" value="${std.math}" oninput="updateStudentGrade(${idx}, 'math', this.value)">
        </td>
        <td style="text-align: center;">
          <input type="number" class="grade-input" value="${std.ipa}" oninput="updateStudentGrade(${idx}, 'ipa', this.value)">
        </td>
        <td style="text-align: center;">
          <input type="number" class="grade-input" value="${std.eng}" oninput="updateStudentGrade(${idx}, 'eng', this.value)">
        </td>
        <td style="text-align: center;">
          <strong class="text-gold" id="avg-std-${idx}">${avg}</strong>
        </td>
        <td style="text-align: right;">
          <button class="btn btn-secondary btn-sm" onclick="printStudentReportCard(${idx})">
            <i class="fa-solid fa-print"></i> Rapor
          </button>
        </td>
      </tr>
    `;
  }).join("");
}

function updateStudentGrade(idx, subject, val) {
  const num = parseInt(val) || 0;
  lmsStudents[idx][subject] = Math.min(100, Math.max(0, num));
  
  const std = lmsStudents[idx];
  const avg = ((std.math + std.ipa + std.eng) / 3).toFixed(1);
  document.getElementById(`avg-std-${idx}`).innerText = avg;
}

function getPredikate(score) {
  if (score >= 90) return "A (Sangat Baik)";
  if (score >= 80) return "B (Baik)";
  if (score >= 70) return "C (Cukup)";
  return "D (Kurang)";
}

function printStudentReportCard(idx) {
  const std = lmsStudents[idx];
  const avg = ((std.math + std.ipa + std.eng) / 3).toFixed(1);
  
  document.getElementById("reportStudentName").innerText = std.name;
  document.getElementById("reportStudentNis").innerText = `${std.nis} / 00192003882`;
  
  document.getElementById("scoreMath").innerText = std.math;
  document.getElementById("predMath").innerText = getPredikate(std.math);

  document.getElementById("scoreIpa").innerText = std.ipa;
  document.getElementById("predIpa").innerText = getPredikate(std.ipa);

  document.getElementById("scoreEng").innerText = std.eng;
  document.getElementById("predEng").innerText = getPredikate(std.eng);

  document.getElementById("scoreAvg").innerText = avg;
  document.getElementById("predAvg").innerText = getPredikate(parseFloat(avg));

  document.getElementById("lmsReportOverlay").style.display = "flex";
}

function closeReportCard() {
  document.getElementById("lmsReportOverlay").style.display = "none";
  createToast("Rapor siswa berhasil dicetak!", "success");
}


// ================= SIMULATOR: BISNISPRO ERP (ID: 1) =================
function getERPSimulatorHTML() {
  return `
    <div class="sim-container">
      <div class="sim-nav">
        <span class="sim-brand"><i class="fa-solid fa-chart-line text-gold"></i> BisnisPro ERP Enterprise Solutions v8.2</span>
        <span style="font-size: 0.85rem; opacity: 0.8;">Admin: <strong>PT. Mitra Global Mandiri</strong></span>
      </div>

      <div class="erp-stats-grid">
        <div class="erp-stat-card">
          <span style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase;">Total Omset (Mei)</span>
          <h4 style="font-size: 1.6rem; font-weight: 700; color: var(--gold-accent); margin: 0.35rem 0;" id="erpRevenue">Rp142.500.000</h4>
          <span style="font-size: 0.7rem; color: var(--status-success);"><i class="fa-solid fa-arrow-up"></i> +12.4% dibanding April</span>
        </div>
        <div class="erp-stat-card">
          <span style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase;">Nilai Aset Stok</span>
          <h4 style="font-size: 1.6rem; font-weight: 700; color: #FFFFFF; margin: 0.35rem 0;" id="erpStockVal">Rp84.200.000</h4>
          <span style="font-size: 0.7rem; color: var(--status-warning);"><i class="fa-solid fa-triangle-exclamation"></i> 3 Produk stok rendah</span>
        </div>
        <div class="erp-stat-card">
          <span style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase;">Pengeluaran Bulanan</span>
          <h4 style="font-size: 1.6rem; font-weight: 700; color: var(--status-danger); margin: 0.35rem 0;">Rp32.100.000</h4>
          <span style="font-size: 0.7rem; color: var(--text-muted);">Gaji, Sewa server, Utilitas</span>
        </div>
      </div>

      <div class="chart-visual-box">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
          <h3 class="serif" style="font-size: 1.25rem;"><i class="fa-solid fa-chart-bar text-gold"></i> Grafik Perkembangan Omset 6 Bulan Terakhir</h3>
          <button class="btn btn-premium-glow btn-sm" onclick="simulateErpSalesIncrease()">
            <i class="fa-solid fa-bolt"></i> Simulasikan Penjualan +Rp10Jt
          </button>
        </div>

        <div class="erp-chart-bars">
          <div class="chart-bar-col">
            <div class="chart-bar-fill" id="bar-0" style="height: 50%;"></div>
            <span style="font-size: 0.7rem; color: var(--text-muted);">Des</span>
          </div>
          <div class="chart-bar-col">
            <div class="chart-bar-fill" id="bar-1" style="height: 62%;"></div>
            <span style="font-size: 0.7rem; color: var(--text-muted);">Jan</span>
          </div>
          <div class="chart-bar-col">
            <div class="chart-bar-fill" id="bar-2" style="height: 55%;"></div>
            <span style="font-size: 0.7rem; color: var(--text-muted);">Feb</span>
          </div>
          <div class="chart-bar-col">
            <div class="chart-bar-fill" id="bar-3" style="height: 75%;"></div>
            <span style="font-size: 0.7rem; color: var(--text-muted);">Mar</span>
          </div>
          <div class="chart-bar-col">
            <div class="chart-bar-fill" id="bar-4" style="height: 80%;"></div>
            <span style="font-size: 0.7rem; color: var(--text-muted);">Apr</span>
          </div>
          <div class="chart-bar-col">
            <div class="chart-bar-fill" id="bar-5" style="height: 90%;"></div>
            <span style="font-size: 0.7rem; color: var(--text-muted); font-weight: 600; color: var(--gold-accent);">Mei</span>
          </div>
        </div>
      </div>

      <div class="lms-card">
        <h3 class="serif" style="font-size: 1.25rem; margin-bottom: 1rem;"><i class="fa-solid fa-boxes-stacked text-gold"></i> Live Stock Opname Gudang A</h3>
        <table class="lms-table">
          <thead>
            <tr>
              <th>Kode Barang</th>
              <th>Nama Barang</th>
              <th style="text-align: center;">Jumlah Stok</th>
              <th>Status Limit</th>
              <th style="text-align: right;">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>BRG-9020</td>
              <td>Beras Pandan Wangi Premium 10kg</td>
              <td style="text-align: center;"><strong style="color: #FFF;">142 Karung</strong></td>
              <td><span style="color: var(--status-success); font-size: 0.75rem;"><i class="fa-solid fa-circle-check"></i> Aman</span></td>
              <td style="text-align: right;"><button class="btn btn-secondary btn-sm" onclick="adjustErpStock('Beras Pandan', 10)"><i class="fa-solid fa-box-archive"></i> +10</button></td>
            </tr>
            <tr>
              <td>BRG-9021</td>
              <td>Minyak Goreng SunCo Refill 2L</td>
              <td style="text-align: center;"><strong style="color: #FFF;" id="stockMinyak">8 Pouch</strong></td>
              <td><span style="color: var(--status-danger); font-size: 0.75rem;"><i class="fa-solid fa-circle-exclamation"></i> Kritis</span></td>
              <td style="text-align: right;"><button class="btn btn-secondary btn-sm" onclick="adjustErpStock('Minyak SunCo', 20)"><i class="fa-solid fa-box-archive"></i> +20 Refill</button></td>
            </tr>
            <tr>
              <td>BRG-9022</td>
              <td>Gula Pasir Gulaku Putih 1kg</td>
              <td style="text-align: center;"><strong style="color: #FFF;" id="stockGula">15 Dus</strong></td>
              <td><span style="color: var(--status-warning); font-size: 0.75rem;"><i class="fa-solid fa-triangle-exclamation"></i> Terbatas</span></td>
              <td style="text-align: right;"><button class="btn btn-secondary btn-sm" onclick="adjustErpStock('Gula Gulaku', 15)"><i class="fa-solid fa-box-archive"></i> +15</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `;
}

let erpRevenueVal = 142500000;
let barHeights = [50, 62, 55, 75, 80, 90];

function initERPSimulatorLogic() {
  erpRevenueVal = 142500000;
  barHeights = [50, 62, 55, 75, 80, 90];
  animateErpBars();
}

function animateErpBars() {
  setTimeout(() => {
    barHeights.forEach((h, idx) => {
      const fill = document.getElementById(`bar-${idx}`);
      if (fill) fill.style.height = `${h}%`;
    });
  }, 100);
}

function simulateErpSalesIncrease() {
  erpRevenueVal += 10000000;
  document.getElementById("erpRevenue").innerText = `Rp${erpRevenueVal.toLocaleString("id-ID")}`;
  
  barHeights[5] = Math.min(100, barHeights[5] + 5);
  animateErpBars();
  
  createToast("Penjualan bertambah! Omset terupdate otomatis.", "success");
}

function adjustErpStock(name, amt) {
  if (name.includes("Minyak")) {
    document.getElementById("stockMinyak").innerText = "28 Pouch";
    createToast("Stok Minyak Goreng berhasil diisi ulang!", "success");
  } else if (name.includes("Gula")) {
    document.getElementById("stockGula").innerText = "30 Dus";
    createToast("Stok Gula Pasir berhasil diisi ulang!", "success");
  } else {
    createToast("Stok barang berhasil ditambahkan!", "success");
  }
}


// ================= SIMULATOR: GENERAL TEMPLATE SIMULATOR =================
function getGeneralSimulatorHTML(app) {
  return `
    <div class="sim-container" style="text-align: center; max-width: 600px; padding: 4rem 1.5rem;">
      <div style="font-size: 5rem; margin-bottom: 2rem;">${app.icon}</div>
      <h3 class="serif" style="font-size: 2.2rem; margin-bottom: 1rem;">Selamat Datang di ${app.name}</h3>
      <p style="color: var(--text-muted); margin-bottom: 2.5rem; line-height: 1.7;">
        Terima kasih telah menggunakan lisensi premium dari ${app.name}. Ini adalah ruang simulasi terisolasi dari aplikasi web Anda.
      </p>
      
      <div class="lms-card" style="text-align: left; margin-bottom: 2rem;">
        <h4 style="font-size: 1rem; font-weight:600; margin-bottom: 0.75rem;"><i class="fa-solid fa-server text-gold"></i> Spesifikasi Virtual Server Sandbox:</h4>
        <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.85rem; color: var(--text-muted);">
          <li><i class="fa-solid fa-microchip text-gold"></i> Processor: Simulated Intel Xeon Core</li>
          <li><i class="fa-solid fa-memory text-gold"></i> RAM: 2 GB Dedicated Environment</li>
          <li><i class="fa-solid fa-database text-gold"></i> Database: Local WebStorage Sync Engine</li>
          <li><i class="fa-solid fa-cloud-arrow-up text-gold"></i> Integrasi API: Warung Token Wallet v1.2</li>
        </ul>
      </div>

      <button class="btn btn-premium-glow" onclick="closeSandbox()">
        Tutup Aplikasi & Kembali ke Dasbor
      </button>
    </div>
  `;
}
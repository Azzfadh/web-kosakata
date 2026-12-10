let currentQuoteIdx = 0;
let currentEventFilter = "archive";

document.addEventListener("DOMContentLoaded", () => {
  renderQuote(0);
  renderStats();
  renderBooks();
  renderTeam();
  renderEventsList("archive");
});

function renderQuote(index) {
  const q = KOSAKATA_DATA.quotes[index];
  document.getElementById("daily-quote-text").textContent = q.text;
  document.getElementById("daily-quote-author").textContent = q.author;
  document.getElementById("daily-quote-source").textContent = q.source;
}

function shuffleQuote() {
  currentQuoteIdx = (currentQuoteIdx + 1) % KOSAKATA_DATA.quotes.length;
  renderQuote(currentQuoteIdx);
}

function renderStats() {
  const container = document.getElementById("stats-container");
  container.innerHTML = KOSAKATA_DATA.stats.map(s => `
    <div class="stat-item">
      <span class="stat-number">${s.number}</span>
      <span class="stat-label">${s.label}</span>
    </div>
  `).join("");
}

function renderBooks() {
  const container = document.getElementById("books-container");
  container.innerHTML = KOSAKATA_DATA.books.map(book => `
    <article class="book-card">
      <img src="${book.cover}" alt="${book.title}" class="book-cover" onerror="this.src='${book.fallbackCover}'">
      <div class="book-info">
        <span class="book-badge">${book.badge}</span>
        <h3>${book.title}</h3>
        <p class="book-meta">${book.curator}</p>
        <p class="book-excerpt">${book.shortDesc}</p>
        <button class="btn-detail-book" onclick="openBookModal('${book.id}')">Baca Sinopsis</button>
      </div>
    </article>
  `).join("");
}

function openBookModal(bookId) {
  const book = KOSAKATA_DATA.books.find(b => b.id === bookId);
  if (!book) return;
  document.getElementById("book-modal-body").innerHTML = `
    <span class="book-badge">${book.badge}</span>
    <h2 style="margin-bottom:8px; color:#0B192C;">${book.title}</h2>
    <p style="font-size:0.85rem; color:#475569; margin-bottom:16px;"><strong>${book.curator}</strong></p>
    <p style="font-size:0.95rem; line-height:1.7; color:#334155; margin-bottom:20px;">${book.fullSynopsis}</p>
    <a href="https://instagram.com/Kosakata.Jb" target="_blank" class="btn-gold" style="display:inline-block;">Tanyakan Ketersediaan Buku via Instagram</a>
  `;
  document.getElementById("book-modal").classList.remove("hidden");
}

function closeBookModal() {
  document.getElementById("book-modal").classList.add("hidden");
}

function renderTeam() {
  const container = document.getElementById("team-container");
  container.innerHTML = KOSAKATA_DATA.team.map(member => `
    <div class="team-card">
      <span class="team-role">${member.role}</span>
      <div class="team-name">${member.name}</div>
    </div>
  `).join("");
}

function switchView(viewName) {
  const homeView = document.getElementById("view-home");
  const eventsView = document.getElementById("view-events");
  document.querySelectorAll(".nav-item").forEach(el => el.classList.remove("active"));

  if (viewName === "events") {
    homeView.classList.add("hidden");
    eventsView.classList.remove("hidden");
    closeEventDetail();
    document.querySelector('.nav-item[data-target="events"]').classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    eventsView.classList.add("hidden");
    homeView.classList.remove("hidden");
    document.querySelector('.nav-item[data-target="home"]').classList.add("active");
  }
}

function filterEvents(status) {
  currentEventFilter = status;
  document.getElementById("tab-archive").classList.toggle("active", status === "archive");
  document.getElementById("tab-upcoming").classList.toggle("active", status === "upcoming");
  document.getElementById("events-page-title").textContent =
    status === "archive" ? "Arsip Kegiatan KOSAKATA" : "Kegiatan Mendatang";
  renderEventsList(status);
}

function renderEventsList(status) {
  const filtered = KOSAKATA_DATA.events.filter(e => e.status === status);
  const container = document.getElementById("events-grid-container");
  container.innerHTML = filtered.map(ev => `
    <div class="event-card" onclick="openEventDetail('${ev.id}')">
      <img src="${ev.poster}" alt="${ev.title}" class="event-poster" onerror="this.src='${ev.fallbackPoster}'">
      <div class="event-body">
        <span class="event-tag">${ev.category}</span>
        <h3 class="event-title">${ev.title}</h3>
        <div class="event-meta">📅 ${ev.date}</div>
        <div class="event-meta">📍 ${ev.location}</div>
        <div class="event-link">Lihat Detail →</div>
      </div>
    </div>
  `).join("");
}

function openEventDetail(eventId) {
  const ev = KOSAKATA_DATA.events.find(e => e.id === eventId);
  if (!ev) return;

  const actionButton = ev.registrationUrl
    ? `<a href="${ev.registrationUrl}" target="_blank" class="btn-register-full">Daftar Sekarang (Linktree)</a>`
    : `<div class="btn-register-disabled">${ev.status === 'archive' ? 'Kegiatan Telah Terlaksana' : 'Pendaftaran Belum Dibuka'}</div>`;

  document.getElementById("event-detail-content").innerHTML = `
    <div class="detail-layout">
      <div>
        <span class="pill-badge" style="background:#FEF3C7; color:#92400E; border:none;">${ev.category}</span>
        <h1 style="font-size:2rem; color:#0B192C; margin-bottom:8px;">${ev.title}</h1>
        <p style="color:#475569; font-weight:600; margin-bottom:16px;">Diselenggarakan bersama: ${ev.partner}</p>
        <div class="detail-pills">
          <span class="detail-pill">📅 ${ev.date}</span>
          <span class="detail-pill">⏰ ${ev.time}</span>
          <span class="detail-pill">📍 ${ev.location}</span>
        </div>
        <img src="${ev.poster}" alt="${ev.title}" style="width:100%; max-height:420px; object-fit:cover; border-radius:16px; margin:16px 0;" onerror="this.src='${ev.fallbackPoster}'">
        <h3 style="margin:18px 0 8px; color:#0B192C;">Tentang Kegiatan</h3>
        <p style="color:#334155; margin-bottom:16px;">${ev.description}</p>
        <h4 style="margin-bottom:8px; color:#0B192C;">Rangkaian & Sorotan Program:</h4>
        <ul style="padding-left:20px; color:#334155;">
          ${ev.highlights.map(item => `<li style="margin-bottom:6px;">${item}</li>`).join("")}
        </ul>
      </div>
      <aside class="detail-sidebar">
        <div class="sidebar-info-row"><span>Tanggal</span><strong>${ev.date}</strong></div>
        <div class="sidebar-info-row"><span>Waktu</span><strong>${ev.time}</strong></div>
        <div class="sidebar-info-row"><span>Lokasi</span><strong>${ev.location}</strong></div>
        ${actionButton}
      </aside>
    </div>
  `;

  document.getElementById("events-list-panel").classList.add("hidden");
  document.getElementById("event-detail-panel").classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function closeEventDetail() {
  document.getElementById("event-detail-panel").classList.add("hidden");
  document.getElementById("events-list-panel").classList.remove("hidden");
}
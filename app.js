// Data placeholder: ganti isi objek ini dengan data asli kamu nanti.
const PORTFOLIO_DATA = {
  profile: {
    name: "ZETSUIN",
    status: "AVAILABLE FOR WORK",
    role: "Full-Stack Developer & UI Craftsman",
    bio: "Membangun produk web yang cepat, rapi, dan berkarakter. Fokus di antarmuka interaktif dan arsitektur yang bersih."
  },
  skills: [
    { name: "Frontend", rank: "LV.90", level: 90, tags: ["HTML/CSS", "JavaScript", "TypeScript", "React"] },
    { name: "Backend", rank: "LV.80", level: 80, tags: ["Node.js", "REST API", "PostgreSQL", "Auth"] },
    { name: "UI / Motion", rank: "LV.85", level: 85, tags: ["Design System", "CSS Animation", "Figma"] },
    { name: "Tools", rank: "LV.82", level: 82, tags: ["Git", "Docker", "CI/CD", "Linux"] }
  ],
  experience: [
    {
      period: "2025 — Sekarang",
      role: "Frontend Engineer @ Studio Placeholder",
      desc: "Merancang sistem komponen UI dan mempercepat waktu muat halaman utama hingga 40%."
    },
    {
      period: "2023 — 2025",
      role: "Web Developer (Freelance)",
      desc: "Mengerjakan landing page, dashboard internal, dan integrasi API untuk berbagai klien."
    }
  ],
  projects: [
    {
      title: "Phantom Dashboard",
      category: "Web App",
      desc: "Dashboard analitik real-time dengan navigasi keyboard dan tema kontras tinggi.",
      stack: ["TypeScript", "Chart"],
      url: "#"
    },
    {
      title: "Velvet CLI",
      category: "Tooling",
      desc: "CLI ringan untuk otomasi build dan deployment proyek statis.",
      stack: ["Node.js", "CLI"],
      url: "#"
    },
    {
      title: "Metaverse Notes",
      category: "Web App",
      desc: "Aplikasi catatan cepat berbasis markdown dengan sinkronisasi lokal.",
      stack: ["JS", "IndexedDB"],
      url: "#"
    }
  ],
  contact: {
    lead: "Punya ide project atau kolaborasi? Kirim pesan langsung.",
    links: [
      { label: "GitHub", url: "https://github.com/Zetsuin" },
      { label: "Email", url: "mailto:hello@example.com" },
      { label: "LinkedIn", url: "#" },
      { label: "Discord", url: "#" }
    ]
  }
};

function renderProfile() {
  const { name, status, role, bio } = PORTFOLIO_DATA.profile;
  document.getElementById("hero-name").textContent = name;
  document.getElementById("hero-status").textContent = status;
  document.getElementById("hero-role").textContent = role;
  document.getElementById("hero-bio").textContent = bio;
  document.getElementById("footer-name").textContent = name;
  document.getElementById("year").textContent = new Date().getFullYear();
}

function renderSkills() {
  const container = document.getElementById("skills-list");
  container.innerHTML = PORTFOLIO_DATA.skills
    .map(
      (s) => `
      <article class="skill-card">
        <div class="skill-card__top">
          <h3 class="skill-card__name">${s.name}</h3>
          <span class="skill-card__rank">${s.rank}</span>
        </div>
        <div class="skill-bar" role="progressbar" aria-valuenow="${s.level}" aria-valuemin="0" aria-valuemax="100" aria-label="${s.name}">
          <div class="skill-bar__fill" style="width: ${s.level}%"></div>
        </div>
        <div class="skill-tags">
          ${s.tags.map((t) => `<span class="chip">${t}</span>`).join("")}
        </div>
      </article>`
    )
    .join("");
}

function renderExperience() {
  const container = document.getElementById("exp-list");
  container.innerHTML = PORTFOLIO_DATA.experience
    .map(
      (e) => `
      <li class="exp-item">
        <div class="exp-item__meta">${e.period}</div>
        <h3 class="exp-item__role">${e.role}</h3>
        <p class="exp-item__desc">${e.desc}</p>
      </li>`
    )
    .join("");
}

function renderPortfolio(activeCategory = "All") {
  const filterBar = document.getElementById("porto-filters");
  const categories = ["All", ...new Set(PORTFOLIO_DATA.projects.map((p) => p.category))];

  filterBar.innerHTML = categories
    .map(
      (cat) => `
      <button type="button" class="filter-btn ${cat === activeCategory ? "is-active" : ""}" data-cat="${cat}">
        ${cat}
      </button>`
    )
    .join("");

  const items =
    activeCategory === "All"
      ? PORTFOLIO_DATA.projects
      : PORTFOLIO_DATA.projects.filter((p) => p.category === activeCategory);

  document.getElementById("porto-list").innerHTML = items
    .map(
      (p) => `
      <article class="porto-card">
        <div>
          <span class="porto-card__cat">${p.category}</span>
          <h3 class="porto-card__title">${p.title}</h3>
          <p class="porto-card__desc">${p.desc}</p>
        </div>
        <div class="porto-card__foot">
          <div class="skill-tags">${p.stack.map((t) => `<span class="chip">${t}</span>`).join("")}</div>
          <a class="porto-card__link" href="${p.url}">LIHAT →</a>
        </div>
      </article>`
    )
    .join("");
}

function renderContact() {
  document.getElementById("contact-lead").textContent = PORTFOLIO_DATA.contact.lead;
  document.getElementById("contact-links").innerHTML = PORTFOLIO_DATA.contact.links
    .map((l) => `<a class="contact-btn" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label}</a>`)
    .join("");
}

// Event delegation untuk filter portfolio
document.getElementById("porto-filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (btn) renderPortfolio(btn.dataset.cat);
});

// Shortcut keyboard 1-4 untuk navigasi cepat ala Persona 5
document.addEventListener("keydown", (e) => {
  if (e.target.matches("input, textarea") || e.metaKey || e.ctrlKey || e.altKey) return;
  const target = document.querySelector(`.p5-btn[data-key="${e.key}"]`);
  if (target) {
    target.focus();
    target.click();
  }
});

renderProfile();
renderSkills();
renderExperience();
renderPortfolio();
renderContact();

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

// === P5CC Text Engine (adapted from https://skyventuree.github.io/p5cc/) ===
const P5_COLORS = { RED: "#E5191C", WHITE: "#FDFDFD", BLACK: "#0F0F0F" };
const P5_MODE = { FIRST: 1, WHITE: 2, RED: 3, SPACE: 4 };

function measureGlyph(ch, size, family) {
  const c = document.createElement("canvas");
  const box = Math.ceil(size * 1.4);
  c.width = box;
  c.height = box;
  const ctx = c.getContext("2d");
  ctx.font = `bold ${size}px ${family}`;
  ctx.textBaseline = "top";
  ctx.fillText(ch, 0, 0);
  const { data } = ctx.getImageData(0, 0, box, box);
  let top = -1, left = -1, bottom = box, right = box;
  for (let y = 0; y < box; y++) {
    for (let x = 0; x < box; x++) {
      if (data[4 * (y * box + x) + 3]) {
        if (top < 0) top = y;
        if (left < 0 || x < left) left = x;
        bottom = y + 1;
        if (x + 1 > right || right === box) right = Math.max(right === box ? 0 : right, x + 1);
      }
    }
  }
  if (top < 0) return { top: 0, left: 0, width: size * 0.5, height: size };
  return { top, left, width: Math.max(1, right - left), height: Math.max(1, bottom - top) };
}

function renderP5Name(text, canvas, fontSize = 74) {
  if (!canvas || !text) return;
  const fontFamily = '"KoreanKRSM", sans-serif';
  const gutter = 4;
  const pad = 16;

  const chars = text.split("");
  const modes = new Array(chars.length).fill(P5_MODE.WHITE);
  modes[0] = P5_MODE.FIRST;
  for (let i = 1; i < chars.length; i += 4) {
    const idx = i + Math.floor(Math.random() * Math.min(3, chars.length - i));
    if (chars[idx] && !/^\s$/.test(chars[idx])) modes[idx] = P5_MODE.RED;
  }

  const glyphs = chars.map((ch, i) => {
    if (/^\s$/.test(ch)) return { mode: P5_MODE.SPACE };
    const mode = modes[i];
    const randAngle = -(Math.round(Math.random() * 9));
    const scale = mode === P5_MODE.FIRST ? 1.12 : 1 - (Math.floor(Math.random() * 3) / 10);
    const angle = mode === P5_MODE.FIRST ? randAngle : randAngle * (Math.random() > 0.5 ? 1 : -1);
    const size = fontSize * scale;
    const m = measureGlyph(ch, size, fontFamily);
    const rad = (angle * Math.PI) / 180;
    const rotW = Math.ceil(m.width * Math.abs(Math.cos(rad))) + Math.ceil(m.height * Math.abs(Math.sin(rad)));
    const rotH = Math.ceil(m.height * Math.abs(Math.cos(rad))) + Math.ceil(m.width * Math.abs(Math.sin(rad)));
    const boxScale = mode === P5_MODE.FIRST ? 1.42 : 1.24;
    return {
      ch, mode, angle, size,
      color: mode === P5_MODE.RED ? P5_COLORS.RED : P5_COLORS.WHITE,
      ...m,
      outW: rotW * boxScale,
      outH: rotH * boxScale
    };
  });

  let totalW = pad * 2;
  let maxH = 0;
  for (const g of glyphs) {
    if (g.mode === P5_MODE.SPACE) totalW += gutter * 3;
    else {
      totalW += g.outW + gutter;
      maxH = Math.max(maxH, g.outH);
    }
  }
  const totalH = Math.ceil(maxH + pad * 2);
  canvas.width = Math.ceil(totalW);
  canvas.height = totalH;

  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.textBaseline = "top";
  ctx.textAlign = "left";

  let x = pad;
  for (const g of glyphs) {
    if (g.mode === P5_MODE.SPACE) {
      x += gutter * 3;
      continue;
    }
    ctx.save();
    const cx = x + g.outW / 2;
    const cy = totalH / 2;
    const rotateAround = (deg) => {
      ctx.translate(cx, cy);
      ctx.rotate((deg * Math.PI) / 180);
      ctx.translate(-cx, -cy);
    };

    if (g.mode === P5_MODE.FIRST) {
      rotateAround(g.angle - 5);
      ctx.fillStyle = P5_COLORS.BLACK;
      ctx.fillRect(x, (totalH - g.outH) / 2, g.outW, g.outH);
      rotateAround(g.angle + 3);
      const iw = g.outW * 0.85, ih = g.outH * 0.85;
      ctx.fillStyle = P5_COLORS.RED;
      ctx.fillRect(x + (g.outW - iw) / 2, (totalH - ih) / 2, iw, ih);
      rotateAround(g.angle + 2);
    } else {
      rotateAround(g.angle + 1);
      ctx.fillStyle = P5_COLORS.BLACK;
      ctx.fillRect(x, (totalH - g.outH) / 2, g.outW, g.outH);
      rotateAround(-1);
    }

    ctx.fillStyle = g.color;
    ctx.font = `bold ${g.size}px ${fontFamily}`;
    ctx.fillText(g.ch, x + (g.outW - g.width) / 2 - g.left, (totalH - g.height) / 2 - g.top);
    ctx.restore();
    x += g.outW + gutter;
  }

  // White cutout outline stroke (p5cc style)
  const src = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const out = ctx.createImageData(canvas.width, canvas.height);
  const stroke = 4;
  for (let py = stroke; py < src.height - stroke; py++) {
    for (let px = stroke; px < src.width - stroke; px++) {
      const idx = (py * src.width + px) * 4;
      const alpha = src.data[idx + 3];
      if (!alpha) continue;
      for (let dy = -stroke + 1; dy < stroke; dy++) {
        for (let dx = -stroke + 1; dx < stroke; dx++) {
          const o = ((py + dy) * src.width + (px + dx)) * 4;
          out.data[o] = 255;
          out.data[o + 1] = 255;
          out.data[o + 2] = 255;
          out.data[o + 3] = Math.min(255, out.data[o + 3] + alpha / 3);
        }
      }
    }
  }
  const tmp = document.createElement("canvas");
  tmp.width = canvas.width;
  tmp.height = canvas.height;
  tmp.getContext("2d").putImageData(out, 0, 0);
  ctx.save();
  ctx.globalCompositeOperation = "destination-over";
  ctx.drawImage(tmp, 0, 0);
  ctx.restore();
}

function renderProfile() {
  const { name, status, role, bio } = PORTFOLIO_DATA.profile;
  document.getElementById("hero-name").textContent = name;
  document.getElementById("hero-status").textContent = status;
  document.getElementById("hero-role").textContent = role;
  document.getElementById("hero-bio").textContent = bio;
  document.getElementById("footer-name").textContent = name;
  document.getElementById("year").textContent = new Date().getFullYear();

  const renderAllP5Text = () => {
    renderP5Name(name, document.getElementById("hero-name-canvas"), 74);
    document.querySelectorAll("canvas[data-p5-text]").forEach((c) => {
      renderP5Name(c.dataset.p5Text, c, 46);
    });
  };

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(renderAllP5Text);
  } else {
    renderAllP5Text();
  }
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
  const target = document.querySelector(`.p5-img-btn[data-key="${e.key}"]`);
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

(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const ICONS = { tern: "🔎", "research-agent": "🧭", "gmail-classifier": "📬", steam: "🎮", "resume-to-portfolio": "✨", "zaika-loft": "🍽️" };
  const GH = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z"/></svg>';
  const EXT = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';

  /* Theme */
  const root = document.documentElement;
  $("#theme").addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  /* Mobile menu */
  const nav = $("nav"), menu = $("#menu");
  menu.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", open);
  });
  $$("nav a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); menu.setAttribute("aria-expanded", false); }));

  /* Scroll: progress bar, nav state, active link */
  const bar = $("#progress"), header = $("#nav");
  const sections = $$("main section[id]");
  const onScroll = () => {
    const h = document.documentElement;
    bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + "%";
    header.classList.toggle("scrolled", h.scrollTop > 10);
    let cur = "";
    sections.forEach(s => { if (s.getBoundingClientRect().top < 140) cur = s.id; });
    $$("nav a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + cur));
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* Typing effect */
  const words = ["AI agents", "data dashboards", "web apps", "privacy-first tools", "automation scripts"];
  const typed = $("#typed");
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let w = 0, i = words[0].length, del = true;
    const tick = () => {
      const word = words[w];
      i += del ? -1 : 1;
      typed.textContent = word.slice(0, i);
      let delay = del ? 45 : 90;
      if (!del && i === word.length) { del = true; delay = 1800; }
      else if (del && i === 0) { del = false; w = (w + 1) % words.length; delay = 300; }
      setTimeout(tick, delay);
    };
    setTimeout(tick, 1800);
  }

  /* Projects */
  const projList = $("#project-list");
  const projCats = ["All", ...new Set(PROJECTS.flatMap(p => p.category))];
  const renderProjects = cat => {
    projList.innerHTML = PROJECTS.filter(p => cat === "All" || p.category.includes(cat)).map(p => `
      <article class="card proj reveal in" tabindex="0" data-slug="${p.slug}" aria-label="${esc(p.title)} – open details">
        <div class="proj-top">
          <span class="proj-ico" aria-hidden="true">${ICONS[p.slug] || "💡"}</span>
          <div class="proj-links">
            ${p.demo ? `<a href="${p.demo}" target="_blank" rel="noopener" aria-label="Live demo of ${esc(p.title)}" title="Live demo">${EXT}</a>` : ""}
            <a href="${p.github}" target="_blank" rel="noopener" aria-label="${esc(p.title)} on GitHub" title="Source code">${GH}</a>
          </div>
        </div>
        <h3>${esc(p.title)} ${p.demo ? '<span class="live-badge">Live</span>' : ""}</h3>
        <p class="ps">${esc(p.subtitle)}</p>
        <p class="desc">${esc(p.summary)}</p>
        <div class="tags">${p.tech.slice(0, 4).map(t => `<span>${esc(t)}</span>`).join("")}${p.tech.length > 4 ? `<span>+${p.tech.length - 4}</span>` : ""}</div>
        <span class="more">Read more →</span>
      </article>`).join("");
  };
  const makeFilters = (el, cats, onPick) => {
    el.innerHTML = cats.map((c, i) => `<button type="button" aria-pressed="${i === 0}">${esc(c)}</button>`).join("");
    el.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      $$("button", el).forEach(x => x.setAttribute("aria-pressed", x === b));
      onPick(b.textContent);
    });
  };
  makeFilters($("#proj-filters"), projCats, renderProjects);
  renderProjects("All");

  /* Project modal */
  const modal = $("#proj-modal"), body = $("#pm-body");
  const openProject = slug => {
    const p = PROJECTS.find(x => x.slug === slug); if (!p) return;
    body.innerHTML = `
      <span class="proj-ico" aria-hidden="true" style="margin-bottom:14px">${ICONS[p.slug] || "💡"}</span>
      <h3 id="pm-title">${esc(p.title)}</h3>
      <p class="ps">${esc(p.subtitle)}</p>
      <p>${esc(p.summary)}</p>
      <ul class="pts">${p.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      ${p.note ? `<p class="note">${esc(p.note)}</p>` : ""}
      <div class="tags">${p.tech.map(t => `<span>${esc(t)}</span>`).join("")}</div>
      <div class="cta">
        <a class="btn primary" href="${p.github}" target="_blank" rel="noopener">View source ${GH}</a>
        ${p.demo ? `<a class="btn ghost" href="${p.demo}" target="_blank" rel="noopener">Live demo ${EXT}</a>` : ""}
      </div>`;
    modal.showModal();
  };
  projList.addEventListener("click", e => {
    if (e.target.closest("a")) return;
    const card = e.target.closest(".proj"); if (card) openProject(card.dataset.slug);
  });
  projList.addEventListener("keydown", e => {
    const card = e.target.closest(".proj");
    if (card && (e.key === "Enter" || e.key === " ") && e.target === card) { e.preventDefault(); openProject(card.dataset.slug); }
  });
  $("#pm-close").addEventListener("click", () => modal.close());
  modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });

  /* Live GitHub activity (falls back silently) */
  const ghList = $("#gh-list");
  const fallback = () => {
    ghList.innerHTML = PROJECTS.slice(0, 4).map(p =>
      `<li><a href="${p.github}" target="_blank" rel="noopener"><span class="lang"></span>${esc(p.github.split("/").pop())}</a></li>`).join("");
  };
  fetch("https://api.github.com/users/pradeep23234545/repos?sort=pushed&per_page=10")
    .then(r => r.ok ? r.json() : Promise.reject())
    .then(repos => {
      const list = repos.filter(r => !r.fork && r.name !== "pradeep23234545" && r.name !== "pradeep23234545.github.io").slice(0, 4);
      if (!list.length) return fallback();
      ghList.innerHTML = list.map(r => {
        const days = Math.max(0, Math.round((Date.now() - new Date(r.pushed_at)) / 864e5));
        const when = days === 0 ? "today" : days === 1 ? "1 day ago" : days < 30 ? days + " days ago" : new Date(r.pushed_at).toLocaleDateString(undefined, { month: "short", year: "numeric" });
        return `<li><a href="${r.html_url}" target="_blank" rel="noopener" title="${esc(r.language || "")} · updated ${when}"><span class="lang"></span>${esc(r.name)}</a></li>`;
      }).join("");
    })
    .catch(fallback);

  /* Timeline */
  const typeLabel = { edu: "Education", work: "Experience", learn: "Workshop / Course" };
  $("#timeline").innerHTML = JOURNEY.map(j => `
    <li class="card tl-item ${j.type} reveal">
      <span class="tl-type">${typeLabel[j.type]}</span>
      <span class="tl-when">${esc(j.when)}</span>
      <h3>${esc(j.title)}</h3>
      <div class="tl-where">${esc(j.where)}</div>
      ${j.text ? `<p class="t">${esc(j.text)}</p>` : ""}
    </li>`).join("");

  /* Certificates */
  const certList = $("#cert-list"), q = $("#cert-q"), empty = $("#cert-empty");
  let certCat = "All";
  const renderCerts = () => {
    const term = q.value.trim().toLowerCase();
    const items = CERTS.filter(c => (certCat === "All" || c.cat === certCat) &&
      (!term || [c.title, c.issuer, c.cat, ...c.skills].join(" ").toLowerCase().includes(term)));
    certList.innerHTML = items.map(c => `
      <article class="card cert">
        <span class="cert-cat">${esc(c.cat)}</span>
        <h3>${esc(c.title)}</h3>
        <span class="iss">${esc(c.issuer)}</span>
        <div class="tags">${c.skills.map(s => `<span>${esc(s)}</span>`).join("")}</div>
        <div class="foot">
          <span class="muted">${c.date ? esc(c.date) : ""}</span>
          <span>
            ${c.file ? `<a href="assets/certificates/${c.file}" target="_blank" rel="noopener">View certificate ↗</a>` : ""}
            ${c.verify ? ` · <a href="${c.verify}" target="_blank" rel="noopener">Verify</a>` : ""}
          </span>
        </div>
      </article>`).join("");
    empty.hidden = items.length > 0;
  };
  const certCats = ["All", ...new Set(CERTS.map(c => c.cat))];
  makeFilters($("#cert-filters"), certCats, c => { certCat = c; renderCerts(); });
  q.addEventListener("input", renderCerts);
  renderCerts();

  /* Copy email */
  const toast = $("#toast");
  const showToast = msg => { toast.textContent = msg; toast.classList.add("show"); setTimeout(() => toast.classList.remove("show"), 2000); };
  $("#copy-mail").addEventListener("click", e => {
    const mail = e.currentTarget.dataset.mail;
    (navigator.clipboard ? navigator.clipboard.writeText(mail) : Promise.reject())
      .then(() => showToast("Email copied to clipboard"))
      .catch(() => showToast(mail));
  });

  /* Reveal on scroll */
  const io = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12 }) : null;
  $$(".reveal:not(.in)").forEach(el => io ? io.observe(el) : el.classList.add("in"));

  $("#year").textContent = new Date().getFullYear();
})();

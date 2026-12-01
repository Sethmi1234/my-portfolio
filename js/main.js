/* =========================================================
   PORTFOLIO — rendering & interactions (no dependencies)
   ========================================================= */
(function () {
  "use strict";

  const data = window.portfolioData || portfolioData;
  const bio = data.Bio || {};

  /* ---------------- Icons ---------------- */
  const ICONS = {
    github:
      '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.012 8.012 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>',
    linkedin:
      '<svg viewBox="0 0 448 512" fill="currentColor"><path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"/></svg>',
    facebook:
      '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951z"/></svg>',
    medium:
      '<svg viewBox="0 0 1024 1024" fill="currentColor"><path d="M880 112H144c-17.7 0-32 14.3-32 32v736c0 17.7 14.3 32 32 32h736c17.7 0 32-14.3 32-32V144c0-17.7-14.3-32-32-32zM768 317.7l-40.8 39.1c-3.6 2.7-5.3 7.1-4.6 11.4v287.7c-.7 4.4 1 8.8 4.6 11.4l40 39.1v8.7H566.4v-8.3l41.3-40.1c4.1-4.1 4.1-5.3 4.1-11.4V422.5l-115 291.6h-15.5L347.5 422.5V618c-1.2 8.2 1.7 16.5 7.5 22.4l53.8 65.1v8.7H256v-8.7l53.8-65.1a26.1 26.1 0 0 0 7-22.4V392c.7-6.3-1.7-12.4-6.5-16.7l-47.8-57.6V309H411l114.6 251.5 100.9-251.3H768v8.5z"/></svg>',
    instagram:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2M12 0C8.7 0 8.3 0 7.1.1 5.8.1 4.9.3 4.1.6c-.8.3-1.5.7-2.1 1.4C1.3 2.6.9 3.3.6 4.1.3 4.9.1 5.8.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.1 1.3.3 2.2.6 2.9.3.8.7 1.5 1.4 2.1.7.7 1.3 1.1 2.1 1.4.8.3 1.6.5 2.9.6 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c1.3-.1 2.2-.3 2.9-.6.8-.3 1.5-.7 2.1-1.4.7-.7 1.1-1.3 1.4-2.1.3-.8.5-1.6.6-2.9.1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.1-1.3-.3-2.2-.6-2.9-.3-.8-.7-1.5-1.4-2.1C21.4 1.3 20.7.9 19.9.6 19.1.3 18.2.1 16.9.1 15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z"/></svg>',
    twitter:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
    email:
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zM2 13h2c.55 0 1-.45 1-1s-.45-1-1-1H2c-.55 0-1 .45-1 1s.45 1 1 1zm18 0h2c.55 0 1-.45 1-1s-.45-1-1-1h-2c-.55 0-1 .45-1 1s.45 1 1 1zM11 2v2c0 .55.45 1 1 1s1-.45 1-1V2c0-.55-.45-1-1-1s-1 .45-1 1zm0 18v2c0 .55.45 1 1 1s1-.45 1-1v-2c0-.55-.45-1-1-1s-1 .45-1 1zM5.99 4.58a.996.996 0 0 0-1.41 0 .996.996 0 0 0 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0s.39-1.03 0-1.41L5.99 4.58zm12.37 12.37a.996.996 0 0 0-1.41 0 .996.996 0 0 0 0 1.41l1.06 1.06c.39.39 1.03.39 1.41 0a.996.996 0 0 0 0-1.41l-1.06-1.06zm1.06-10.96a.996.996 0 0 0 0-1.41.996.996 0 0 0-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06zM7.05 18.36a.996.996 0 0 0 0-1.41.996.996 0 0 0-1.41 0l-1.06 1.06c-.39.39-.39 1.03 0 1.41s1.03.39 1.41 0l1.06-1.06z"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-.46-.04-.92-.1-1.36-.98 1.37-2.58 2.26-4.4 2.26-2.98 0-5.4-2.42-5.4-5.4 0-1.81.89-3.42 2.26-4.4-.44-.06-.9-.1-1.36-.1z"/></svg>',
    menu: '<svg viewBox="0 0 448 512" fill="currentColor"><path d="M16 132h416c8.837 0 16-7.163 16-16V76c0-8.837-7.163-16-16-16H16C7.163 60 0 67.163 0 76v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16z"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>',
    logo: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c-4.97 0-9 4.03-9 9 0 4.17 2.84 7.67 6.69 8.69L12 22l2.31-2.31C18.16 18.67 21 15.17 21 11c0-4.97-4.03-9-9-9zm0 2c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.3c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/></svg>',
    figma:
      '<svg viewBox="0 0 38 57" fill="none"><path d="M19 28.5A9.5 9.5 0 1 1 28.5 19 9.5 9.5 0 0 1 19 28.5Z" fill="#1ABCFE"/><path d="M9.5 47.5A9.5 9.5 0 0 1 19 38v9.5a9.5 9.5 0 0 1-9.5 0Z" fill="#0ACF83"/><path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" fill="#FF7262"/><path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" fill="#F24E1E"/><path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" fill="#A259FF"/></svg>',
    external:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
    arrowRight:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
  };

  /* ---------------- Helpers ---------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const escapeHTML = (str = "") =>
    String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const initials = (name = "") =>
    name
      .split(/\s+/)
      .map((w) => w.replace(/^[^a-zA-Z0-9]+/, ""))
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join("") || "?";

  /** returns <img> or an initials fallback, also falls back if the image fails to load */
  function imageOrInitials(src, name, className) {
    const fallback = `<div class="${className} fallback" title="${escapeHTML(name)}">${escapeHTML(initials(name))}</div>`;
    if (!src) return fallback;
    return `<img class="${className}" src="${escapeHTML(src)}" alt="${escapeHTML(name)}" loading="lazy"
      onerror="this.outerHTML=this.dataset.fallback" data-fallback='${fallback.replace(/'/g, "&#39;")}' />`;
  }

  function socialLinks() {
    return [
      { key: "email", href: bio.email ? `mailto:${bio.email}` : "" },
      { key: "linkedin", href: bio.linkedin },
      { key: "medium", href: bio.medium },
      { key: "instagram", href: bio.instagram },
      { key: "twitter", href: bio.twitter },
      { key: "github", href: bio.github },
      { key: "facebook", href: bio.facebook },
    ].filter((s) => s.href);
  }

  document.querySelectorAll("[data-icon]").forEach((el) => {
    el.innerHTML = ICONS[el.dataset.icon] || "";
  });

  /* ---------------- Theme ---------------- */
  const themeBtn = $("#themeToggle");
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeBtn.innerHTML = theme === "dark" ? ICONS.moon : ICONS.sun;
    themeBtn.setAttribute("title", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    metaTheme && metaTheme.setAttribute("content", theme === "dark" ? "#191924" : "#ffffff");
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch (e) {}
  }
  let savedTheme = "dark";
  try {
    savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  } catch (e) {}
  applyTheme(savedTheme);
  themeBtn.addEventListener("click", () => {
    applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  /* ---------------- Navbar ---------------- */
  const menuBtn = $("#menuToggle");
  const mobileMenu = $("#mobileMenu");
  function setMenu(open) {
    mobileMenu.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.innerHTML = open ? ICONS.close : ICONS.menu;
  }
  setMenu(false);
  menuBtn.addEventListener("click", () => setMenu(!mobileMenu.classList.contains("open")));
  mobileMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  const navGithub = $("#navGithub");
  const mobileGithub = $("#mobileGithub");
  if (bio.github) {
    navGithub.href = bio.github;
    mobileGithub.href = bio.github;
  } else {
    navGithub.style.display = "none";
    mobileGithub.style.display = "none";
  }

  // highlight the active section in the navbar based on scroll position
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = ["about", "skills", "experience", "projects", "education", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  let scrollTick = false;
  function updateActiveNav() {
    scrollTick = false;
    const scrollPos = window.scrollY + 140;
    let current = sections[0]?.id || "about";
    for (const sec of sections) {
      if (sec.offsetTop <= scrollPos) current = sec.id;
    }
    navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + current));
  }
  updateActiveNav();
  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTick) {
        scrollTick = true;
        requestAnimationFrame(updateActiveNav);
      }
    },
    { passive: true }
  );

  function renderSocialLink(s) {
    const ext = s.href.startsWith("mailto:") ? "" : ' target="_blank" rel="noopener"';
    return `<a href="${escapeHTML(s.href)}"${ext} aria-label="${s.key}">${ICONS[s.key]}</a>`;
  }

  /* ---------------- Floating socials + footer ---------------- */
  $("#floatingSocials").innerHTML = socialLinks().map(renderSocialLink).join("");

  $("#footerName").textContent = bio.name || "";
  $("#footerSocials").innerHTML = socialLinks().map(renderSocialLink).join("");
  $("#copyright").textContent = data.footerText || `\u00A9 ${new Date().getFullYear()} ${bio.name || ""}. All rights reserved.`;

  /* ---------------- Hero ---------------- */
  document.title = bio.name ? `${bio.name} | Portfolio` : "Portfolio";
  $("#heroName").textContent = bio.name || "";
  $("#heroDesc").textContent = bio.description || "";
  const resumeBtn = $("#resumeBtn");
  if (bio.resume) {
    resumeBtn.href = bio.resume;
    if (bio.resume === "#") {
      resumeBtn.removeAttribute("target");
      resumeBtn.removeAttribute("rel");
    }
  } else if (bio.email) {
    resumeBtn.href = `mailto:${bio.email}`;
    resumeBtn.textContent = "Get in Touch";
    resumeBtn.removeAttribute("target");
    resumeBtn.removeAttribute("rel");
  } else {
    resumeBtn.style.display = "none";
  }
  if (bio.profileImage) $("#heroImg").src = bio.profileImage;
  $("#heroImg").alt = bio.name || "Profile picture";

  // Typewriter (type → pause → delete → next)
  (function typewriter() {
    const el = $("#typewriterText");
    const roles = (bio.roles || []).filter(Boolean);
    if (!roles.length) return;
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;
    function tick() {
      const word = roles[roleIndex];
      if (!deleting) {
        charIndex++;
        el.textContent = word.slice(0, charIndex);
        if (charIndex === word.length) {
          deleting = true;
          return setTimeout(tick, 1500);
        }
        return setTimeout(tick, 80 + Math.random() * 60);
      }
      charIndex--;
      el.textContent = word.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        return setTimeout(tick, 300);
      }
      setTimeout(tick, 35);
    }
    tick();
  })();

  /* ---------------- Skills ---------------- */
  $("#skillsContainer").innerHTML = (data.Skills || [])
    .map(
      (group) => `
      <div class="skill-card">
        <h3 class="skill-card-title">${escapeHTML(group.title)}</h3>
        <div class="skill-list">
          ${(group.skills || [])
            .map(
              (s) => `<div class="skill-item">
                ${s.image ? `<img src="${escapeHTML(s.image)}" alt="" loading="lazy" onerror="this.remove()" />` : ""}
                ${escapeHTML(s.name)}
              </div>`
            )
            .join("")}
        </div>
      </div>`
    )
    .join("");

  /* ---------------- Timeline builder ---------------- */
  function timeline(items, cardFn, side = "right") {
    return items
      .map((item, i) => {
        const sep = `
          <div class="timeline-separator">
            <span class="timeline-dot"></span>
            ${i !== items.length - 1 ? '<span class="timeline-connector"></span>' : ""}
          </div>`;
        const content = `<div class="timeline-content">${cardFn(item)}</div>`;
        return `<li class="timeline-item">${side === "left" ? content + sep : sep + content}</li>`;
      })
      .join("");
  }

  /* ---------------- Experience ---------------- */
  $("#experienceTimeline").innerHTML = timeline(
    data.Experiences || [],
    (e) => `
    <div class="t-card t-card-exp">
      <div class="t-top">
        ${imageOrInitials(e.img, e.company, "t-logo")}
        <div class="t-body">
          <div class="t-title">${escapeHTML(e.role)}</div>
          <div class="t-subtitle">${escapeHTML(e.company)}</div>
          <div class="t-date">${escapeHTML(e.date)}</div>
        </div>
      </div>
      <div class="t-desc">
        ${e.desc ? `<span class="t-desc-text">${escapeHTML(e.desc)}</span>` : ""}
        ${
          e.skills && e.skills.length
            ? `<div class="t-skills"><b>Skills:</b>
                <div class="t-skills-list">${e.skills.map((s) => `<div class="t-skill">\u2022 ${escapeHTML(s)}</div>`).join("")}</div>
              </div>`
            : ""
        }
      </div>
    </div>`,
    "right"
  );

  /* ---------------- Education ---------------- */
  const eduDescEl = $("#educationDesc");
  if (eduDescEl) {
    if (data.educationDesc) eduDescEl.textContent = data.educationDesc;
    else eduDescEl.style.display = "none";
  }
  $("#educationTimeline").innerHTML = timeline(
    data.Education || [],
    (e) => `
    <div class="t-card t-card-edu">
      <div class="t-top">
        ${imageOrInitials(e.img, e.school, "t-logo")}
        <div class="t-body">
          <div class="t-title">${escapeHTML(e.degree)}</div>
          <div class="t-subtitle">${escapeHTML(e.school)}</div>
          <div class="t-date">${escapeHTML(e.date)}</div>
        </div>
      </div>
      ${e.grade ? `<div class="t-grade"><b>Grade: </b>${escapeHTML(e.grade)}</div>` : ""}
      ${e.desc ? `<div class="t-desc"><span class="t-desc-text">${escapeHTML(e.desc)}</span></div>` : ""}
    </div>`,
    "left"
  );

  /* ---------------- Projects ---------------- */
  const projects = data.Projects || [];
  const projectsContainer = $("#projectsContainer");
  const projectFiltersEl = $("#projectFilters");

  const CATEGORY_META = [
    { key: "all", label: "All" },
    { key: "web", label: "Web Apps" },
    { key: "mobile", label: "Mobile Apps" },
    { key: "uiux", label: "UI/UX Design", icon: ICONS.figma },
  ];

  const CATEGORY_LABELS = {
    uiux: "UI/UX Design",
    mobile: "Mobile App",
    web: "Web App",
  };

  let activeCategory = "all";

  function isRealFigmaUrl(url) {
    return /^https?:\/\/(www\.)?figma\.com\/(file|design|proto|board)\//i.test(url || "");
  }

  function renderProjectPreview(p, isModal = false) {
    if (!p.image) return "";
    const mediaClass = isModal ? "modal-media" : "project-media";
    const imgClass = isModal ? "modal-image" : "project-image";
    return `
      <div class="${mediaClass}">
        <img class="${imgClass}" src="${escapeHTML(p.image)}" alt="${escapeHTML(p.title)}" loading="lazy" />
      </div>`;
  }

  function renderFilters() {
    if (!projectFiltersEl) return;
    const counts = {
      all: projects.length,
      web: projects.filter((p) => (p.category || "web") === "web").length,
      mobile: projects.filter((p) => p.category === "mobile").length,
      uiux: projects.filter((p) => p.category === "uiux").length,
    };

    projectFiltersEl.innerHTML = CATEGORY_META.filter((c) => c.key === "all" || counts[c.key] > 0)
      .map(
        (c) => `
        <button
          type="button"
          class="filter-btn ${activeCategory === c.key ? "active" : ""}"
          data-category="${c.key}"
          role="tab"
          aria-selected="${activeCategory === c.key}"
        >
          ${c.icon ? `<span class="filter-icon">${c.icon}</span>` : ""}
          <span>${escapeHTML(c.label)}</span>
          <span class="filter-count">${counts[c.key]}</span>
        </button>`
      )
      .join("");
  }

  function renderProjects() {
    if (!projectsContainer) return;
    const indexed = projects.map((p, origIndex) => ({ p, origIndex }));
    const filtered =
      activeCategory === "all"
        ? indexed
        : indexed.filter(({ p }) => (p.category || "web") === activeCategory);

    if (!filtered.length) {
      projectsContainer.innerHTML = `<p class="projects-empty">No projects in this category yet.</p>`;
      return;
    }

    projectsContainer.innerHTML = filtered
      .map(({ p, origIndex }, idx) => {
        const allTags = p.tags || [];
        const visibleTags = allTags.slice(0, 4);
        const extraCount = allTags.length - visibleTags.length;
        const cat = p.category || "web";
        const catLabel = CATEGORY_LABELS[cat] || "Project";
        const isUiux = cat === "uiux";
        const hasActions = Boolean(p.figma || p.webapp || p.adminWebapp || p.github || p.adminGithub);

        return `
        <article
          class="project-card ${isUiux ? "is-uiux" : ""}"
          data-index="${origIndex}"
          style="--card-delay: ${idx * 55}ms"
          tabindex="0"
          role="button"
          aria-label="Open ${escapeHTML(p.title)}"
        >
          ${renderProjectPreview(p, false)}
          <div class="project-card-body">
            <div class="project-details">
              <div class="project-meta-row">
                <span class="project-badge ${isUiux ? "badge-uiux" : ""}">
                  ${isUiux ? ICONS.figma : ""}
                  <span>${escapeHTML(catLabel)}</span>
                </span>
                ${p.date ? `<span class="project-date">${escapeHTML(p.date)}</span>` : ""}
              </div>
              <div class="project-title">${escapeHTML(p.title)}</div>
              <div class="project-desc">${escapeHTML(p.description)}</div>
            </div>
            ${
              p.member && p.member.length
                ? `<div class="members">${p.member.map((m) => imageOrInitials(m.img, m.name, "avatar")).join("")}</div>`
                : ""
            }
            <div class="tags">
              ${visibleTags.map((t) => `<span class="tag">${escapeHTML(t)}</span>`).join("")}
              ${extraCount > 0 ? `<span class="tag tag-more">+${extraCount}</span>` : ""}
            </div>
            <div class="project-footer">
              <div class="project-actions">
                ${
                  p.figma
                    ? `<a class="card-action-btn figma-btn" href="${escapeHTML(p.figma)}" target="_blank" rel="noopener">${ICONS.figma}<span>Open in Figma</span></a>`
                    : ""
                }
                ${
                  p.webapp
                    ? `<a class="card-action-btn live-btn" href="${escapeHTML(p.webapp)}" target="_blank" rel="noopener">${ICONS.external}<span>Live</span></a>`
                    : ""
                }
                ${
                  p.adminWebapp
                    ? `<a class="card-action-btn admin-btn" href="${escapeHTML(p.adminWebapp)}" target="_blank" rel="noopener">${ICONS.external}<span>Admin</span></a>`
                    : ""
                }
                ${
                  p.github
                    ? `<a class="card-action-btn code-btn" href="${escapeHTML(p.github)}" target="_blank" rel="noopener">${ICONS.github}<span>${p.adminGithub ? "Frontend" : "Code"}</span></a>`
                    : ""
                }
                ${
                  p.adminGithub
                    ? `<a class="card-action-btn code-btn" href="${escapeHTML(p.adminGithub)}" target="_blank" rel="noopener">${ICONS.github}<span>Admin Code</span></a>`
                    : ""
                }
              </div>
              <span class="card-more ${hasActions ? "" : "only-more"}">Details ${ICONS.arrowRight}</span>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  if (projectFiltersEl) {
    projectFiltersEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      const next = btn.dataset.category || "all";
      if (next === activeCategory) return;
      activeCategory = next;
      renderFilters();
      renderProjects();
    });
  }

  renderFilters();
  renderProjects();

  /* ---------------- Project modal ---------------- */
  const modal = $("#projectModal");
  const modalContent = $("#modalContent");

  function openModal(p) {
    if (!p) return;
    const cat = p.category || "web";
    const catLabel = CATEGORY_LABELS[cat] || "Project";
    const canEmbedFigma = isRealFigmaUrl(p.figma);

    modalContent.innerHTML = `
      ${renderProjectPreview(p, true)}
      <div class="modal-meta-row">
        <span class="modal-category-badge ${cat === "uiux" ? "is-uiux" : ""}">
          ${cat === "uiux" ? ICONS.figma : ""}
          <span>${escapeHTML(catLabel)}</span>
        </span>
        ${p.date ? `<span class="modal-date">${escapeHTML(p.date)}</span>` : ""}
      </div>
      <div class="modal-title">${escapeHTML(p.title)}</div>
      <div class="modal-tags">${(p.tags || []).map((t) => `<span class="modal-tag">${escapeHTML(t)}</span>`).join("")}</div>
      <div class="modal-desc">${escapeHTML(p.description)}</div>
      ${
        p.highlights && p.highlights.length
          ? `<div class="modal-label">Key Highlights</div>
             <ul class="modal-highlights">
               ${p.highlights.map((h) => `<li>${escapeHTML(h)}</li>`).join("")}
             </ul>`
          : ""
      }
      ${
        p.member && p.member.length
          ? `<div class="modal-label">Members</div>
             <div class="modal-members">
               ${p.member
                 .map(
                   (m) => `<div class="modal-member">
                     ${imageOrInitials(m.img, m.name, "member-img")}
                     <div class="member-name">${escapeHTML(m.name)}</div>
                     ${m.github ? `<a href="${escapeHTML(m.github)}" target="_blank" rel="noopener" aria-label="GitHub">${ICONS.github}</a>` : ""}
                     ${m.linkedin ? `<a href="${escapeHTML(m.linkedin)}" target="_blank" rel="noopener" aria-label="LinkedIn">${ICONS.linkedin}</a>` : ""}
                   </div>`
                 )
                 .join("")}
             </div>`
          : ""
      }
      ${
        canEmbedFigma
          ? `<div class="modal-figma-preview-wrap">
               <button type="button" class="figma-embed-toggle" id="figmaEmbedToggle" aria-expanded="false">
                 ${ICONS.play}
                 <span>Live Figma Preview</span>
               </button>
               <div class="modal-figma-embed" id="modalFigmaEmbed" hidden></div>
             </div>`
          : ""
      }
      ${
        p.figma || p.prototype || p.webapp || p.adminWebapp || p.github || p.adminGithub
          ? `<div class="modal-buttons">
              ${
                p.figma
                  ? `<a class="modal-btn figma" href="${escapeHTML(p.figma)}" target="_blank" rel="noopener">${ICONS.figma}<span>Open in Figma</span>${ICONS.external}</a>`
                  : ""
              }
              ${
                p.prototype
                  ? `<a class="modal-btn dull" href="${escapeHTML(p.prototype)}" target="_blank" rel="noopener">${ICONS.play}<span>Interactive Prototype</span></a>`
                  : ""
              }
              ${
                p.webapp
                  ? `<a class="modal-btn" href="${escapeHTML(p.webapp)}" target="_blank" rel="noopener">${ICONS.external}<span>${p.adminWebapp ? "Live Frontend" : "View Live App"}</span></a>`
                  : ""
              }
              ${
                p.adminWebapp
                  ? `<a class="modal-btn admin" href="${escapeHTML(p.adminWebapp)}" target="_blank" rel="noopener">${ICONS.external}<span>Live Admin</span></a>`
                  : ""
              }
              ${
                p.github
                  ? `<a class="modal-btn dull" href="${escapeHTML(p.github)}" target="_blank" rel="noopener">${ICONS.github}<span>${p.adminGithub ? "Frontend Code" : "View Code"}</span></a>`
                  : ""
              }
              ${
                p.adminGithub
                  ? `<a class="modal-btn dull" href="${escapeHTML(p.adminGithub)}" target="_blank" rel="noopener">${ICONS.github}<span>Admin Code</span></a>`
                  : ""
              }
            </div>`
          : ""
      }`;

    if (canEmbedFigma) {
      const toggleBtn = $("#figmaEmbedToggle");
      const embedBox = $("#modalFigmaEmbed");
      toggleBtn?.addEventListener("click", () => {
        const willOpen = embedBox.hasAttribute("hidden");
        if (willOpen) {
          if (!embedBox.dataset.loaded) {
            embedBox.innerHTML = `<iframe src="https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(p.figma)}" allowfullscreen loading="lazy" title="${escapeHTML(p.title)} Figma preview"></iframe>`;
            embedBox.dataset.loaded = "true";
          }
          embedBox.removeAttribute("hidden");
          toggleBtn.setAttribute("aria-expanded", "true");
          toggleBtn.classList.add("active");
        } else {
          embedBox.setAttribute("hidden", "");
          toggleBtn.setAttribute("aria-expanded", "false");
          toggleBtn.classList.remove("active");
        }
      });
    }

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    modalContent.innerHTML = "";
  }

  projectsContainer.addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    const card = e.target.closest(".project-card");
    if (card) openModal(projects[Number(card.dataset.index)]);
  });
  projectsContainer.addEventListener("keydown", (e) => {
    if (e.target.closest("a")) return;
    const card = e.target.closest(".project-card");
    if (card && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      openModal(projects[Number(card.dataset.index)]);
    }
  });
  $("#modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });

  /* ---------------- Contact ---------------- */
  const contactEmail = $("#contactEmail");
  const contactEmailText = $("#contactEmailText");
  const contactLinkedin = $("#contactLinkedin");
  const contactGithub = $("#contactGithub");

  const emailAddr = bio.email || "disethmi@gmail.com";
  if (contactEmail) contactEmail.href = `mailto:${emailAddr}`;
  if (contactEmailText) contactEmailText.textContent = emailAddr;

  if (contactLinkedin) {
    if (bio.linkedin) contactLinkedin.href = bio.linkedin;
    else contactLinkedin.style.display = "none";
  }
  if (contactGithub) {
    if (bio.github) contactGithub.href = bio.github;
    else contactGithub.style.display = "none";
  }

  /* ---------------- Animations (Splash, Progress, Constellation & Drops, Scroll Reveal) ---------------- */
  const prefersReducedMotion =
    Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  (function initIntroSplash() {
    const splash = $("#introSplash");
    const hero = $(".hero");
    if (hero && !prefersReducedMotion) hero.classList.add("hero-animate");

    const revealHero = () => {
      if (hero) {
        requestAnimationFrame(() => hero.classList.add("hero-ready"));
      }
    };

    if (!splash) {
      revealHero();
      return;
    }

    if (prefersReducedMotion) {
      splash.remove();
      revealHero();
      return;
    }

    let dismissed = false;
    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      splash.classList.add("done");
      revealHero();
      setTimeout(() => splash.remove(), 600);
    };

    splash.addEventListener("click", dismiss);
    setTimeout(dismiss, 950);
  })();

  (function initScrollProgress() {
    const bar = $("#scrollProgress");
    if (!bar) return;
    let ticking = false;
    const update = () => {
      ticking = false;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)) : 0;
      bar.style.width = `${pct.toFixed(2)}%`;
    };
    update();
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(update);
        }
      },
      { passive: true }
    );
  })();

  (function initGlobalParticles() {
    const canvas = $("#bgParticles");
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");

    const LINK_DIST = 145;
    const CURSOR_DIST = 165;
    const DARK_PALETTE = [
      [133, 76, 230],
      [192, 38, 211],
      [56, 189, 248],
    ];
    const LIGHT_PALETTE = [
      [190, 26, 219],
      [124, 58, 237],
      [236, 72, 153],
    ];

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let rafId = null;
    const mouse = { x: null, y: null };

    function getPalette() {
      return document.documentElement.getAttribute("data-theme") === "light" ? LIGHT_PALETTE : DARK_PALETTE;
    }

    function makeParticle(fromTop = false) {
      const isDrop = Math.random() < 0.34;
      const colorIndex = Math.floor(Math.random() * 3);
      return {
        x: Math.random() * width,
        y: fromTop ? -10 : Math.random() * height,
        vx: isDrop ? (Math.random() - 0.5) * 0.24 : (Math.random() - 0.5) * 0.45,
        vy: isDrop ? 0.45 + Math.random() * 0.55 : (Math.random() - 0.5) * 0.45,
        r: isDrop ? 1.8 + Math.random() * 1.6 : 1.3 + Math.random() * 1.4,
        isDrop,
        colorIndex,
      };
    }

    function syncParticleCount() {
      const targetCount = width < 768 ? 28 : 56;
      if (particles.length < targetCount) {
        while (particles.length < targetCount) particles.push(makeParticle(false));
      } else if (particles.length > targetCount) {
        particles.length = targetCount;
      }
    }

    function resize() {
      width = Math.max(window.innerWidth, 320);
      height = Math.max(window.innerHeight, 320);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      syncParticleCount();
    }

    function drawFrame(step = true) {
      ctx.clearRect(0, 0, width, height);
      const palette = getPalette();

      if (step) {
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;

          if (p.isDrop) {
            if (p.y > height + 12) {
              p.y = -10;
              p.x = Math.random() * width;
            }
            if (p.x < -10) p.x = width + 10;
            else if (p.x > width + 10) p.x = -10;
          } else {
            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;
            p.x = Math.max(0, Math.min(width, p.x));
            p.y = Math.max(0, Math.min(height, p.y));
          }
        }
      }

      // Connect constellation nodes
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        const [ar, ag, ab] = palette[a.colorIndex];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < LINK_DIST) {
            const alpha = (1 - dist / LINK_DIST) * 0.24;
            ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Interactive cursor web
        if (mouse.x !== null && mouse.y !== null) {
          const mDist = Math.hypot(a.x - mouse.x, a.y - mouse.y);
          if (mDist < CURSOR_DIST) {
            const alpha = (1 - mDist / CURSOR_DIST) * 0.36;
            ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      // Draw glowing drops and constellation nodes
      for (const p of particles) {
        const [r, g, b] = palette[p.colorIndex];
        if (p.isDrop) {
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.14)`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${p.isDrop ? 0.72 : 0.58})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loop() {
      if (document.hidden) {
        rafId = null;
        return;
      }
      drawFrame(true);
      rafId = requestAnimationFrame(loop);
    }

    resize();
    window.addEventListener("resize", () => {
      resize();
      if (prefersReducedMotion || document.hidden) drawFrame(false);
    });

    window.addEventListener(
      "mousemove",
      (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      },
      { passive: true }
    );
    document.addEventListener("mouseleave", () => {
      mouse.x = null;
      mouse.y = null;
    });

    if (prefersReducedMotion) {
      drawFrame(false);
      return;
    }

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && !rafId) loop();
    });

    loop();
  })();

  (function initScrollReveal() {
    const groups = [
      { selector: ".section-title, .section-desc, .project-filters", classes: ["reveal"], step: 70 },
      { selector: ".skill-card", classes: ["reveal", "reveal-pop"], step: 80 },
      { selector: "#experienceTimeline .timeline-item", classes: ["reveal", "reveal-right"], step: 90 },
      { selector: "#educationTimeline .timeline-item", classes: ["reveal", "reveal-left"], step: 90 },
    ];

    const targets = [];
    groups.forEach(({ selector, classes, step }) => {
      document.querySelectorAll(selector).forEach((el, idx) => {
        el.classList.add(...classes);
        el.style.setProperty("--reveal-delay", `${Math.min(idx * step, 320)}ms`);
        targets.push(el);
      });
    });

    const contactPairs = [
      { el: $(".contact-heading"), classes: ["reveal", "reveal-pop"], delay: "0ms" },
      { el: $(".contact-copy"), classes: ["reveal"], delay: "100ms" },
      { el: $(".contact-email"), classes: ["reveal", "reveal-pop"], delay: "200ms" },
    ];
    contactPairs.forEach(({ el, classes, delay }) => {
      if (!el) return;
      el.classList.add(...classes);
      el.style.setProperty("--reveal-delay", delay);
      targets.push(el);
    });

    const markVisible = (el) => {
      el.classList.add("is-visible");
      setTimeout(() => {
        el.style.setProperty("--reveal-delay", "0ms");
      }, 750);
    };

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          markVisible(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  })();
})();

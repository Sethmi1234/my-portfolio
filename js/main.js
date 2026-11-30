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
      { key: "facebook", href: bio.facebook },
      { key: "linkedin", href: bio.linkedin },
      { key: "medium", href: bio.medium },
      { key: "instagram", href: bio.instagram },
      { key: "twitter", href: bio.twitter },
      { key: "github", href: bio.github },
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
  $("#projectsContainer").innerHTML = projects
    .map(
      (p, i) => `
      <article class="project-card" data-index="${i}" tabindex="0" role="button" aria-label="Open ${escapeHTML(p.title)}">
        ${p.image ? `<img class="project-image" src="${escapeHTML(p.image)}" alt="" loading="lazy" />` : ""}
        <div class="project-details">
          <div class="project-title">${escapeHTML(p.title)}</div>
          ${p.date ? `<div class="project-date">${escapeHTML(p.date)}</div>` : ""}
          <div class="project-desc">${escapeHTML(p.description)}</div>
        </div>
        ${
          p.member && p.member.length
            ? `<div class="members">${p.member.map((m) => imageOrInitials(m.img, m.name, "avatar")).join("")}</div>`
            : ""
        }
        <div class="tags">${(p.tags || []).map((t) => `<span class="tag">${escapeHTML(t)}</span>`).join("")}</div>
      </article>`
    )
    .join("");

  /* ---------------- Project modal ---------------- */
  const modal = $("#projectModal");
  const modalContent = $("#modalContent");

  function openModal(p) {
    modalContent.innerHTML = `
      ${p.image ? `<img class="modal-image" src="${escapeHTML(p.image)}" alt="" />` : ""}
      <div class="modal-title">${escapeHTML(p.title)}</div>
      ${p.date ? `<div class="modal-date">${escapeHTML(p.date)}</div>` : ""}
      <div class="modal-tags">${(p.tags || []).map((t) => `<span class="modal-tag">${escapeHTML(t)}</span>`).join("")}</div>
      <div class="modal-desc">${escapeHTML(p.description)}</div>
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
        p.github || p.webapp
          ? `<div class="modal-buttons">
              ${p.github ? `<a class="modal-btn dull" href="${escapeHTML(p.github)}" target="_blank" rel="noopener">View Code</a>` : ""}
              ${p.webapp ? `<a class="modal-btn" href="${escapeHTML(p.webapp)}" target="_blank" rel="noopener">View Live App</a>` : ""}
            </div>`
          : ""
      }`;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  $("#projectsContainer").addEventListener("click", (e) => {
    const card = e.target.closest(".project-card");
    if (card) openModal(projects[Number(card.dataset.index)]);
  });
  $("#projectsContainer").addEventListener("keydown", (e) => {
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

  /* ---------------- Contact form ---------------- */
  const contactForm = $("#contactForm");
  const contactSubmit = $("#contactSubmit");
  const contactStatus = $("#contactStatus");
  if (contactForm && bio.email) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const fd = new FormData(contactForm);
      const message = String(fd.get("message") || "").trim();
      if (!message) return;

      const openGmailFallback = (notice) => {
        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(bio.email)}&su=${encodeURIComponent("Portfolio Message")}&body=${encodeURIComponent(message)}`;
        window.open(gmailUrl, "_blank", "noopener");
        contactStatus.className = "contact-status info";
        contactStatus.textContent = notice;
      };

      // Local file:// preview cannot call external form APIs directly — open Gmail compose with message pre-filled
      if (window.location.protocol === "file:") {
        openGmailFallback("Opened Gmail with your message! Direct one-click sending works automatically once hosted on Vercel.");
        return;
      }

      contactSubmit.disabled = true;
      contactSubmit.textContent = "Sending...";
      contactStatus.className = "contact-status info";
      contactStatus.textContent = "";

      try {
        const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(bio.email)}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            _subject: "New message from your portfolio",
            message,
          }),
        });
        const result = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(result.message || "Request failed");

        if (result.success === "true" || result.success === true) {
          contactForm.reset();
          contactStatus.className = "contact-status success";
          contactStatus.textContent = "Message sent successfully! Thank you for reaching out.";
        } else {
          contactStatus.className = "contact-status info";
          contactStatus.textContent =
            result.message || "One-time setup: check your inbox to activate the form, then send again.";
        }
      } catch (err) {
        openGmailFallback("Could not send directly — opened Gmail with your message pre-filled.");
      } finally {
        contactSubmit.disabled = false;
        contactSubmit.textContent = "Send";
      }
    });
  }
})();

/* ==========================================================================
   Shared Shell, Navigation, Icons & Interactive Behaviors
   ========================================================================== */

const ICONS = {
  home: `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z"/></svg>`,
  about: `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM74.08,197.5a64,64,0,0,1,107.84,0,87.83,87.83,0,0,1-107.84,0ZM96,120a32,32,0,1,1,32,32A32,32,0,0,1,96,120Zm97.76,66.41a79.66,79.66,0,0,0-36.06-28.75,48,48,0,1,0-59.4,0,79.66,79.66,0,0,0-36.06,28.75,88,88,0,1,1,131.52,0Z"/></svg>`,
  projects: `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M224,48H32a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H224a8,8,0,0,0,8-8V56A8,8,0,0,0,224,48ZM176,112h40v32H176ZM120,64v32H40V64Zm0,48v32H40V112Zm-80,80V160H88v32Zm64,0V160h56v32Zm112,0H176V160h40Zm0-96H136V64h80Z"/></svg>`,
  skills: `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M230.91,172A8,8,0,0,1,228,182.91l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,36,169.09l92,53.65,92-53.65A8,8,0,0,1,230.91,172ZM220,121.09l-92,53.65L36,121.09A8,8,0,0,0,28,134.91l96,56a8,8,0,0,0,8.06,0l96-56A8,8,0,1,0,220,121.09ZM24,80a8,8,0,0,1,4-6.91l96-56a8,8,0,0,1,8.06,0l96,56a8,8,0,0,1,0,13.82l-96,56a8,8,0,0,1-8.06,0l-96-56A8,8,0,0,1,24,80Zm23.88,0L128,126.74,208.12,80,128,33.26Z"/></svg>`,
  contact: `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48Zm-96,85.15L52.57,64H203.43ZM98.71,128,40,181.81V74.19Zm11.84,10.85,12,11.05a8,8,0,0,0,10.82,0l12-11.05,58,53.15H52.57ZM157.29,128,216,74.18V181.82Z"/></svg>`,
  behance: `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M168,84h40a8,8,0,0,0,0-16H168a8,8,0,0,0,0,16ZM96,118.42A36,36,0,0,0,76,56H32a8,8,0,0,0-8,8V192a8,8,0,0,0,8,8H80a44,44,0,0,0,16-81.58ZM40,72H76a20,20,0,0,1,0,40H40Zm40,112H40V128H80a28,28,0,0,1,0,56Zm108-80a44,44,0,0,0-44,44v8a44,44,0,0,0,75.11,31.11,8,8,0,0,0-11.31-11.31A28,28,0,0,1,160,156v-4h64a8,8,0,0,0,8-8v-4A44,44,0,0,0,188,104Zm-27.71,36a28,28,0,0,1,55.42,0Z"/></svg>`,
  instagram: `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160ZM176,24H80A56.06,56.06,0,0,0,24,80v96a56.06,56.06,0,0,0,56,56h96a56.06,56.06,0,0,0,56-56V80A56.06,56.06,0,0,0,176,24Zm40,152a40,40,0,0,1-40,40H80a40,40,0,0,1-40-40V80A40,40,0,0,1,80,40h96a40,40,0,0,1,40,40ZM192,76a12,12,0,1,1-12-12A12,12,0,0,1,192,76Z"/></svg>`,
  dribbble: `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm87.64,95.46a169.39,169.39,0,0,0-57.87,4.23,254.23,254.23,0,0,0-12.57-26.2,175.47,175.47,0,0,0,47.62-33.59A87.67,87.67,0,0,1,215.64,119.46ZM181.65,58a159.4,159.4,0,0,1-43.52,30.25A256.83,256.83,0,0,0,104.44,43.2,88.06,88.06,0,0,1,181.65,58ZM87.48,50a241.73,241.73,0,0,1,35,44.48,167.26,167.26,0,0,1-66.58,13.66c-4.38,0-8.87-.18-13.45-.53A88.24,88.24,0,0,1,87.48,50ZM40.07,128c0-1.48,0-3,.12-4.43,5.23.43,10.48.64,15.71.64A183.52,183.52,0,0,0,130.65,109a240.32,240.32,0,0,1,11,22.84,167.48,167.48,0,0,0-78.51,52.27A87.64,87.64,0,0,1,40.07,128Zm35.42,67a151.49,151.49,0,0,1,72.14-48.36,240.38,240.38,0,0,1,14,57.44A87.84,87.84,0,0,1,75.49,195Zm101.18,1a256.67,256.67,0,0,0-13.41-53.47,153.26,153.26,0,0,1,52.28-3.44A88.14,88.14,0,0,1,176.67,196Z"/></svg>`,
  arrowRight: `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>`,
  arrowLeft: `<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/></svg>`,
  menu: `<svg viewBox="0 0 256 256" fill="currentColor" width="20" height="20" aria-hidden="true"><path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/></svg>`,
};

const AVATAR_URL =
  "https://framerusercontent.com/images/JlkDrOyjACfqSL699B2CgG3HPJA.jpg";

function renderShell() {
  const body = document.body;
  const root = body.dataset.root || ".";
  const active = body.dataset.nav || "home";
  const hideBanner = body.dataset.hideConnect === "true";

  const navItems = [
    { id: "home", label: "Home", href: `${root}/index.html`, icon: ICONS.home },
    { id: "about", label: "About", href: `${root}/about/index.html`, icon: ICONS.about },
    { id: "projects", label: "Projects", href: `${root}/projects/index.html`, icon: ICONS.projects },
    { id: "skills", label: "Skills", href: `${root}/skills/index.html`, icon: ICONS.skills },
    { id: "contact", label: "Contact", href: `${root}/contact/index.html`, icon: ICONS.contact },
  ];

  const navHTML = navItems
    .map(
      (item) => `
      <a href="${item.href}" class="nav-item ${active === item.id ? "active" : ""}">
        <span class="nav-icon-wrap">${item.icon}</span>
        <span>${item.label}</span>
      </a>`
    )
    .join("");

  const socialHTML = `
    <a href="https://www.behance.net/zaanud" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="Behance">${ICONS.behance}</a>
    <a href="https://www.instagram.com/ahaduddin_/" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="Instagram">${ICONS.instagram}</a>
    <a href="https://dribbble.com/ahadud" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="Dribbble">${ICONS.dribbble}</a>
  `;

  const sidebarTarget = document.getElementById("sidebar-mount");
  if (sidebarTarget) {
    sidebarTarget.outerHTML = `
      <header class="mobile-header">
        <a href="${root}/index.html" class="mobile-brand">
          <img src="${AVATAR_URL}" alt="Ahad Uddin" class="mobile-avatar" />
          <div class="availability-badge" style="width: auto;">
            <span class="availability-dot"></span>
            <span class="availability-text">Available for Work</span>
          </div>
        </a>
        <button class="mobile-menu-btn" id="mobile-menu-btn" aria-label="Toggle Menu">
          ${ICONS.menu}
        </button>
      </header>
      <div class="mobile-drawer" id="mobile-drawer">
        <nav class="nav-list">${navHTML}</nav>
        <div class="sidebar-social">${socialHTML}</div>
      </div>
      <aside class="sidebar">
        <div class="sidebar-top">
          <div class="profile-block">
            <a href="${root}/index.html" class="profile-avatar-link">
              <img src="${AVATAR_URL}" alt="Ahad Uddin" class="profile-avatar" />
            </a>
            <div class="availability-badge">
              <span class="availability-dot"></span>
              <span class="availability-text">Available for Work</span>
            </div>
          </div>
          <nav class="nav-list" aria-label="Primary Navigation">
            ${navHTML}
          </nav>
        </div>
        <div class="sidebar-social">
          ${socialHTML}
        </div>
      </aside>
    `;
  }

  const footerTarget = document.getElementById("footer-mount");
  if (footerTarget) {
    const arrows = Array.from({ length: 16 })
      .map(() => `<span class="connect-marquee-arrow">${ICONS.arrowRight}</span>`)
      .join("");

    const bannerHTML = hideBanner
      ? ""
      : `
      <a href="${root}/contact/index.html" class="connect-banner reveal">
        <span class="connect-banner-text">Let's Connect!</span>
        <div class="connect-marquee-overlay" aria-hidden="true">
          <div class="connect-marquee-track">${arrows}</div>
        </div>
      </a>
    `;

    footerTarget.outerHTML = `
      ${bannerHTML}
      <footer class="site-footer">
        <span>© Copyright 2023. All rights Reserved.</span>
        <span>Made by <span class="author-name">Ahad</span></span>
      </footer>
    `;
  }

  // Mobile Menu Toggle
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      drawer.classList.toggle("open");
    });
  }

  // Scroll Reveal Observer
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }
}

document.addEventListener("DOMContentLoaded", renderShell);

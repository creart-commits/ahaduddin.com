(function () {
  const slug = document.body.dataset.slug;
  const mount = document.getElementById("project-detail-mount");
  if (!slug || !mount || typeof PROJECTS_DATA === "undefined") return;

  const idx = PROJECTS_DATA.findIndex((p) => p.slug === slug);
  const project = PROJECTS_DATA[idx] || PROJECTS_DATA[0];
  document.title = `${project.title} - My Framer Site`;

  // Pick 2 other projects
  const others = [
    PROJECTS_DATA[(idx + 1) % PROJECTS_DATA.length],
    PROJECTS_DATA[(idx + 2) % PROJECTS_DATA.length],
  ];

  const arrowRight = `<svg class="btn-arrow" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/></svg>`;
  const arrowLeft = `<svg class="btn-arrow btn-arrow-left" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M224,128a8,8,0,0,1-8,8H59.31l58.35,58.34a8,8,0,0,1-11.32,11.32l-72-72a8,8,0,0,1,0-11.32l72-72a8,8,0,0,1,11.32,11.32L59.31,120H216A8,8,0,0,1,224,128Z"/></svg>`;

  const actionBar = `
    <div class="action-row">
      <a href="../index.html" class="btn-outline">
        ${arrowLeft}
        <span>Back to Projects</span>
      </a>
      <div class="dotted-divider"><div class="dotted-divider-line"></div></div>
      <a href="../../about/index.html" class="btn-mint">More about Me</a>
      <a href="../index.html" class="btn-outline">
        <span>Preview</span>
        ${arrowRight}
      </a>
    </div>
  `;

  mount.innerHTML = `
    <section class="page-section reveal is-visible">
      ${actionBar}

      <h1>${project.title}</h1>

      <div class="project-meta-row">
        <div class="project-meta-item">
          <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z"/></svg>
          <span>${project.client}</span>
        </div>
        <div class="dotted-divider"><div class="dotted-divider-line"></div></div>
        <div class="project-meta-item">
          <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z"/></svg>
          <span>${project.duration}</span>
        </div>
        <div class="dotted-divider"><div class="dotted-divider-line"></div></div>
        <div class="project-meta-item">
          <svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z"/></svg>
          <span>${project.category}</span>
        </div>
      </div>

      <div class="project-showcase-media">
        <img src="${project.image}" alt="${project.title}" />
      </div>

      <div class="action-row">
        <a href="../index.html" class="btn-outline">
          ${arrowLeft}
          <span>Back to Projects</span>
        </a>
        <div class="dotted-divider"><div class="dotted-divider-line"></div></div>
        <a href="../../about/index.html" class="btn-mint">More about Me</a>
        <a href="../index.html" class="btn-outline">
          <span>All Projects</span>
          ${arrowRight}
        </a>
      </div>
    </section>

    <section class="page-section reveal">
      <h2>Other Projects</h2>
      <div class="projects-grid">
        ${others
          .map(
            (o) => `
          <a href="../${o.slug}/index.html" class="project-card">
            <div class="project-card-media">
              <img src="${o.image}" alt="${o.title}" loading="lazy" />
            </div>
            <div class="project-card-body">
              <div class="project-card-meta">
                <span class="text-eyebrow">${o.category}</span>
                <h3>${o.title}</h3>
              </div>
              <svg class="project-card-arrow" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">
                <path d="M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"/>
              </svg>
            </div>
          </a>`
          )
          .join("")}
      </div>
      <div class="action-row">
        <div class="dotted-divider"><div class="dotted-divider-line"></div></div>
        <a href="../index.html" class="btn-outline">
          <span>View All Projects</span>
          ${arrowRight}
        </a>
      </div>
    </section>
  `;
})();

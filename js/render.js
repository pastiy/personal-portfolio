/* =========================================================
   render.js — Dynamic Rendering for Skills, Projects, Modal & Timeline
   Uses safe DOM creation (textContent) to prevent XSS.
   ========================================================= */

window.PortfolioApp = window.PortfolioApp || {};

window.PortfolioApp.initRenderer = function initRenderer() {
  const { skills, projects, education } = window.PortfolioApp.data;
  const skillsGrid = document.getElementById("skillsGrid");
  const skillFilters = document.getElementById("skillFilters");
  const projectsGrid = document.getElementById("projectsGrid");
  const projectFilters = document.getElementById("projectFilters");
  const educationTimeline = document.getElementById("educationTimeline");

  // Modal elements
  const modal = document.getElementById("projectModal");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const modalNote = document.getElementById("modalNote");
  const modalTech = document.getElementById("modalTech");
  const modalGithubLink = document.getElementById("modalGithubLink");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  let lastFocusedTrigger = null;

  // Helper to create elements concisely
  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  /* ----------------- SKILLS ----------------- */
  function renderSkills(filter = "all") {
    if (!skillsGrid) return;
    skillsGrid.innerHTML = "";

    const filtered =
      filter === "all" ? skills : skills.filter((item) => item.category === filter);

    filtered.forEach((skill) => {
      const card = createEl("article", "skill-card");

      const head = createEl("div", "skill-card__head");
      const iconBox = createEl("div", "skill-card__icon", skill.code);
      iconBox.setAttribute("aria-hidden", "true");
      const cat = createEl("span", "skill-card__cat", skill.categoryLabel);
      head.append(iconBox, cat);

      const name = createEl("h3", "skill-card__name", skill.name);
      const desc = createEl("p", "skill-card__desc", skill.description);

      const meta = createEl("div", "skill-card__meta");
      meta.append(
        createEl("span", "", skill.levelLabel),
        createEl("span", "", `${skill.progress}%`)
      );

      const bar = createEl("div", "skill-bar");
      bar.setAttribute("role", "progressbar");
      bar.setAttribute("aria-label", `Tingkat belajar ${skill.name}`);
      bar.setAttribute("aria-valuenow", String(skill.progress));
      bar.setAttribute("aria-valuemin", "0");
      bar.setAttribute("aria-valuemax", "100");

      const fill = createEl("div", "skill-bar__fill");
      fill.style.setProperty("--skill-width", `${skill.progress}%`);
      bar.append(fill);

      card.append(head, name, desc, meta, bar);
      skillsGrid.append(card);
    });
  }

  /* ----------------- PROJECTS ----------------- */
  function openProjectModal(project, triggerEl) {
    if (!modal) return;
    lastFocusedTrigger = triggerEl || document.activeElement;

    modalCategory.textContent = `${project.category} • Placeholder`;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.fullDescription;
    modalNote.textContent = project.note;
    modalGithubLink.href = project.githubUrl;

    modalTech.innerHTML = "";
    project.technologies.forEach((tech) => {
      modalTech.append(createEl("span", "tag", tech));
    });

    modal.hidden = false;
    document.body.classList.add("no-scroll");
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("no-scroll");
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  function renderProjects(filter = "all") {
    if (!projectsGrid) return;
    projectsGrid.innerHTML = "";

    const filtered =
      filter === "all" ? projects : projects.filter((item) => item.category === filter);

    filtered.forEach((project) => {
      const card = createEl("article", "project-card");

      // Minimal visual header panel
      const preview = createEl("div", "project-card__preview");
      const previewTop = createEl("div", "project-card__preview-top");
      previewTop.append(
        createEl("span", "badge badge--subtle", project.category),
        createEl("span", "badge badge--placeholder", "Placeholder")
      );
      const codeLabel = createEl("p", "project-card__code", `// ${project.codeLabel}`);
      preview.append(previewTop, codeLabel);

      // Card body
      const body = createEl("div", "project-card__body");
      const title = createEl("h3", "project-card__title", project.title);
      const desc = createEl("p", "project-card__desc", project.shortDescription);

      const techList = createEl("div", "project-card__tech");
      project.technologies.forEach((tech) => {
        techList.append(createEl("span", "tag", tech));
      });

      const footer = createEl("div", "project-card__footer");
      const githubBtn = createEl("a", "btn btn--primary", "GitHub");
      githubBtn.href = project.githubUrl;
      githubBtn.target = "_blank";
      githubBtn.rel = "noopener noreferrer";
      githubBtn.setAttribute("aria-label", `Buka GitHub untuk ${project.title}`);

      const detailBtn = createEl("button", "btn btn--ghost", "Detail");
      detailBtn.type = "button";
      detailBtn.addEventListener("click", () => openProjectModal(project, detailBtn));

      footer.append(githubBtn, detailBtn);
      body.append(title, desc, techList, footer);
      card.append(preview, body);
      projectsGrid.append(card);
    });
  }

  /* ----------------- EDUCATION TIMELINE ----------------- */
  function renderEducation() {
    if (!educationTimeline) return;
    educationTimeline.innerHTML = "";

    education.forEach((item) => {
      const li = createEl("li", "timeline-item reveal is-visible");

      const top = createEl("div", "timeline-item__top");
      top.append(
        createEl("span", "timeline-item__period", item.period),
        createEl("span", "badge badge--subtle", item.status)
      );

      const school = createEl("h3", "timeline-item__school", item.school);
      const major = createEl("p", "timeline-item__major", item.major);
      const desc = createEl("p", "timeline-item__desc", item.description);

      li.append(top, school, major, desc);
      educationTimeline.append(li);
    });
  }

  /* ----------------- FILTER BINDINGS ----------------- */
  function bindFilterGroup(container, attrName, onSelect) {
    if (!container) return;
    const buttons = Array.from(container.querySelectorAll(".filter-btn"));

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const value = btn.getAttribute(attrName) || "all";
        buttons.forEach((other) => {
          const active = other === btn;
          other.classList.toggle("active", active);
          other.setAttribute("aria-pressed", String(active));
        });
        onSelect(value);
      });
    });
  }

  // Modal close handlers
  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target.matches("[data-close-modal='true']")) {
        closeProjectModal();
      }
    });

    if (modalCloseBtn) {
      modalCloseBtn.addEventListener("click", closeProjectModal);
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) {
        closeProjectModal();
      }
    });
  }

  // Initial render
  renderSkills("all");
  renderProjects("all");
  renderEducation();

  bindFilterGroup(skillFilters, "data-skill-filter", renderSkills);
  bindFilterGroup(projectFilters, "data-project-filter", renderProjects);
};

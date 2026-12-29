/* =========================================================
   navigation.js — Smooth Scrolling, Active Spy & Mobile Menu
   ========================================================= */

window.PortfolioApp = window.PortfolioApp || {};

window.PortfolioApp.initNavigation = function initNavigation() {
  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const navLinksContainer = document.getElementById("navLinks");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const internalAnchors = document.querySelectorAll('a[href^="#"]');

  // Toggle mobile navigation drawer
  function setMenuOpen(isOpen) {
    if (!menuToggle || !navLinksContainer) return;
    menuToggle.classList.toggle("is-open", isOpen);
    navLinksContainer.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Tutup menu navigasi" : "Buka menu navigasi");
  }

  if (menuToggle && navLinksContainer) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!expanded);
    });

    // Close menu when pressing Escape
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navLinksContainer.classList.contains("is-open")) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    // Close menu when clicking outside on mobile
    document.addEventListener("click", (event) => {
      const clickedInsideNav =
        navLinksContainer.contains(event.target) || menuToggle.contains(event.target);
      if (!clickedInsideNav && navLinksContainer.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });
  }

  // Smooth scrolling for all in-page links with sticky header offset
  internalAnchors.forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();
      const headerOffset = header ? header.offsetHeight : 76;
      const topPosition = targetEl.getBoundingClientRect().top + window.scrollY - headerOffset + 2;

      window.scrollTo({
        top: Math.max(0, topPosition),
        behavior: "smooth"
      });

      if (window.innerWidth <= 860) {
        setMenuOpen(false);
      }

      // Update URL hash cleanly without jump
      history.replaceState(null, "", targetId);
    });
  });

  // Update header appearance on scroll
  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  }

  // Highlight active navigation link based on visible section
  function updateActiveNavLink() {
    const scrollMarker = window.scrollY + (header ? header.offsetHeight : 76) + 120;
    let currentId = sections[0] ? sections[0].id : "";

    sections.forEach((section) => {
      if (section.offsetTop <= scrollMarker) {
        currentId = section.id;
      }
    });

    // Ensure final section activates at bottom of page
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
    if (atBottom && sections.length > 0) {
      currentId = sections[sections.length - 1].id;
    }

    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("href") === `#${currentId}`;
      link.classList.toggle("active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        updateHeaderState();
        updateActiveNavLink();
        ticking = false;
      });
    },
    { passive: true }
  );

  // Initial sync
  updateHeaderState();
  updateActiveNavLink();
};

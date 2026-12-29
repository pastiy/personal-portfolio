/* =========================================================
   main.js — Application Entry Point
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const app = window.PortfolioApp || {};

  if (typeof app.initRenderer === "function") {
    app.initRenderer();
  }

  if (typeof app.initNavigation === "function") {
    app.initNavigation();
  }

  if (typeof app.initInteractions === "function") {
    app.initInteractions();
  }

  if (typeof app.initContactForm === "function") {
    app.initContactForm();
  }
});

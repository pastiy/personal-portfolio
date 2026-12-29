/* =========================================================
   interactions.js — Scroll Reveal, Progress Bar, Toast,
   Copy Email, Local Profile Photo Preview & Back-to-Top
   ========================================================= */

window.PortfolioApp = window.PortfolioApp || {};

// Shared toast helper used across modules
window.PortfolioApp.showToast = function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("is-visible");

  clearTimeout(window.PortfolioApp._toastTimer);
  window.PortfolioApp._toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2800);
};

window.PortfolioApp.initInteractions = function initInteractions() {
  const showToast = window.PortfolioApp.showToast;
  const scrollProgress = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const profileUpload = document.getElementById("profileUpload");
  const profileImage = document.getElementById("profileImage");
  const currentYear = document.getElementById("currentYear");

  // Dynamic footer year
  if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
  }

  // Scroll reveal using IntersectionObserver
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = entry.target.getAttribute("data-reveal-delay");
          if (delay) {
            entry.target.style.transitionDelay = `${delay}ms`;
          }
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );

    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  // Scroll progress bar & Back-to-top visibility
  function handleScrollVisuals() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${progress.toFixed(1)}%`;
    }

    if (backToTop) {
      backToTop.hidden = scrollTop < 420;
    }
  }

  window.addEventListener("scroll", handleScrollVisuals, { passive: true });
  handleScrollVisuals();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Copy email button with graceful fallback
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email =
        copyEmailBtn.getAttribute("data-copy") || window.PortfolioApp.data.contactEmail;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const temp = document.createElement("textarea");
          temp.value = email;
          temp.setAttribute("readonly", "");
          temp.style.position = "absolute";
          temp.style.left = "-9999px";
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          document.body.removeChild(temp);
        }
        showToast(`Email disalin: ${email}`);
      } catch (_err) {
        showToast("Gagal menyalin email. Silakan salin manual.");
      }
    });
  }

  // Local profile photo preview (client-side only, never uploads anywhere)
  if (profileUpload && profileImage) {
    profileUpload.addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;

      if (!file.type.startsWith("image/")) {
        showToast("Pilih file gambar yang valid (JPG, PNG, WebP).");
        profileUpload.value = "";
        return;
      }

      if (file.size > 5 * 1024 * 1024) {
        showToast("Ukuran gambar maksimal 5 MB.");
        profileUpload.value = "";
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          profileImage.src = reader.result;
          profileImage.alt = "Pratinjau foto profil pilihan Anda";
          showToast("Pratinjau foto profil berhasil diperbarui.");
        }
      };
      reader.readAsDataURL(file);
    });
  }
};

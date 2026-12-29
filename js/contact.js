/* =========================================================
   contact.js — Real-Time & Submit Contact Form Validation
   ========================================================= */

window.PortfolioApp = window.PortfolioApp || {};

window.PortfolioApp.initContactForm = function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const fields = {
    name: {
      input: document.getElementById("senderName"),
      error: document.getElementById("nameError"),
      validate(val) {
        if (!val) return "Nama lengkap wajib diisi.";
        if (val.length < 2) return "Nama minimal terdiri dari 2 karakter.";
        return "";
      }
    },
    email: {
      input: document.getElementById("senderEmail"),
      error: document.getElementById("emailError"),
      validate(val) {
        if (!val) return "Alamat email wajib diisi.";
        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!pattern.test(val)) return "Masukkan format email yang valid.";
        return "";
      }
    },
    subject: {
      input: document.getElementById("messageSubject"),
      error: document.getElementById("subjectError"),
      validate(val) {
        if (!val) return "Subjek pesan wajib diisi.";
        if (val.length < 3) return "Subjek minimal terdiri dari 3 karakter.";
        return "";
      }
    },
    message: {
      input: document.getElementById("messageBody"),
      error: document.getElementById("messageError"),
      validate(val) {
        if (!val) return "Isi pesan tidak boleh kosong.";
        if (val.length < 10) return "Pesan minimal terdiri dari 10 karakter.";
        if (val.length > 500) return "Pesan maksimal 500 karakter.";
        return "";
      }
    }
  };

  const charCounter = document.getElementById("charCounter");
  const formStatus = document.getElementById("formStatus");

  function setFieldState(fieldObj, message) {
    if (!fieldObj.input || !fieldObj.error) return true;
    fieldObj.error.textContent = message;
    fieldObj.input.setAttribute("aria-invalid", message ? "true" : "false");
    fieldObj.input.classList.toggle("is-invalid", Boolean(message));
    fieldObj.input.classList.toggle("is-valid", !message && fieldObj.input.value.trim().length > 0);
    return !message;
  }

  function validateField(key) {
    const field = fields[key];
    if (!field || !field.input) return true;
    const errorMsg = field.validate(field.input.value.trim());
    return setFieldState(field, errorMsg);
  }

  function updateCounter() {
    if (!charCounter || !fields.message.input) return;
    const len = fields.message.input.value.length;
    charCounter.textContent = `${len} / 500`;
    charCounter.classList.toggle("is-near-limit", len >= 450);
  }

  function showStatus(type, buildContent) {
    if (!formStatus) return;
    formStatus.hidden = false;
    formStatus.className = `form-status form-status--${type}`;
    formStatus.innerHTML = "";
    buildContent(formStatus);
  }

  // Real-time validation feedback
  Object.keys(fields).forEach((key) => {
    const field = fields[key];
    if (!field.input) return;

    field.input.addEventListener("blur", () => validateField(key));
    field.input.addEventListener("input", () => {
      if (key === "message") updateCounter();
      if (field.input.classList.contains("is-invalid") || field.input.value.trim().length > 0) {
        validateField(key);
      }
    });
  });

  let preserveStatusOnReset = false;

  // Reset feedback cleanly
  form.addEventListener("reset", () => {
    const keepStatus = preserveStatusOnReset;
    preserveStatusOnReset = false;

    window.requestAnimationFrame(() => {
      Object.values(fields).forEach((field) => {
        if (!field.input || !field.error) return;
        field.error.textContent = "";
        field.input.classList.remove("is-invalid", "is-valid");
        field.input.setAttribute("aria-invalid", "false");
      });
      if (formStatus && !keepStatus) formStatus.hidden = true;
      updateCounter();
    });
  });

  // Submit handler
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const keys = Object.keys(fields);
    let firstInvalidInput = null;
    let allValid = true;

    keys.forEach((key) => {
      const valid = validateField(key);
      if (!valid) {
        allValid = false;
        if (!firstInvalidInput && fields[key].input) {
          firstInvalidInput = fields[key].input;
        }
      }
    });

    if (!allValid) {
      showStatus("error", (el) => {
        el.textContent = "Mohon periksa kembali kolom yang ditandai merah sebelum mengirim pesan.";
      });
      if (firstInvalidInput) firstInvalidInput.focus();
      return;
    }

    const name = fields.name.input.value.trim();
    const email = fields.email.input.value.trim();
    const subject = fields.subject.input.value.trim();
    const message = fields.message.input.value.trim();

    const recipient = window.PortfolioApp.data.contactEmail || "email-anda@contoh.com";
    const mailtoHref =
      `mailto:${encodeURIComponent(recipient)}` +
      `?subject=${encodeURIComponent(`[Portfolio] ${subject}`)}` +
      `&body=${encodeURIComponent(`Halo Pasti,\n\nNama: ${name}\nEmail: ${email}\n\n${message}`)}`;

    showStatus("success", (el) => {
      const intro = document.createTextNode(
        `Terima kasih, ${name}! Validasi form berhasil. Karena situs ini belum terhubung ke backend email, `
      );
      const link = document.createElement("a");
      link.href = mailtoHref;
      link.textContent = "klik di sini untuk membuka draft email";
      const outro = document.createTextNode(" di aplikasi email Anda.");
      el.append(intro, link, outro);
    });

    if (typeof window.PortfolioApp.showToast === "function") {
      window.PortfolioApp.showToast("Form valid! Draft email siap dikirim.");
    }

    preserveStatusOnReset = true;
    form.reset();
  });

  updateCounter();
};

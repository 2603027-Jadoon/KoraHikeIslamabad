/* KoraHike Islamabad — Client-Side Interactive Features */
document.addEventListener("DOMContentLoaded", function () {
  initFooterYear();
  initBackToTop();
  initTrailFilter();
  initSpecsModal();
  initTrekCalculator();
  initGalleryLightbox();
  initContactForm();
});

function initFooterYear() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function initBackToTop() {
  const btn = document.getElementById("backToTopBtn");
  if (!btn) return;

  window.addEventListener("scroll", function () {
    if (window.scrollY > 280) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  });

  btn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function initTrailFilter() {
  const filterButtons = document.querySelectorAll(".btn-filter");
  const serviceItems = document.querySelectorAll(".service-item");
  const countEl = document.getElementById("visibleCount");

  if (!filterButtons.length || !serviceItems.length) return;

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const selected = button.getAttribute("data-filter");

      filterButtons.forEach(function (btn) {
        btn.classList.remove("active");
      });
      button.classList.add("active");

      let shown = 0;
      serviceItems.forEach(function (item) {
        const category = item.getAttribute("data-category");
        if (selected === "all" || category === selected) {
          item.classList.remove("d-none");
          shown += 1;
        } else {
          item.classList.add("d-none");
        }
      });

      if (countEl) {
        countEl.textContent = String(shown);
      }
    });
  });
}

function initSpecsModal() {
  const modalEl = document.getElementById("specsModal");
  const buttons = document.querySelectorAll(".view-specs-btn");
  if (!modalEl || !buttons.length || typeof bootstrap === "undefined") return;

  const specsModal = new bootstrap.Modal(modalEl);
  const titleEl = document.getElementById("specsModalLabel");
  const metaEl = document.getElementById("specsModalMeta");
  const priceEl = document.getElementById("specsModalPrice");
  const includedEl = document.getElementById("specsModalIncluded");
  const bringEl = document.getElementById("specsModalBring");

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (titleEl) titleEl.textContent = btn.getAttribute("data-title") || "";
      if (metaEl) metaEl.textContent = btn.getAttribute("data-difficulty") || "";
      if (priceEl) priceEl.textContent = btn.getAttribute("data-price") || "";
      if (includedEl) includedEl.textContent = btn.getAttribute("data-included") || "";
      if (bringEl) bringEl.textContent = btn.getAttribute("data-bring") || "";
      specsModal.show();
    });
  });
}

function initTrekCalculator() {
  const form = document.getElementById("trekCalculatorForm");
  if (!form) return;

  const packageSelect = document.getElementById("calcPackage");
  const hikersInput = document.getElementById("calcHikers");
  const tentsInput = document.getElementById("calcTents");
  const kitsInput = document.getElementById("calcKits");
  const discountCheckbox = document.getElementById("calcStudentDiscount");

  const trailSubtotalEl = document.getElementById("calcTrailSubtotal");
  const gearSubtotalEl = document.getElementById("calcGearSubtotal");
  const discountAmountEl = document.getElementById("calcDiscountAmount");
  const grandTotalEl = document.getElementById("calcGrandTotal");

  function formatPkr(amount) {
    return "PKR " + Math.round(amount).toLocaleString("en-PK");
  }

  function updateCalculation() {
    const basePrice = Number(packageSelect.value) || 0;
    const hikers = Math.max(1, Number(hikersInput.value) || 1);
    const tents = Math.max(0, Number(tentsInput.value) || 0);
    const kits = Math.max(0, Number(kitsInput.value) || 0);

    const trailSubtotal = basePrice * hikers;
    const gearSubtotal = tents * 1200 + kits * 700;
    const discount = discountCheckbox.checked ? trailSubtotal * 0.1 : 0;
    const grandTotal = trailSubtotal - discount + gearSubtotal;

    trailSubtotalEl.textContent = formatPkr(trailSubtotal);
    gearSubtotalEl.textContent = formatPkr(gearSubtotal);
    discountAmountEl.textContent = "- " + formatPkr(discount);
    grandTotalEl.textContent = formatPkr(grandTotal);
  }

  [packageSelect, hikersInput, tentsInput, kitsInput, discountCheckbox].forEach(function (el) {
    if (el) {
      el.addEventListener("input", updateCalculation);
      el.addEventListener("change", updateCalculation);
    }
  });

  updateCalculation();
}

function initGalleryLightbox() {
  const modalEl = document.getElementById("lightboxModal");
  const triggers = document.querySelectorAll(".gallery-trigger");
  if (!modalEl || !triggers.length || typeof bootstrap === "undefined") return;

  const lightboxModal = new bootstrap.Modal(modalEl);
  const imgEl = document.getElementById("lightboxModalImg");
  const titleEl = document.getElementById("lightboxModalTitle");
  const captionEl = document.getElementById("lightboxModalCaption");

  triggers.forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      const src = trigger.getAttribute("data-image") || "";
      const title = trigger.getAttribute("data-title") || "Trail Photo";
      const caption = trigger.getAttribute("data-caption") || "";

      if (imgEl) {
        imgEl.setAttribute("src", src);
        imgEl.setAttribute("alt", title);
      }
      if (titleEl) titleEl.textContent = title;
      if (captionEl) captionEl.textContent = caption;

      lightboxModal.show();
    });
  });
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const nameInput = document.getElementById("fullName");
  const emailInput = document.getElementById("emailAddress");
  const messageInput = document.getElementById("messageText");
  const charCounter = document.getElementById("charCounter");

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");
  const alertContainer = document.getElementById("formAlertContainer");

  if (messageInput && charCounter) {
    messageInput.addEventListener("input", function () {
      const length = messageInput.value.length;
      charCounter.textContent = length + " / 300 characters";
    });
  }

  function clearErrors() {
    [nameInput, emailInput, messageInput].forEach(function (field) {
      if (field) field.classList.remove("is-invalid");
    });
    if (nameError) nameError.textContent = "";
    if (emailError) emailError.textContent = "";
    if (messageError) messageError.textContent = "";
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    clearErrors();

    const nameVal = nameInput ? nameInput.value.trim() : "";
    const emailVal = emailInput ? emailInput.value.trim() : "";
    const messageVal = messageInput ? messageInput.value.trim() : "";
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let isValid = true;

    if (nameVal === "") {
      isValid = false;
      if (nameInput) nameInput.classList.add("is-invalid");
      if (nameError) nameError.textContent = "Please enter your full name.";
    }

    if (!emailPattern.test(emailVal)) {
      isValid = false;
      if (emailInput) emailInput.classList.add("is-invalid");
      if (emailError) emailError.textContent = "Please enter a valid email address.";
    }

    if (messageVal.length < 10) {
      isValid = false;
      if (messageInput) messageInput.classList.add("is-invalid");
      if (messageError) messageError.textContent = "Message must be at least 10 characters.";
    }

    if (!isValid) {
      if (alertContainer) {
        alertContainer.innerHTML =
          '<div class="alert alert-danger mb-4" role="alert"><i class="bi bi-exclamation-circle me-2"></i>Please correct the highlighted fields below before submitting.</div>';
      }
      return;
    }

    if (alertContainer) {
      alertContainer.innerHTML =
        '<div class="alert alert-success mb-4" role="alert"><i class="bi bi-check-circle me-2"></i>Thank you, ' +
        escapeHtml(nameVal) +
        "! Your trail inquiry has been recorded. Our Sector F-6/3 coordinator will contact you soon.</div>";
    }

    form.reset();
    if (charCounter) {
      charCounter.textContent = "0 / 300 characters";
    }
  });
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

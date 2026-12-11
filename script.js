(() => {
  // 1. Mobile navigation toggle
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.getElementById("primary-nav");

  if (navToggle && primaryNav) {
    const closeNav = () => {
      primaryNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    };

    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        closeNav();
        navToggle.focus();
      }
    });
  }

  // 2. Program CTA buttons pre-select the program and jump to the booking form
  const programSelect = document.getElementById("program");
  const nameInput = document.getElementById("full-name");
  const assessmentSection = document.getElementById("assessment");

  document.querySelectorAll("[data-select-program]").forEach((button) => {
    button.addEventListener("click", () => {
      const chosen = button.getAttribute("data-select-program");
      if (programSelect && chosen) {
        programSelect.value = chosen;
      }
      if (assessmentSection) {
        assessmentSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      if (nameInput) {
        setTimeout(() => nameInput.focus({ preventScroll: true }), 400);
      }
    });
  });

  // 3. Accessible form validation & interactive confirmation state
  const form = document.getElementById("assessment-form");
  const successBox = document.getElementById("form-success");
  const successMessage = document.getElementById("success-message");
  const resetBtn = document.getElementById("reset-form-btn");

  const emailInput = document.getElementById("email");
  const nameError = document.getElementById("error-full-name");
  const emailError = document.getElementById("error-email");

  const clearErrors = () => {
    [nameInput, emailInput].forEach((el) => el && el.removeAttribute("aria-invalid"));
    if (nameError) nameError.textContent = "";
    if (emailError) emailError.textContent = "";
  };

  if (form && successBox && successMessage) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      clearErrors();

      let hasError = false;
      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (nameVal.length < 2) {
        nameInput.setAttribute("aria-invalid", "true");
        nameError.textContent = "Enter your full name so we know who to expect.";
        hasError = true;
      }

      if (!emailPattern.test(emailVal)) {
        emailInput.setAttribute("aria-invalid", "true");
        emailError.textContent = "Enter a valid email address so we can send available time slots.";
        hasError = true;
      }

      if (hasError) {
        const firstInvalid = form.querySelector('[aria-invalid="true"]');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const selectedProgram = programSelect ? programSelect.value : "Free Movement Assessment";
      successMessage.textContent =
        `Thanks, ${nameVal}. We received your request for "${selectedProgram}" and will email ${emailVal} within one business day with open assessment times.`;

      form.hidden = true;
      successBox.hidden = false;
      successBox.focus();
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        form.reset();
        clearErrors();
        successBox.hidden = true;
        form.hidden = false;
        if (nameInput) nameInput.focus();
      });
    }
  }

  // 4. Hide mobile sticky CTA while the booking section is already in view
  const stickyBar = document.getElementById("mobile-sticky-cta");
  if (stickyBar && assessmentSection && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          stickyBar.classList.toggle("is-hidden", entry.isIntersecting);
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(assessmentSection);
  }
})();

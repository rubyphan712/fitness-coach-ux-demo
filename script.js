(() => {
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const prefersReducedMotion = () => reducedMotionQuery.matches;

  // 1. Mobile navigation toggle with Escape, outside-click, and breakpoint sync
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const desktopMedia = window.matchMedia("(min-width: 820px)");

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

    document.addEventListener("click", (event) => {
      if (
        primaryNav.classList.contains("is-open") &&
        !primaryNav.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        closeNav();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        closeNav();
        navToggle.focus();
      }
    });

    desktopMedia.addEventListener("change", (event) => {
      if (event.matches) {
        closeNav();
      }
    });
  }

  // 2. Highlight active navigation link based on visible section
  const navLinks = Array.from(document.querySelectorAll('#primary-nav .nav-list a[href^="#"]'));
  const observedSections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (observedSections.length > 0 && "IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            if (link.getAttribute("href") === activeId) {
              link.setAttribute("aria-current", "true");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0.05 }
    );

    observedSections.forEach((section) => navObserver.observe(section));
  }

  // 3. Interactive goal filter on coaching tracks
  const filterButtons = Array.from(document.querySelectorAll("[data-goal-filter]"));
  const programCards = Array.from(document.querySelectorAll("[data-program-name]"));
  const filterStatus = document.getElementById("filter-status");

  if (filterButtons.length > 0 && programCards.length > 0) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const selectedFilter = button.getAttribute("data-goal-filter");

        filterButtons.forEach((btn) => {
          const active = btn === button;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-pressed", String(active));
        });

        programCards.forEach((card) => {
          const cardName = card.getAttribute("data-program-name");
          const showAll = selectedFilter === "all";
          const isMatch = cardName === selectedFilter;

          card.classList.toggle("is-matched", !showAll && isMatch);
          card.classList.toggle("is-dimmed", !showAll && !isMatch);
        });

        if (filterStatus) {
          filterStatus.textContent =
            selectedFilter === "all"
              ? "Showing all three coaching tracks."
              : `Highlighting ${selectedFilter}.`;
        }
      });
    });
  }

  // 4. Form elements and track selection state
  const form = document.getElementById("assessment-form");
  const successBox = document.getElementById("form-success");
  const successMessage = document.getElementById("success-message");
  const resetBtn = document.getElementById("reset-form-btn");
  const submitBtn = document.getElementById("submit-assessment-btn");

  const assessmentSection = document.getElementById("assessment");
  const programSelect = document.getElementById("program");
  const timeWindowSelect = document.getElementById("time-window");
  const selectedBanner = document.getElementById("selected-program-banner");
  const selectedBannerName = document.getElementById("selected-program-name");

  const nameInput = document.getElementById("full-name");
  const emailInput = document.getElementById("email");
  const nameErrorEl = document.getElementById("error-full-name");
  const emailErrorEl = document.getElementById("error-email");

  const errorSummary = document.getElementById("form-error-summary");
  const errorSummaryList = document.getElementById("error-summary-list");

  const updateSelectedBanner = (programValue) => {
    if (!selectedBanner || !selectedBannerName) return;
    if (programValue && programValue !== "Recommend after assessment") {
      selectedBannerName.textContent = programValue;
      selectedBanner.hidden = false;
    } else {
      selectedBannerName.textContent = "";
      selectedBanner.hidden = true;
    }
  };

  if (programSelect) {
    programSelect.addEventListener("change", () => {
      updateSelectedBanner(programSelect.value);
    });
  }

  document.querySelectorAll("[data-select-program]").forEach((button) => {
    button.addEventListener("click", () => {
      const chosen = button.getAttribute("data-select-program");

      if (form && successBox && !successBox.hidden) {
        successBox.hidden = true;
        form.hidden = false;
      }

      if (programSelect && chosen) {
        programSelect.value = chosen;
        updateSelectedBanner(chosen);
      }

      if (assessmentSection) {
        assessmentSection.scrollIntoView({
          behavior: prefersReducedMotion() ? "auto" : "smooth",
          block: "start"
        });
      }

      if (nameInput) {
        const delay = prefersReducedMotion() ? 0 : 380;
        window.setTimeout(() => nameInput.focus({ preventScroll: true }), delay);
      }
    });
  });

  // 5. Accessible form validation (validate on blur after entry, clear immediately on fix)
  if (form && successBox && successMessage && nameInput && emailInput) {
    let hasSubmittedOnce = false;

    const fields = [
      {
        input: nameInput,
        errorEl: nameErrorEl,
        validate: (raw) => {
          const trimmed = raw.trim();
          if (trimmed.length < 2) {
            return "Enter your full name (at least 2 characters).";
          }
          return "";
        }
      },
      {
        input: emailInput,
        errorEl: emailErrorEl,
        validate: (raw) => {
          const trimmed = raw.trim();
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
          if (!emailPattern.test(trimmed)) {
            return "Enter a valid email address such as name@domain.com.";
          }
          return "";
        }
      }
    ];

    const setFieldError = (field, message) => {
      if (message) {
        field.input.setAttribute("aria-invalid", "true");
        if (field.errorEl) {
          field.errorEl.textContent = message;
          field.errorEl.classList.add("is-visible");
        }
      } else {
        field.input.removeAttribute("aria-invalid");
        if (field.errorEl) {
          field.errorEl.textContent = "";
          field.errorEl.classList.remove("is-visible");
        }
      }
    };

    const syncErrorSummary = (invalidItems) => {
      if (!errorSummary || !errorSummaryList) return;
      errorSummaryList.innerHTML = "";

      if (invalidItems.length === 0) {
        errorSummary.hidden = true;
        return;
      }

      invalidItems.forEach(({ input, message }) => {
        const li = document.createElement("li");
        const link = document.createElement("a");
        link.href = `#${input.id}`;
        link.textContent = message;
        link.addEventListener("click", (event) => {
          event.preventDefault();
          input.focus();
        });
        li.appendChild(link);
        errorSummaryList.appendChild(li);
      });

      errorSummary.hidden = false;
    };

    const collectInvalidFields = () => {
      const invalid = [];
      fields.forEach((field) => {
        const message = field.validate(field.input.value);
        if (message) {
          invalid.push({ input: field.input, message });
        }
      });
      return invalid;
    };

    fields.forEach((field) => {
      field.input.addEventListener("blur", () => {
        const hasValue = field.input.value.trim().length > 0;
        if (!hasValue && !hasSubmittedOnce && field.input.getAttribute("aria-invalid") !== "true") {
          return;
        }
        const message = field.validate(field.input.value);
        setFieldError(field, message);
        if (errorSummary && !errorSummary.hidden) {
          syncErrorSummary(collectInvalidFields());
        }
      });

      field.input.addEventListener("input", () => {
        if (field.input.getAttribute("aria-invalid") !== "true") {
          return;
        }
        const message = field.validate(field.input.value);
        setFieldError(field, message);
        if (errorSummary && !errorSummary.hidden) {
          syncErrorSummary(collectInvalidFields());
        }
      });
    });

    const resetAllErrors = () => {
      fields.forEach((field) => setFieldError(field, ""));
      if (errorSummary) errorSummary.hidden = true;
      if (errorSummaryList) errorSummaryList.innerHTML = "";
    };

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      hasSubmittedOnce = true;

      const invalidItems = [];
      fields.forEach((field) => {
        const message = field.validate(field.input.value);
        setFieldError(field, message);
        if (message) {
          invalidItems.push({ input: field.input, message });
        }
      });

      if (invalidItems.length > 0) {
        syncErrorSummary(invalidItems);
        if (invalidItems.length > 1 && errorSummary) {
          errorSummary.focus();
        } else {
          invalidItems[0].input.focus();
        }
        return;
      }

      if (errorSummary) errorSummary.hidden = true;

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const selectedProgram = programSelect ? programSelect.value : "Recommend after assessment";
      const selectedWindow = timeWindowSelect ? timeWindowSelect.value : "Any open slot";

      const showConfirmation = () => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.removeAttribute("aria-busy");
          submitBtn.textContent = "Book Free Assessment";
        }
        updateSelectedBanner("");
        successMessage.textContent =
          `Thanks, ${nameVal}. We received your request for ${selectedProgram} (${selectedWindow}) and will email open 30-minute slots to ${emailVal} within one business day.`;

        form.hidden = true;
        successBox.hidden = false;
        successBox.focus();
      };

      if (submitBtn && !prefersReducedMotion()) {
        submitBtn.disabled = true;
        submitBtn.setAttribute("aria-busy", "true");
        submitBtn.textContent = "Confirming request...";
        window.setTimeout(showConfirmation, 180);
      } else {
        showConfirmation();
      }
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        hasSubmittedOnce = false;
        form.reset();
        resetAllErrors();
        updateSelectedBanner("");
        successBox.hidden = true;
        form.hidden = false;
        nameInput.focus();
      });
    }
  }

  // 6. Hide mobile sticky CTA while the booking form or footer is in view
  const stickyBar = document.getElementById("mobile-sticky-cta");
  const siteFooter = document.querySelector(".site-footer");

  if (stickyBar && "IntersectionObserver" in window) {
    const stickyLink = stickyBar.querySelector("a");
    const visibleTargets = new Set();

    const setStickyHidden = (hidden) => {
      stickyBar.classList.toggle("is-hidden", hidden);
      stickyBar.setAttribute("aria-hidden", String(hidden));
      if ("inert" in stickyBar) {
        stickyBar.inert = hidden;
      }
      if (stickyLink) {
        if (hidden) {
          stickyLink.setAttribute("tabindex", "-1");
        } else {
          stickyLink.removeAttribute("tabindex");
        }
      }
    };

    const stickyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleTargets.add(entry.target);
          } else {
            visibleTargets.delete(entry.target);
          }
        });
        setStickyHidden(visibleTargets.size > 0);
      },
      { threshold: 0.1 }
    );

    if (assessmentSection) stickyObserver.observe(assessmentSection);
    if (siteFooter) stickyObserver.observe(siteFooter);
  }
})();
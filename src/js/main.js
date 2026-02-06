// ============================================
// AGROBUILDGROUP - Main JavaScript
// ============================================
import "@styles/main.scss";
import AOS from "aos";
import "aos/dist/aos.css";
import gsap from "gsap";

// ============================================
// Initialize AOS (Animate on Scroll)
// ============================================
AOS.init({
  duration: 800,
  easing: "ease-out-cubic",
  once: true,
  offset: 50,
});

// ============================================
// Countdown Timer (Hero Promo + Legacy)
// ============================================
function initCountdownTimer() {
  // New Hero Promo Timer
  const daysEl = document.getElementById("timerDays");
  const hoursEl = document.getElementById("timerHours");
  const minutesEl = document.getElementById("timerMinutes");
  const secondsEl = document.getElementById("timerSeconds");

  if (daysEl && hoursEl && minutesEl && secondsEl) {
    // Get or set promo end time (2 days + 14 hours from first visit)
    const PROMO_STORAGE_KEY = "agro_promo_end_time";
    let endTime = localStorage.getItem(PROMO_STORAGE_KEY);

    if (!endTime) {
      // Set promo to end in 2 days, 14 hours, 33 minutes, 9 seconds
      const now = new Date();
      endTime = new Date(
        now.getTime() + (2 * 24 + 14) * 3600 * 1000 + 33 * 60 * 1000 + 9 * 1000,
      ).getTime();
      localStorage.setItem(PROMO_STORAGE_KEY, endTime.toString());
    } else {
      endTime = parseInt(endTime, 10);
    }

    function updatePromoTimer() {
      const now = new Date().getTime();
      const distance = endTime - now;

      if (distance <= 0) {
        // Reset timer when it ends
        const newEnd = new Date(
          now + (2 * 24 + 14) * 3600 * 1000 + 33 * 60 * 1000 + 9 * 1000,
        ).getTime();
        localStorage.setItem(PROMO_STORAGE_KEY, newEnd.toString());
        endTime = newEnd;
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
      );
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      daysEl.textContent = days.toString().padStart(2, "0");
      hoursEl.textContent = hours.toString().padStart(2, "0");
      minutesEl.textContent = minutes.toString().padStart(2, "0");
      secondsEl.textContent = seconds.toString().padStart(2, "0");
    }

    updatePromoTimer();
    setInterval(updatePromoTimer, 1000);
  }

  // Legacy timer support (promo bar etc.)
  const legacyHoursEl = document.getElementById("timer-hours");
  const legacyMinutesEl = document.getElementById("timer-minutes");
  const legacySecondsEl = document.getElementById("timer-seconds");

  if (legacyHoursEl && legacyMinutesEl && legacySecondsEl) {
    let totalSeconds = 3 * 3600 + 59 * 60 + 23;

    function updateLegacyTimer() {
      if (totalSeconds <= 0) {
        totalSeconds = 3 * 3600 + 59 * 60 + 23;
      }

      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      legacyHoursEl.textContent = hours.toString().padStart(2, "0");
      legacyMinutesEl.textContent = minutes.toString().padStart(2, "0");
      legacySecondsEl.textContent = seconds.toString().padStart(2, "0");

      totalSeconds--;
    }

    updateLegacyTimer();
    setInterval(updateLegacyTimer, 1000);
  }
}

// ============================================
// Header Scroll Effect
// ============================================
function initHeaderScroll() {
  const header = document.getElementById("header");
  if (!header) return;

  let lastScrollY = 0;
  const scrollThreshold = 100;

  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY > scrollThreshold) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }

    lastScrollY = currentScrollY;
  });
}

// ============================================
// Mobile Menu Toggle
// ============================================
function initMobileMenu() {
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("nav-menu");

  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const isActive = toggle.classList.toggle("header__toggle--active");
    menu.classList.toggle("header__menu--open");
    toggle.setAttribute("aria-expanded", isActive);
  });

  // Close menu on link click
  const menuLinks = menu.querySelectorAll(".header__link");
  menuLinks.forEach((link) => {
    link.addEventListener("click", () => {
      toggle.classList.remove("header__toggle--active");
      menu.classList.remove("header__menu--open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

// ============================================
// Smooth Scroll for Anchor Links
// ============================================
function initSmoothScroll() {
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (href === "#") return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const headerHeight = document.querySelector(".header")?.offsetHeight || 0;
      const targetPosition = target.offsetTop - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    });
  });
}

// ============================================
// Form Handling
// ============================================
function initForms() {
  // Hero Callback Form (new promo form)
  const heroCallbackForm = document.getElementById("heroCallbackForm");
  if (heroCallbackForm) {
    heroCallbackForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const phone = document.getElementById("heroPhone")?.value;
      const name = document.getElementById("heroName")?.value;

      const submitBtn = heroCallbackForm.querySelector('button[type="submit"]');
      const originalHTML = submitBtn.innerHTML;

      // Loading state
      submitBtn.innerHTML =
        '<i class="fa-solid fa-spinner fa-spin"></i> Надсилання...';
      submitBtn.disabled = true;

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      console.log("Hero Callback Form submitted:", { phone, name });

      // Success state
      submitBtn.innerHTML = '<i class="fa-solid fa-check"></i> Дякуємо!';
      submitBtn.style.background = "var(--color-secondary)";

      // Reset after delay
      setTimeout(() => {
        submitBtn.innerHTML = originalHTML;
        submitBtn.style.background = "";
        submitBtn.disabled = false;
        heroCallbackForm.reset();
      }, 3000);
    });
  }

  // Legacy Hero Form
  const heroForm = document.getElementById("hero-form");
  if (heroForm) {
    heroForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const phone = document.getElementById("hero-phone")?.value;
      const city = document.getElementById("hero-city")?.value;

      console.log("Hero Form submitted:", { phone, city });
      alert("Дякуємо! Ми зв'яжемося з вами протягом 10-15 хвилин.");
      heroForm.reset();
    });
  }

  // Contact Form
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const phone = document.getElementById("contact-phone")?.value;
      const city = document.getElementById("contact-city")?.value;
      const message = document.getElementById("contact-message")?.value;

      // Show loading state
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = "Надсилання...";
      submitBtn.disabled = true;

      // Simulate API call
      try {
        await new Promise((resolve) => setTimeout(resolve, 1500));

        console.log("Contact Form submitted:", { phone, city, message });

        if (formStatus) {
          formStatus.textContent =
            "Дякуємо! Ваша заявка надіслана. Ми зв'яжемося з вами найближчим часом.";
          formStatus.className = "contact__form-status success";
        }

        contactForm.reset();
      } catch (error) {
        if (formStatus) {
          formStatus.textContent =
            "Виникла помилка. Будь ласка, спробуйте ще раз.";
          formStatus.className = "contact__form-status error";
        }
      } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }
    });
  }
}

// ============================================
// GSAP Animations
// ============================================
function initGSAPAnimations() {
  // Hero title animation
  const heroTitle = document.querySelector(".hero__title");
  if (heroTitle) {
    gsap.from(heroTitle, {
      opacity: 0,
      y: 50,
      duration: 1,
      delay: 0.3,
      ease: "power3.out",
    });
  }

  // Hero form animation
  const heroForm = document.querySelector(".hero__form-wrapper");
  if (heroForm) {
    // Ensure form is visible before animation
    gsap.set(heroForm, { opacity: 1, x: 0 });

    // Animate from hidden state only if GSAP is ready
    const formTimeline = gsap.timeline({ delay: 0.5 });
    formTimeline.fromTo(
      heroForm,
      {
        opacity: 0,
        x: 50,
      },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: "power3.out",
      },
    );
  }

  // Benefits animation
  const benefits = document.querySelectorAll(".hero__benefit");
  if (benefits.length) {
    gsap.from(benefits, {
      opacity: 0,
      y: 30,
      duration: 0.6,
      stagger: 0.1,
      delay: 0.8,
      ease: "power3.out",
    });
  }
}

// ============================================
// Active Navigation Link
// ============================================
function initActiveNavigation() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".header__link");

  if (!sections.length || !navLinks.length) return;

  window.addEventListener("scroll", () => {
    let current = "";
    const scrollPosition = window.scrollY + 200;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (
        scrollPosition >= sectionTop &&
        scrollPosition < sectionTop + sectionHeight
      ) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  });
}

// ============================================
// Phone Input Formatting
// ============================================
function initPhoneInputs() {
  // Hero phone input with +380 mask
  const heroPhoneInput = document.getElementById("heroPhone");

  if (heroPhoneInput) {
    heroPhoneInput.addEventListener("input", (e) => {
      let value = e.target.value;

      // Remove all non-digit characters except +
      let digits = value.replace(/\D/g, "");

      // If user starts typing, ensure it starts with 380
      if (digits.length > 0 && !digits.startsWith("380")) {
        // If starts with 80, prepend 3
        if (digits.startsWith("80")) {
          digits = "3" + digits;
        }
        // If starts with 0, replace with 380
        else if (digits.startsWith("0")) {
          digits = "380" + digits.slice(1);
        }
        // Otherwise prepend 380
        else if (!digits.startsWith("3")) {
          digits = "380" + digits;
        }
      }

      // Limit to 12 digits (380 + 9 digits)
      if (digits.length > 12) {
        digits = digits.slice(0, 12);
      }

      // Format: +380 (XX) XXX-XX-XX
      let formatted = "";

      if (digits.length > 0) {
        formatted = "+380";

        if (digits.length > 3) {
          formatted += " (" + digits.slice(3, 5);

          if (digits.length > 5) {
            formatted += ") " + digits.slice(5, 8);

            if (digits.length > 8) {
              formatted += "-" + digits.slice(8, 10);

              if (digits.length > 10) {
                formatted += "-" + digits.slice(10, 12);
              }
            }
          }
        }
      }

      e.target.value = formatted;
    });

    // Set initial value
    heroPhoneInput.addEventListener("focus", (e) => {
      if (!e.target.value) {
        e.target.value = "+380 (";
      }
    });

    // Prevent deletion of +380 prefix
    heroPhoneInput.addEventListener("keydown", (e) => {
      const cursorPosition = e.target.selectionStart;
      const value = e.target.value;

      // Prevent backspace/delete if trying to remove +380
      if (
        (e.key === "Backspace" || e.key === "Delete") &&
        cursorPosition <= 5
      ) {
        e.preventDefault();
      }
    });
  }

  // Legacy phone inputs (other forms)
  const otherPhoneInputs = document.querySelectorAll(
    'input[type="tel"]:not(#heroPhone)',
  );

  otherPhoneInputs.forEach((input) => {
    input.addEventListener("input", (e) => {
      let value = e.target.value.replace(/\D/g, "");

      // Limit to 9 digits (without country code)
      if (value.length > 9) {
        value = value.slice(0, 9);
      }

      // Format: XX XXX XX XX
      if (value.length >= 2) {
        value = value.slice(0, 2) + " " + value.slice(2);
      }
      if (value.length >= 7) {
        value = value.slice(0, 6) + " " + value.slice(6);
      }
      if (value.length >= 10) {
        value = value.slice(0, 9) + " " + value.slice(9);
      }

      e.target.value = value;
    });
  });
}

// ============================================
// Initialize All
// ============================================
document.addEventListener("DOMContentLoaded", () => {
  initCountdownTimer();
  initHeaderScroll();
  initMobileMenu();
  initSmoothScroll();
  initForms();
  initGSAPAnimations();
  initActiveNavigation();
  initPhoneInputs();
});

// ============================================
// Page Load Animation
// ============================================
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
  AOS.refresh();
});

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const targetId = link.getAttribute("href");
    if (!targetId || targetId === "#") return;
    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

// Sticky header shadow
const header = document.querySelector(".site-header");
window.addEventListener("scroll", () => {
  if (window.scrollY > 8) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// Mobile nav toggle
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  navLinks.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      navLinks.classList.remove("open");
    }
  });
}

// Contact form validation
const form = document.getElementById("contact-form");
const statusEl = document.querySelector(".form-status");

function setError(fieldName, message) {
  const el = document.querySelector(`[data-error-for="${fieldName}"]`);
  if (el) {
    el.textContent = message || "";
  }
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;
    const formData = new FormData(form);
    const name = formData.get("name")?.toString().trim() || "";
    const email = formData.get("email")?.toString().trim() || "";
    const message = formData.get("message")?.toString().trim() || "";

    setError("name");
    setError("email");
    setError("message");
    if (statusEl) statusEl.textContent = "";

    if (!name) {
      setError("name", "Please enter your name.");
      valid = false;
    }
    if (!email) {
      setError("email", "Please enter your email.");
      valid = false;
    } else if (!validateEmail(email)) {
      setError("email", "Please enter a valid email address.");
      valid = false;
    }
    if (!message) {
      setError("message", "Please add a short description of your project.");
      valid = false;
    }

    if (!valid) return;

    if (statusEl) {
      statusEl.textContent =
        "Thank you for reaching out. This demo form does not send emails yet, but your message has passed validation.";
    }
    form.reset();
  });
}

// Year in footer
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Simple fade-in on scroll
const fadeEls = document.querySelectorAll(
  ".section, .card, .quote-card, .hero-card"
);
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

fadeEls.forEach((el) => {
  el.classList.add("fade-in");
  observer.observe(el);
});
/* ---------- DOM Elements ---------- */
const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const skillBars = document.querySelectorAll(".skill-progress");
const contactForm = document.getElementById("contact-form");
const preview = document.getElementById("profilePreview");
const uploader = document.getElementById("hiddenUploader");
const defaultSrc = "assets/profile-icon.svg";
const STORAGE_KEY = "savedProfileImage";

/* ---------- Contact form elements used directly ---------- */
const form = document.getElementById("contact-form");
const submitBtn = document.getElementById("submitBtn");
const toast = document.getElementById("toast");
const fields = form ? [...form.querySelectorAll("input, textarea")] : [];
let toastTimer = null;
let inSubmit = false;

/* ---------- Entry setup ---------- */
document.addEventListener("DOMContentLoaded", function () {
  initializeAnimations();
  initializeScrollEffects();
  initializeSmoothScrolling();
  initializeTypingAnimation();
  initializeThemeSwitch();
  initializeProjectFiltering();
  initializeScrollToTop();
  initializeLazyLoading();
  initializeCustomCursor();

  // initial contact form wiring
  setupContactForm();
});

/* ---------- Restore profile image if saved ---------- */
const saved = localStorage.getItem(STORAGE_KEY);
if (saved) {
  preview.src = saved;
}

/* ---------- Profile image upload / removal ---------- */
preview.addEventListener("click", () => {
  uploader.click();
});

uploader.addEventListener("change", (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    alert("Please select an image file.");
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    const dataUrl = reader.result;
    preview.src = dataUrl;
    try {
      localStorage.setItem(STORAGE_KEY, dataUrl);
    } catch (err) {
      console.warn("Could not save image to localStorage (size limit?):", err);
    }
  };
  reader.readAsDataURL(file);
});

preview.addEventListener("contextmenu", (e) => {
  e.preventDefault();
  preview.src = defaultSrc;
  uploader.value = "";
  localStorage.removeItem(STORAGE_KEY);
});

preview.addEventListener("click", (e) => {
  if (e.shiftKey) {
    preview.src = defaultSrc;
    uploader.value = "";
    localStorage.removeItem(STORAGE_KEY);
  }
});

/* ---------- Hamburger / nav ---------- */
hamburger.addEventListener("click", function () {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
});

navLinks.forEach((link) => {
  link.addEventListener("click", function () {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  });
});

window.addEventListener("scroll", function () {
  if (window.scrollY > 100) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

/* ---------- Animations and scroll effects ---------- */
function initializeAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("fade-in");
        if (entry.target.closest(".skills")) {
          animateSkillBars();
        }
      }
    });
  }, observerOptions);

  const sections = document.querySelectorAll("section");
  sections.forEach((section) => observer.observe(section));

  const animatedElements = document.querySelectorAll(
    ".project-card, .skill-category, .stat, .timeline-item"
  );
  animatedElements.forEach((el) => observer.observe(el));
}

function initializeScrollEffects() {
  window.addEventListener("scroll", function () {
    let current = "";
    const sections = document.querySelectorAll("section");
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      if (scrollY >= sectionTop - 200) {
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

  window.addEventListener("scroll", function () {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector(".hero-image");
    if (heroImage) {
      heroImage.style.transform = `translateY(${scrolled * 0.2}px)`;
    }
  });
}

function animateSkillBars() {
  skillBars.forEach((bar) => {
    const width = bar.getAttribute("data-width");
    setTimeout(() => {
      bar.style.width = width;
    }, 500);
  });
}

/* ---------- Contact form setup (unified, no conflicting handlers) ---------- */
function setupContactForm() {
  if (!form) return;

  // Input state watcher
  const updateState = () => {
    const allNonEmpty = fields.every((f) => f.value.trim() !== "");
    const emailValid =
      form.querySelector('input[type="email"]')?.checkValidity() ?? false;
    submitBtn.disabled = !(allNonEmpty && emailValid);
  };

  const showToast = (msg, isError = false) => {
    if (toastTimer) clearTimeout(toastTimer);
    toast.textContent = msg;
    toast.className = `toast ${isError ? "error" : ""} show`;
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
      toast.classList.remove("error");
      toastTimer = null;
    }, 2500);
  };

  // Wire inputs
  fields.forEach((f) => {
    f.addEventListener("input", updateState);
    f.addEventListener("blur", updateState);
  });

  // Autofill
  window.addEventListener("load", () => setTimeout(updateState, 100));

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (inSubmit) return;
    inSubmit = true;

    const allNonEmpty = fields.every((f) => f.value.trim() !== "");
    const valid = allNonEmpty && form.checkValidity();

    if (!valid) {
      showToast("Please fill in all required fields correctly.", true);
      inSubmit = false;
      return;
    }

    // success
    submitBtn.disabled = true;
    showToast("Message sent!", false);
    form.reset();
    setTimeout(() => {
      updateState();
      inSubmit = false;
    }, 50);
  });
}

/* ---------- Smooth scrolling ---------- */
function initializeSmoothScrolling() {
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href").substring(1);
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        const offsetTop = targetSection.offsetTop - 70;
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });
      }
    });
  });

  const heroButtons = document.querySelectorAll(".hero-buttons a");
  heroButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href.startsWith("#")) {
        e.preventDefault();
        const targetId = href.substring(1);
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
          const offsetTop = targetSection.offsetTop - 70;
          window.scrollTo({
            top: offsetTop,
            behavior: "smooth",
          });
        }
      }
    });
  });
}

/* ---------- Typing animation ---------- */
function initializeTypingAnimation() {
  const titleElement = document.querySelector(".name");
  if (titleElement) {
    const text = titleElement.textContent;
    titleElement.textContent = "";
    let index = 0;
    const typeChar = () => {
      if (index < text.length) {
        titleElement.textContent += text.charAt(index);
        index++;
        setTimeout(typeChar, 100);
      }
    };
    setTimeout(typeChar, 500);
  }
}

/* ---------- Theme switch ---------- */
function initializeThemeSwitch() {
  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      document.body.classList.toggle("dark-theme");
      localStorage.setItem(
        "theme",
        document.body.classList.contains("dark-theme") ? "dark" : "light"
      );
    });
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      document.body.classList.add("dark-theme");
    }
  }
}

/* ---------- Project filtering ---------- */
function initializeProjectFiltering() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const filter = this.getAttribute("data-filter");
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      this.classList.add("active");

      projectCards.forEach((card) => {
        if (filter === "all" || card.getAttribute("data-category") === filter) {
          card.style.display = "block";
          card.classList.add("fade-in");
        } else {
          card.style.display = "none";
          card.classList.remove("fade-in");
        }
      });
    });
  });
}

/* ---------- Scroll to top ---------- */
function initializeScrollToTop() {
  const scrollToTopBtn = document.getElementById("scroll-to-top");
  if (scrollToTopBtn) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 300) {
        scrollToTopBtn.style.display = "flex";
      } else {
        scrollToTopBtn.style.display = "none";
      }
    });

    scrollToTopBtn.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }
}

/* ---------- Lazy loading ---------- */
function initializeLazyLoading() {
  const images = document.querySelectorAll("img[data-src]");
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.classList.remove("lazy");
        observer.unobserve(img);
      }
    });
  });
  images.forEach((img) => imageObserver.observe(img));
}

/* ---------- Custom cursor ---------- */
function initializeCustomCursor() {
  const cursor = document.querySelector(".cursor");
  if (cursor) {
    document.addEventListener("mousemove", (e) => {
      cursor.style.left = e.clientX + "px";
      cursor.style.top = e.clientY + "px";
    });
    document.addEventListener("mousedown", () => {
      cursor.classList.add("active");
    });
    document.addEventListener("mouseup", () => {
      cursor.classList.remove("active");
    });
  }
}

/* ---------- Responsive / other handlers ---------- */
window.addEventListener("resize", function () {
  if (window.innerWidth > 768) {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  }
});

window.addEventListener("hashchange", function (e) {
  e.preventDefault();
});

/* ---------- Notification styles injection (if still needed elsewhere) ---------- */
const notificationStyles = `
    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    .notification-content { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
    .notification-close { background: none; border: none; color: white; font-size: 1.5rem; cursor: pointer; padding: 0; line-height: 1; }
    .notification-close:hover { opacity: 0.7; }
`;
const styleSheet = document.createElement("style");
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);

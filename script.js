
/* =====================================
   EYORA CAPTURES — FINAL JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", () => {

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];

  // 1. MOBILE NAVIGATION
  const menuToggle = $("#menuToggle");
  const navigation = $("#navigation");

  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
      const open = navigation.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", open);
      menuToggle.setAttribute(
        "aria-label",
        open ? "Close navigation" : "Open navigation"
      );
    });

    $$(".nav-link", navigation).forEach(link => {
      link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
      });
    });
  }

  // 2. HERO SLIDER
  const slides = [
    {
      eyebrow: "PHOTOGRAPHY & FILMS",
      one: "Feel the",
      two: "Moment",
      accent: "Forever",
      description: "Capturing real emotions, timeless moments, and stories that stay with you forever."
    },
    {
      eyebrow: "WEDDING PHOTOGRAPHY",
      one: "Your Love",
      two: "Our Art",
      accent: "Forever",
      description: "Real emotions, beautifully captured. Wedding stories preserved for a lifetime."
    },
    {
      eyebrow: "CINEMATIC WEDDING FILMS",
      one: "Every",
      two: "Little",
      accent: "Moment",
      description: "Every glance, every promise, every detail — told through cinematic frames."
    },
    {
      eyebrow: "PRE-WEDDING STORIES",
      one: "Two Hearts",
      two: "One Story",
      accent: "Always",
      description: "Celebrate your journey with photographs that feel like you."
    }
  ];

  let currentSlide = 0;
  const dots = $$(".hero-dot");

  function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    const slide = slides[currentSlide];

    const update = (id, value) => {
      const element = document.getElementById(id);
      if (element) element.textContent = value;
    };

    update("heroEyebrow", slide.eyebrow);
    update("titleLineOne", slide.one);
    update("titleLineTwo", slide.two);
    update("titleAccent", slide.accent);
    update("heroDescription", slide.description);

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentSlide);
    });
  }

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => showSlide(index));
  });

  let sliderTimer;

  function startSlider() {
    clearInterval(sliderTimer);
    sliderTimer = setInterval(() => {
      showSlide(currentSlide + 1);
    }, 6500);
  }

  if (dots.length) startSlider();

  // 3. SHOWREEL MODAL
  const showreelButton = $("#showreelButton");
  const modal = $("#videoModal");
  const modalClose = $("#modalClose");
  const videoContainer = $("#videoContainer");

  function openModal() {
    if (!modal || !videoContainer) return;

    videoContainer.innerHTML = `
      <iframe
        src="https://www.youtube-nocookie.com/embed/rrEhvZd8M3E?autoplay=1&rel=0"
        title="EYORA CAPTURES Showreel"
        allow="autoplay; encrypted-media; picture-in-picture"
        allowfullscreen>
      </iframe>
    `;

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!modal) return;

    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");

    if (videoContainer) videoContainer.innerHTML = "";

    document.body.style.overflow = "";
  }

  if (showreelButton) {
    showreelButton.addEventListener("click", openModal);
  }

  if (modalClose) {
    modalClose.addEventListener("click", closeModal);
  }

  if (modal) {
    modal.addEventListener("click", event => {
      if (event.target === modal) closeModal();
    });
  }

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeModal();
  });

  // 4. WHATSAPP ENQUIRY FORM
  const form = $("#contactForm");

  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();

      // Replace with your actual WhatsApp number.
      // Include country code, without + or spaces.
      const whatsappNumber = "91XXXXXXXXXX";

      if (whatsappNumber.includes("X")) {
        alert("Please add your WhatsApp number in script.js.");
        return;
      }

      const name = $("#name")?.value.trim() || "";
      const phone = $("#phone")?.value.trim() || "";
      const eventType = $("#eventType")?.value || "";
      const message = $("#message")?.value.trim() || "";

      const enquiry = `
Hello EYORA CAPTURES!

Name: ${name}
Phone: ${phone}
Event: ${eventType}
Details: ${message}

I would like to enquire about your photography services.
      `;

      const url =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(enquiry)}`;

      window.open(url, "_blank", "noopener");
    });
  }

  // 5. SCROLL REVEAL ANIMATIONS
  const revealItems = $$(
    ".section-heading, .about-grid, .portfolio-item, .service-card, .story-card, .contact-grid"
  );

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.12
    });

    revealItems.forEach(item => {
      item.classList.add("reveal");
      revealObserver.observe(item);
    });
  }

  // 6. ACTIVE NAVIGATION
  const navLinks = $$(".nav-link");
  const sections = $$("main section[id]");

  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        navLinks.forEach(link => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`
          );
        });
      });
    }, {
      rootMargin: "-35% 0px -55% 0px"
    });

    sections.forEach(section => navObserver.observe(section));
  }

  // 7. AUTOMATIC COPYRIGHT YEAR
  const year = $("#year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

});

/* EYORA CAPTURES — website interactions */
(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  const menuToggle = $("#menuToggle");
  const navigation = $("#navigation");

  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
    $$(".nav-link", navigation).forEach(link => link.addEventListener("click", () => {
      navigation.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }));
  }

  const slides = [
    { eyebrow: "WEDDING PHOTOGRAPHY", one: "Your Love", two: "Our Art", accent: "Forever", description: "Real emotions, beautifully captured. Wedding stories preserved for a lifetime." },
    { eyebrow: "CINEMATIC WEDDING FILMS", one: "Feel the", two: "Moment", accent: "Forever", description: "Every glance, every promise, every little detail — told through cinematic frames." },
    { eyebrow: "PRE-WEDDING STORIES", one: "Two Hearts", two: "One Story", accent: "Always", description: "Celebrate your journey with photographs that feel like you." },
    { eyebrow: "EYORA CAPTURES", one: "Memories", two: "Made", accent: "Timeless", description: "Your once-in-a-lifetime moments deserve to be remembered beautifully." }
  ];
  let currentSlide = 0;
  const dots = $$(".hero-dot");
  function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    const slide = slides[currentSlide];
    const set = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
    set("heroEyebrow", slide.eyebrow);
    set("titleLineOne", slide.one);
    set("titleLineTwo", slide.two);
    set("titleAccent", slide.accent);
    set("heroDescription", slide.description);
    dots.forEach((dot, i) => dot.classList.toggle("active", i === currentSlide));
  }
  dots.forEach((dot, i) => dot.addEventListener("click", () => showSlide(i)));
  if (dots.length) window.setInterval(() => showSlide(currentSlide + 1), 6500);

  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  const showreelButton = $("#showreelButton");
  const modal = $("#videoModal");
  const modalClose = $("#modalClose");
  const videoContainer = $("#videoContainer");
  const showreelUrl = "https://youtu.be/rrEhvZd8M3E";
  function closeModal() {
    if (!modal) return;
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    if (videoContainer) videoContainer.innerHTML = "";
  }
  if (showreelButton && modal && videoContainer) {
    showreelButton.addEventListener("click", () => {
      videoContainer.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/rrEhvZd8M3E?autoplay=1&rel=0" title="EYORA CAPTURES showreel" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
      modal.classList.add("active");
      modal.setAttribute("aria-hidden", "false");
    });
  }
  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modal) modal.addEventListener("click", event => { if (event.target === modal) closeModal(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });

  const form = $("#contactForm");
  if (form) form.addEventListener("submit", event => {
    event.preventDefault();
    // Replace this number with the business WhatsApp number before publishing.
    const whatsappNumber = "91XXXXXXXXXX";
    if (whatsappNumber.includes("X")) {
      alert("Please add your WhatsApp number in script.js before publishing.");
      return;
    }
    const name = $("#name")?.value.trim() || "";
    const phone = $("#phone")?.value.trim() || "";
    const type = $("#eventType")?.value || "";
    const message = $("#message")?.value.trim() || "";
    const text = `Hello EYORA CAPTURES!%0AName: ${encodeURIComponent(name)}%0APhone: ${encodeURIComponent(phone)}%0AService: ${encodeURIComponent(type)}%0ADetails: ${encodeURIComponent(message)}`;
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, "_blank", "noopener");
  });

  const revealItems = $$(".section-heading, .about-grid, .portfolio-item, .service-card, .contact-grid");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => { item.classList.add("reveal"); observer.observe(item); });
  }

  const navLinks = $$(".nav-link");
  const sections = $$("main section[id]");
  if ("IntersectionObserver" in window && navLinks.length && sections.length) {
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(section => navObserver.observe(section));
  }
})();

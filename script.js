document.addEventListener("DOMContentLoaded", function () {
  document.body.classList.add("js-ready");

  const toggleButtons = document.querySelectorAll(".toggle-btn");

  toggleButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const card = this.closest(".dish-card");
      const details = card.querySelector(".dish-more");

      details.classList.toggle("hidden");
      this.textContent = details.classList.contains("hidden")
        ? "Show More"
        : "Show Less";
    });
  });

  const revealTargets = document.querySelectorAll(
    ".hero-section, .section-nav, .dish-card, .about-box, .content-card, .form-section, .contact-details, .site-footer"
  );

  revealTargets.forEach((element, index) => {
    element.classList.add("reveal-on-scroll");
    element.style.setProperty("--reveal-delay", `${Math.min(index * 70, 420)}ms`);
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealTargets.forEach((element) => observer.observe(element));
  } else {
    revealTargets.forEach((element) => element.classList.add("is-visible"));
  }

  const sectionLinks = document.querySelectorAll('.section-nav a[href^="#"]');
  const linkedSections = Array.from(sectionLinks)
    .map((link) => {
      const section = document.querySelector(link.getAttribute("href"));
      return section ? { link, section } : null;
    })
    .filter(Boolean);

  let ticking = false;

  function updateSectionSpy() {
    const isScrolled = window.scrollY > 24;
    document.body.classList.toggle("scrolled", isScrolled);

    if (linkedSections.length) {
      let activeItem = linkedSections[0];
      const scanLine = window.innerHeight * 0.34;

      linkedSections.forEach((item) => {
        const rect = item.section.getBoundingClientRect();
        if (rect.top <= scanLine) {
          activeItem = item;
        }
      });

      linkedSections.forEach(({ link }) =>
        link.classList.toggle("active-section", link === activeItem.link)
      );
    }

    const hero = document.querySelector(".hero-section");
    if (hero) {
      const rect = hero.getBoundingClientRect();
      const offset = Math.max(Math.min(-rect.top * 0.16, 32), -8);
      hero.style.setProperty("--hero-parallax", `${offset}px`);
    }

    ticking = false;
  }

  function requestScrollUpdates() {
    if (!ticking) {
      window.requestAnimationFrame(updateSectionSpy);
      ticking = true;
    }
  }

  window.addEventListener("scroll", requestScrollUpdates, { passive: true });
  window.addEventListener("resize", requestScrollUpdates);
  requestScrollUpdates();

  const supportsCustomCursor =
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (supportsCustomCursor) {
    document.body.classList.add("custom-cursor-enabled");

    const cursorDot = document.createElement("div");
    cursorDot.className = "cursor-dot";

    const cursorRing = document.createElement("div");
    cursorRing.className = "cursor-ring";

    document.body.append(cursorRing, cursorDot);

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;

    const interactiveSelector = "a, button, input, textarea, select, label, .dish-card, .about-box, .content-card, .form-section, .contact-details, .toggle-btn, .submit-btn";

    function animateCursor() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
      cursorRing.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;

      window.requestAnimationFrame(animateCursor);
    }

    window.requestAnimationFrame(animateCursor);

    window.addEventListener("pointermove", function (event) {
      mouseX = event.clientX;
      mouseY = event.clientY;
      document.body.classList.add("cursor-visible");
      document.body.style.setProperty("--mouse-x", `${event.clientX}px`);
      document.body.style.setProperty("--mouse-y", `${event.clientY}px`);

      const hoveredInteractive = event.target.closest(interactiveSelector);
      document.body.classList.toggle("cursor-hovering", Boolean(hoveredInteractive));
    });

    window.addEventListener("pointerleave", function () {
      document.body.classList.remove("cursor-visible", "cursor-hovering");
      document.body.style.setProperty("--mouse-x", `50%`);
      document.body.style.setProperty("--mouse-y", `25%`);
    });
  } else {
    window.addEventListener("pointermove", function (event) {
      document.body.style.setProperty("--mouse-x", `${event.clientX}px`);
      document.body.style.setProperty("--mouse-y", `${event.clientY}px`);
    });

    window.addEventListener("pointerleave", function () {
      document.body.style.setProperty("--mouse-x", `50%`);
      document.body.style.setProperty("--mouse-y", `25%`);
    });
  }
});

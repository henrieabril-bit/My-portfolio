/* MOBILE NAV */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    hamburger.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });
}

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const loader = document.querySelector(".loader");

function showStatsFinal() {
  document.querySelectorAll(".stat h3").forEach((el) => {
    el.textContent = el.dataset.count;
  });
}

/* If GSAP failed to load, keep the page usable */
if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
  if (loader) loader.remove();
  showStatsFinal();
} else {
  gsap.registerPlugin(ScrollTrigger);

  /* LOADER */
  if (loader) {
    if (prefersReducedMotion) {
      loader.remove();
    } else {
      window.addEventListener("load", () => {
        gsap.to(loader, {
          opacity: 0,
          duration: 1,
          onComplete: () => loader.remove()
        });
      });

      /* Safety net if assets hang */
      setTimeout(() => {
        if (loader.isConnected) loader.remove();
      }, 6000);
    }
  }

  if (prefersReducedMotion) {
    showStatsFinal();
  } else {
    /* HERO TIMELINE */
    const heroTl = gsap.timeline();

    heroTl.from(".hero-card img", {
      scale: 0.6,
      opacity: 0,
      duration: 1
    })
    .from(".hero-title", {
      y: 50,
      opacity: 0,
      duration: 0.8
    })
    .from(".hero-subtitle, .text-muted", {
      opacity: 0,
      y: 20,
      stagger: 0.2
    });

    /* SCROLL REVEAL */
    gsap.utils.toArray(".reveal").forEach((el) => {
      gsap.from(el, {
        scrollTrigger: {
          trigger: el,
          start: "top 80%"
        },
        y: 60,
        opacity: 0,
        duration: 1
      });
    });

    /* STATS COUNTER */
    document.querySelectorAll(".stat h3").forEach((el) => {
      const end = parseInt(el.dataset.count, 10);

      gsap.to(el, {
        innerText: end,
        duration: 2,
        snap: { innerText: 1 },
        scrollTrigger: {
          trigger: el,
          start: "top 85%"
        }
      });
    });

    /* CURSOR GLOW */
    const cursor = document.querySelector(".cursor-glow");

    if (cursor) {
      document.addEventListener("mousemove", (e) => {
        gsap.to(cursor, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.15
        });
      });
    }
  }

  /* TYPING EFFECT */
  const typingEl = document.getElementById("typing-text");
  const text = ["IT support systems",
    "software systems",
    "automation tools"];
  let i = 0;

  if (typingEl && !prefersReducedMotion) {
    setInterval(() => {
      i = (i + 1) % text.length;
      typingEl.textContent = text[i];
    }, 3000);
  }
}

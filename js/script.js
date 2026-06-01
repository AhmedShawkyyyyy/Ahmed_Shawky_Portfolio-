// Intersection Observer for Scroll Reveals
// enable native smooth scrolling for in-page anchors
document.documentElement.style.scrollBehavior = "smooth";
const observerOptions = {
  threshold: 0.15,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
    }
  });
}, observerOptions);

document
  .querySelectorAll(".reveal-on-scroll")
  .forEach((el) => observer.observe(el));

// Subtle parallax & interaction enhancements
document.querySelectorAll(".glass-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  });
});

// Slow mesh drift based on scroll
window.addEventListener("scroll", () => {
  const scrollPercent =
    window.scrollY /
    (document.documentElement.scrollHeight - window.innerHeight);
  const move = scrollPercent * 30;
  document.querySelector(".mesh-gradient").style.transform =
    `translateY(${move}px) scale(1.05)`;
});

// Smooth cursor follow for background (very subtle)
window.addEventListener("mousemove", (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  const gradient = document.querySelector(".mesh-gradient");
  if (gradient) gradient.style.left = `${x}px`;
  if (gradient) gradient.style.top = `${y}px`;
});

const menuOpen = document.getElementById("mobile-menu-open");
const menuClose = document.getElementById("mobile-menu-close");
const menuOverlay = document.getElementById("mobile-menu-overlay");

const toggleMenu = () => {
  menuOverlay.classList.toggle("translate-x-full");
  document.body.classList.toggle("overflow-hidden");
};

menuOpen.addEventListener("click", toggleMenu);
menuClose.addEventListener("click", toggleMenu);

// Close menu when clicking a link
menuOverlay.querySelectorAll("nav a").forEach((link) => {
  link.addEventListener("click", toggleMenu);
});

downloadResume = () => {
  const link = document.createElement("a");
  link.href = "assets/Ahmed Shawky' s resume.pdf";
  link.download = "Ahmed_Shawky_Resume.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

viewGithub = () => {
  window.open("https://github.com/AhmedShawkyyyyy", "_blank");
};

// Projects: show only first 3 cards, toggle to reveal the rest with animation
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("projects-grid");
  const toggle = document.getElementById("projects-toggle");
  if (!grid || !toggle) return;

  const cards = Array.from(grid.querySelectorAll(".project-card"));
  const visibleCount = 3;
  const extraCards = cards.slice(visibleCount);

  // hide extras initially
  extraCards.forEach((c) => c.classList.add("hidden"));

  let expanded = false;

  const showExtras = () => {
    extraCards.forEach((c, i) => {
      c.classList.remove("hidden");
      c.classList.add("opacity-0", "translate-y-4");
      // staggered reveal
      setTimeout(() => {
        // force reflow
        void c.offsetWidth;
        c.classList.remove("opacity-0", "translate-y-4");
      }, 60 * i);
    });
    toggle.setAttribute("aria-expanded", "true");
    toggle.innerText = "Show Less";
    // append arrow icon back after changing innerText
    const span = document.createElement("span");
    span.className =
      "material-symbols-outlined transition-transform group-hover:translate-x-1";
    span.textContent = "arrow_forward";
    toggle.appendChild(span);
    expanded = true;
  };

  const hideExtras = () => {
    extraCards.forEach((c, i) => {
      c.classList.add("opacity-0", "translate-y-4");
      setTimeout(
        () => {
          c.classList.add("hidden");
          c.classList.remove("opacity-0", "translate-y-4");
        },
        500 + 60 * i,
      );
    });
    toggle.setAttribute("aria-expanded", "false");
    toggle.innerText = "View All Projects";
    const span = document.createElement("span");
    span.className =
      "material-symbols-outlined transition-transform group-hover:translate-x-1";
    span.textContent = "arrow_forward";
    toggle.appendChild(span);
    expanded = false;
  };

  toggle.addEventListener("click", () => {
    if (expanded) hideExtras();
    else showExtras();
  });
});

// CTA: open Gmail compose (fallback to mailto)
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("initiate-contact");
  if (!btn) return;
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    const to = "shawkyipahmed@gmail.com";
    const subject = encodeURIComponent("");
    const body = encodeURIComponent("");
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}&body=${body}`;
    // Try opening Gmail compose in new tab; fallback to mailto
    const win = window.open(gmailUrl, "_blank");
    if (!win) {
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    }
  });
});

// Preloader: show for 2s then fade out
document.addEventListener("DOMContentLoaded", () => {
  const pre = document.getElementById("preloader");
  if (!pre) return;
  // ensure it's visible initially
  pre.classList.remove("hidden");
  pre.setAttribute("aria-hidden", "false");
  setTimeout(() => {
    pre.classList.add("hidden");
    pre.setAttribute("aria-hidden", "true");
    // remove from DOM after transition
    setTimeout(() => pre.remove(), 600);
  }, 2000);
});

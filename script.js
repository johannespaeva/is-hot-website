const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const mobileNav = document.querySelector("[data-mobile-nav]");
const navLinks = [...document.querySelectorAll(".pill-list a, .mobile-nav a[href^='#']")];
const sections = [...document.querySelectorAll("main section[id]")];

const closeMenu = () => {
  mobileNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
};

menuToggle.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mobileNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

const syncHeader = () => {
  header.classList.toggle("scrolled", window.scrollY > 24);
};

syncHeader();
window.addEventListener("scroll", syncHeader, { passive: true });

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });

document.querySelectorAll(".reveal").forEach((item) => revealObserver.observe(item));

/* Pill-Navigation: gleitender Cursor */
const pillNav = document.querySelector("[data-pill-nav]");
const pillCursor = document.querySelector("[data-pill-cursor]");
const pillItems = pillNav ? [...pillNav.querySelectorAll("li")] : [];
let pillHovered = false;

const moveCursorTo = (li) => {
  if (!li || !pillCursor) return;
  pillItems.forEach((item) => item.classList.toggle("is-current", item === li));
  pillCursor.style.left = `${li.offsetLeft}px`;
  pillCursor.style.top = `${li.offsetTop}px`;
  pillCursor.style.width = `${li.offsetWidth}px`;
  pillCursor.style.height = `${li.offsetHeight}px`;
  pillCursor.style.opacity = "1";
};

const moveCursorToActive = () => {
  const activeLi =
    pillItems.find((li) => li.querySelector("a.active")) || pillItems[0];
  moveCursorTo(activeLi);
};

pillItems.forEach((li) => {
  li.addEventListener("mouseenter", () => {
    pillHovered = true;
    moveCursorTo(li);
  });
});

if (pillNav) {
  pillNav.addEventListener("mouseleave", () => {
    pillHovered = false;
    moveCursorToActive();
  });
}

window.addEventListener("load", moveCursorToActive);
window.addEventListener("resize", moveCursorToActive);

const setActiveLink = (id) => {
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
  });
  if (!pillHovered) moveCursorToActive();
};

const sectionObserver = new IntersectionObserver((entries) => {
  const visible = entries
    .filter((entry) => entry.isIntersecting)
    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

  if (visible) setActiveLink(visible.target.id);
}, {
  rootMargin: "-35% 0px -50% 0px",
  threshold: [0.08, 0.2, 0.45, 0.7]
});

sections.forEach((section) => sectionObserver.observe(section));

/* Flammen-Hintergrund: Wiedergabe absichern (manche Browser ignorieren autoplay) */
const flameVideo = document.querySelector(".bg-flames__video");
if (flameVideo) {
  const ensurePlaying = () => {
    if (flameVideo.paused) flameVideo.play().catch(() => {});
  };
  ensurePlaying();
  flameVideo.addEventListener("canplay", ensurePlaying);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) ensurePlaying();
  });
}

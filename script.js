/* =====================================================
   SITE SETTINGS: edit these links, then push.
   Buttons show "coming soon" until their link is filled in.
   ===================================================== */
const SITE_LINKS = {
  submit: "",   // paper / statement-of-interest portal (e.g. OpenReview or EasyChair URL)
  worker: "",   // worker interest form (e.g. Google Form, Microsoft Form, or Qualtrics URL)
  email:  "mailto:kotturi@umbc.edu,Lindsay.Sanneman@asu.edu?subject=HRI%202027%20Workshop%20-%20Robotic%20Data%20Work"
};

// Wire up buttons that carry data-link="submit|worker|email"
document.querySelectorAll("[data-link]").forEach((el) => {
  const url = SITE_LINKS[el.dataset.link];
  if (url) {
    el.href = url;
    if (url.startsWith("http")) { el.target = "_blank"; el.rel = "noopener"; }
  } else {
    el.href = "#";
    el.title = "Link coming soon";
    el.addEventListener("click", (e) => e.preventDefault());
    el.classList.add("coming-soon");
  }
});

// Organizer photos: if an image is missing, show the colored initials instead
document.querySelectorAll(".avatar img").forEach((img) => {
  const drop = () => img.remove();
  if (img.complete && img.naturalWidth === 0) drop();
  else img.addEventListener("error", drop);
});

// Nav: switch to light glass once past the dark hero
const nav = document.getElementById("nav");
const hero = document.querySelector(".hero");
const darkSections = [...document.querySelectorAll(".hero, .section-dark")];
function updateNav() {
  const y = 26;
  const overDark = darkSections.some((s) => {
    const r = s.getBoundingClientRect();
    return r.top <= y && r.bottom >= y;
  });
  nav.classList.toggle("light", !overDark);
}
window.addEventListener("scroll", updateNav, { passive: true });
updateNav();

// Mobile menu
const toggle = document.getElementById("navToggle");
const links = document.getElementById("navLinks");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
links.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => links.classList.remove("open")));

// Scroll reveal
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

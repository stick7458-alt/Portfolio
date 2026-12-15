"use strict";

/* 1. Placeholders for missing images / videos */
function placeholder(label) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="250"><rect width="100%" height="100%" fill="#d6e8fa"/><text x="50%" y="50%" fill="#14213d" font-family="Arial" font-size="20" text-anchor="middle" dominant-baseline="middle">${label}</text></svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
function useFallback(img) {
  if (img.dataset.fallback) return;
  img.dataset.fallback = "1";
  img.src = placeholder("Add " + (img.getAttribute("src") || "image"));
}
document.querySelectorAll("img").forEach((img) => {
  img.addEventListener("error", () => useFallback(img));
  if (img.complete && img.naturalWidth === 0) useFallback(img);
});
document.querySelectorAll("video source").forEach((src) => {
  src.addEventListener("error", () => {
    const box = src.closest(".card-body") || src.closest("article");
    if (box && !box.querySelector(".media-missing")) {
      const note = document.createElement("p");
      note.className = "media-missing";
      note.textContent = "Video not found: add " + src.getAttribute("src");
      box.prepend(note);
    }
  });
});

/* 2. Dark / light theme (Bootstrap data-bs-theme, remembered) */
const root = document.documentElement;
const themeBtn = document.getElementById("themeToggle");
function applyTheme(t) {
  root.setAttribute("data-bs-theme", t);
  themeBtn.innerHTML = t === "dark" ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
}
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
applyTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
themeBtn.addEventListener("click", () => {
  const next = root.getAttribute("data-bs-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

/* 3. Typing effect */
const phrases = ["web apps", "Java applications", "responsive websites", "database-driven projects"];
const typed = document.getElementById("typed");
let p = 0, c = 0, deleting = false;
function type() {
  const word = phrases[p];
  c += deleting ? -1 : 1;
  typed.textContent = word.slice(0, c);
  let delay = deleting ? 50 : 100;
  if (!deleting && c === word.length) { deleting = true; delay = 1500; }
  else if (deleting && c === 0) { deleting = false; p = (p + 1) % phrases.length; delay = 400; }
  setTimeout(type, delay);
}
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) type();

/* 4. Project filter */
const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");
filters.forEach((btn) => btn.addEventListener("click", () => {
  filters.forEach((b) => {
    const on = b === btn;
    b.classList.toggle("active", on);
    b.classList.toggle("btn-primary", on);
    b.classList.toggle("btn-outline-primary", !on);
  });
  const f = btn.dataset.filter;
  projects.forEach((card) => { card.hidden = !(f === "all" || card.dataset.category === f); });
}));

/* 5. Contact form (opens email app) */
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = form.name.value.trim(), email = form.email.value.trim(), message = form.message.value.trim();
  if (name.length < 3) { status.textContent = "Enter a name with at least 3 characters."; return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { status.textContent = "Enter a valid email address."; return; }
  if (message.length < 10) { status.textContent = "Write a message of at least 10 characters."; return; }
  status.textContent = "Opening your email app...";
  window.location.href = "mailto:itxahmad44@gmail.com?subject=" + encodeURIComponent("Portfolio message from " + name) +
    "&body=" + encodeURIComponent(message + "\n\nReply to: " + email);
  form.reset();
});

/* 6. Footer year + open screenshots full size */
document.getElementById("year").textContent = new Date().getFullYear();
document.querySelectorAll(".project img").forEach((img) => img.addEventListener("click", () => window.open(img.src, "_blank")));

/* 7. Highlight the nav link of the section currently in view */
const navLinks = [...document.querySelectorAll('#nav .nav-link[href^="#"]')];
const navSections = navLinks.map((l) => document.querySelector(l.getAttribute("href")));

function updateActiveLink() {
  const y = window.scrollY + 120; // offset for the sticky header
  let current = -1;
  navSections.forEach((s, i) => { if (s && s.offsetTop <= y) current = i; });
  // At the very bottom of the page, always highlight the last link (Contact)
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
    current = navSections.length - 1;
  }
  navLinks.forEach((link, i) => {
    const on = i === current;
    link.classList.toggle("active", on);
    if (on) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", updateActiveLink, { passive: true });
window.addEventListener("resize", updateActiveLink);
updateActiveLink();

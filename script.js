"use strict";

/* 1. Fallback placeholders when an image file is missing */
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
  // the error may already have happened before this script ran
  if (img.complete && img.naturalWidth === 0) useFallback(img);
});
document.querySelectorAll("video source").forEach((src) => {
  src.addEventListener("error", () => {
    const fig = src.closest("figure");
    if (fig && !fig.querySelector(".media-missing")) {
      const note = document.createElement("p");
      note.className = "media-missing";
      note.textContent = "Video not found: add " + src.getAttribute("src");
      fig.appendChild(note);
    }
  });
});

/* 2. Mobile menu */
const navToggle = document.getElementById("navToggle");
const navList = document.getElementById("navList");
navToggle.addEventListener("click", () => {
  const open = navList.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", open);
});
navList.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    navList.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

/* 3. Dark / light theme (remembered between visits) */
const root = document.documentElement;
const themeBtn = document.getElementById("themeToggle");
function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  themeBtn.innerHTML = theme === "dark"
    ? '<i class="fa-solid fa-sun"></i>'
    : '<i class="fa-solid fa-moon"></i>';
}
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) { /* storage blocked */ }
applyTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
themeBtn.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) { /* ignore */ }
});

/* 4. Typing effect in the hero */
const phrases = ["web apps", "Java applications", "responsive websites", "database-driven projects"];
const typed = document.getElementById("typed");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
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
if (!reduceMotion) type();

/* 5. Project filter */
const filterButtons = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.filter;
    projects.forEach((card) => {
      card.hidden = !(f === "all" || card.dataset.category === f);
    });
  });
});

/* 6. Contact form validation (front-end only) */
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  if (name.length < 3) { status.textContent = "Enter a name with at least 3 characters."; return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { status.textContent = "Enter a valid email address."; return; }
  if (message.length < 10) { status.textContent = "Write a message of at least 10 characters."; return; }
  const subject = encodeURIComponent("Portfolio message from " + name);
  const body = encodeURIComponent(message + "\n\nReply to: " + email);
  status.textContent = "Opening your email app...";
  window.location.href = "mailto:itxahmad44@gmail.com?subject=" + subject + "&body=" + body;
  form.reset();
});

/* 7. Footer year */
document.getElementById("year").textContent = new Date().getFullYear();

/* 8. Click a project screenshot to open it full size in a new tab */
document.querySelectorAll(".project img").forEach((img) => {
  img.addEventListener("click", () => window.open(img.src, "_blank"));
});

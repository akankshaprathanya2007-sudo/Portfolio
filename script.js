// ===== EDIT HERE: add your real links. Buttons only appear when a link is filled in. =====
const GITHUB = "https://github.com/akankshaprathanya2007-sudo";
const PROJECT_LINKS = {       // add "github" and/or "demo" URLs per project
  foodwaste: { github: "", demo: "" },
  plant:     { github: "", demo: "" },
  canteen:   { github: "", demo: "" },
  email:     { github: "", demo: "" }
};
// =========================================================================================

document.getElementById("year").textContent = new Date().getFullYear();

// Mobile menu
const burger = document.querySelector(".burger"), menu = document.getElementById("menu");
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
menu.addEventListener("click", e => { if (e.target.tagName === "A") { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); } });

// GitHub button
if (GITHUB) { const g = document.querySelector(".gh"); g.href = GITHUB; g.hidden = false; }

// Project buttons (only for valid links)
document.querySelectorAll(".proj").forEach(card => {
  const l = PROJECT_LINKS[card.dataset.id] || {}, box = card.querySelector(".links");
  [["github", "GitHub"], ["demo", "Live demo"]].forEach(([k, label]) => {
    if (l[k]) { const a = document.createElement("a"); a.className = "btn"; a.href = l[k]; a.target = "_blank"; a.rel = "noopener"; a.textContent = label; box.appendChild(a); }
  });
});

// Highlight current section in the nav
const links = [...menu.querySelectorAll("a")];
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach(s => io.observe(s));

"use strict";
const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector("#navigation");
function closeMenu() {
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
  menu.setAttribute("aria-label", "Ouvrir le menu");
}
menu.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    closeMenu(); menu.focus();
  }
});
const panel = document.querySelector("#dashboard-panel");
const overview = panel.innerHTML;
const panels = {
  overview,
  skills: `<div class="dash-heading"><div><small>MON ESPACE</small><h2>Mes compétences</h2></div><span class="avatar">A</span></div>
    <div class="dash-card"><div class="dash-card-title"><b>Inventaire illustratif</b><span>12 acquis</span></div>
    <div class="skill-preview"><span>Expertise métier</span><div class="progress"><div style="width:80%"></div></div><span>Communication</span><div class="progress"><div style="width:65%"></div></div><span>Gestion de projet</span><div class="progress"><div style="width:45%"></div></div></div></div>
    <div class="dash-card" style="margin-top:10px"><div class="dash-card-title"><b>À documenter</b></div><ul class="dash-list"><li><span class="check"></span> Une réalisation significative</li><li><span class="check"></span> Une nouvelle compétence</li></ul></div>`,
  goals: `<div class="dash-heading"><div><small>MON ESPACE</small><h2>Mes objectifs</h2></div><span class="avatar">A</span></div>
    <div class="dash-card"><div class="dash-card-title"><b>Évoluer vers un nouveau rôle</b><span>En cours</span></div><div class="progress"><div style="width:50%"></div></div><ul class="dash-list"><li><span class="check done">✓</span> Analyser les compétences cibles</li><li><span class="check"></span> Construire mon plan de formation</li></ul></div>
    <div class="dash-card" style="margin-top:10px"><div class="dash-card-title"><b>Valoriser mes réalisations</b><span>À faire</span></div><ul class="dash-list"><li><span class="check"></span> Mettre à jour mon portfolio</li></ul></div>`,
  opportunities: `<div class="dash-heading"><div><small>MON ESPACE</small><h2>Mes opportunités</h2></div><span class="avatar">A</span></div>
    <div class="dash-card"><div class="dash-card-title"><b>Piste : mobilité interne</b><span>À explorer</span></div><ul class="dash-list"><li><span class="check"></span> Identifier les postes accessibles</li></ul></div>
    <div class="dash-card" style="margin-top:10px"><div class="dash-card-title"><b>Piste : formation spécialisée</b><span>À comparer</span></div><ul class="dash-list"><li><span class="check"></span> Examiner les prérequis</li></ul></div>
    <div class="dash-card" style="margin-top:10px"><div class="dash-card-title"><b>Piste : réseau professionnel</b><span>À préparer</span></div></div>`
};
document.querySelectorAll(".dash-tab").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".dash-tab").forEach(tab => {
    const active = tab === button;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-pressed", String(active));
  });
  panel.innerHTML = panels[button.dataset.tab]; // HTML statique contrôlé, aucun contenu utilisateur.
}));
const plans = {
  emploi: { title: "Trouver un emploi", actions: ["Choisir deux ou trois types de postes à cibler et analyser leurs exigences.", "Adapter votre CV en valorisant trois réalisations pertinentes et vérifiables.", "Construire un tableau de suivi des candidatures avec dates et prochaines actions."] },
  evolution: { title: "Évoluer dans mon métier", actions: ["Identifier la fonction ou responsabilité que vous aimeriez exercer.", "Comparer vos compétences actuelles aux capacités nécessaires pour cette fonction.", "Choisir un projet, une formation ou un échange professionnel qui vous rapproche de cet objectif."] },
  reconversion: { title: "Explorer une reconversion", actions: ["Lister les compétences transférables depuis votre métier actuel.", "Identifier deux métiers cibles et échanger avec des professionnels de ces domaines.", "Planifier un petit projet ou une immersion pour tester concrètement une piste."] },
  clarte: { title: "Clarifier ma trajectoire", actions: ["Retracer les expériences qui vous ont le plus apporté, et pourquoi.", "Identifier vos priorités professionnelles et les contraintes à prendre en compte.", "Choisir une hypothèse de trajectoire et une action simple pour la mettre à l'épreuve."] }
};
const form = document.querySelector("#goal-form");
const result = document.querySelector("#goal-result");
const resultTitle = document.querySelector("#result-title");
const actionList = document.querySelector("#result-actions");
let currentPlan = null;
form.addEventListener("submit", event => {
  event.preventDefault();
  const goal = new FormData(form).get("goal");
  if (!Object.hasOwn(plans, goal)) return;
  currentPlan = plans[goal];
  resultTitle.textContent = currentPlan.title;
  actionList.replaceChildren(...currentPlan.actions.map(action => {
    const li = document.createElement("li"); li.textContent = action; return li;
  }));
  form.hidden = true; result.hidden = false; result.focus();
});
document.querySelector("#reset").addEventListener("click", () => {
  result.hidden = true; form.hidden = false; currentPlan = null;
  form.querySelector("input:checked")?.focus();
});
document.querySelector("#export").addEventListener("click", () => {
  if (!currentPlan) return;
  const body = ["PSC | Piloter Sa Carrière", currentPlan.title, "", ...currentPlan.actions.map((a, i) => (i + 1) + ". " + a), "", "Plan indicatif généré localement à partir de la démonstration PSC."].join("\n");
  const url = URL.createObjectURL(new Blob([body], { type: "text/plain;charset=utf-8" }));
  const link = document.createElement("a"); link.href = url; link.download = "PSC_mon_premier_plan.txt";
  document.body.append(link); link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
});
document.querySelector("#year").textContent = String(new Date().getFullYear());

// Lecture et navigation : indicateur de progression, en-tête et section active.
const header = document.querySelector(".header");
const readingProgress = document.querySelector(".scroll-progress");
const sectionLinks = Array.from(nav.querySelectorAll('a[href^="#"]:not(.nav-cta)'));
const sectionTargets = sectionLinks.map(link => ({
  link,
  section: document.getElementById(link.getAttribute("href").slice(1))
})).filter(item => item.section);
let framePending = false;
function refreshReadingState() {
  const root = document.documentElement;
  const scrollY = window.scrollY || root.scrollTop;
  const maxScroll = Math.max(1, root.scrollHeight - window.innerHeight);
  readingProgress.style.width = Math.min(100, Math.max(0, 100 * scrollY / maxScroll)) + "%";
  header.classList.toggle("scrolled", scrollY > 24);
  let current = null;
  const threshold = Math.min(180, window.innerHeight * 0.3);
  for (const item of sectionTargets) {
    const rect = item.section.getBoundingClientRect();
    if (rect.top <= threshold && rect.bottom > threshold) current = item;
  }
  for (const item of sectionTargets) {
    if (item === current) item.link.setAttribute("aria-current", "location");
    else item.link.removeAttribute("aria-current");
  }
  framePending = false;
}
function scheduleReadingState() {
  if (framePending) return;
  framePending = true;
  window.requestAnimationFrame(refreshReadingState);
}
window.addEventListener("scroll", scheduleReadingState, { passive: true });
window.addEventListener("resize", () => {
  if (window.innerWidth > 960) closeMenu();
  scheduleReadingState();
});
refreshReadingState();

// Ressources : filtres accessibles, contenu natif toujours présent sans JS.
const filters = Array.from(document.querySelectorAll(".filter"));
const resources = Array.from(document.querySelectorAll(".resource-card"));
const resourceCount = document.querySelector("#resource-count");
function filterResources(selected) {
  let visible = 0;
  for (const button of filters) {
    const active = selected === button.dataset.filter;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  }
  for (const card of resources) {
    const matches = selected === "all" || card.dataset.category === selected;
    card.hidden = !matches;
    if (matches) visible++;
  }
  resourceCount.textContent = visible + (visible === 1 ? " fiche pratique" : " fiches pratiques");
  scheduleReadingState();
}
for (const filter of filters) {
  filter.addEventListener("click", () => filterResources(filter.dataset.filter));
}

// FAQ : une seule réponse ouverte, avec les éléments HTML natifs.
const faqItems = Array.from(document.querySelectorAll("#faq details"));
for (const item of faqItems) {
  item.addEventListener("toggle", () => {
    if (!item.open) return;
    for (const other of faqItems) if (other !== item) other.open = false;
    scheduleReadingState();
  });
}

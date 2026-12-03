/* Interacción: menú, novedades de la home y chips de la carta.
   Las reservas son links directos a WhatsApp (un solo local). */
import { track } from "./origen.js";

const $ = (s, el = document) => el.querySelector(s);
const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Menú ---------- */
const menu = $("#menu");
const scrim = $("#scrim");
const burger = $(".burger");
let lastFocus = null;

function abrirMenu() {
  lastFocus = document.activeElement;
  menu.classList.add("is-open");
  scrim.classList.add("is-open");
  burger.setAttribute("aria-expanded", "true");
  menu.focus();
}
function cerrarMenu() {
  menu.classList.remove("is-open");
  scrim.classList.remove("is-open");
  burger.setAttribute("aria-expanded", "false");
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}

/* ---------- Novedades (carrusel de la home) ---------- */
const slides = [...document.querySelectorAll(".novedad-slide")];
const dots = [...document.querySelectorAll("[data-dot]")];
let novIdx = 0;
let novTimer = null;
function mostrarNovedad(i) {
  novIdx = (i + slides.length) % slides.length;
  slides.forEach((s, k) => {
    const on = k === novIdx;
    s.setAttribute("aria-hidden", on ? "false" : "true");
    on ? s.removeAttribute("tabindex") : s.setAttribute("tabindex", "-1");
  });
  dots.forEach((d, k) => d.setAttribute("aria-current", String(k === novIdx)));
}
if (slides.length > 1 && !reduceMotion()) novTimer = setInterval(() => mostrarNovedad(novIdx + 1), 5500);

/* ---------- Chips de la carta: marcan el grupo visible ---------- */
const chips = $(".chips");
if (chips) {
  const activar = (gid) =>
    chips.querySelectorAll(".chip").forEach((c) => {
      const on = c.dataset.chip === gid;
      c.setAttribute("aria-current", on ? "true" : "false");
      if (on) chips.scrollTo({ left: c.offsetLeft - 16, behavior: reduceMotion() ? "auto" : "smooth" });
    });
  const spy = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && activar(e.target.dataset.group)),
    { rootMargin: "-125px 0px -65% 0px" }
  );
  document.querySelectorAll("[data-group]").forEach((s) => spy.observe(s));
}

const seccion = document.body.querySelector("[data-seccion]");
if (seccion) track("view_section", { section: seccion.dataset.seccion });

/* ---------- Clicks ---------- */
document.addEventListener("click", (e) => {
  if (e.target.closest("[data-action='cerrar']")) return cerrarMenu();
  if (e.target.closest(".menu a")) setTimeout(cerrarMenu, 120);

  const nov = e.target.closest("[data-novedad]");
  if (nov) track("click_novedad", { novedad: nov.dataset.novedad });

  const dot = e.target.closest("[data-dot]");
  if (dot) { mostrarNovedad(+dot.dataset.dot); clearInterval(novTimer); }

  const chip = e.target.closest("[data-chip]");
  if (chip) {
    e.preventDefault();
    document.getElementById("g-" + chip.dataset.chip)?.scrollIntoView({ behavior: reduceMotion() ? "auto" : "smooth" });
    history.replaceState(null, "", "#g-" + chip.dataset.chip);
  }
});

burger.addEventListener("click", abrirMenu);
scrim.addEventListener("click", cerrarMenu);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") cerrarMenu(); });

/* WhatsApp con origen + eventos de medición (GA4 y Meta Pixel, si están cargados).
   Eventos: click_whatsapp (con origen), click_como_llegar, click_telefono, view_section, click_novedad. */

export function track(evento, params = {}) {
  if (typeof window.gtag === "function") window.gtag("event", evento, params);
  if (typeof window.fbq === "function") window.fbq("trackCustom", evento, params);
  if (import.meta.env.DEV) console.debug("[track]", evento, params);
}

// Página desde la que se hizo el clic (ej. "carta-de-mar", "inicio", "donde-estamos")
export function origen() {
  const p = location.pathname.replace(/^\/|\/$/g, "");
  return p || "inicio";
}

// Eventos para links que ya existen en el HTML (data-track="click_whatsapp", etc.)
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-track]");
  if (!t) return;
  track(t.dataset.track, { origen: origen() });
});

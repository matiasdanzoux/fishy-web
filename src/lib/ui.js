/* Piezas de interfaz que se arman como HTML (se usan con set:html en los .astro).
   Las ilustraciones son los vectores originales del manual de marca (public/assets/*.svg),
   pintados como máscara CSS para que tomen el color del texto. El logo va en línea
   para poder pintar "FISHY" y "RESTO DE MAR" de dos colores. */
import carta from "../data/carta.json";
import logoPalabra from "../../public/assets/logo-fishy-palabra.svg?raw";
import logoClaim from "../../public/assets/logo-fishy-claim.svg?raw";

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
export const fmt = (n) => "$" + n.toLocaleString("es-AR", { maximumFractionDigits: 0 });

export const Art = (nombre, cls = "") =>
  `<span class="art ${cls}" style="--src:url('/assets/${nombre}.svg')" aria-hidden="true"></span>`;

// Logo del manual: "FISHY" en el color del texto y "RESTO DE MAR" en naranja (sin claim en tamaños chicos)
const oculto = (svg) => svg.replace("<svg ", '<svg aria-hidden="true" focusable="false" ');
export const Logo = (claim = true) =>
  `<span class="logo" role="img" aria-label="Fishy, resto de mar">` +
  `<span class="logo-palabra">${oculto(logoPalabra)}</span>` +
  (claim ? `<span class="logo-claim">${oculto(logoClaim)}</span>` : "") +
  `</span>`;

let uid = 0;
export function Sello(texto, centro, cls = "") {
  const id = "sf" + ++uid;
  return `<span class="sello ${cls}" aria-hidden="true">
    <svg class="sello-anillo" viewBox="0 0 200 200">
      <defs><path id="${id}" d="M100 100 m-78 0 a78 78 0 1 1 156 0 a78 78 0 1 1 -156 0"/></defs>
      <text style="font-family:var(--f-label);font-weight:700;font-size:14px;letter-spacing:3px" fill="currentColor">
        <textPath href="#${id}" textLength="486" lengthAdjust="spacing">${texto}</textPath>
      </text>
    </svg>
    ${centro}
  </span>`;
}
export const SelloFishy = (cls = "seal-fishy") =>
  Sello("FISHY · RESTO DE MAR · RÍO CUARTO · UN MAR DE SABORES · ", Art("calamar", "sello-centro"), cls);

export const GRABADOS = {
  langosta: Art("langosta", "grabado grabado--langosta"),
  calamar: Art("calamar", "grabado grabado--calamar"),
  pulpo: Art("pulpo", "grabado grabado--pulpo"),
};

export const ICO = {
  wa: `<svg class="btn-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" aria-hidden="true"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2z" stroke-width="1.2"/></svg>`,
  pin: `<svg class="btn-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" aria-hidden="true"><path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>`,
};

export function Boton({ titulo, sub, href, variant = "", icono = "", attrs = "" }) {
  const cls = "btn" + variant.split(" ").filter(Boolean).map((v) => " btn--" + v).join("");
  return `<a class="${cls}" href="${href}" ${attrs}>${icono}<span class="btn-title">${titulo}</span>${sub ? `<span class="btn-sub">${sub}</span>` : ""}</a>`;
}

const Badge = (k) => `<span class="badge${k === "casa" ? " badge--casa" : ""}">${carta.badges[k]}</span>`;
export const Aviso = (txt) => `<div class="aviso">${Art("calamar", "aviso-ico")}<span>${esc(txt)}</span></div>`;
export const Chip = (g, i) =>
  `<a class="chip" href="#g-${g.id}" data-chip="${g.id}" ${i === 0 ? 'aria-current="true"' : ""}>${g.chip || g.titulo}</a>`;

/* Ítem de carta: simple, adicional (x), precio como texto (v), sin precio o subtítulo (h) */
export function Item(it) {
  if (it.h) return `<h3 class="subhead">${esc(it.h)}</h3>`;
  const precio = it.v ? `<span class="price">${esc(it.v)}</span>`
    : it.p != null ? `<span class="price">${fmt(it.p)}</span>` : "";
  const badges = [...(it.star ? ["casa"] : []), ...(it.b || [])];
  return `<article class="item${it.x ? " item--extra" : ""}${it.star ? " is-star" : ""}">
    <div class="item-row">
      <h4 class="item-name">${esc(it.n)}</h4>${precio ? `<span class="leader" aria-hidden="true"></span>${precio}` : ""}
    </div>
    ${it.d ? `<p class="item-desc">${esc(it.d)}</p>` : ""}
    ${badges.length ? `<div class="badges">${badges.map(Badge).join("")}</div>` : ""}
  </article>`;
}

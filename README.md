# fishy-web

Web de **Fishy · Resto de mar** (Río Cuarto, Grupo Marrero). Astro + GitHub + Netlify, armada sobre la base de `parla-web`.
Reemplaza a https://fishyresto.framer.website/.

## Ver en local

```
npm install
npm run dev        # http://localhost:4321
npm run build      # genera dist/
```

## Dónde se edita cada cosa

| Archivo | Para qué |
|---|---|
| `src/data/carta.json` | Toda la carta: categorías, secciones, platos, precios, avisos y fotos. |
| `src/data/sitio.json` | Local (dirección, horarios, teléfono, Maps), WhatsApp y mensaje de reservas, novedades de la home, grupo, crédito de agencia. `null` = dato pendiente. |
| `src/pages/index.astro` | Home tipo link-hub: botones de la carta, reservas, cómo llegar, novedades. |
| `src/pages/[categoria].astro` | Páginas de la carta: `/carta-de-mar`, `/bebidas`, `/cafeteria`. |
| `src/pages/donde-estamos.astro` | Datos del local, con JSON-LD `Restaurant`. |
| `src/components/Foto.astro` | Muestra la foto local (`/img/...`) con su ancho y alto. Sin foto no se muestra nada. `posicion` opcional (ej. `"50% 20%"`) elige qué parte se ve en escritorio, donde el recorte es más apaisado. |
| `src/lib/whatsapp.js` | Arma el link de WhatsApp con el mensaje de reserva y la página de origen. |
| `src/scripts/origen.js` | Eventos de medición (`data-track`). |
| `src/lib/ui.js` | Piezas de interfaz: logo, sello, grabados, ítems de carta. |
| `public/assets/` | Vectores originales del manual (logo, calamar, pulpo, langosta) y la textura de agua. |
| `netlify.toml` | Build, headers y redirecciones 301 desde las URLs de Framer. |

### Ítems de la carta
`n` nombre · `d` descripción · `p` precio · `v` precio como texto · `x` adicional · `h` subtítulo · `star` "Destacado Fishy" · `b` etiquetas.

Categorías: `tema` (`claro` | `celeste`), `grabado` (`langosta` | `calamar` | `pulpo`), `avisos`, `grupos` (cada grupo con `id`, `titulo`, `chip`, `nota`, `imagen` o `imagenes`).

### Fotos
1. Convertir HEIC/PNG a JPG fuera del repo: `node _herramientas/convertir-fishy.mjs` (deja todo en `_trabajo-fishy/jpg`).
2. Sumar la foto a `scripts/fotos-fishy.json` (tipo `portada`, `cuadrada` u `og`; `foco` opcional).
3. `npm run fotos` → WebP sin metadatos ni GPS en `public/img/`.
4. Poner el `src`, `alt`, `ancho` y `alto` en `carta.json`.

No usar fotos con personas reconocibles sin OK del cliente.

## Variables de Netlify

| Variable | Valor |
|---|---|
| `SITE_URL` | Dirección del sitio (provisoria de Netlify hasta tener dominio). |
| `PUBLIC_INDEXAR` | **No cargarla hasta el lanzamiento.** Sin ella: `noindex`, robots.txt bloquea todo y los pendientes se ven en naranja. |
| `PUBLIC_GA4_ID` | ID de GA4 (`G-…`). |
| `PUBLIC_META_PIXEL_ID` | ID del Meta Pixel. |

Eventos: `click_whatsapp` (origen), `click_como_llegar`, `click_telefono`, `view_section`, `click_novedad`.

## Reglas
- No usar "sin TACC": "harinas alternativas" + "Si tenés celiaquía, avisanos antes de pedir".
- Sin WiFi en la web.
- Crédito de agencia apagado (`creditoAgencia.mostrar: false`) hasta el OK del cliente.
- Tipografía: Fraunces reemplaza a Addington hasta tener la licencia web.
- Netlify Free: 300 créditos/mes, 15 por deploy. Juntar cambios y hacer un push por tanda.

Pendientes con el cliente: ver `NOTAS.md`.

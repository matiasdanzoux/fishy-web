// Link de WhatsApp de reservas, armado en el servidor (páginas estáticas).
// Al final del mensaje va la página desde la que escribió el cliente (ej. "carta-de-mar").
import sitio from "../data/sitio.json";

export function linkWhatsapp(origen) {
  const texto = sitio.mensajeReserva + `\n\n(desde la web: ${origen})`;
  return `https://wa.me/${sitio.whatsappReservas}?text=${encodeURIComponent(texto)}`;
}

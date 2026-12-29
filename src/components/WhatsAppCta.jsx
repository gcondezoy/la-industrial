import { FaWhatsapp } from 'react-icons/fa';
import './WhatsApp.scss';

// Botón de WhatsApp a Ventas con el mensaje ya escrito.
// "ubicacion" es el nombre con el que se cuenta el clic en Analytics.
const WhatsAppCta = ({ mensaje, ubicacion, children }) => (
  <a
    href={`https://wa.me/51932528794?text=${encodeURIComponent(mensaje)}`}
    target="_blank"
    rel="noopener noreferrer"
    className="whatsapp-cta"
    data-ubicacion={ubicacion}
  >
    <FaWhatsapp aria-hidden="true" /> {children}
  </a>
);

export default WhatsAppCta;

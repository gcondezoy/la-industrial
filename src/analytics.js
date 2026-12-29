// Medición con Google Analytics 4: visitas y contactos (WhatsApp, llamadas,
// correos y formularios). No se envían datos personales de los formularios.
const GA_ID = 'G-VFLVS26ZC4';
const DOMINIO = 'www.carroceriaslaindustrial.com.pe';

// Solo mide en la web publicada, para no contar las pruebas locales
const activo = () => window.location.hostname === DOMINIO;

export function track(evento, datos = {}) {
  if (activo()) window.gtag('event', evento, datos);
}

const EVENTOS = [
  [/^https:\/\/wa\.me\//, 'whatsapp_click'],
  [/^tel:/, 'phone_click'],
  [/^mailto:/, 'email_click']
];

function ubicacion(link) {
  if (link.dataset.ubicacion) return link.dataset.ubicacion;
  if (link.closest('.whatsapp-float')) return 'boton_flotante';
  if (link.closest('.footer')) return 'footer';
  return 'contenido';
}

export function initAnalytics() {
  if (!activo()) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID);

  // Se descarga cuando la página ya cargó, para no hacerla más lenta. Lo que
  // pase antes queda guardado en dataLayer y se envía después.
  const cargar = () => {
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.appendChild(script);
  };
  if (document.readyState === 'complete') cargar();
  else window.addEventListener('load', cargar);

  // Un solo oyente cubre todos los enlaces de contacto, también los futuros
  document.addEventListener('click', (e) => {
    const link = e.target.closest?.('a[href]');
    const evento = link && EVENTOS.find(([patron]) => patron.test(link.href));
    if (evento) {
      track(evento[1], {
        numero: link.href.match(/\d{9,}/)?.[0] || '',
        ubicacion: ubicacion(link)
      });
    }
  });
}

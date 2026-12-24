import { useContext, useEffect } from 'react';
import { SeoContext } from './seoContext';

// Dominio oficial del sitio (para canonical y Open Graph)
export const SITE_URL = 'https://www.carroceriaslaindustrial.com.pe';

function setTag(selector, tag, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(tag);
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
}

/**
 * Título, descripción, URL canónica, Open Graph y datos estructurados de la
 * página. Al compilar quedan escritos en el HTML; al navegar dentro del sitio
 * se actualizan aquí. No renderiza nada visual.
 */
const Seo = ({ title, description, path = '/', image = '/logo.webp', jsonLd = null, noindex = false }) => {
  const collector = useContext(SeoContext);
  const url = SITE_URL + path;
  const imageUrl = encodeURI(SITE_URL + image);
  const jsonLdText = jsonLd ? JSON.stringify(jsonLd) : '';

  if (collector) collector.data = { title, description, url, imageUrl, jsonLdText, noindex };

  useEffect(() => {
    document.title = title;
    setTag('meta[name="description"]', 'meta', { name: 'description', content: description });
    setTag('meta[property="og:title"]', 'meta', { property: 'og:title', content: title });
    setTag('meta[property="og:description"]', 'meta', { property: 'og:description', content: description });
    setTag('meta[property="og:url"]', 'meta', { property: 'og:url', content: url });
    setTag('meta[property="og:image"]', 'meta', { property: 'og:image', content: imageUrl });
    setTag('link[rel="canonical"]', 'link', { rel: 'canonical', href: url });

    document.head.querySelector('meta[name="robots"]')?.remove();
    if (noindex) setTag('meta[name="robots"]', 'meta', { name: 'robots', content: 'noindex' });

    document.getElementById('page-jsonld')?.remove();
    if (jsonLdText) {
      const script = document.createElement('script');
      script.id = 'page-jsonld';
      script.type = 'application/ld+json';
      script.textContent = jsonLdText;
      document.head.appendChild(script);
    }
  }, [title, description, url, imageUrl, jsonLdText, noindex]);

  return null;
};

// Migas de pan para Google: [['Inicio', '/'], ['Volquetes', '/proyecto/volquetes']]
export const breadcrumb = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({
    '@type': 'ListItem', position: i + 1, name, item: SITE_URL + path
  }))
});

export default Seo;

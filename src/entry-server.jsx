import { renderToString } from 'react-dom/server';
import { StrictMode } from 'react';
import { StaticRouter } from 'react-router-dom';
import { AppContent } from './App.jsx';
import { SeoContext } from './components/seoContext';
import { SITE_URL } from './components/Seo';
import { productLines } from './data/projects.js';

export { SITE_URL };

// Todas las páginas del sitio con sus fotos (de aquí sale también el sitemap)
export const pages = [
  { path: '/', images: [] },
  { path: '/nosotros', images: ['/taller-nosotros.webp'] },
  { path: '/servicios', images: [] },
  { path: '/proyectos', images: [] },
  { path: '/contacto', images: [] },
  ...productLines.flatMap((line) => [
    { path: `/proyecto/${line.id}`, images: line.images },
    ...(line.projects || []).map((work) => ({
      path: `/proyecto/${line.id}/${work.id}`, images: work.images
    }))
  ])
];

export function render(path) {
  const collector = { data: null };
  const html = renderToString(
    <StrictMode>
      <SeoContext.Provider value={collector}>
        <StaticRouter location={path}>
          <AppContent />
        </StaticRouter>
      </SeoContext.Provider>
    </StrictMode>
  );
  return { html, seo: collector.data };
}

import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { productLines } from '../data/projects.js';
import { lineSeo, altFromFile } from '../data/seo.js';
import Seo, { SITE_URL, breadcrumb } from '../components/Seo';
import Img from '../components/Img';
import WhatsAppCta from '../components/WhatsAppCta';
import NotFound from './NotFound';
import './ProjectDetail.scss';

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Estado para controlar la imagen en pantalla completa
  const [selectedImage, setSelectedImage] = useState(null);

  // Buscamos la línea de producto correspondiente
  const line = productLines.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!line) {
    return <NotFound />;
  }

  const seo = lineSeo[line.id] || {};
  const h1 = seo.h1 || line.title;
  const path = `/proyecto/${line.id}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumb([['Inicio', '/'], ['Catálogo', '/proyectos'], [h1, path]]),
      {
        '@type': 'Service',
        name: h1,
        description: line.longDesc,
        url: SITE_URL + path,
        image: line.images.map((img) => encodeURI(SITE_URL + img)),
        areaServed: { '@type': 'Country', name: 'Perú' },
        provider: { '@id': `${SITE_URL}/#empresa` }
      }
    ]
  };

  return (
    <div className="project-detail-container">
      <Seo
        title={seo.title || `${line.title} | Carrocerías La Industrial S.A.C.`}
        description={seo.description || `${line.desc} Fabricación a medida en Lima, Perú.`}
        path={path}
        jsonLd={jsonLd}
        image={line.images && line.images.length > 0 ? line.images[0] : '/logo.webp'}
      />
      <div className="container">
        <button onClick={() => navigate(-1)} className="back-link">
          ← Volver al Catálogo
        </button>

        <div className="detail-layout">
          {/* Columna Izquierda: Galería Masiva */}
          <div className="detail-media">
            <h2>Galería de Unidades Entregadas</h2>
            <div className="gallery-cta">
              <p>¿Te gusta algún modelo? Toca la foto para verla en grande.</p>
              <WhatsAppCta
                ubicacion="galeria"
                mensaje={`Hola, vi en su página web: ${h1}. Quiero una cotización para mi camión.`}
              >
                Cotizar por WhatsApp
              </WhatsAppCta>
            </div>
            {line.images.length > 0 ? (
              <div className="products-photos-grid">
                {line.images.map((imgUrl, idx) => (
                  <div 
                    key={idx} 
                    className="product-photo-item"
                    onClick={() => setSelectedImage(imgUrl)} // Abrimos la imagen al hacer clic
                  >
                    <Img
                      src={imgUrl}
                      alt={`${h1}: ${altFromFile(imgUrl)}`}
                      sizes="(max-width: 576px) 90vw, 330px"
                      loading={idx < 2 ? 'eager' : 'lazy'}
                      fetchPriority={idx === 0 ? 'high' : 'auto'}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-images-box">
                <p>Próximamente fotos de proyectos en esta línea en nuestras rutas.</p>
              </div>
            )}

            {/* Proyectos realizados: cada uno abre su propia página con fotos y videos */}
            {line.projects?.length > 0 && (
              <div className="works-section">
                <h2>Proyectos realizados</h2>
                <div className="works-grid">
                  {line.projects.map((work) => (
                    <Link key={work.id} to={`/proyecto/${line.id}/${work.id}`} className="work-card">
                      <div className="work-cover">
                        <Img src={work.images[0]} alt={work.title} sizes="330px" loading="lazy" />
                        <span className="work-badge">
                          {work.images.length} fotos{work.videos?.length > 0 && ` · ${work.videos.length} videos`}
                        </span>
                      </div>
                      <div className="work-info">
                        <h3>{work.title}</h3>
                        <p>{work.desc}</p>
                        <span className="work-more">Ver fotos y videos →</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Columna Derecha: Información Técnica */}
          <div className="detail-info">
            <span className="badge">{line.macroCategory}</span>
            <h1>{h1}</h1>
            
            <div className="divider"></div>
            
            <h2>Descripción e Ingeniería</h2>
            <p className="long-description">{line.longDesc}</p>
            {seo.intro?.map((texto) => (
              <p className="long-description" key={texto}>{texto}</p>
            ))}

            <h2>Especificaciones Estándar de Fábrica</h2>
            <ul className="specs-list">
              {line.specs?.map((spec, index) => (
                <li key={index}>
                  <span className="bullet">✓</span> {spec}
                </li>
              ))}
            </ul>
            
            <div className="cta-box">
              <p>¿Deseas solicitar una cotización formal o plano técnico para esta línea?</p>
              <a 
                href={`https://wa.me/51932528794?text=Hola,%20solicito%20cotización%20e%20información%20técnica%20sobre%20la%20línea%20de:%20${encodeURIComponent(line.title)}`}
                target="_blank" 
                rel="noopener noreferrer" 
                className="whatsapp-btn"
              >
                Cotizar esta Línea por WhatsApp
              </a>
            </div>
          </div>
        </div>

        {seo.faqs && (
          <section className="faq-section">
            <h2>Preguntas frecuentes</h2>
            {seo.faqs.map(([pregunta, respuesta]) => (
              <details key={pregunta}>
                <summary>{pregunta}</summary>
                <p>{respuesta}</p>
              </details>
            ))}
          </section>
        )}

        {seo.related && (
          <nav className="related-lines" aria-label="Otras líneas de fabricación">
            <h2>También fabricamos</h2>
            <ul>
              {seo.related.map((relId) => (
                <li key={relId}>
                  <Link to={`/proyecto/${relId}`}>{lineSeo[relId].h1}</Link>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>

      {/* MODAL / LIGHTBOX: Solo se dibuja si hay una imagen seleccionada */}
      {selectedImage && (
        <div className="lightbox-overlay" onClick={() => setSelectedImage(null)}>
          <span className="lightbox-close">&times;</span>
          <div className="lightbox-photo">
            <img src={selectedImage} alt="Ampliación de carrocería" className="lightbox-image" />
            <WhatsAppCta
              ubicacion="foto_ampliada"
              mensaje={`Hola, quiero cotizar un modelo como este (${h1}): ${encodeURI(SITE_URL + selectedImage)}`}
            >
              Quiero uno así
            </WhatsAppCta>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProjectDetail;
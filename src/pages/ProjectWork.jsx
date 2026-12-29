import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productLines } from '../data/projects.js';
import { lineSeo } from '../data/seo.js';
import Seo, { SITE_URL, breadcrumb } from '../components/Seo';
import Img from '../components/Img';
import WhatsAppCta from '../components/WhatsAppCta';
import NotFound from './NotFound';
import './ProjectDetail.scss';

// Página de un trabajo específico dentro de una línea (ej. un volquete modificado):
// muestra todas sus fotos y videos sin mezclarlos con la galería general de la línea.
const ProjectWork = () => {
  const { id, workId } = useParams();
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);

  const line = productLines.find((p) => p.id === id);
  const work = line?.projects?.find((w) => w.id === workId);

  // Esc cierra la foto o el video ampliado
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setSelectedImage(null);
        setSelectedVideo(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (!line || !work) {
    return <NotFound />;
  }

  const path = `/proyecto/${line.id}/${work.id}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      breadcrumb([
        ['Inicio', '/'],
        ['Catálogo', '/proyectos'],
        [lineSeo[line.id]?.h1 || line.title, `/proyecto/${line.id}`],
        [work.title, path]
      ]),
      ...(work.videos || []).map((video, i) => ({
        '@type': 'VideoObject',
        name: `${work.title} - video ${i + 1}`,
        description: work.longDesc,
        thumbnailUrl: SITE_URL + video.poster,
        contentUrl: SITE_URL + video.src,
        uploadDate: work.date
      }))
    ]
  };

  return (
    <div className="project-detail-container">
      <Seo
        title={`${work.title} | Carrocerías La Industrial S.A.C.`}
        description={`${work.desc} Proyecto realizado por La Industrial S.A.C. en Lima, Perú. Cotiza por WhatsApp.`}
        path={path}
        jsonLd={jsonLd}
        image={work.images[0]}
      />
      <div className="container">
        <Link to={`/proyecto/${line.id}`} className="back-link">
          ← Volver a {line.title}
        </Link>

        <div className="detail-layout">
          {/* Columna Izquierda: fotos y videos del proyecto */}
          <div className="detail-media">
            <h2>Fotos del proyecto</h2>
            <div className="products-photos-grid">
              {work.images.map((imgUrl, idx) => (
                <div
                  key={idx}
                  className="product-photo-item"
                  onClick={() => setSelectedImage(imgUrl)}
                >
                  <Img
                    src={imgUrl}
                    alt={`${work.title} - foto ${idx + 1}`}
                    sizes="(max-width: 576px) 90vw, 330px"
                    loading={idx < 2 ? 'eager' : 'lazy'}
                    fetchPriority={idx === 0 ? 'high' : 'auto'}
                  />
                </div>
              ))}
            </div>

            {work.videos?.length > 0 && (
              <>
                <h2 className="media-subtitle">Videos del proyecto</h2>
                <div className="videos-grid">
                  {work.videos.map((video, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className="video-thumb"
                      onClick={() => setSelectedVideo(video)}
                      aria-label={`Ver video ${idx + 1} del proyecto en grande`}
                    >
                      <img src={video.poster} alt="" loading="lazy" />
                      <span className="play-icon" aria-hidden="true">▶</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Columna Derecha: información del proyecto */}
          <div className="detail-info">
            <span className="badge">{line.title}</span>
            <h1>{work.title}</h1>

            <div className="divider"></div>

            <h2>Descripción del trabajo</h2>
            <p className="long-description">{work.longDesc}</p>

            {work.specs?.length > 0 && (
              <>
                <h2>Detalles</h2>
                <ul className="specs-list">
                  {work.specs.map((spec, index) => (
                    <li key={index}>
                      <span className="bullet">✓</span> {spec}
                    </li>
                  ))}
                </ul>
              </>
            )}

            <div className="cta-box">
              <p>¿Necesitas un trabajo similar para tu unidad?</p>
              <a
                href={`https://wa.me/51932528794?text=${encodeURIComponent(`Hola, vi el proyecto "${work.title}" en su página web y me interesa un trabajo similar.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-btn"
              >
                Cotizar por WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {selectedImage && (
        <div className="lightbox-overlay" onClick={() => setSelectedImage(null)}>
          <span className="lightbox-close">&times;</span>
          <div className="lightbox-photo">
            <img src={selectedImage} alt={`Ampliación - ${work.title}`} className="lightbox-image" />
            <WhatsAppCta
              ubicacion="foto_ampliada"
              mensaje={`Hola, quiero cotizar un trabajo como este (${work.title}): ${encodeURI(SITE_URL + selectedImage)}`}
            >
              Quiero uno así
            </WhatsAppCta>
          </div>
        </div>
      )}

      {/* Video en grande: se cierra con la X, clic afuera o Esc */}
      {selectedVideo && (
        <div className="lightbox-overlay" onClick={() => setSelectedVideo(null)}>
          <span className="lightbox-close">&times;</span>
          <video
            src={selectedVideo.src}
            poster={selectedVideo.poster}
            controls
            autoPlay
            playsInline
            className="lightbox-video"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
};

export default ProjectWork;

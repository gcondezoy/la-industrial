import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ShieldCheck, Clock, Award } from 'lucide-react';
import { productLines } from '../data/projects.js';
import Seo from '../components/Seo';
import Img from '../components/Img';
import WhatsAppCta from '../components/WhatsAppCta';
import { track } from '../analytics.js';
import './Home.scss';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Estado del formulario de cotización rápida
  const [formData, setFormData] = useState({ nombre: '', email: '', telefono: '', ruc: '', producto: '' });

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    const mensaje =
      `Hola, solicito una cotización.\n\n` +
      `Nombre: ${formData.nombre}\n` +
      `Correo: ${formData.email}\n` +
      `Teléfono: ${formData.telefono}\n` +
      `Razón social / RUC: ${formData.ruc}\n` +
      `Producto en consulta: ${formData.producto}`;
    window.open(`https://wa.me/51932528794?text=${encodeURIComponent(mensaje)}`, '_blank', 'noopener,noreferrer');
    track('generate_lead', { formulario: 'inicio_whatsapp' });
  };

  const productsRef = useRef(null);
  const brandsRef = useRef(null);
  
  // Agregamos resumeTimeout para manejar la pausa en celulares
  const dragProps = useRef({ isDown: false, startX: 0, scrollLeft: 0, isHovering: false, resumeTimeout: null });

  const heroSlides = [
    {
      title: "CARROCERÍAS METÁLICAS Y DE MADERA PARA CAMIONES",
      desc: "Conoce todos nuestros modelos y elige la que más se adecue a tu negocio.",
      img: "/fabricacion-carroceria-camion-diseno-azul.webp"
    },
    {
      title: "CARROCERÍAS PARA TODAS LAS INDUSTRIAS",
      desc: "¡Solicita tu cotización ya!",
      img: "/camion-mercedes-benz-carroceria-ala-gaviota.webp"
    }
  ];

  const marcas = [
    { name: 'HINO', img: '/marcas/carrocerias-para-camiones-hino.webp', alt: 'Carrocerías metálicas fabricadas para camiones Hino' },
    { name: 'HYUNDAI', img: '/marcas/carrocerias-metalicas-hyundai.webp', alt: 'Fabricación de carrocerías para camiones Hyundai' },
    { name: 'ISUZU', img: '/marcas/carrocerias-furgon-isuzu.webp', alt: 'Carrocerías tipo furgón y baranda para camiones Isuzu' },
    { name: 'IVECO', img: '/marcas/carrocerias-carga-pesada-iveco.webp', alt: 'Estructuras y carrocerías para camiones Iveco' },
    { name: 'JAC', img: '/marcas/carrocerias-comerciales-jac.webp', alt: 'Diseños de carrocerías metálicas para camiones JAC Motors' },
    { name: 'JMC', img: '/marcas/fabricacion-carrocerias-jmc.webp', alt: 'Carrocerías a medida para camiones de carga JMC' },
    { name: 'Mercedes-Benz', img: '/marcas/carrocerias-heavy-duty-mercedes-benz.webp', alt: 'Carrocerías de alta resistencia para camiones Mercedes-Benz' },
    { name: 'TOYOTA', img: '/marcas/carrocerias-metalicas-toyota.webp', alt: 'Fabricación de carrocerías para camiones y barandas Toyota' },
    { name: 'Volkswagen', img: '/marcas/carrocerias-camiones-volkswagen.webp', alt: 'Modelos de carrocerías para la línea de camiones Volkswagen' },
    { name: 'VOLVO', img: '/marcas/carrocerias-remolques-volvo.webp', alt: 'Estructuras metálicas y carrocerías para camiones Volvo' }
  ];
  
  const displayProducts = [...productLines, ...productLines, ...productLines]; 
  const displayMarcas = [...marcas, ...marcas, ...marcas];

  // 1. Autoplay del Hero
  useEffect(() => {
    const slideInterval = setInterval(() => {
      setCurrentSlide((prev) => (prev === heroSlides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(slideInterval);
  }, [heroSlides.length]);

  // 2. Animaciones de Scroll 
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        } else {
          entry.target.classList.remove('is-visible');
        }
      });
    }, { threshold: 0.15 });

    const hiddenElements = document.querySelectorAll('.scroll-animate, .slide-in-left, .slide-in-right');
    hiddenElements.forEach((el) => observer.observe(el));

    return () => hiddenElements.forEach((el) => observer.unobserve(el));
  }, []);

  // 3. Motor de Autoplay lento para Sliders (bucle continuo sin saltos)
  useEffect(() => {
    // La lista está triplicada. Al pasar el segundo tercio, retrocedemos
    // exactamente el ancho de una copia. Como el contenido es idéntico, el
    // salto es invisible y el carrusel nunca se "desfasa" ni pega tirones.
    // Solo se mueve el carrusel que está a la vista, y el ancho de la copia se
    // mide una vez (medirlo en cada paso hacía más lento el celular).
    const pistas = [productsRef.current, brandsRef.current].map((el) => ({ el, visible: false, anchoCopia: 0 }));

    const medir = (pista) => {
      const { children } = pista.el;
      const primeraCopia = Math.floor(children.length / 3);
      pista.anchoCopia = children[primeraCopia].offsetLeft - children[0].offsetLeft;
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const pista = pistas.find(({ el }) => el === entry.target);
        pista.visible = entry.isIntersecting;
        if (pista.visible) medir(pista);
      });
    });
    pistas.forEach(({ el }) => observer.observe(el));

    const remedir = () => pistas.filter((p) => p.visible).forEach(medir);
    window.addEventListener('resize', remedir);

    const autoScroll = setInterval(() => {
      if (dragProps.current.isDown || dragProps.current.isHovering) return;
      pistas.forEach(({ el, visible, anchoCopia }) => {
        if (!visible || anchoCopia <= 0) return;
        const siguiente = el.scrollLeft + 1;
        el.scrollLeft = siguiente >= anchoCopia * 2 ? siguiente - anchoCopia : siguiente;
      });
    }, 30);

    return () => {
      clearInterval(autoScroll);
      observer.disconnect();
      window.removeEventListener('resize', remedir);
    };
  }, []);

  // ==========================================
  // LÓGICA DE INTERACCIÓN (MOUSE Y TOUCH)
  // ==========================================
  const scrollSlider = (ref, direction) => {
    if (ref.current) {
      const scrollAmount = ref.current.offsetWidth > 768 ? 350 : 250; 
      ref.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  const handleMouseDown = (e, ref) => {
    dragProps.current.isDown = true;
    dragProps.current.startX = e.pageX - ref.current.offsetLeft;
    dragProps.current.scrollLeft = ref.current.scrollLeft;
    ref.current.classList.add('dragging');
  };

  const handleMouseLeaveOrUp = (ref) => {
    dragProps.current.isDown = false;
    ref.current.classList.remove('dragging');
  };

  const handleMouseMove = (e, ref) => {
    if (!dragProps.current.isDown) return;
    e.preventDefault();
    const x = e.pageX - ref.current.offsetLeft;
    const walk = (x - dragProps.current.startX) * 1.5; 
    ref.current.scrollLeft = dragProps.current.scrollLeft - walk;
  };

  // Novedad: Eventos para que el celular no se atasque al deslizar
  const handleTouchStart = () => {
    dragProps.current.isHovering = true; // Pausa el motor
    if (dragProps.current.resumeTimeout) clearTimeout(dragProps.current.resumeTimeout);
  };

  const handleTouchEnd = () => {
    // Da 1.5 segundos de gracia después de soltar el dedo para que termine de deslizar
    dragProps.current.resumeTimeout = setTimeout(() => {
      dragProps.current.isHovering = false;
    }, 1500); 
  };

  return (
    <div className="home-container">
      <Seo
        title="Carrocerías para Camiones en Lima | Fábrica La Industrial"
        description="Fabricantes de carrocerías en Lima con más de 40 años: madera, furgones, barandas y tolvas de volquete a medida. 24 meses de garantía. Cotiza por WhatsApp."
        path="/"
      />

      {/* 1. HERO SLIDER */}
      <section className="hero-slider">
        {heroSlides.map((slide, index) => (
          <div key={index} className={`slide ${index === currentSlide ? 'active' : ''}`}>
            <img src={slide.img} alt={slide.title} className="slide-bg" fetchPriority={index === 0 ? 'high' : 'low'} />
            <div className="slide-overlay"></div>
            <div className="slide-content">
              {/* Un solo h1 por página: el del primer slide */}
              {index === 0 ? <h1>{slide.title}</h1> : <h2>{slide.title}</h2>}
              <p>{slide.desc}</p>
              <div className="hero-actions">
                <WhatsAppCta
                  ubicacion="inicio_portada"
                  mensaje="Hola, vi su página web y quiero cotizar una carrocería para mi camión."
                >
                  Cotizar por WhatsApp
                </WhatsAppCta>
                <Link to="/proyectos" className="btn-primary">Ver modelos</Link>
              </div>
            </div>
          </div>
        ))}
        <div className="slider-dots">
          {heroSlides.map((_, index) => (
            <button 
              key={index} 
              className={`dot ${index === currentSlide ? 'active' : ''}`}
              aria-label={`Ver imagen ${index + 1}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </section>

      {/* 2. BARRA DE GARANTÍAS */}
      <section className="features-banner scroll-animate">
        <div className="feature-item">
          <ShieldCheck className="feature-icon" />
          <div className="feature-text">
            <h3>SEGURIDAD</h3>
            <p>Materiales A1, maquinaria de punta y personal capacitado que permiten fabricar carrocerías 100% seguras.</p>
          </div>
        </div>
        <div className="feature-item">
          <Clock className="feature-icon" />
          <div className="feature-text">
            <h3>PUNTUALIDAD</h3>
            <p>Amplia planta de fabricación dedicada que nos permite fabricar en tiempo récord.</p>
          </div>
        </div>
        <div className="feature-item">
          <Award className="feature-icon" />
          <div className="feature-text">
            <h3>GARANTÍA</h3>
            <p>24 meses de garantía en todos los productos y seguimiento post-venta.</p>
          </div>
        </div>
      </section>

      {/* 3. SECCIÓN CHASIS */}
      <section className="info-split">
        <div className="info-text slide-in-left">
          <h2>¿Compraste tu camión y buscas una carrocería?</h2>
          <p>Deja tu proyecto en nuestras manos y nos convertiremos en tus socios estratégicos brindando soluciones requeridas para tu negocio según tus necesidades de carga y transporte.</p>
        </div>
        <div className="info-img slide-in-right">
          <Img src="/chasis-camion-azul-sin-carroceria.webp" alt="Chasis de camión sin carrocería" sizes="(max-width: 992px) 90vw, 50vw" loading="lazy" />
        </div>
      </section>

      {/* 4. SECCIÓN EXPERTOS */}
      <section className="info-split reverse">
        <div className="info-img slide-in-left">
          <Img src="/furgon-heavy-duty-isuzu.webp" alt="Furgón para camión Isuzu terminado" sizes="(max-width: 992px) 90vw, 50vw" loading="lazy" />
        </div>
        <div className="info-text slide-in-right">
          <h2>Expertos en la fabricación de todo tipo de carrocerías</h2>
          <p>Desarrollamos soluciones logísticas a medida para el sector transporte. Fabricación eficiente, equipo especializado y procesos certificados que garantizan calidad en cada carrocería.</p>
        </div>
      </section>

      {/* 4.5 CONTADORES ESTADÍSTICOS */}
      <section className="stats-section scroll-animate">
        <div className="stat-item">
          <h2>100%</h2>
          <p>De calidad garantizada</p>
        </div>
        <div className="stat-item">
          <h2>+500</h2>
          <p>Clientes atendidos</p>
        </div>
        <div className="stat-item">
          <h2>+1000</h2>
          <p>Carrocerías entregadas</p>
        </div>
      </section>

      {/* 5. SLIDER DE PRODUCTOS */}
      <section className="products-slider-section scroll-animate">
        <div className="section-header-row">
          <h2>Nuestros Principales Productos</h2>
        </div>
        
        <div 
          className="slider-wrapper"
          onMouseEnter={() => dragProps.current.isHovering = true}
          onMouseLeave={() => dragProps.current.isHovering = false}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button className="slider-btn prev" aria-label="Anterior" onClick={() => scrollSlider(productsRef, 'left')}>
            <ChevronLeft size={24} />
          </button>
          
          <div 
            className="products-track interactive-track" 
            ref={productsRef}
            onMouseDown={(e) => handleMouseDown(e, productsRef)}
            onMouseLeave={() => handleMouseLeaveOrUp(productsRef)}
            onMouseUp={() => handleMouseLeaveOrUp(productsRef)}
            onMouseMove={(e) => handleMouseMove(e, productsRef)}
          >
            {displayProducts.map((product, index) => {
              const esCopia = index >= productLines.length; // repetidas solo para el bucle
              const coverImg = product.images && product.images.length > 0 ? product.images[0] : '/placeholder-camion.webp';
              
              return (
                <div key={`${product.id}-${index}`} className="product-tall-card" aria-hidden={esCopia}>
                  <Img src={coverImg} alt={product.title} sizes="280px" loading="lazy" />
                  <div className="card-overlay">
                    <h3>{product.title}</h3>
                    <Link to={`/proyecto/${product.id}`} className="btn-outline" tabIndex={esCopia ? -1 : undefined} onDragStart={(e) => e.preventDefault()}>
                      VER DETALLES →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <button className="slider-btn next" aria-label="Siguiente" onClick={() => scrollSlider(productsRef, 'right')}>
            <ChevronRight size={24} />
          </button>
        </div>
      </section>

      {/* 6. SLIDER DE MARCAS */}
      <section className="brands-slider-section scroll-animate">
        <h2>Trabajamos con todas las marcas de camiones</h2>
        <div 
          className="slider-wrapper brands-wrapper"
          onMouseEnter={() => dragProps.current.isHovering = true}
          onMouseLeave={() => dragProps.current.isHovering = false}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button className="slider-btn prev" aria-label="Anterior" onClick={() => scrollSlider(brandsRef, 'left')}>
            <ChevronLeft size={24} />
          </button>
          
          <div 
            className="brands-track interactive-track" 
            ref={brandsRef}
            onMouseDown={(e) => handleMouseDown(e, brandsRef)}
            onMouseLeave={() => handleMouseLeaveOrUp(brandsRef)}
            onMouseUp={() => handleMouseLeaveOrUp(brandsRef)}
            onMouseMove={(e) => handleMouseMove(e, brandsRef)}
          >
            {displayMarcas.map((marca, index) => (
              <div key={`${marca.name}-${index}`} className="brand-item" aria-hidden={index >= marcas.length}>
                <img src={marca.img} alt={marca.alt} loading="lazy" />
              </div>
            ))}
          </div>

          <button className="slider-btn next" aria-label="Siguiente" onClick={() => scrollSlider(brandsRef, 'right')}>
            <ChevronRight size={24} />
          </button>
        </div>
      </section>

      {/* 7. FORMULARIO DE CONTACTO */}
      <section className="contact-split-section">
        <h2 className="text-center scroll-animate">SOLICITA TU COTIZACIÓN</h2>
        <div className="contact-container">
          <div className="contact-image slide-in-left">
            <Img src="/baranda-comercial-blanca-canastilla.webp" alt="Camión con baranda metálica y canastilla" sizes="(max-width: 992px) 90vw, 45vw" loading="lazy" /> 
          </div>
          <div className="contact-form-wrapper slide-in-right">
            <form className="quote-form" onSubmit={handleQuoteSubmit}>
              <div className="form-row">
                <input type="text" name="nombre" placeholder="Nombre" value={formData.nombre} onChange={handleFormChange} required />
                <input type="email" name="email" placeholder="Correo electrónico" value={formData.email} onChange={handleFormChange} required />
              </div>
              <div className="form-row">
                <input type="tel" name="telefono" placeholder="Teléfono" value={formData.telefono} onChange={handleFormChange} required />
                <input type="text" name="ruc" placeholder="Razón social o RUC" value={formData.ruc} onChange={handleFormChange} required />
              </div>
              <textarea name="producto" placeholder="Producto en consulta" rows="4" value={formData.producto} onChange={handleFormChange} required></textarea>
              <button type="submit" className="btn-submit">Solicitar cotización</button>
            </form>
            <hr className="divider" />
            <a href="https://wa.me/51932528794" target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              Cotiza vía WhatsApp
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
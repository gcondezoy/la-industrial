import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import Img from './Img';
import './Navbar.scss';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    document.body.style.overflow = 'unset';
  }, [location]);

  const toggleMenu = () => {
    if (!menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    setMenuOpen(!menuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''} ${menuOpen ? 'menu-is-open' : ''}`}>
      <div className="container">
        
        <Link to="/" className="nav-logo">
          <Img src="/logo.webp" alt="Carrocerías La Industrial" sizes="200px" />
        </Link>

        <button
          type="button"
          className="menu-toggle"
          onClick={toggleMenu}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <div className={`nav-menu ${menuOpen ? 'active' : ''}`}>
          <div className="nav-links">
            <NavLink to="/" end>Inicio</NavLink>
            <NavLink to="/nosotros">Nosotros</NavLink>
            <NavLink to="/servicios">Servicios</NavLink>
            <NavLink to="/proyectos">Proyectos</NavLink>
            {/* El botón de contacto */}
            <Link to="/contacto" className="mobile-cta">
              Contáctanos
            </Link>
          </div>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
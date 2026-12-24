import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsApp from './components/WhatsApp';
import ScrollToTop from './components/ScrollToTop'; // <-- 1. Lo importas
import Home from './pages/Home';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Contact from './pages/Contact';
import About from './pages/About';
import ProjectDetail from './pages/ProjectDetail'; // (O la ruta donde lo hayas guardado)
import ProjectWork from './pages/ProjectWork';
import NotFound from './pages/NotFound';

// Todo menos el router: el pre-renderizado lo envuelve en un StaticRouter
export function AppContent() {
  return (
    <>
      <ScrollToTop /> {/* <-- 2. Lo colocas aquí arriba */}
      <Navbar />
      <main style={{ minHeight: '80vh' }}> 
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/nosotros" element={<About />} />
          <Route path="/servicios" element={<Services />} />
          <Route path="/proyectos" element={<Portfolio />} />
          <Route path="/contacto" element={<Contact />} />
          <Route path="/proyecto/:id" element={<ProjectDetail />} />
          <Route path="/proyecto/:id/:workId" element={<ProjectWork />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <WhatsApp />
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
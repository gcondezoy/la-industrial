import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import './ProjectDetail.scss';

const NotFound = () => (
  <div className="error-page">
    <Seo
      title="Página no encontrada | Carrocerías La Industrial"
      description="La página que buscas no existe o cambió de dirección."
      path="/404"
      noindex
    />
    <h1>Página no encontrada</h1>
    <p>La dirección no existe o cambió de lugar.</p>
    <Link to="/proyectos" className="back-btn">Ver el catálogo</Link>
  </div>
);

export default NotFound;

import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">🚀</span>
          NexusPro
        </Link>
        
        <ul className="navbar-menu">
          <li className="navbar-item">
            <Link to="/" className="navbar-link">Inicio</Link>
          </li>
          <li className="navbar-item">
            <Link to="/users" className="navbar-link">Gestión de Usuarios</Link>
          </li>
          <li className="navbar-item">
            <Link to="/contact" className="navbar-link">Contáctanos</Link>
          </li>
        </ul>

        <div className="navbar-auth">
          <Link to="/login" className="navbar-link-auth login">Ingresar</Link>
          <Link to="/register" className="navbar-link-auth register">Registrarse</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

import './Home.css';
import StatCard from '../../UI/StatCard';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Bienvenido a NexusPro</h1>
          <p>La plataforma de gestión empresarial más completa y eficiente</p>
          <Link to="/users" className="hero-btn">Comienza Ahora</Link>
        </div>
      </section>

      <section className="stats">
        <div className="stats-container">
          <StatCard 
            titulo="Usuarios Activos" 
            valor="1,234" 
            icono="👥"
            color="azul"
          />
          <StatCard 
            titulo="Proyectos" 
            valor="48" 
            icono="📊"
            color="verde"
          />
          <StatCard 
            titulo="Tareas Completadas" 
            valor="892" 
            icono="✅"
            color="naranja"
          />
          <StatCard 
            titulo="Soporte 24/7" 
            valor="100%" 
            icono="🎯"
            color="rojo"
          />
        </div>
      </section>

      <section className="features">
        <h2>Características Principales</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📋</div>
            <h3>Gestión de Usuarios</h3>
            <p>Administra tu equipo de trabajo de forma eficiente y centralizada.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Reportes Detallados</h3>
            <p>Visualiza análisis detallados y métricas en tiempo real.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Seguridad Garantizada</h3>
            <p>Tus datos están protegidos con los mejores estándares de seguridad.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Rendimiento Rápido</h3>
            <p>Interfaz optimizada para la máxima velocidad y eficiencia.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

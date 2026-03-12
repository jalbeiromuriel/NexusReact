import './StatCard.css';

const StatCard = ({ 
  titulo, 
  valor, 
  icono = '📊',
  color = 'azul'
}) => {
  return (
    <div className={`stat-card stat-card-${color}`}>
      <div className="stat-icono">{icono}</div>
      <div className="stat-contenido">
        <p className="stat-titulo">{titulo}</p>
        <h3 className="stat-valor">{valor}</h3>
      </div>
    </div>
  );
};

export default StatCard;

import './BadgeGenero.css';

const BadgeGenero = ({ genero }) => {
  const getClase = (genero) => {
    if (genero.toLowerCase() === 'masculino' || genero.toLowerCase() === 'm') {
      return 'badge-masculino';
    } else if (genero.toLowerCase() === 'femenino' || genero.toLowerCase() === 'f') {
      return 'badge-femenino';
    }
    return 'badge-otro';
  };

  return (
    <span className={`badge ${getClase(genero)}`}>
      {genero}
    </span>
  );
};

export default BadgeGenero;

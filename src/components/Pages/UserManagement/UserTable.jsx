import BadgeGenero from '../../UI/BadgeGenero';
import Button from '../../UI/Button';
import './UserTable.css';

const UserTable = ({ users, onEdit, onDelete }) => {
  if (!users || users.length === 0) {
    return (
      <div className="empty-state">
        <p>No hay usuarios registrados aún</p>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="user-table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Email</th>
            <th>Teléfono</th>
            <th>Género</th>
            <th>Departamento</th>
            <th>Salario</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, index) => (
            <tr key={user.id} className={index % 2 === 0 ? 'even' : 'odd'}>
              <td>{user.nombre} {user.apellido}</td>
              <td>{user.email}</td>
              <td>{user.telefono}</td>
              <td>
                <BadgeGenero genero={user.genero} />
              </td>
              <td>{user.departamento}</td>
              <td>${parseInt(user.salario).toLocaleString('es-CO')}</td>
              <td className="actions">
                <Button 
                  variant="primary" 
                  onClick={() => onEdit(user.id)}
                  className="btn-small"
                >
                  Editar
                </Button>
                <Button 
                  variant="danger" 
                  onClick={() => onDelete(user.id)}
                  className="btn-small"
                >
                  Eliminar
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;

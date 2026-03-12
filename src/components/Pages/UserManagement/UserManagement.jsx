import { useState, useEffect } from 'react';
import UserForm from './UserForm';
import UserTable from './UserTable';
import './UserManagement.css';

const API_URL = "http://localhost:5000/users";

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);

  // FUNCIÓN PARA TRAER USUARIOS DE LA BD
  const fetchUsers = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error("Error cargando usuarios:", error);
    }
  };

  // Se ejecuta una sola vez al abrir la página
  useEffect(() => {
    const controller = new AbortController();

    fetch(API_URL, { signal: controller.signal })
       .then((response) => response.json())
      .then((data) => {
        setUsers(data);
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          console.error("Error cargando usuarios:", error);
        }
      });

    return () => {
      controller.abort();
    };
  }, []);

  // FUNCIÓN PARA AGREGAR (POST)
  const handleAddUser = async (newUser) => {
    try {
      await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newUser)
      });
      fetchUsers(); // Refresca la tabla automáticamente
    } catch (error) {
      console.error("Error al guardar:", error);
    }
  };

  // FUNCIÓN PARA ACTUALIZAR (PUT)
  const handleUpdateUser = async (updatedUser) => {
    if (!editingUser) return;

    try {
      await fetch(`${API_URL}/${editingUser.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...updatedUser, id: editingUser.id })
      });
      setEditingUser(null);
      fetchUsers();
    } catch (error) {
      console.error("Error al actualizar:", error);
    }
  };

  // FUNCIÓN PARA ELIMINAR (DELETE)
  const handleDeleteUser = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este usuario?')) {
      try {
        await fetch(`${API_URL}/${id}`, {
          method: 'DELETE'
        });
        fetchUsers(); // Refresca la tabla automáticamente
      } catch (error) {
        console.error("Error al eliminar:", error);
      }
    }
  };

  // FUNCIÓN PARA EDITAR - Carga datos en el formulario
  const handleEditUser = (id) => {
    const userToEdit = users.find((user) => String(user.id) === String(id));
    if (!userToEdit) return;

    setEditingUser(userToEdit);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingUser(null);
  };

  return (
    <div className="management-container">
      <h2>Gestión de Usuarios</h2>
      <UserForm
        onSubmit={editingUser ? handleUpdateUser : handleAddUser}
        initialData={editingUser}
        onCancel={handleCancelEdit}
      />
      <hr />
      <UserTable 
        users={users} 
        onEdit={handleEditUser}
        onDelete={handleDeleteUser}
      />
    </div>
  );
};

export default UserManagement;
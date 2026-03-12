import { useEffect, useState } from 'react';
import Button from '../../UI/Button';
import Input from '../../UI/Input';
import './UserForm.css';

const EMPTY_FORM = {
  nombre: '',
  apellido: '',
  email: '',
  telefono: '',
  genero: 'Masculino',
  departamento: '',
  salario: ''
};

const UserForm = ({ onSubmit, initialData = null, onCancel }) => {
  const [formData, setFormData] = useState(initialData || EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const isEditing = Boolean(initialData);

  useEffect(() => {
    setFormData(initialData || EMPTY_FORM);
    setErrors({});
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.nombre) newErrors.nombre = 'El nombre es obligatorio';
    if (!formData.apellido) newErrors.apellido = 'El apellido es obligatorio';
    if (!formData.email) newErrors.email = 'El email es obligatorio';
    if (formData.email && !formData.email.includes('@')) newErrors.email = 'Email inválido';
    if (!formData.telefono) newErrors.telefono = 'El teléfono es obligatorio';
    if (!formData.departamento) newErrors.departamento = 'El departamento es obligatorio';
    if (!formData.salario) newErrors.salario = 'El salario es obligatorio';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    await onSubmit(formData);

    if (!isEditing) {
      setFormData(EMPTY_FORM);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="user-form">
      <div className="form-row">
        <div className="form-group">
          <Input
            label="Nombre"
            type="text"
            name="nombre"
            placeholder="Juan"
            value={formData.nombre}
            onChange={handleChange}
          />
          {errors.nombre && <span className="error-msg">{errors.nombre}</span>}
        </div>

        <div className="form-group">
          <Input
            label="Apellido"
            type="text"
            name="apellido"
            placeholder="Pérez"
            value={formData.apellido}
            onChange={handleChange}
          />
          {errors.apellido && <span className="error-msg">{errors.apellido}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <Input
            label="Email"
            type="email"
            name="email"
            placeholder="juan@example.com"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <span className="error-msg">{errors.email}</span>}
        </div>

        <div className="form-group">
          <Input
            label="Teléfono"
            type="tel"
            name="telefono"
            placeholder="+57 300 000 0000"
            value={formData.telefono}
            onChange={handleChange}
          />
          {errors.telefono && <span className="error-msg">{errors.telefono}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="genero">Género</label>
          <select
            name="genero"
            value={formData.genero}
            onChange={handleChange}
            className="select-input"
          >
            <option value="Masculino">Masculino</option>
            <option value="Femenino">Femenino</option>
            <option value="Otro">Otro</option>
          </select>
        </div>

        <div className="form-group">
          <Input
            label="Departamento"
            type="text"
            name="departamento"
            placeholder="Sistemas"
            value={formData.departamento}
            onChange={handleChange}
          />
          {errors.departamento && <span className="error-msg">{errors.departamento}</span>}
        </div>
      </div>

      <div className="form-group">
        <Input
          label="Salario"
          type="number"
          name="salario"
          placeholder="2500000"
          value={formData.salario}
          onChange={handleChange}
        />
        {errors.salario && <span className="error-msg">{errors.salario}</span>}
      </div>

      <div className="form-actions">
        <Button type="submit" variant="primary" className="submit-btn">
          {isEditing ? 'Actualizar Usuario' : 'Agregar Usuario'}
        </Button>

        {isEditing && (
          <Button type="button" variant="secondary" className="submit-btn" onClick={onCancel}>
            Cancelar Edición
          </Button>
        )}
      </div>
    </form>
  );
};

export default UserForm;

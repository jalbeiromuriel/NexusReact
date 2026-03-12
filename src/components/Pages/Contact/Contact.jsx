import './Contact.css';
import Button from '../../UI/Button';
import Input from '../../UI/Input';
import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    asunto: '',
    mensaje: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.nombre) newErrors.nombre = 'El nombre es obligatorio';
    if (!formData.email) newErrors.email = 'El email es obligatorio';
    if (formData.email && !formData.email.includes('@')) newErrors.email = 'Email inválido';
    if (!formData.asunto) newErrors.asunto = 'El asunto es obligatorio';
    if (!formData.mensaje) newErrors.mensaje = 'El mensaje es obligatorio';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    console.log('Mensaje enviado:', formData);
    alert('¡Mensaje enviado exitosamente!');
    setFormData({
      nombre: '',
      email: '',
      asunto: '',
      mensaje: ''
    });
  };

  return (
    <div className="contact">
      <div className="contact-header">
        <h1>Contáctanos</h1>
        <p>Estamos aquí para ayudarte. Envíanos un mensaje y te responderemos en breve.</p>
      </div>

      <div className="contact-container">
        <div className="contact-info">
          <div className="info-card">
            <div className="info-icon">📍</div>
            <h3>Dirección</h3>
            <p>Cali, Valle del Cauca<br />Colombia</p>
          </div>

          <div className="info-card">
            <div className="info-icon">📞</div>
            <h3>Teléfono</h3>
            <p>+57 (2) 555-0123<br />+57 300 000 0000</p>
          </div>

          <div className="info-card">
            <div className="info-icon">📧</div>
            <h3>Email</h3>
            <p>info@nexuspro.com<br />soporte@nexuspro.com</p>
          </div>

          <div className="info-card">
            <div className="info-icon">⏰</div>
            <h3>Horario</h3>
            <p>Lunes - Viernes: 8AM - 6PM<br />Sábado: 9AM - 2PM</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-row">
            <div className="form-group">
              <Input
                label="Nombre"
                type="text"
                name="nombre"
                placeholder="Tu nombre"
                value={formData.nombre}
                onChange={handleChange}
              />
              {errors.nombre && <span className="error-msg">{errors.nombre}</span>}
            </div>

            <div className="form-group">
              <Input
                label="Email"
                type="email"
                name="email"
                placeholder="tu@email.com"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <span className="error-msg">{errors.email}</span>}
            </div>
          </div>

          <div className="form-group">
            <Input
              label="Asunto"
              type="text"
              name="asunto"
              placeholder="¿En qué te podemos ayudar?"
              value={formData.asunto}
              onChange={handleChange}
            />
            {errors.asunto && <span className="error-msg">{errors.asunto}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="mensaje">Mensaje</label>
            <textarea
              name="mensaje"
              id="mensaje"
              placeholder="Cuéntanos tu consulta..."
              value={formData.mensaje}
              onChange={handleChange}
              rows="6"
              className="textarea"
            ></textarea>
            {errors.mensaje && <span className="error-msg">{errors.mensaje}</span>}
          </div>

          <Button type="submit" variant="primary" className="submit-btn">
            Enviar Mensaje
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Contact;

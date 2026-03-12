<<<<<<< HEAD
# Especificaciones del Proyecto: NexusPro

## 1. Contexto General
NexusPro es una plataforma de gestión empresarial. El objetivo es un MVP funcional en React con arquitectura modular y escalable para futura conexión a BD.

## 2. Estructura de Carpetas (Arquitectura)
- [cite_start]`src/components/Common/`: Componentes globales (Navbar [cite: 1, 13][cite_start], Footer [cite: 23, 39, 94]).
- [cite_start]`src/components/UI/`: Átomos reutilizables (Button, Input, BadgeGenero, StatCard [cite: 11, 15, 18]).
- `src/pages/`: Directorios independientes por vista:
    - [cite_start]`/Home`: [cite: 1-23]
    - [cite_start]`/Login`: [cite: 24-39]
    - [cite_start]`/UserManagement`: Incluye UserForm y UserTable [cite: 40-92]
    - [cite_start]`/Contact`: [cite: 95-115]

## 3. Definición de Datos y Formulario (Página 3)
[cite_start]El `UserForm` [cite: 41-63] debe manejar los siguientes tipos de entrada para la BD:
- [cite_start]Identificación: `number` [cite: 43]
- [cite_start]Apellidos/Nombres: `text` [cite: 49, 50]
- [cite_start]Correo: `email` [cite: 60]
- [cite_start]Género: `select` (Opciones: Masculino, Femenino) [cite: 45]
- [cite_start]Edad: `number` [cite: 53]
- [cite_start]Usuario: `text` [cite: 55]
- [cite_start]Contraseña: `password` (Validación: min. 6 caracteres) [cite: 62, 63]

## 4. Lógica de Componentes Reutilizables
- [cite_start]**Navbar:** Debe contener enlaces de navegación: Ingresar, Registrar, Contáctanos[cite: 19, 20, 21].
- [cite_start]**UserTable:** Molde dinámico para renderizar el listado [cite: 48, 65-72].
- [cite_start]**BadgeGenero:** Componente visual que recibe la prop `tipo` y cambia de color (Azul/Rosa) según el valor[cite: 78, 88].

## 5. Requerimientos de React
- Uso de **Props** para comunicación Padre-Hijo.
- Uso de **useState** para manejar el array de usuarios en la tabla.
- Separación estricta de lógica (JSX) y estilos (CSS).

## 6. Referencia Visual (Maquetación)
- **Documento de Referencia:** `maqueta BD.pdf`
- **Guía de Estilo:**
    - [cite_start]Fondos oscuros (Dark Mode) con tarjetas blancas para formularios[cite: 24, 40, 95].
    - [cite_start]Botones principales en azul con texto blanco[cite: 10, 34, 47, 111].
    - [cite_start]Tabla de usuarios con filas alternadas y badges de colores para género (Azul/Rosa)[cite: 78, 88].
- [cite_start]**Fidelidad:** El desarrollo debe seguir la jerarquía visual del PDF, manteniendo los textos exactos de los encabezados y placeholders[cite: 3, 27, 41, 97].
=======
# NexusReact
>>>>>>> 84293512f40e82c313e8690b8d8e813e8bee3a08

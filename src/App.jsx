import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// Componentes Common
import Navbar from './components/Common/Navbar';
import Footer from './components/Common/Footer';

// Páginas
import Home from './components/Pages/Home/Home';
import Login from './components/Pages/Login/Login';
import Contact from './components/Pages/Contact/Contact';

// Páginas de Gestión de Usuarios
import UserManagement from './components/Pages/UserManagement/UserManagement';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Login />} />
            <Route path="/users" element={<UserManagement />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}

export default App;

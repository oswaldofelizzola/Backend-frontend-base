/**
 * Este es el componente principal de la aplicación React.
 * Sirve como demostración de cómo el frontend interactúa con el backend de Django.
 * Está diseñado con un enfoque moderno y preparado como plantilla para proyectos futuros.
 */
import { useState, useEffect } from 'react';
import { Rocket, Server, Code, CheckCircle, ArrowRight } from 'lucide-react';

function App() {
  // Estados para manejar los datos, la carga y los errores
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Al montar el componente, realizamos una petición GET a la API de Django
    fetch('http://localhost:8000/api/hello-world/')
      .then(response => {
        if (!response.ok) {
          throw new Error(`Respuesta de red no válida: ${response.status}`);
        }
        return response.json();
      })
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error al obtener datos de la API:', error);
        setError(error.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="container">
      <div className="card">
        <header className="header">
          <div className="icon-wrapper">
            <Rocket className="icon bounce" />
          </div>
          <h1>Django + React Framework</h1>
          <p className="subtitle">Una base sólida y premium para tus futuros proyectos</p>
        </header>

        {/* Sección de estado de la conexión */}
        <section className="status-section">
          <h2>Estado de la Conexión API</h2>

          {loading ? (
            <div className="status loading">
              <div className="spinner"></div>
              <span>Conectando con el Backend...</span>
            </div>
          ) : error ? (
            <div className="status error">
              <div className="error-icon">⚠️</div>
              <span>Error de conexión: Verifica que tu servidor Django esté corriendo. ({error})</span>
            </div>
          ) : (
            <div className="status success">
              <CheckCircle className="success-icon pulse" />
              <div className="message-box">
                <span className="label">Respuesta del Backend:</span>
                <span className="message-content">"{data?.message}"</span>
              </div>
            </div>
          )}
        </section>

        {/* Información del stack tecnológico */}
        <section className="stack-info">
          <div className="stack-item">
            <Server className="stack-icon" />
            <div className="stack-text">
              <h3>Backend (Django)</h3>
              <p>API REST rápida y segura. Base de datos SQLite y entorno virtual Python listo.</p>
            </div>
          </div>
          <ArrowRight className="arrow-icon" />
          <div className="stack-item">
            <Code className="stack-icon" />
            <div className="stack-text">
              <h3>Frontend (React)</h3>
              <p>Vite superrápido. Estilos modernos sin librerías pesadas e integración suave.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default App;

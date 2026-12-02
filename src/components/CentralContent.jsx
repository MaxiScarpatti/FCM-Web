import React from 'react';
import { Link } from 'react-router-dom';
import fondoImg from '../img_fondo.jpeg';

const events = [
  { date: '17 y 18/10', name: 'MX Sur Cordobés — Laboulaye' },
  { date: '24 y 25/10', name: '8° Fecha MX Prov. — La Quinta' },
  { date: '31/10 y 1/11', name: 'Rally Traslasierra — La Cruz' },
];

function CentralContent() {
  return (
    <>
      {/* Hero */}
      <div className="central-content">
        <img src={fondoImg} alt="Piloto en acción" className="hero-bg-img" />
        <div className="hero-gradient" />
        <div className="hero-speed-lines" />

        <div className="hero-content">
          <p className="hero-eyebrow">Calendario · Octubre 2026</p>
          <h1 className="hero-title">Temporada<br />2026</h1>

          <div className="hero-events">
            {events.map((ev, i) => (
              <div key={i} className="hero-event">
                <span className="hero-event-date">{ev.date}</span>
                <span className="hero-event-name">{ev.name}</span>
              </div>
            ))}
          </div>

          <div className="hero-buttons">
            <a
              href="https://app.fedcordmot.com.ar/#/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-hero-primary"
            >
              Credencial Digital
            </a>
            <Link to="/requisitospilotos" className="btn-hero-secondary">
              Requisitos pilotos
            </Link>
          </div>
        </div>
      </div>

      {/* Ticker strip */}
      <div className="news-ticker">
        <div className="ticker-item">
          <span className="ticker-dot" />
          <span className="ticker-text"><strong>Próximo:</strong> 24 y 25/10 · 8° Fecha MX Prov., MX Park La Quinta</span>
        </div>
        <div className="ticker-item">
          <span className="ticker-dot" />
          <span className="ticker-text"><strong>Próximamente:</strong> 31/10 y 1/11 · Rally Traslasierra, La Cruz</span>
        </div>
      </div>
    </>
  );
}

export default CentralContent;
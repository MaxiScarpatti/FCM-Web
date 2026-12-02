import React from 'react';
import { FaFilePdf } from 'react-icons/fa';

const reglamentosMX = [
  { nombre: 'Reglamento Motocross Cordobés 2026', archivo: 'Reglamento Motocross cordobes 2026.pdf' },
];

function ReglamentoMX() {
  return (
    <div className="reglamento-page">

      <div className="reglamento-hero">
        <div className="reglamento-hero-tag">Motocross</div>
        <h1>Reglamento 2026</h1>
        <p>Descargá el reglamento oficial en formato PDF antes de participar en cualquier fecha.</p>
      </div>

      <div className="reglamento-grid">
        {reglamentosMX.map((reg, i) => (
          <a
            key={i}
            href={`/docs/motocross/${reg.archivo}`}
            target="_blank"
            rel="noopener noreferrer"
            className="reglamento-card"
          >
            <div className="reglamento-card-icon">
              <FaFilePdf />
            </div>
            <div className="reglamento-card-info">
              <span className="reglamento-card-name">{reg.nombre}</span>
              <span className="reglamento-card-action">Abrir PDF →</span>
            </div>
          </a>
        ))}
      </div>

    </div>
  );
}

export default ReglamentoMX;
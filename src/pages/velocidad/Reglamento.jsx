import React from 'react';
import { FaFilePdf } from 'react-icons/fa';

const reglamentos = [
  { nombre: 'Reglamento General',          archivo: 'GENERAL.pdf' },
  { nombre: 'Reg. Téc. 110 Standard',      archivo: 'RegTec110Standard.pdf' },
  { nombre: 'Reg. Téc. 110 CAM',           archivo: 'RegTec110CAM.pdf' },
  { nombre: 'Reg. Téc. 110 LIBRE',         archivo: 'RegTec110LIBRE.pdf' },
  { nombre: 'Reg. Téc. 125 Internacional', archivo: 'RegTec125Internacional.pdf' },
  { nombre: 'Reg. Téc. 450 Internacional', archivo: 'RegTec450Internacional.pdf' },
  { nombre: 'Reg. Téc. Escuela 50',        archivo: 'RegTecEscuela50.pdf' },
  { nombre: 'Reg. Téc. Promo Menor',       archivo: 'RegTecPromoMenor.pdf' },
  { nombre: 'Reg. Téc. Standard 50cc',     archivo: 'RegTecStandard50cc.pdf' },
  { nombre: 'Reg. Técnico Fuerza Libre',   archivo: 'RegTecnicoFuerzaLibre.pdf' },
];

function ReglamentoVelocidad() {
  return (
    <div className="reglamento-page">

      <div className="reglamento-hero">
        <div className="reglamento-hero-tag">Velocidad</div>
        <h1>Reglamentos 2026</h1>
        <p>Descargá el reglamento de tu categoría en formato PDF. Hacé clic en el que necesitás.</p>
      </div>

      <div className="reglamento-grid">
        {reglamentos.map((reg, i) => (
          <a
            key={i}
            href={`/docs/velocidad/${reg.archivo}`}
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

export default ReglamentoVelocidad;

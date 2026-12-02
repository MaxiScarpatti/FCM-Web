import React from 'react';

const TrophyIcon = () => (
  <svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" strokeWidth="1.5" fill="none">
    <path d="M8 21h8M12 17v4M7 4H4a1 1 0 00-1 1v3a4 4 0 004 4h1M17 4h3a1 1 0 011 1v3a4 4 0 01-4 4h-1" />
    <path d="M7 4h10v8a5 5 0 01-10 0V4z" />
  </svg>
);

const FlagIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none">
    <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7" />
  </svg>
);

function ResultadosPage({ disciplina, color }) {
  const accentColor = color || '#f90';

  return (
    <div className="resultados-page">

      <div className="resultados-hero" style={{ borderTopColor: accentColor }}>
        <div className="resultados-hero-tag" style={{ color: accentColor, background: `${accentColor}18`, border: `1px solid ${accentColor}55` }}>
          {disciplina}
        </div>
        <h1>Resultados 2026</h1>
        <p>Los resultados de cada fecha se publicarán aquí una vez finalizada la competencia.</p>
      </div>

      <div className="resultados-empty">
        <div className="resultados-empty-icon" style={{ color: accentColor, background: `${accentColor}12` }}>
          <TrophyIcon />
        </div>
        <h2 className="resultados-empty-title">Temporada en curso</h2>
        <p className="resultados-empty-desc">
          Todavía no hay resultados publicados para esta disciplina.<br />
          Volvé después de cada fecha para ver las clasificaciones.
        </p>
        <div className="resultados-empty-hint">
          <FlagIcon />
          <span>Los resultados se cargan dentro de las 48 hs de cada competencia</span>
        </div>
      </div>

    </div>
  );
}

export default ResultadosPage;
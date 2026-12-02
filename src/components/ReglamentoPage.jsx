import React from 'react';

const FileIcon = () => (
  <svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" strokeWidth="1.5" fill="none">
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
    <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
  </svg>
);

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
);

function ReglamentoPage({ disciplina, reglamentos = [] }) {
  const tieneReglamentos = reglamentos.length > 0;

  return (
    <div className="reglamento-page">

      <div className="reglamento-hero">
        <div className="reglamento-hero-tag">{disciplina}</div>
        <h1>Reglamentos 2026</h1>
        <p>
          {tieneReglamentos
            ? 'Descargá el reglamento de tu categoría en formato PDF.'
            : 'Los reglamentos de esta disciplina estarán disponibles próximamente.'}
        </p>
      </div>

      {tieneReglamentos ? (
        <div className="reglamento-grid">
          {reglamentos.map((reg, i) => (
            <a
              key={i}
              href={reg.href}
              target="_blank"
              rel="noopener noreferrer"
              className="reglamento-card"
            >
              <div className="reglamento-card-icon">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                  <path d="M12 2C9.8 2 8 3.8 8 6s1.8 4 4 4 4-1.8 4-4-1.8-4-4-4zm0 10c-4.4 0-8 1.8-8 4v2h16v-2c0-2.2-3.6-4-8-4z" />
                </svg>
              </div>
              <div className="reglamento-card-info">
                <span className="reglamento-card-name">{reg.nombre}</span>
                <span className="reglamento-card-action">Abrir PDF →</span>
              </div>
            </a>
          ))}
        </div>
      ) : (
        <div className="resultados-empty">
          <div className="resultados-empty-icon" style={{ color: '#f90', background: 'rgba(255,153,0,0.12)' }}>
            <FileIcon />
          </div>
          <h2 className="resultados-empty-title">Próximamente</h2>
          <p className="resultados-empty-desc">
            Todavía no hay reglamentos publicados para esta disciplina.<br />
            Se cargarán antes del inicio de la temporada.
          </p>
          <div className="resultados-empty-hint">
            <ClockIcon />
            <span>El reglamento se publicará antes del comienzo de la temporada</span>
          </div>
        </div>
      )}

    </div>
  );
}

export default ReglamentoPage;
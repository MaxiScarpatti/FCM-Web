import React, { useState } from 'react';
import newsImage11 from '../noticia11.jpeg';
import newsImage12 from '../noticia13.jpeg';
import newsImage13 from '../noticia12.jpeg';
import newsImage5 from '../noticia5.jpg';
import newsImage6 from '../noticia6.jpg';

const proximasFechas = [
  { fecha: '17 y 18/10', evento: 'MX Sur Cordobés', lugar: 'Laboulaye' },
  { fecha: '24 y 25/10', evento: '8° Fecha MX Provincial', lugar: 'MX Park La Quinta' },
  { fecha: '31/10 y 1/11', evento: 'Rally Traslasierra', lugar: 'La Cruz' },
];

function NewsSection() {
  const [selectedNews, setSelectedNews] = useState(null);

  const news = [
    {
      id: 12,
      tag: 'Motocross',
      title: '8° Fecha MX Provincial — MX Park La Quinta',
      imageUrl: newsImage12,
      imagePosition: 'center 20%',
      description: '24 y 25 de octubre. Octava fecha del Campeonato MX Provincial Cordobés en el MX Park La Quinta.'
    },
    {
      id: 11,
      tag: 'Motocross',
      title: 'MX Sur Cordobés — Laboulaye',
      imageUrl: newsImage11,
      description: '17 y 18 de octubre en el Auto Moto Club Ricardo Risatti, Laboulaye. Entrada $10.000 (válida para los 2 días), estacionamiento $5.000, servicio de cantina y música en vivo. Categorías: Minicross, Mx Principiantes A-B, Mx Promocional, Mx3 A, Mx3 B, Mx3 C, Mx3 Promocional, Junior y Mx2-Mx1.'
    },
    {
      id: 13,
      tag: 'Rally',
      title: 'Rally Traslasierra llega a La Cruz',
      imageUrl: newsImage13,
      description: '31 de octubre y 1 de noviembre. Próxima fecha del Rally Traslasierra en La Cruz.'
    },
    { id: 5, tag: 'Institucional', title: 'EMMAC renovado y digital este 2026', imageUrl: newsImage5, description: 'Encontrá más info en la nota' },
    { id: 6, tag: 'Licencias', title: 'Licencia Deportiva por entrenamiento', imageUrl: newsImage6, link: 'https://deportes.cba.gov.ar/tramites/solicitud-de-licencia-deportiva/', description: 'Encontrá más info en el link' }
  ];

  const [featured, ...rest] = news;

  return (
    <>
      <section className="news-section">
        <div className="news-section-header">
          <span className="section-eyebrow">Novedades</span>
          <div className="section-rule" />
        </div>

        <div className="news-grid-featured" style={{ alignItems: 'start' }}>
          {/* Card destacada */}
          <div
            className="news-card"
            style={{ alignSelf: 'start', overflow: 'hidden', borderRadius: '12px', cursor: 'pointer', boxShadow: '0 2px 8px rgba(0,0,0,0.12)', transition: 'transform 0.2s, box-shadow 0.2s' }}
            onClick={() => featured.link ? window.open(featured.link, '_blank') : setSelectedNews(featured)}
          >
            <div style={{ position: 'relative', height: '400px', overflow: 'hidden' }}>
              <img src={featured.imageUrl} alt={featured.title} style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: featured.imagePosition || 'center', display: 'block' }} />
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.3) 50%, transparent 100%)', padding: '14px 16px' }}>
                {featured.tag && <span className="news-tag">{featured.tag}</span>}
                <h3 className="news-card-title">{featured.title}</h3>
              </div>
            </div>
          </div>

          {/* Grid secundario */}
          <div className="news-grid-secondary">
            {rest.map((item) => (
              <div key={item.id} className="news-card news-card--secondary" onClick={() => item.link ? window.open(item.link, '_blank') : setSelectedNews(item)}>
                <div className="news-card-img-wrap">
                  <img src={item.imageUrl} alt={item.title} className="news-card-img" style={item.imagePosition ? { objectPosition: item.imagePosition } : undefined} />
                  <div className="news-card-overlay" />
                </div>
                <div className="news-card-body">
                  {item.tag && <span className="news-tag">{item.tag}</span>}
                  <h3 className="news-card-title">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Próximas fechas — todo inline */}
      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1.5rem 3rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '1.25rem' }}>
          <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '13px', fontWeight: '600', letterSpacing: '2.5px', textTransform: 'uppercase', color: '#3a3a3a', whiteSpace: 'nowrap', paddingLeft: '12px', borderLeft: '3px solid #ff9900' }}>
            Próximas fechas · Octubre 2026
          </span>
          <div style={{ flex: 1, height: '1px', background: '#ccc' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '12px' }}>
          {proximasFechas.map((f, i) => (
            <div key={i} style={{ background: '#fff', border: '1px solid #e0ddd8', borderLeft: '3px solid #ff9900', borderRadius: '8px', padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '14px' }}>
              <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '13px', fontWeight: '700', color: '#ff9900', background: 'rgba(255,153,0,0.15)', border: '1px solid rgba(255,153,0,0.35)', padding: '4px 10px', borderRadius: '4px', whiteSpace: 'nowrap', minWidth: '80px', textAlign: 'center', letterSpacing: '0.3px' }}>
                {f.fecha}
              </span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: '14px', fontWeight: '700', textTransform: 'uppercase', color: '#0a0a0a', letterSpacing: '0.3px', lineHeight: '1.2' }}>
                  {f.evento}
                </span>
                <span style={{ fontSize: '12px', color: '#888', fontFamily: "'Barlow Condensed', sans-serif", textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  {f.lugar}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modal */}
      {selectedNews && (
        <div className="news-modal" onClick={() => setSelectedNews(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-button" onClick={() => setSelectedNews(null)} aria-label="Cerrar">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.5" fill="none">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
            <div className="modal-body">
              {selectedNews.id === 5 ? (
                <>
                  <h3 className="modal-title">EMMAC: a partir del 2026 tendrá vencimiento unificado y se implementará la versión digital</h3>
                  <p className="modal-meta">30/12/2025 · Institucional</p>
                  <p>A partir del 1 de enero de 2026 se incorporan cambios en el perfil de médicos habilitados para realizar el examen. Además, se establece un nuevo criterio de vigencia, que lo alinea a la fecha de cumpleaños del deportista.</p>
                  <p>La versión digital se implementará a partir de marzo de 2026, tras haber cumplimentado las etapas de pruebas y capacitaciones de los efectores.</p>
                  <p>El Examen Médico para la Mediana y Alta Competencia (EMMAC) constituye un dispositivo sanitario único en la Argentina: la provincia de Córdoba es actualmente la única jurisdicción del país que exige de manera obligatoria un examen específico para deportistas de mediano y alto rendimiento a cargo de profesionales idóneos en la materia.</p>
                  <h4>Actualización del perfil de médicos habilitados</h4>
                  <p>A partir del 1 de enero de 2026, el EMMAC incorporará una actualización en relación con los médicos efectores habilitados para realizar el examen médico de aptitud deportiva.</p>
                  <p>Por lo anterior, a partir del 2026 el EMMAC será realizado únicamente por profesionales que cuenten con la especialidad en medicina del deporte, acreditada por el Consejo de Médicos de la Provincia de Córdoba.</p>
                  <h4>Implementación de EMMAC Digital</h4>
                  <p>El EMMAC Digital se implementará a partir de marzo de 2026. Actualmente, el sistema se encuentra en la última etapa de pruebas y capacitaciones.</p>
                  <h4>Unificación de vencimientos según la fecha de cumpleaños</h4>
                  <p>Con la implementación del EMMAC Digital, la vigencia dejará de estimarse en función del día del examen y pasará a coincidir con la fecha de cumpleaños del deportista.</p>
                  <p>Para garantizar una transición ordenada, se establecerá el 30 de junio como fecha de corte.</p>
                </>
              ) : (
                <>
                  <img src={selectedNews.imageUrl} alt={selectedNews.title} className="modal-image" />
                  <h3 className="modal-title">{selectedNews.title}</h3>
                  <p>{selectedNews.description}</p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default NewsSection;
import React from 'react';
import listadoPdf from '../medicos-efectores-enero2026.pdf';
import condicionesPdf from '../condiciones_prestacion_2026.pdf';
import responsabilidadPdf from '../RESPONSABILIDAD CIVIL TEMPORADA 2026.pdf';
import autorizacionMenores from '../autorizacion_menores.pdf';

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none">
    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);
const IdIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none">
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <path d="M16 10h2M16 14h2M6 10h6M6 14h4" />
  </svg>
);
const UserIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none">
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 11a4 4 0 100-8 4 4 0 000 8z" />
  </svg>
);
const ShieldIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);
const HeartIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none">
    <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
  </svg>
);
const BookIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none">
    <path d="M4 19.5A2.5 2.5 0 016.5 17H20M4 19.5A2.5 2.5 0 004 17V4h16v13H6.5" />
  </svg>
);

const requisitos = [
  {
    icon: <CheckIcon />,
    title: 'Examen EMMAC',
    desc: 'Examen Médico para la Mediana y Alta Competencia. Obligatorio para todos los pilotos.',
    action: { label: 'Descargar Prestadores 2026', href: listadoPdf },
  },
  {
    icon: <IdIcon />,
    title: 'Solicitud de piloto',
    desc: 'Completar la solicitud con todos los datos y/o cargar la Credencial Digital.',
    action: { label: 'Credencial Digital', href: 'http://app.fedcordmot.com.ar/#/', external: true },
  },
  {
    icon: <UserIcon />,
    title: 'Autorización menores',
    desc: 'Formulario firmado por el tutor legal. Obligatorio para pilotos menores de edad.',
    action: { label: 'Descargar formulario', href: autorizacionMenores },
  },
  {
    icon: <ShieldIcon />,
    title: 'Responsabilidad civil',
    desc: 'Declaración de responsabilidad civil de la temporada 2026, firmada.',
    action: { label: 'Descargar documento', href: responsabilidadPdf },
  },
  {
    icon: <HeartIcon />,
    title: 'Seguro médico',
    desc: 'Condiciones del seguro médico firmadas antes de participar en cualquier fecha.',
    action: { label: 'Descargar ficha', href: condicionesPdf },
  },
  {
    icon: <BookIcon />,
    title: 'Reglamento',
    desc: 'Conocer y cumplir con el reglamento establecido por la Federación para la temporada.',
  },
];

function RequisitosPilotos() {
  return (
    <div className="requisitos-page">

      {/* Hero banner */}
      <div className="requisitos-hero">
        <h1>Requisitos para competir</h1>
        <p>Toda la documentación necesaria para inscribirse y participar en los campeonatos 2026</p>
      </div>

      {/* Grid de cards */}
      <div className="req-grid">
        {requisitos.map((req, i) => (
          <div key={i} className="req-card">
            <div className="req-icon">{req.icon}</div>
            <div className="req-card-title">{req.title}</div>
            <div className="req-card-desc">{req.desc}</div>
            {req.action && (
              <a
                href={req.action.href}
                target="_blank"
                rel="noopener noreferrer"
                className="req-card-link"
              >
                {req.action.label} →
              </a>
            )}
          </div>
        ))}
      </div>

    </div>
  );
}

export default RequisitosPilotos;
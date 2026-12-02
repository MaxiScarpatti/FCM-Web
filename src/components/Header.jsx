import React from 'react';
import logo from '../logonuevo.jpg';

function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="header-accent-line" />
        <a href="/" className="header-logo-link">
          <img src={logo} alt="Federación Cordobesa de Motociclismo" className="header-logo" />
        </a>
        <div className="header-accent-line" />
      </div>
    </header>
  );
}

export default Header;
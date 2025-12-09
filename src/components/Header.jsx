import React, { useState } from 'react';

/**
 * Componente Header - Navegação principal fixa no topo
 * Inclui logo, menu de navegação e botão de CTA
 */
function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <div className="logo">
            <img
              src="/images/logo dottech branca.jpg"
              alt="DotChat Logo"
              className="logo-image"
            />
          </div>

          {/* Botão hambúrguer para mobile */}
          <button
            className="mobile-menu-toggle"
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          {/* Navegação */}
          <nav className={`nav ${mobileMenuOpen ? 'nav-open' : ''}`}>
            <a href="#home" className="nav-link">Home</a>
            <a href="#sobre" className="nav-link">Sobre</a>
            <a href="#solucoes" className="nav-link">Soluções</a>
            <a href="#planos" className="nav-link">Planos</a>
            <a href="#integracoes" className="nav-link">Integrações</a>
            <a href="#blog" className="nav-link">Blog</a>
            <a href="#contato" className="nav-link">Contato</a>
            <a href="#contato" className="btn btn-primary btn-header">Teste Grátis</a>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;

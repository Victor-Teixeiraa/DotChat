import React from 'react';

/**
 * Componente Footer - Rodapé da página
 * Contém links de navegação, informações da empresa e legais
 */
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          {/* Coluna 1 - Sobre */}
          <div className="footer-column">
            <div className="footer-logo">
              <img
                src="/images/logo dottech branca.jpg"
                alt="DotChat Logo"
                className="footer-logo-image"
              />
            </div>
            <p className="footer-description">
              Plataforma omnichannel completa para transformar seu atendimento em resultados reais.
            </p>
            <div className="footer-social">
              <a href="#" className="social-link" aria-label="LinkedIn">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                  <rect x="2" y="9" width="4" height="12"/>
                  <circle cx="4" cy="4" r="2"/>
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="YouTube">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Coluna 2 - Produto */}
          <div className="footer-column">
            <h4 className="footer-title">Produto</h4>
            <ul className="footer-links">
              <li><a href="#solucoes">Soluções</a></li>
              <li><a href="#integracoes">Integrações</a></li>
              <li><a href="#planos">Planos e Preços</a></li>
              <li><a href="#contato">Teste Grátis</a></li>
            </ul>
          </div>

          {/* Coluna 3 - Recursos */}
          <div className="footer-column">
            <h4 className="footer-title">Recursos</h4>
            <ul className="footer-links">
              <li><a href="#blog">Blog</a></li>
              <li><a href="#ajuda">Central de Ajuda</a></li>
              <li><a href="#api">Documentação API</a></li>
              <li><a href="#casos">Casos de Sucesso</a></li>
            </ul>
          </div>

          {/* Coluna 4 - Empresa */}
          <div className="footer-column">
            <h4 className="footer-title">Empresa</h4>
            <ul className="footer-links">
              <li><a href="#sobre">Sobre Nós</a></li>
              <li><a href="#carreiras">Carreiras</a></li>
              <li><a href="#contato">Contato</a></li>
              <li><a href="#parceiros">Parceiros</a></li>
            </ul>
          </div>

          {/* Coluna 5 - Contato */}
          <div className="footer-column">
            <h4 className="footer-title">Contato</h4>
            <ul className="footer-contact">
              <li>
                <strong>E-mail:</strong><br />
                contato@dotchat.com.br
              </li>
              <li>
                <strong>WhatsApp:</strong><br />
                (11) 99999-9999
              </li>
              <li>
                <strong>Horário:</strong><br />
                Seg-Sex, 9h às 18h
              </li>
            </ul>
          </div>
        </div>

        {/* Linha inferior */}
        <div className="footer-bottom">
          <div className="footer-legal">
            <p>&copy; {currentYear} DotChat. Todos os direitos reservados.</p>
            <div className="footer-legal-links">
              <a href="#privacidade">Política de Privacidade</a>
              <span>•</span>
              <a href="#termos">Termos de Uso</a>
              <span>•</span>
              <a href="#lgpd">LGPD</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

import React from 'react';

/**
 * Componente IntegrationsSection - Exibe os canais e integrações disponíveis
 * Mostra todos os meios de comunicação suportados
 */
function IntegrationsSection() {
  const integrations = [
    {
      name: 'WhatsApp Business',
      description: 'API oficial do WhatsApp Business para múltiplos atendentes',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
        </svg>
      ),
      featured: true
    },
    {
      name: 'Instagram Direct',
      description: 'Responda mensagens e comentários direto da plataforma',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
        </svg>
      ),
      featured: true
    },
    {
      name: 'Facebook Messenger',
      description: 'Atendimento integrado via Messenger e comentários',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
        </svg>
      ),
      featured: true
    },
    {
      name: 'Telegram',
      description: 'Suporte completo para canais e grupos do Telegram',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="22" y1="2" x2="11" y2="13"/>
          <polygon points="22 2 15 22 11 13 2 9 22 2"/>
        </svg>
      ),
      featured: false
    },
    {
      name: 'E-mail',
      description: 'Integração com principais provedores de e-mail',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
          <polyline points="22,6 12,13 2,6"/>
        </svg>
      ),
      featured: false
    },
    {
      name: 'Chat do Site',
      description: 'Widget de chat personalizável para seu website',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
      ),
      featured: false
    },
    {
      name: 'API REST',
      description: 'Integre com qualquer sistema via API robusta',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="3"/>
          <path d="M12 1v6m0 6v6"/>
          <path d="M17 3.34l-3 5.2m-4 6.92l-3 5.2"/>
          <path d="M7 3.34l3 5.2m4 6.92l3 5.2"/>
        </svg>
      ),
      featured: false
    },
    {
      name: 'Webhooks',
      description: 'Receba eventos em tempo real no seu sistema',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
        </svg>
      ),
      featured: false
    }
  ];

  return (
    <section className="integrations-section" id="integracoes">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Integrações e Canais</h2>
          <p className="section-subtitle">
            Conecte todos os seus canais de atendimento em uma única plataforma
          </p>
        </div>

        <div className="integrations-grid">
          {integrations.map((integration, index) => (
            <div
              key={index}
              className={`integration-card ${integration.featured ? 'featured' : ''}`}
            >
              <div className="integration-icon">{integration.icon}</div>
              <h3 className="integration-name">{integration.name}</h3>
              <p className="integration-description">{integration.description}</p>
              {integration.featured && (
                <span className="integration-badge">Mais Popular</span>
              )}
            </div>
          ))}
        </div>

        <div className="integration-cta">
          <p className="integration-cta-text">
            Precisa de uma integração personalizada?
          </p>
          <a href="#contato" className="btn btn-secondary">
            Falar com Especialista
          </a>
        </div>
      </div>
    </section>
  );
}

export default IntegrationsSection;

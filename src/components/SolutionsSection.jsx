import React from 'react';

/**
 * Componente SolutionsSection - Apresenta as principais soluções
 * Destaca os pilares da plataforma DotChat
 */
function SolutionsSection() {
  const solutions = [
    {
      title: 'Atendimento Omnichannel',
      description: 'Centralize todos os canais de comunicação em um só lugar. WhatsApp, Instagram, Facebook, Telegram, e-mail e chat do site integrados em uma única interface intuitiva.',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      ),
      benefits: [
        'Histórico unificado de conversas',
        'Transferência entre canais',
        'Resposta consistente em todos os meios'
      ]
    },
    {
      title: 'Automação Inteligente com IA',
      description: 'Chatbots com inteligência artificial que entendem contexto, aprendem com interações e resolvem demandas automaticamente, liberando sua equipe para tarefas estratégicas.',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="11" width="18" height="10" rx="2" />
          <circle cx="12" cy="5" r="2" />
          <path d="M12 7v4M8 12h8M7 17h.01M12 17h.01M17 17h.01" />
        </svg>
      ),
      benefits: [
        'Respostas automáticas contextuais',
        'Aprendizado contínuo',
        'Triagem inteligente de atendimentos'
      ]
    },
    {
      title: 'Gestão de Equipe e CRM',
      description: 'Organize seu time, distribua conversas automaticamente, acompanhe desempenho em tempo real e mantenha todo histórico de clientes centralizado no CRM integrado.',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
      benefits: [
        'Distribuição automática de conversas',
        'Métricas de desempenho da equipe',
        'CRM completo integrado'
      ]
    }
  ];

  return (
    <section className="solutions-section" id="solucoes">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title fade-in">Nossas Soluções</h2>
          <p className="section-subtitle fade-in delay-100">
            Tudo que você precisa para oferecer um atendimento excepcional
          </p>
        </div>

        <div className="solutions-grid">
          {solutions.map((solution, index) => (
            <div key={index} className={`solution-card slide-up delay-${(index + 1) * 100}`}>
              <div className="solution-icon">{solution.icon}</div>
              <h3 className="solution-title">{solution.title}</h3>
              <p className="solution-description">{solution.description}</p>
              <ul className="solution-benefits">
                {solution.benefits.map((benefit, i) => (
                  <li key={i}>✓ {benefit}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SolutionsSection;

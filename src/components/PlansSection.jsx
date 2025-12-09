import React from 'react';

/**
 * Componente PlansSection - Exibe os planos de assinatura disponíveis
 * Apresenta opções de preços e recursos inclusos
 */
function PlansSection() {
  const plans = [
    {
      name: 'Standard',
      price: 'R$ 297',
      period: '/mês',
      description: 'Ideal para pequenas empresas e startups',
      features: [
        'Até 3 atendentes',
        '2 canais de atendimento',
        '5.000 mensagens/mês',
        'Chatbot básico',
        'CRM integrado',
        'Relatórios essenciais',
        'Suporte por e-mail',
        'Integrações via API'
      ],
      highlighted: false,
      cta: 'Começar Agora'
    },
    {
      name: 'Premium',
      price: 'R$ 697',
      period: '/mês',
      description: 'Para empresas em crescimento',
      features: [
        'Até 10 atendentes',
        'Todos os canais inclusos',
        '20.000 mensagens/mês',
        'Chatbot com IA avançada',
        'CRM completo + automações',
        'Relatórios avançados',
        'Suporte prioritário',
        'Integrações ilimitadas',
        'Campanhas de disparo',
        'Gestão de equipes',
        'Treinamento personalizado'
      ],
      highlighted: true,
      badge: 'Mais Popular',
      cta: 'Teste Grátis por 14 Dias'
    },
    {
      name: 'Enterprise',
      price: 'Personalizado',
      period: '',
      description: 'Solução sob medida para grandes empresas',
      features: [
        'Atendentes ilimitados',
        'Todos os recursos Premium',
        'Mensagens ilimitadas',
        'IA customizada',
        'Integrações dedicadas',
        'SLA garantido',
        'Gerente de sucesso dedicado',
        'Suporte 24/7',
        'Infraestrutura dedicada',
        'Compliance e segurança avançada',
        'Onboarding completo'
      ],
      highlighted: false,
      cta: 'Falar com Especialista'
    }
  ];

  return (
    <section className="plans-section" id="planos">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Planos e Preços</h2>
          <p className="section-subtitle">
            Escolha o plano ideal para o tamanho do seu negócio
          </p>
        </div>

        <div className="plans-grid">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`plan-card ${plan.highlighted ? 'highlighted' : ''}`}
            >
              {plan.badge && (
                <div className="plan-badge">{plan.badge}</div>
              )}

              <div className="plan-header">
                <h3 className="plan-name">{plan.name}</h3>
                <div className="plan-price">
                  <span className="price-value">{plan.price}</span>
                  <span className="price-period">{plan.period}</span>
                </div>
                <p className="plan-description">{plan.description}</p>
              </div>

              <ul className="plan-features">
                {plan.features.map((feature, i) => (
                  <li key={i} className="plan-feature">
                    <span className="feature-icon">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#contato"
                className={`btn ${plan.highlighted ? 'btn-primary' : 'btn-secondary'} btn-block`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>

        <div className="plans-footer">
          <p className="plans-note">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{display: 'inline-block', verticalAlign: 'middle', marginRight: '8px'}}>
              <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
              <line x1="1" y1="10" x2="23" y2="10"/>
            </svg>
            Todos os planos incluem 14 dias de teste grátis • Sem compromisso • Cancele quando quiser
          </p>
        </div>
      </div>
    </section>
  );
}

export default PlansSection;

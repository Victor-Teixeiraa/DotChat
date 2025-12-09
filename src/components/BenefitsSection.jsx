import React from 'react';

/**
 * Componente BenefitsSection - Destaca como a DotChat ajuda empresas
 * Mostra os principais benefícios e resultados
 */
function BenefitsSection() {
  const benefits = [
    {
      title: 'Escale suas Vendas',
      description: 'Atenda mais clientes simultaneamente sem aumentar proporcionalmente sua equipe. Automações qualificam leads e encaminham oportunidades prontas para fechamento.',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="12" y1="20" x2="12" y2="10" />
          <line x1="18" y1="20" x2="18" y2="4" />
          <line x1="6" y1="20" x2="6" y2="16" />
        </svg>
      ),
      results: [
        '+45% em conversões',
        '-60% tempo de resposta',
        '3x mais atendimentos simultâneos'
      ]
    },
    {
      title: 'Otimize Processos',
      description: 'Elimine tarefas repetitivas com automações inteligentes. Chatbots resolvem demandas simples, sua equipe foca no que realmente importa: relacionamento e estratégia.',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      ),
      results: [
        '80% de automação em tarefas repetitivas',
        '-50% tempo operacional',
        'ROI positivo em 3 meses'
      ]
    },
    {
      title: 'Atendimento Personalizado',
      description: 'Acesse histórico completo de cada cliente em tempo real. Mensagens contextualizadas, sugestões de resposta com IA e experiência consistente em todos os canais.',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      ),
      results: [
        '98% satisfação do cliente',
        '+35% retenção',
        'NPS acima de 75'
      ]
    },
    {
      title: 'Monitore Resultados',
      description: 'Dashboards em tempo real com métricas de desempenho da equipe, tempo de resposta, satisfação do cliente e conversões. Decisões baseadas em dados reais.',
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      ),
      results: [
        'Relatórios personalizáveis',
        'Análise preditiva com IA',
        'Alertas inteligentes'
      ]
    }
  ];

  return (
    <section className="benefits-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title fade-in">Como vamos ajudar sua empresa?</h2>
          <p className="section-subtitle fade-in delay-100">
            Resultados comprovados que transformam negócios
          </p>
        </div>

        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <div key={index} className={`benefit-card slide-up delay-${(index + 1) * 100}`}>
              <div className="benefit-icon">{benefit.icon}</div>
              <h3 className="benefit-title">{benefit.title}</h3>
              <p className="benefit-description">{benefit.description}</p>
              <div className="benefit-results">
                {benefit.results.map((result, i) => (
                  <div key={i} className="result-item">
                    <span className="result-check">✓</span>
                    <span className="result-text">{result}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BenefitsSection;

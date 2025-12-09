import React from 'react';

/**
 * Componente FeaturesSection - Lista todas as funcionalidades da plataforma
 * Detalha recursos técnicos e capacidades do sistema
 */
function FeaturesSection() {
  const featureCategories = [
    {
      category: 'Atendimento',
      features: [
        'Múltiplos atendentes no mesmo número',
        'Transferência de conversas entre agentes',
        'Mensagens rápidas e templates',
        'Respostas sugeridas com IA',
        'Tags e categorização automática',
        'Notas internas e menções'
      ]
    },
    {
      category: 'Automação',
      features: [
        'Chatbot com inteligência artificial',
        'Fluxos de conversa personalizáveis',
        'Respostas automáticas por horário',
        'Distribuição inteligente de conversas',
        'Qualificação automática de leads',
        'Gatilhos e ações programadas'
      ]
    },
    {
      category: 'Gestão',
      features: [
        'CRM integrado completo',
        'Painel de métricas em tempo real',
        'Relatórios personalizáveis',
        'Gestão de equipes e permissões',
        'Histórico completo de interações',
        'Auditoria e compliance'
      ]
    },
    {
      category: 'Marketing',
      features: [
        'Campanhas de disparo em massa',
        'Segmentação avançada de público',
        'Agendamento de mensagens',
        'Funis de conversão',
        'A/B testing de mensagens',
        'Análise de engajamento'
      ]
    }
  ];

  return (
    <section className="features-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Funcionalidades Completas</h2>
          <p className="section-subtitle">
            Tudo que você precisa para gerenciar seu atendimento profissionalmente
          </p>
        </div>

        <div className="features-grid">
          {featureCategories.map((category, index) => (
            <div key={index} className="feature-category">
              <h3 className="feature-category-title">{category.category}</h3>
              <ul className="feature-list">
                {category.features.map((feature, i) => (
                  <li key={i} className="feature-item">
                    <span className="feature-check">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    </span>
                    <span className="feature-text">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="features-footer">
          <p className="features-footer-text">
            E muito mais! Conheça todas as funcionalidades em uma demonstração personalizada.
          </p>
          <a href="#contato" className="btn btn-primary">
            Agendar Demonstração
          </a>
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;

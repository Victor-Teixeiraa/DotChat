import React from 'react';

/**
 * Componente BlogSection - Exibe artigos recentes do blog
 * Demonstra conteúdo educativo e expertise da empresa
 */
function BlogSection() {
  const articles = [
    {
      title: '10 Estratégias para Aumentar suas Vendas pelo WhatsApp',
      excerpt: 'Descubra técnicas comprovadas que podem dobrar sua taxa de conversão usando o WhatsApp Business de forma profissional.',
      category: 'Vendas',
      date: '15 Nov 2024',
      readTime: '8 min',
      image: (
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
          <line x1="12" y1="18" x2="12.01" y2="18"/>
        </svg>
      )
    },
    {
      title: 'Como a IA está Transformando o Atendimento ao Cliente',
      excerpt: 'Entenda como chatbots inteligentes podem reduzir custos operacionais em até 60% enquanto melhoram a satisfação do cliente.',
      category: 'Tecnologia',
      date: '12 Nov 2024',
      readTime: '6 min',
      image: (
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="11" width="18" height="10" rx="2"/>
          <circle cx="12" cy="5" r="2"/>
          <path d="M12 7v4"/>
          <line x1="8" y1="16" x2="8" y2="16"/>
          <line x1="16" y1="16" x2="16" y2="16"/>
        </svg>
      )
    },
    {
      title: 'Omnichannel: O Guia Completo para Empresas',
      excerpt: 'Tudo que você precisa saber para implementar uma estratégia omnichannel eficiente e escalável no seu negócio.',
      category: 'Estratégia',
      date: '08 Nov 2024',
      readTime: '12 min',
      image: (
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10"/>
          <line x1="2" y1="12" x2="22" y2="12"/>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
        </svg>
      )
    }
  ];

  return (
    <section className="blog-section" id="blog">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Conteúdo e Insights</h2>
          <p className="section-subtitle">
            Aprenda as melhores práticas de atendimento e vendas
          </p>
        </div>

        <div className="blog-grid">
          {articles.map((article, index) => (
            <article key={index} className="blog-card">
              <div className="blog-image">
                <span className="blog-image-icon">{article.image}</span>
              </div>
              <div className="blog-content">
                <div className="blog-meta">
                  <span className="blog-category">{article.category}</span>
                  <span className="blog-date">{article.date}</span>
                  <span className="blog-read-time">{article.readTime}</span>
                </div>
                <h3 className="blog-title">{article.title}</h3>
                <p className="blog-excerpt">{article.excerpt}</p>
                <a href="#blog" className="blog-link">
                  Ler artigo completo →
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="blog-footer">
          <a href="#blog" className="btn btn-secondary">
            Ver Todos os Artigos
          </a>
        </div>
      </div>
    </section>
  );
}

export default BlogSection;

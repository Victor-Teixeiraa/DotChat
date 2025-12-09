import React, { useState } from 'react';

/**
 * Componente ContactSection - Formulário de contato e demonstração
 * Captura leads interessados em testar a plataforma
 */
function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    teamSize: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aqui você implementaria a lógica de envio do formulário
    console.log('Formulário enviado:', formData);
    alert('Obrigado! Entraremos em contato em breve.');
  };

  return (
    <section className="contact-section" id="contato">
      <div className="container">
        <div className="contact-content">
          {/* Texto e benefícios */}
          <div className="contact-text">
            <h2 className="contact-title">
              Pronto para transformar seu atendimento?
            </h2>
            <p className="contact-subtitle">
              Comece seu teste grátis agora ou agende uma demonstração personalizada com nossos especialistas.
            </p>

            <div className="contact-benefits">
              <div className="contact-benefit">
                <span className="contact-benefit-icon">✓</span>
                <div>
                  <strong>14 dias grátis</strong>
                  <p>Teste todas as funcionalidades sem compromisso</p>
                </div>
              </div>
              <div className="contact-benefit">
                <span className="contact-benefit-icon">✓</span>
                <div>
                  <strong>Sem cartão de crédito</strong>
                  <p>Não pedimos dados de pagamento no teste</p>
                </div>
              </div>
              <div className="contact-benefit">
                <span className="contact-benefit-icon">✓</span>
                <div>
                  <strong>Suporte dedicado</strong>
                  <p>Ajudamos você a configurar tudo</p>
                </div>
              </div>
              <div className="contact-benefit">
                <span className="contact-benefit-icon">✓</span>
                <div>
                  <strong>Implantação rápida</strong>
                  <p>Comece a usar em menos de 24h</p>
                </div>
              </div>
            </div>
          </div>

          {/* Formulário */}
          <div className="contact-form-wrapper">
            <form className="contact-form" onSubmit={handleSubmit}>
              <h3 className="form-title">Solicite uma Demonstração</h3>

              <div className="form-group">
                <label htmlFor="name">Nome completo*</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Seu nome"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">E-mail profissional*</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="seu@email.com"
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Telefone/WhatsApp*</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="(00) 00000-0000"
                />
              </div>

              <div className="form-group">
                <label htmlFor="company">Empresa*</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  required
                  placeholder="Nome da empresa"
                />
              </div>

              <div className="form-group">
                <label htmlFor="teamSize">Tamanho da equipe*</label>
                <select
                  id="teamSize"
                  name="teamSize"
                  value={formData.teamSize}
                  onChange={handleChange}
                  required
                >
                  <option value="">Selecione</option>
                  <option value="1-5">1-5 pessoas</option>
                  <option value="6-20">6-20 pessoas</option>
                  <option value="21-50">21-50 pessoas</option>
                  <option value="51-200">51-200 pessoas</option>
                  <option value="200+">Mais de 200 pessoas</option>
                </select>
              </div>

              <button type="submit" className="btn btn-primary btn-block btn-large">
                Começar Teste Grátis
              </button>

              <p className="form-note">
                Ao enviar, você concorda com nossa Política de Privacidade
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;

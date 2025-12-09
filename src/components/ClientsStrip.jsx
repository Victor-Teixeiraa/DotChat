import React from 'react';

/**
 * Componente ClientsStrip - Mostra logos de empresas clientes
 * Social proof para aumentar credibilidade
 */
function ClientsStrip() {
  const clients = [
    'TechCorp',
    'InnovaSoft',
    'MegaStore',
    'EduPlus',
    'HealthCare Pro',
    'FinanceHub',
    'RetailMax',
    'ServiceFirst'
  ];

  return (
    <section className="clients-strip">
      <div className="container">
        <p className="clients-title">Empresas que confiam na DotChat</p>
        <div className="clients-grid">
          {clients.map((client, index) => (
            <div key={index} className="client-logo">
              {client}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ClientsStrip;

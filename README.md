# DotChat Landing Page

Landing page completa desenvolvida em React para a plataforma de atendimento omnichannel DotChat.

## 📋 Sobre o Projeto

Esta landing page apresenta a DotChat, uma plataforma de atendimento omnichannel que integra WhatsApp, Instagram, Facebook, Telegram, e-mail e chat do site em uma única solução robusta com IA, automações e CRM integrado.

## 🚀 Tecnologias

- React 18
- JavaScript (ES6+)
- CSS3 (Vanilla CSS)
- Vite (build tool)

## 📂 Estrutura do Projeto

```
dotchat/
├── index.html
├── src/
│   ├── App.jsx                          # Componente principal
│   ├── main.jsx                         # Entry point
│   ├── components/
│   │   ├── Header.jsx                   # Navegação
│   │   ├── Hero.jsx                     # Seção hero
│   │   ├── ClientsStrip.jsx             # Logos de clientes
│   │   ├── MetricsSection.jsx           # Métricas e números
│   │   ├── SolutionsSection.jsx         # Soluções oferecidas
│   │   ├── SegmentsSection.jsx          # Departamentos e segmentos
│   │   ├── BenefitsSection.jsx          # Benefícios
│   │   ├── IntegrationsSection.jsx      # Integrações e canais
│   │   ├── FeaturesSection.jsx          # Funcionalidades
│   │   ├── PlansSection.jsx             # Planos e preços
│   │   ├── BlogSection.jsx              # Artigos do blog
│   │   ├── ContactSection.jsx           # Formulário de contato
│   │   └── Footer.jsx                   # Rodapé
│   └── styles/
│       └── global.css                   # Estilos globais
└── README.md
```

## 🎨 Seções da Landing Page

1. **Header** - Navegação fixa com logo e menu
2. **Hero** - Proposta de valor e CTA principal
3. **Clients Strip** - Social proof com logos de empresas
4. **Metrics** - Números impressionantes da plataforma
5. **Solutions** - Principais soluções oferecidas
6. **Segments** - Para quem é destinado (departamentos e segmentos)
7. **Benefits** - Como a DotChat ajuda empresas
8. **Integrations** - Canais e integrações disponíveis
9. **Features** - Funcionalidades completas da plataforma
10. **Plans** - Planos de assinatura com preços
11. **Blog** - Artigos e conteúdo educativo
12. **Contact** - Formulário de demonstração
13. **Footer** - Links e informações legais

## 🛠️ Como Executar

### Pré-requisitos

- Node.js (versão 16 ou superior)
- npm ou yarn

### Instalação

1. Clone ou baixe este repositório

2. Instale as dependências:
```bash
npm install
```

3. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

4. Abra seu navegador em `http://localhost:5173`

### Build para Produção

Para gerar a versão otimizada para produção:

```bash
npm run build
```

Os arquivos otimizados estarão na pasta `dist/`.

## 🎯 Funcionalidades

- ✅ Design moderno e responsivo
- ✅ Navegação mobile com menu hambúrguer
- ✅ Seções bem estruturadas e organizadas
- ✅ Formulário de contato funcional
- ✅ Cards de planos com destaque
- ✅ Animações e transições suaves
- ✅ Otimizado para SEO
- ✅ Código limpo e bem comentado

## 📱 Responsividade

A landing page é totalmente responsiva e otimizada para:
- Desktop (1200px+)
- Tablet (768px - 1024px)
- Mobile (até 768px)

## 🎨 Paleta de Cores

- **Primary**: #2563eb (Azul)
- **Secondary**: #10b981 (Verde)
- **Accent**: #8b5cf6 (Roxo)
- **Dark**: #1f2937
- **Light**: #f3f4f6

## 📝 Customização

### Alterar Cores

Edite as variáveis CSS em `src/styles/global.css`:

```css
:root {
  --primary-color: #2563eb;
  --secondary-color: #10b981;
  /* ... outras variáveis */
}
```

### Alterar Conteúdo

Cada componente em `src/components/` contém seu próprio conteúdo. Basta editar os arrays e objetos dentro de cada arquivo.

### Adicionar Novas Seções

1. Crie um novo componente em `src/components/`
2. Importe e adicione no `src/App.jsx`
3. Adicione os estilos correspondentes em `src/styles/global.css`

## 📄 Licença

Este é um projeto de demonstração. Todos os textos, números e informações são fictícios.

## 👨‍💻 Desenvolvimento

Desenvolvido como exemplo de landing page moderna para produto SaaS de atendimento omnichannel.

---

**DotChat** - Transforme seu atendimento em uma experiência omnichannel completa.

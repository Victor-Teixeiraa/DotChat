# 🚀 Quick Start - DotChat Landing Page

## Início Rápido em 3 Passos

### 1️⃣ Instalar Dependências
```bash
npm install
```

### 2️⃣ Iniciar Servidor de Desenvolvimento
```bash
npm run dev
```

### 3️⃣ Abrir no Navegador
```
http://localhost:5173
```

---

## 📋 Comandos Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm install` | Instala todas as dependências |
| `npm run dev` | Inicia servidor de desenvolvimento |
| `npm run build` | Gera build de produção |
| `npm run preview` | Visualiza build de produção |

---

## 🗂️ Estrutura Resumida

```
dotchat/
├── src/
│   ├── App.jsx              → Componente principal
│   ├── main.jsx             → Entry point
│   ├── components/          → 13 componentes da landing
│   └── styles/
│       └── global.css       → Todos os estilos
├── index.html               → HTML principal
└── package.json             → Dependências
```

---

## 🎨 13 Seções da Landing

1. **Header** - Navegação
2. **Hero** - Seção principal com CTA
3. **ClientsStrip** - Logos de clientes
4. **MetricsSection** - Números impressionantes
5. **SolutionsSection** - 3 pilares da plataforma
6. **SegmentsSection** - Departamentos e segmentos
7. **BenefitsSection** - 4 benefícios principais
8. **IntegrationsSection** - 8 canais integrados
9. **FeaturesSection** - 24 funcionalidades
10. **PlansSection** - 3 planos de preços
11. **BlogSection** - 3 artigos
12. **ContactSection** - Formulário
13. **Footer** - Rodapé completo

---

## 🎯 Edição Rápida

### Alterar Cores
Edite `src/styles/global.css`:
```css
:root {
  --primary-color: #2563eb;     /* Azul principal */
  --secondary-color: #10b981;    /* Verde */
  --accent-color: #8b5cf6;       /* Roxo */
}
```

### Alterar Conteúdo
Cada componente em `src/components/` contém arrays com o conteúdo. Exemplo:

**PlansSection.jsx** - Alterar planos:
```javascript
const plans = [
  {
    name: 'Standard',
    price: 'R$ 297',
    // ... edite aqui
  }
]
```

**Hero.jsx** - Alterar textos principais:
```javascript
<h1 className="hero-title">
  Seu texto aqui
  <span className="highlight">destacado</span>
</h1>
```

---

## 📱 Testar Responsividade

No navegador (Chrome DevTools):
1. Pressione `F12`
2. Clique no ícone de dispositivo móvel
3. Teste diferentes tamanhos:
   - Mobile: 375px
   - Tablet: 768px
   - Desktop: 1200px

---

## ✅ Checklist de Customização

- [ ] Alterar cores no CSS
- [ ] Substituir textos no Hero
- [ ] Editar planos e preços
- [ ] Adicionar logos reais de clientes
- [ ] Configurar formulário de contato
- [ ] Adicionar Google Analytics
- [ ] Testar em todos os dispositivos
- [ ] Otimizar imagens
- [ ] Configurar domínio

---

## 🐛 Problemas Comuns

### Porta 5173 já em uso
```bash
# Mude a porta em vite.config.js:
export default defineConfig({
  plugins: [react()],
  server: { port: 3000 }
})
```

### npm install falha
```bash
# Limpe o cache:
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Build não funciona
```bash
# Verifique versão do Node (deve ser 16+):
node --version

# Atualize se necessário:
nvm install 18
nvm use 18
```

---

## 📚 Documentação Completa

Para documentação detalhada, veja:
- `README.md` - Visão geral e instruções
- `ESTRUTURA_PROJETO.md` - Estrutura completa detalhada

---

## 💡 Dicas

1. **Use o VS Code** com extensões:
   - ES7+ React/Redux/React-Native snippets
   - Prettier - Code formatter
   - Auto Rename Tag

2. **Atalhos úteis**:
   - `Ctrl + Shift + F` - Buscar em todo o projeto
   - `Alt + Shift + F` - Formatar código
   - `F2` - Renomear variável

3. **Git**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - DotChat landing page"
   ```

---

## 🚀 Deploy

### Vercel (Recomendado)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Arraste a pasta 'dist' para netlify.com/drop
```

### GitHub Pages
```bash
npm run build
# Configure GitHub Pages para usar a pasta 'dist'
```

---

**Pronto para começar! 🎉**

Qualquer dúvida, consulte a documentação completa no README.md

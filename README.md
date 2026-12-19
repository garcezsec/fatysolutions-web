# Faty Solutions - Website Institucional

Site institucional da Faty Solutions, empresa de criação de sites e desenvolvimento de softwares sob medida.

## 📋 Estrutura do Projeto

```
faty-site/
├── css/
│   └── style.css          # Estilos principais do site
├── js/
│   └── scripts.js         # Scripts para interatividade
├── index.html             # Página principal
├── favicon.svg            # Ícone do site
├── apple-touch-icon.png   # Ícone para dispositivos Apple
├── og-image.png           # Imagem de compartilhamento (Open Graph)
├── sitemap.xml            # Sitemap para SEO
├── robots.txt             # Instruções para crawlers
├── .htaccess              # Configuração Apache
├── _headers               # Headers para Netlify/Cloudflare Pages
└── vercel.json            # Configuração para Vercel
```

## 🚀 Deploy

Este site é totalmente estático e pode ser hospedado em qualquer serviço:

### Vercel
```bash
npm i -g vercel
vercel --prod
```

### Netlify
Arraste a pasta do projeto para https://app.netlify.com/drop

### Hostinger / cPanel / Locaweb
Faça upload de todos os arquivos via FTP ou painel de controle.

### GitHub Pages
1. Faça commit dos arquivos
2. Vá em Settings > Pages
3. Selecione a branch `main` como source

## 🔒 Segurança

O site implementa as seguintes medidas de segurança:

- **Content Security Policy (CSP)**: Restringe fontes de conteúdo
- **HSTS**: Força HTTPS em todas as requisições
- **X-Content-Type-Options**: Previne MIME sniffing
- **X-Frame-Options**: Protege contra clickjacking
- **Referrer Policy**: Controla informações de referência
- **Permissions Policy**: Desabilita APIs não utilizadas
- **Cross-Origin-Opener-Policy**: Isolamento de contexto

## ⚡ Performance

- CSS e JS em arquivos separados e cacheados por 1 ano
- Fontes Google Fonts com preconnect
- Imagens otimizadas
- Lazy loading de imagens (via scripts.js)
- HTML minificável
- Compressão gzip/brotli habilitada

## 📱 Responsivo e Acessível

- Design responsivo com breakpoints fluidos
- Suporte a modo escuro automático (prefers-color-scheme)
- Skip link para navegação por teclado
- Landmarks ARIA adequados
- Contraste WCAG AAA
- Focus visível para todos os elementos interativos

## 🎨 Customização

### Cores

As cores estão definidas como variáveis CSS em `/css/style.css`:

```css
:root {
  --bg: #ffffff;
  --ink: #0f1520;
  --accent: #0062ff;
  /* ... */
}
```

### Fontes

O site usa:
- **Space Grotesk**: Títulos e destaques
- **Inter**: Corpo de texto

Para alterar, edite o `<link>` do Google Fonts no `index.html` e as variáveis no CSS.

## 📊 SEO

O site está otimizado para SEO:

- Meta tags completas (title, description, canonical)
- Open Graph para redes sociais
- Twitter Cards
- JSON-LD com Schema.org (ProfessionalService)
- Sitemap XML
- Robots.txt configurado

## 🛠️ Scripts JavaScript

O arquivo `/js/scripts.js` adiciona:

- Scroll suave para âncoras
- Animações de entrada (fade-in) ao scrollar
- Suporte a tema claro/escuro persistente
- Validação de links externos
- Lazy loading de imagens
- Tracking de eventos (preparado para Google Analytics)
- Tratamento de erros

### Desabilitar JavaScript

Se preferir um site 100% estático sem JS, remova:

```html
<script src="/js/scripts.js"></script>
```

E ajuste o CSP para:

```
script-src 'none'
```

## 📝 Licença

© 2026 Faty Solutions. Todos os direitos reservados.

## 📞 Contato

Instagram: [@fatysolutionscontato](https://www.instagram.com/fatysolutionscontato/)

---

**Desenvolvido com ❤️ pela Faty Solutions**

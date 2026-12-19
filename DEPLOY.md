# ✅ Checklist de Deploy - Faty Solutions

## Pré-Deploy

- [x] HTML validado e funcionando
- [x] CSS externo em `/css/style.css`
- [x] JavaScript externo em `/js/scripts.js`
- [x] Todas as imagens otimizadas
- [x] Sitemap.xml configurado
- [x] Robots.txt configurado
- [x] Headers de segurança configurados
- [x] CSP (Content Security Policy) ativo
- [x] HSTS configurado
- [x] Meta tags de SEO completas
- [x] Open Graph para redes sociais
- [x] JSON-LD com Schema.org

## Arquivos Obrigatórios para Upload

```
✓ index.html
✓ favicon.svg
✓ apple-touch-icon.png
✓ og-image.png
✓ robots.txt
✓ sitemap.xml
✓ css/style.css
✓ js/scripts.js
```

## Arquivos de Configuração (escolha conforme o host)

### Para Apache (Hostinger, Locaweb, cPanel)
```
✓ .htaccess
```

### Para Netlify ou Cloudflare Pages
```
✓ _headers
```

### Para Vercel
```
✓ vercel.json
```

## Configurações do Servidor

### 1. Domínio e DNS

- [ ] Domínio `fatysolutions.com.br` apontando para o servidor
- [ ] Subdomínio `www.fatysolutions.com.br` configurado
- [ ] Redirecionamento de apex para www (ou vice-versa)
- [ ] Certificado SSL/TLS instalado e ativo
- [ ] HTTPS forçado em todas as páginas

### 2. Headers HTTP (verificar após deploy)

Acesse https://securityheaders.com e teste o site. Deve ter nota **A** ou **A+**.

Headers obrigatórios:
- [ ] Content-Security-Policy
- [ ] Strict-Transport-Security
- [ ] X-Content-Type-Options: nosniff
- [ ] X-Frame-Options: DENY
- [ ] Referrer-Policy: strict-origin-when-cross-origin
- [ ] Permissions-Policy

### 3. Performance

Acesse https://pagespeed.web.dev e teste o site. Meta: **90+** em todas as métricas.

- [ ] Lighthouse Performance > 90
- [ ] Lighthouse Accessibility > 95
- [ ] Lighthouse Best Practices > 90
- [ ] Lighthouse SEO > 95

### 4. SEO

- [ ] Google Search Console configurado
- [ ] Sitemap enviado ao Google: `https://www.fatysolutions.com.br/sitemap.xml`
- [ ] Domínio verificado no Search Console
- [ ] Robots.txt acessível: `https://www.fatysolutions.com.br/robots.txt`
- [ ] Rich Results Test sem erros: https://search.google.com/test/rich-results

### 5. Redes Sociais

Teste Open Graph em: https://www.opengraph.xyz

- [ ] Título aparece corretamente
- [ ] Descrição aparece corretamente
- [ ] Imagem og-image.png (1200x630) carrega
- [ ] Link do Instagram funciona

### 6. Funcionalidades

- [ ] Navegação funciona (Serviços, Processo, Contato)
- [ ] Links externos abrem em nova aba
- [ ] Scroll suave funciona (JavaScript)
- [ ] Modo escuro alterna automaticamente
- [ ] Site funciona sem JavaScript (progressive enhancement)
- [ ] Site responsivo em mobile, tablet e desktop
- [ ] Skip link funciona (pressione Tab na página)

## Testes de Navegadores

- [ ] Chrome/Edge (desktop e mobile)
- [ ] Firefox (desktop e mobile)
- [ ] Safari (desktop e mobile)
- [ ] Samsung Internet (mobile)

## Testes de Dispositivos

- [ ] Desktop 1920x1080
- [ ] Laptop 1366x768
- [ ] Tablet 768x1024
- [ ] Mobile 375x667 (iPhone SE)
- [ ] Mobile 414x896 (iPhone 11)

## Pós-Deploy

### Monitoramento

- [ ] Configurar Google Analytics (opcional)
- [ ] Configurar Google Tag Manager (opcional)
- [ ] Adicionar ferramenta de analytics alternativa (Plausible, Fathom, etc)

### Backup

- [ ] Fazer backup de todos os arquivos
- [ ] Guardar versão local atualizada
- [ ] Versionar com Git (opcional mas recomendado)

### Marketing

- [ ] Atualizar bio do Instagram com link do site
- [ ] Anunciar lançamento no Instagram
- [ ] Adicionar link em outros canais (WhatsApp, email, etc)

## Comandos Úteis

### Deploy via FTP
Use FileZilla ou similar e envie todos os arquivos mantendo a estrutura de pastas.

### Deploy via Vercel
```bash
npm i -g vercel
cd faty-site
vercel --prod
```

### Deploy via Netlify
```bash
npm i -g netlify-cli
cd faty-site
netlify deploy --prod --dir .
```

### Teste local
```bash
# Python
python -m http.server 8000

# PHP
php -S localhost:8000

# Node.js (instalar npx live-server)
npx live-server
```

Depois acesse: http://localhost:8000

## Troubleshooting

### CSS/JS não carrega
- Verifique se os caminhos estão corretos (`/css/style.css` e `/js/scripts.js`)
- Confirme que as pastas `css/` e `js/` foram enviadas
- Limpe cache do navegador (Ctrl+Shift+R)

### Imagens não aparecem
- Verifique se os arquivos PNG/SVG foram enviados
- Confirme se os caminhos no HTML estão corretos
- Teste diretamente: `https://seusite.com/og-image.png`

### HTTPS não funciona
- Aguarde propagação do certificado SSL (pode levar até 24h)
- Verifique se o certificado está instalado no painel do host
- Use Let's Encrypt gratuito se disponível

### Headers de segurança não funcionam
- Confirme que `.htaccess` ou `_headers` foi enviado
- Verifique se o servidor suporta headers customizados
- Teste com: https://securityheaders.com

---

**Última atualização:** 2026-12-19  
**Versão do site:** 1.0.0  
**Contato:** [@fatysolutionscontato](https://www.instagram.com/fatysolutionscontato/)

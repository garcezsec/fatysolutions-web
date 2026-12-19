# 🚀 Quick Start - Faty Solutions

## ⚡ Deploy em 3 minutos

### Opção 1: Vercel (Recomendado - Grátis)
```bash
npm i -g vercel
cd faty-site
vercel --prod
```

### Opção 2: Netlify (Grátis)
```bash
npm i -g netlify-cli
cd faty-site
netlify deploy --prod --dir .
```

### Opção 3: GitHub Pages (Grátis)
1. Crie um repositório no GitHub
2. Faça push dos arquivos
3. Vá em Settings > Pages
4. Selecione branch `main` como source
5. Pronto! URL: `https://seuusuario.github.io/faty-site`

### Opção 4: FTP/cPanel (Hostinger, Locaweb, etc)
1. Conecte via FTP (FileZilla, WinSCP, etc)
2. Envie TODOS os arquivos mantendo a estrutura
3. Configure o domínio para apontar para a pasta
4. Ative o certificado SSL no painel
5. Pronto!

## 📁 Arquivos Essenciais

**Obrigatórios para o site funcionar:**
- `index.html`
- `css/style.css`
- `js/scripts.js`
- `favicon.svg`
- `apple-touch-icon.png`
- `og-image.png`

**Importantes para SEO:**
- `robots.txt`
- `sitemap.xml`

**Configuração do servidor (escolha 1):**
- `.htaccess` → Apache/cPanel
- `_headers` → Netlify/Cloudflare
- `vercel.json` → Vercel

## 🧪 Testar Localmente

### Python
```bash
python -m http.server 8000
```

### PHP
```bash
php -S localhost:8000
```

### Node.js
```bash
npx http-server
```

Acesse: http://localhost:8000

## ✅ Validação Pós-Deploy

Teste estas URLs (substitua pelo seu domínio):

1. **Site principal**  
   https://www.fatysolutions.com.br

2. **Favicon**  
   https://www.fatysolutions.com.br/favicon.svg

3. **Sitemap**  
   https://www.fatysolutions.com.br/sitemap.xml

4. **Robots**  
   https://www.fatysolutions.com.br/robots.txt

## 🔍 Ferramentas de Teste

Depois do deploy, teste em:

- **Performance:** https://pagespeed.web.dev
- **Segurança:** https://securityheaders.com
- **SEO:** https://search.google.com/search-console
- **Open Graph:** https://www.opengraph.xyz
- **Mobile:** https://search.google.com/test/mobile-friendly

## 🎯 Metas de Performance

- Lighthouse Performance: **90+**
- Lighthouse Accessibility: **95+**
- Lighthouse SEO: **95+**
- Security Headers: **A** ou **A+**

## 🆘 Problemas Comuns

### CSS/JS não carrega
✅ **Solução:** Limpe o cache (Ctrl+Shift+R) e confirme que as pastas `css/` e `js/` foram enviadas.

### HTTPS não funciona
✅ **Solução:** Aguarde propagação (até 24h) ou instale certificado SSL no painel do host.

### Imagens não aparecem
✅ **Solução:** Confirme que os arquivos PNG/SVG foram enviados e teste acessando diretamente.

### Headers de segurança não funcionam
✅ **Solução:** Confirme que `.htaccess` ou `_headers` foi enviado ao servidor.

## 📞 Suporte

Instagram: [@fatysolutionscontato](https://www.instagram.com/fatysolutionscontato/)

---

**Versão:** 1.0.0  
**Última atualização:** 2026-12-19

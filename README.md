# luisforasteiro.com

Portfólio de **Luis Felipe Bezerra**, engenheiro de automação e dados (Python, RPA).
HTML, CSS e JavaScript puros, sem framework e sem build, hospedado no **Cloudflare Pages**. O formulário de contato roda numa **Pages Function** que envia e-mail pelo **Resend**.

```
public/                 ← tudo que vai para o ar (output dir do Pages)
  index.html            ← conteúdo em PT (indexado pelo Google)
  assets/css/style.css  ← design system (variáveis no :root)
  assets/js/i18n.js     ← textos em inglês + troca PT/EN
  assets/js/pipeline.js ← animação do hero (canvas)
  assets/js/contact-form.js
  _headers              ← headers de segurança (CSP) e cache
  robots.txt · sitemap.xml · llms.txt · 404.html
functions/api/contact.js ← POST /api/contact (Cloudflare Pages Function)
src/contact.js           ← validação + envio (testável)
tests/                   ← testes (node:test)
docs/PLANO.md            ← roadmap: SEO, GEO e próximos passos
extras/hero-variants/    ← heros alternativos B e C (fora do site)
.claude/skills/          ← skills do Claude Code usadas no projeto
```

## Editar textos

- **Português:** direto no `public/index.html`.
- **Inglês:** no objeto `EN` em `public/assets/js/i18n.js`, usando a mesma chave do `data-i18n` do HTML.
- **Cores e fontes:** variáveis no topo de `public/assets/css/style.css`.

---

## Passo a passo

### 1. Rodar localmente

```bash
npm install            # instala o wrangler (CLI da Cloudflare)
npm test               # 18 testes do formulário
npm run dev            # http://localhost:8788 (site + /api/contact)
```

O `npm run dev` lê o `.env` automaticamente. Com as variáveis vazias o site funciona normalmente, mas o formulário responde "não consegui enviar" (`not_configured`), que é o comportamento esperado.

**Hero:** o site usa a opção A. As opções B (painel) e C (centralizado) estão guardadas em `extras/hero-variants/`, com o passo a passo para trocar.

**Checklist de validação local**
- [ ] Hero com animação, relógio BRT na lateral direita (desktop)
- [ ] Botão PT / EN troca todos os textos, e a escolha fica salva ao recarregar
- [ ] `http://localhost:8788/?lang=en` abre direto em inglês
- [ ] Menu mobile (janela estreita) abre e fecha, e fecha com `Esc`
- [ ] Links de projetos, LinkedIn e GitHub abrem em nova aba
- [ ] `/qualquer-coisa` mostra a página 404
- [ ] Formulário: campos vazios ficam vermelhos; com o Resend configurado, o e-mail chega

### 2. Configurar o formulário (Resend)

1. Crie uma conta em <https://resend.com>. O plano grátis tem 3.000 e-mails/mês.
2. **API Keys → Create API Key**. Cole em `RESEND_API_KEY` no `.env`.
3. Preencha `CONTACT_TO_EMAIL` com o e-mail onde quer receber as mensagens.
4. Para testar já: `CONTACT_FROM_EMAIL=Portfolio <onboarding@resend.dev>`. Nesse modo o Resend só entrega no e-mail da sua conta.
5. Para produção: **Domains → Add domain → luisforasteiro.com** e adicione os registros DNS que ele mostrar (na Cloudflare, depois do passo 4). Depois use `CONTACT_FROM_EMAIL=Luis Felipe <contato@luisforasteiro.com>`.

### 3. Publicar no Cloudflare Pages (pelo GitHub)

1. <https://dash.cloudflare.com> → **Workers & Pages → Create → Pages → Connect to Git**.
2. Autorize o GitHub e escolha `LuisForasteiro/LP-LUISFORASTEIRO`.
3. Configuração de build:
   - Framework preset: **None**
   - Build command: *(vazio)*
   - Build output directory: **`public`**
4. **Save and Deploy**. Você ganha uma URL `https://luisforasteiro.pages.dev`.
5. **Settings → Variables and Secrets** (Production): adicione `RESEND_API_KEY` (tipo *Secret*), `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` e `ALLOWED_ORIGINS`.
   Em `ALLOWED_ORIGINS`, inclua também `https://luisforasteiro.pages.dev` para testar antes do domínio.
6. **Deployments → Retry deployment**, para as variáveis valerem.
7. Teste tudo em `luisforasteiro.pages.dev` com o checklist do passo 1.

A partir daqui, **cada `git push` na `main` publica sozinho**. Branches diferentes geram URLs de preview.

### 4. Apontar o domínio (sair da Hostinger)

O domínio continua registrado na Hostinger. Só o DNS e a hospedagem passam para a Cloudflare.

1. Cloudflare → **Add a domain → `luisforasteiro.com` → plano Free**.
2. A Cloudflare importa os registros DNS atuais. **Confira se registros de e-mail (MX/TXT) vieram junto**, caso você use e-mail no domínio.
3. Ela mostra **2 nameservers** (ex.: `xxx.ns.cloudflare.com`).
4. Hostinger → **Domínios → luisforasteiro.com → DNS / Nameservers → Alterar nameservers** e cole os dois da Cloudflare.
5. Aguarde a propagação (de minutos a 24h). A Cloudflare manda um e-mail quando o domínio estiver ativo.
6. Workers & Pages → projeto → **Custom domains → Set up a domain**: adicione `luisforasteiro.com` e `www.luisforasteiro.com`.
7. Opcional: redirecionar `www` → raiz em **Rules → Redirect Rules**.
8. Só depois que o domínio novo estiver no ar, cancele a hospedagem do Lovable/Hostinger. **O registro do domínio, não.**

### 5. Proteção extra (recomendado)

- **Rate limit do formulário:** Cloudflare → domínio → **Security → WAF → Rate limiting rules**. Exemplo: `URI Path equals /api/contact`, 5 requisições por minuto por IP, ação Block.
- **Web Analytics:** Workers & Pages → projeto → **Metrics → Web Analytics → Enable**. É gratuito, sem cookies, e a CSP já permite.

### Deploy pela linha de comando (alternativa)

Se preferir publicar do seu PC, sem passar pelo GitHub: preencha `CLOUDFLARE_ACCOUNT_ID` e `CLOUDFLARE_API_TOKEN` no `.env` (token com permissão *Cloudflare Pages: Edit*) e rode `npm run deploy`.

---

## Segurança

- O `.env` está no `.gitignore`. **Nunca** faça commit dele: o repositório é público.
- A API valida tudo no servidor (tamanho, formato de e-mail, quebra de linha no nome), tem honeypot anti-bot, checagem de `Origin` e limite de 16 KB por requisição.
- O e-mail é enviado só como texto puro: nada que o visitante digita vira HTML.
- `_headers` aplica CSP restritiva, HSTS, `X-Frame-Options` e afins.

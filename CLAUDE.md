# CLAUDE.md

Portfólio estático (HTML/CSS/JS puro) do Luis Felipe Bezerra, no Cloudflare Pages.

- Conteúdo PT fica em `public/index.html`; EN fica em `public/assets/js/i18n.js` (objeto `EN`, mesmas chaves do `data-i18n`). Ao adicionar texto, adicione as duas versões.
- Design tokens: `:root` em `public/assets/css/style.css`. Fonte única: Inconsolata (variável, wdth 50–200, wght 200–900). Destaques em `<em>` só mudam de cor.
- Inline scripts exigem atualizar o hash `sha256-` na CSP em `public/_headers`.
- Formulário: `functions/api/contact.js` → `src/contact.js`. Rode `npm test` após mudanças.
- Ao mudar cargo ou experiência, atualize também o JSON-LD no `<head>` e o `public/llms.txt`.
- Skill de design usada: `.claude/skills/frontend-design`.
- Roadmap: `docs/PLANO.md`.
- Nunca commitar `.env`.

# Variações do hero (B e C)

O site usa o **hero A**: texto à esquerda e a animação de pipeline ocupando o fundo.
As opções abaixo ficam guardadas aqui para trocar no futuro. Nada nesta pasta é publicado: ela fica fora de `public/`.

- **B — Painel:** texto à esquerda e, à direita, um painel escuro de "terminal" com a animação e um contador de registros processados.
- **C — Centralizado:** texto centralizado, com a animação de fundo esmaecida atrás do texto.

## Como ativar

### Opção C (só CSS)

1. Cole `hero-c.css` no fim de `public/assets/css/style.css`.
2. No `<html>` do `public/index.html`, adicione `data-hero="c"`: `<html lang="pt-BR" data-hero="c">`.

### Opção B (HTML + CSS + JS)

1. Cole `hero-b.css` no fim de `public/assets/css/style.css`.
2. No `public/index.html`, troque a `<div class="container hero__grid">` pelo conteúdo de `hero-b.html` (o bloco do painel fica ao lado do `hero__inner`).
3. Adicione `data-hero="b"` no `<html>`.
4. Em `public/assets/js/main.js`, adicione o trecho de `hero-b.js`.

Depois rode `npm run dev` e confira em http://localhost:8788.

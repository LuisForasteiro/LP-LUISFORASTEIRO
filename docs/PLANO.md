# Plano — luisforasteiro.com

Objetivo: ser encontrado. Quando alguém (recrutador, cliente ou uma IA como ChatGPT, Claude ou Perplexity) procurar por *automação Python*, *RPA*, *Luis Felipe Bezerra* ou *Luis Forasteiro*, este site deve aparecer e ser citado como fonte.

## Fase 0 — Lançamento (hoje) ✅

- [x] Site novo em HTML/CSS/JS puro, PT + EN
- [x] Formulário de contato (Pages Function + Resend), com testes
- [x] SEO técnico base: `<title>`/description, canonical, hreflang, Open Graph + imagem 1200×630, Twitter card
- [x] Dados estruturados JSON-LD: `Person` + `Organization` (LF DEV) + `WebSite`, com `sameAs` para LinkedIn e GitHub
- [x] `robots.txt`, `sitemap.xml` e 404
- [x] `llms.txt` (resumo em Markdown para crawlers de IA)
- [x] Headers de segurança (CSP, HSTS)
- [x] Publicado no Cloudflare Pages (deploy automático a cada push) com DNS na Cloudflare — 28/12/2026
- [x] Resend configurado e testado em produção
- [ ] **Revisar as descrições de cada experiência com os dados reais do LinkedIn** (hoje estão genéricas)

## Rodada 2 — ajustes do Luis (28/12/2026) ✅

- [x] Paleta azul (derivada do logo LF DEV), favicon com o logo
- [x] Header em cápsula flutuante (menos parecido com o do Greco)
- [x] "Sobre" enxuto, sem foto e sem o bloco "Como trabalho"
- [x] Experiências reescritas com o LinkedIn, com logo e link do LinkedIn de cada empresa (Meta → Insi)
- [x] Animações: serviços (mini-ilustrações), stack (spotlight, chips, ping), ticker duplo, nome no rodapé
- [x] 3 opções de hero para comparar (seletor A/B/C só aparece no localhost)
- [x] SEO/GEO/AEO (plugin Automations.app): FAQ visível + `FAQPage`, `ProfilePage`, robots.txt liberando buscadores de IA, data de atualização visível

## Pendências (aguardando o Luis)

- [x] Hero A escolhido; B e C guardados em `extras/hero-variants/`
- [ ] **Trocar os projetos pessoais** da seção 05 pelos definitivos
- [ ] **Projetos que participou nas empresas** (como funcionavam, resultado): virar estudos de caso dentro de cada experiência ou em `/casos`
- [x] Anti-clone: decidido manter só as proteções compatíveis com SEO (headers, CSP). Modo prévia não será aplicado
- [ ] Passo a passo do **CI/CD na Cloudflare** (deploy automático a cada push), explicado em detalhe

## Produção (28/12/2026) ✅

- `luisforasteiro.com` e `www` servidos pelo Pages, SSL automático, http→https
- Cache Rule "Pages - sem cache da zona" (bypass) — sem ela, CSS/JS ficavam até 4h desatualizados após deploy
- Browser Cache TTL: Respect Existing Headers
- Rate limiting em `/api/contact`: 3 req / 10 s por IP → block 10 s
- Lighthouse (mobile): SEO 100 · Boas práticas 100 · Agentic 100 · Acessibilidade 97→100 (contraste do ticker corrigido) · LCP 0,56 s · CLS 0

## Fase 1 — Indexação (semana 1)

- [ ] **Google Search Console**: adicionar a propriedade `luisforasteiro.com` (verificação por DNS na Cloudflare) e enviar `sitemap.xml`
- [ ] **Bing Webmaster Tools**: importar do Search Console. O Bing alimenta o ChatGPT Search e o Copilot, então isso conta para GEO
- [x] Cloudflare Web Analytics ativado (injetado pelo Pages)
- [ ] Validar os dados estruturados em <https://search.google.com/test/rich-results> e em <https://validator.schema.org>
- [ ] Testar a prévia de link no LinkedIn: <https://www.linkedin.com/post-inspector/>
- [ ] Lighthouse ≥ 95 em Performance, Acessibilidade, Boas práticas e SEO

## Fase 2 — Consistência de entidade (semana 1–2)

Buscadores e IAs confiam em quem aparece **igual em todo lugar**.

- [ ] Usar o mesmo nome, cargo e descrição curta no LinkedIn, no GitHub (bio + README de perfil) e no site
- [ ] Colocar `https://luisforasteiro.com` no campo *website* do LinkedIn e do GitHub
- [ ] Criar o README de perfil no GitHub (`LuisForasteiro/LuisForasteiro`) com link para o site
- [ ] Se houver: Google Business Profile da LF DEV, perfil no Workana ou 99Freelas, Stack Overflow e dev.to, sempre com o mesmo link

## Fase 3 — Conteúdo que gera busca (mês 1–3)

Uma página de perfil sozinha só ranqueia para o próprio nome. Para aparecer em buscas como *"como automatizar X com Python"*, o site precisa de conteúdo.

- [ ] Seção **/casos**: 3 estudos de caso anonimizados (problema → solução → resultado em números: horas economizadas, volume processado, erros evitados). É o que mais convence recrutador e o que IAs mais citam
- [ ] Seção **/notas** (blog leve, em Markdown): artigos práticos, por exemplo:
  - "Selenium vs BotCity vs UiPath: quando usar cada um"
  - "Filas para robôs RPA: RabbitMQ vs Amazon SQS na prática"
  - "Captcha em automação: o que é legítimo e como lidar"
  - "Do robô ao Databricks: levando dados de RPA para análise"
- [ ] Cada artigo com JSON-LD `Article`, autor = `#person`, e incluído no `sitemap.xml` e no `llms.txt`
- [ ] Gerar as páginas com um gerador estático simples (Eleventy ou Astro) **só quando houver o primeiro artigo**; antes disso, HTML puro basta

## Fase 4 — GEO (otimização para IAs generativas)

- [ ] Manter o `llms.txt` atualizado a cada mudança de cargo ou projeto
- [ ] Criar `llms-full.txt` com o conteúdo completo dos estudos de caso e artigos
- [ ] Escrever em formato que a IA consegue citar: frases afirmativas, números concretos, perguntas e respostas (*"O que faz um engenheiro de RPA?"*)
- [ ] Adicionar bloco FAQ com JSON-LD `FAQPage` (ex.: "Você atende como PJ?", "Trabalha remoto?", "Com quais ferramentas de RPA trabalha?")
- [ ] Testar todo mês: perguntar ao ChatGPT, Perplexity, Claude e Gemini *"Quem é Luis Felipe Bezerra, desenvolvedor RPA?"* e anotar a evolução
- [ ] Ganhar menções externas: posts no LinkedIn linkando artigos, repositórios open source com link no README, palestras e meetups

## Fase 5 — Melhorias de produto (backlog)

- [ ] Métricas reais nos cards de experiência (ex.: "+X robôs em produção", "Y horas/mês economizadas")
- [ ] Logos das empresas na timeline (pedir autorização se necessário)
- [ ] Botão "Baixar CV (PDF)" em PT e EN
- [ ] Cloudflare Turnstile no formulário, se aparecer spam
- [ ] Foto profissional (fundo neutro, boa luz). A atual é uma selfie e está em P&B para disfarçar
- [ ] Versão EN em URL própria (`/en/`) se o mercado internacional virar prioridade: melhor para SEO do que `?lang=en`

## Decisões registradas

| Decisão | Motivo |
|---|---|
| HTML/CSS/JS sem framework | Site pequeno, carrega rápido, fácil de manter e de entender |
| PT no HTML, EN via JS | O Google indexa o PT (mercado principal); o EN atende recrutadores de fora sem duplicar páginas |
| Cloudflare Pages + Functions | Grátis, CDN global, deploy por `git push`, formulário sem servidor |
| Resend para e-mail | API simples, plano grátis, suporta domínio próprio |
| Visual "editorial híbrido" | Inspirado em gabrielgreco.com (seções numeradas, experiência detalhada), landonorris.com (serifa itálica + nome gigante interativo) e andreebel.de (canvas no hero, header em cápsula) |
| Paleta azul | Tirada do logo LF DEV: `#1b4f9c` (escuro), `#1f5fd6` (forte), `#4cc2ff` (claro), navy `#0a1730` |
| Anti-clone parcial | O prompt original esconde o site atrás de um código de acesso e bloqueia robôs. Isso é ótimo para **prévia de cliente**, mas mata o SEO/GEO de um portfólio público. Aplicado só o compatível: headers anti-iframe, CSP, sem source maps, código no servidor. Modo prévia completo fica para sites de clientes |
| Logos das empresas | Baixados para `public/assets/img/companies/`, porque URLs do LinkedIn expiram |

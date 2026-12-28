# Prompt universal anti-clone para prévias de sites

Atue como engenheiro de software sênior especializado em segurança web, prevenção de scraping e proteção de aplicações front-end. Analise o projeto atual e implemente o **Modo Prévia Protegida**.

Este site será apresentado a um potencial cliente antes da contratação e do pagamento. O cliente autorizado deve conseguir navegar normalmente. Quem receber apenas a URL, inclusive uma ferramenta de clonagem por IA, deve encontrar somente a tela de acesso.

Execute as alterações diretamente no projeto. Considere que alguém com acesso legítimo ainda poderá tirar prints ou reconstruir o design. Não prometa proteção absoluta.

## 01. Preserve o projeto

Identifique a arquitetura, o framework e a hospedagem. Preserve o layout, a identidade visual, as animações, a responsividade, os formulários e as integrações. Evite perdas perceptíveis de desempenho. Isole as mudanças em módulos reversíveis e exclusivos da prévia.

## 02. Centralize a configuração

Use variáveis de ambiente controladas pela implantação. Forneça um arquivo de exemplo sem segredos reais.

```dotenv
PREVIEW_MODE=true
PREVIEW_AUTHOR="Nome do desenvolvedor"
PREVIEW_CLIENT="Nome do cliente"
PREVIEW_ID="Identificador exclusivo"
PREVIEW_TTL_HOURS=72
PREVIEW_ALLOWED_HOSTS="previa.exemplo.com"
PREVIEW_WATERMARK="PRÉVIA EXCLUSIVA"
PREVIEW_OPACITY=0.05
```

Permita definir também uma data de expiração e um WhatsApp de contato. Com PREVIEW_MODE=false, restaure o funcionamento original, inclusive a política de indexação. Não permita alterar o modo pelo console, pela URL, por cookies manipuláveis ou por localStorage. Se faltar um segredo obrigatório no ambiente de prévia, bloqueie o acesso ao conteúdo.

## 03. Proteja o acesso no servidor

Crie uma tela minimalista alinhada à identidade do projeto, com aviso de apresentação privada, campo de código e botão “Visualizar projeto”.

- Gere um código individual por prévia e valide-o no servidor. Guarde somente o hash do código. Não envie segredos no JavaScript ou na URL.
- Crie sessões revogáveis com expiração e cookies HttpOnly, Secure e SameSite apropriados.
- Limite tentativas incorretas e valide a autorização em cada requisição protegida.
- Antes do login, entregue apenas os recursos da tela de acesso. Proteja HTML, rotas internas, APIs, dados de hidratação, arquivos de build que contenham o projeto e mídias exclusivas.
- Verifique se URLs alternativas, o domínio de origem ou o CDN permitem contornar a proteção.

## 04. Aplique uma marca d’água discreta

Distribua por toda a extensão da página, inclusive nas seções internas, uma marca diagonal com o nome do desenvolvedor e um identificador exclusivo da prévia. Exemplo de texto em duas linhas.

> PRÉVIA EXCLUSIVA • NOME DO DESENVOLVEDOR  
> USO NÃO AUTORIZADO • ID DA PRÉVIA

Use inclinação de 25 a 35 graus, opacidade ajustável de 3% a 8% e contraste adaptado a fundos claros e escuros. Confira a visibilidade em capturas de tela no celular, tablet e desktop. Preserve leitura, cliques e rolagem com pointer-events: none e aria-hidden quando aplicável.

Evite depender de uma única camada HTML removível. Quando possível, incorpore a marca aos pixels de cópias das imagens da prévia. Preserve os originais privados e intactos.

## 05. Proteja os arquivos do projeto

- Gere versões de apresentação para fotos, vídeos, ilustrações, ícones, SVGs, modelos 3D e materiais exclusivos. Mantenha qualidade suficiente para a avaliação comercial.
- Guarde originais e arquivos editáveis fora da pasta pública. Desative a listagem de diretórios.
- Valide a sessão ao servir recursos privados. Quando necessário, use URLs assinadas de curta duração e documente por quanto tempo podem ser reutilizadas.
- Adote proteção contra hotlinking como medida complementar. Verifique se encerrar a sessão impede novos downloads pelas rotas privadas.

## 06. Reduza a coleta automatizada

Use middleware, limites de requisições e recursos de proteção contra bots da hospedagem. Detecte padrões anormais e, quando necessário, aplique verificação humana como Cloudflare Turnstile, se disponível e configurado.

Responda a acessos não autorizados com a tela de login ou um código HTTP apropriado. Não dependa apenas do User-Agent. Preserve tecnologias assistivas e navegadores legítimos. Evite travamentos deliberados, scripts maliciosos ou consumo excessivo de recursos.

## 07. Restrinja indexação e rastreamento

Aplique X-Robots-Tag e meta robots com noindex, nofollow, noarchive e nosnippet nas páginas da prévia. Retire a prévia de sitemaps públicos e remova dados privados de metadados e cartões de compartilhamento.

Configure robots.txt para desencorajar coletores de IA que respeitem essas diretivas. Evite bloquear o rastreamento da página pública de login quando isso impedir o buscador de ler o noindex. Limite as regras ao ambiente de prévia. Mantenha a autenticação como controle efetivo de acesso.

## 08. Prepare a build de produção

Minifique HTML, CSS e JavaScript quando compatível. Use hashes nos nomes dos arquivos, tree shaking e divisão de código quando apropriado. Desative a publicação de source maps, remova dados de depuração e comentários internos e preserve licenças obrigatórias.

Mantenha segredos e lógica sensível no servidor. Não exponha configurações internas ou caminhos privados. Evite ofuscação agressiva que prejudique manutenção, desempenho ou acessibilidade.

## 09. Impeça incorporação e cache indevidos

Configure os cabeçalhos compatíveis com o projeto.

- Content-Security-Policy com frame-ancestors 'none'
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- Referrer-Policy adequada
- Cache-Control: private, no-store para conteúdo privado

Restrinja CORS quando aplicável e valide os domínios autorizados no servidor. Confira o cache do CDN e de service workers. Teste fontes, imagens, formulários, bibliotecas, animações e integrações após as mudanças.

## 10. Defina validade e revogação

Use 72 horas a partir da liberação inicial como padrão. Persista o vencimento no servidor para que uma nova visita ou implantação não reinicie o prazo. Use o relógio do servidor. Permita ao desenvolvedor revogar ou renovar a prévia.

Ao vencer, invalide as sessões, bloqueie os recursos privados e exiba uma página profissional com a mensagem abaixo.

> Esta prévia expirou.  
> Entre em contato com o desenvolvedor para solicitar uma nova apresentação.

Exiba o botão de WhatsApp quando houver um número configurado.

## 11. Identifique a apresentação

Adicione um selo discreto “● Prévia privada”. Ao tocar ou usar o teclado, exiba o aviso abaixo.

> Este projeto está em fase de apresentação comercial. Sua reprodução, distribuição ou utilização sem autorização do desenvolvedor não é permitida.

Adapte o selo ao celular. Evite cobrir botões de WhatsApp, chamadas para ação ou informações importantes.

## 12. Adapte à hospedagem existente

Identifique a tecnologia usada, seja HTML estático, React, Next.js, Vite, Astro, Vue, Nuxt ou outra. Adapte a solução à Vercel, Netlify, Cloudflare, VPS ou infraestrutura encontrada.

Em sites estáticos, priorize proteção nativa da hospedagem, proxy reverso, middleware ou funções serverless que controlem também o acesso aos arquivos. Uma tela de senha apenas em JavaScript não protege o conteúdo.

Se faltar um serviço, credencial ou configuração externa, implemente o que for possível e descreva a pendência exata. Sinalize se a URL continua pública. Não declare uma proteção ativa sem verificá-la.

## 13. Valide antes de concluir

Teste em janela anônima com apenas a URL e depois com acesso autorizado. Execute os testes disponíveis e corrija as falhas encontradas.

- [ ] A URL pública apresenta somente a tela de acesso.
- [ ] HTML, scripts públicos e metadados não revelam o conteúdo privado.
- [ ] Rotas internas, APIs, URLs alternativas e arquivos privados exigem autorização.
- [ ] Códigos incorretos são recusados e tentativas repetidas são limitadas.
- [ ] Login, revogação, renovação e expiração funcionam.
- [ ] Uma sessão expirada não recupera o projeto pelo cache.
- [ ] A build de produção funciona sem expor segredos ou source maps.
- [ ] A incorporação por iframe externo está bloqueada.
- [ ] Layout, interações, animações e formulários funcionam em desktop e mobile.
- [ ] Marcas d’água aparecem nos prints sem interferir na leitura ou nos cliques.
- [ ] Desativar o modo em ambiente de teste restaura o site original e remove as restrições exclusivas da prévia.

## 14. Entregue instruções para o desenvolvedor

Ao concluir, informe as proteções implementadas, os arquivos modificados, as configurações externas pendentes e as limitações restantes. Separe os testes aprovados, os que falharam e os que não pôde executar.

Explique passo a passo como criar ou trocar o código, personalizar a marca d’água, ajustar o prazo, revogar ou renovar o acesso e desativar todas as proteções da prévia após o pagamento.

Implemente e teste a solução no projeto atual. Mantenha a prévia protegida até o desenvolvedor decidir liberar a versão final.

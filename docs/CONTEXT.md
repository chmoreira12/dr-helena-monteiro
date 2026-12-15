# Estado e roteiro de continuidade

Última atualização: 14/12/2026 (BRT).
Repo: chmoreira12/dr-helena-monteiro. Branch inicial main.
Objetivo: produto comercial reutilizável. Prioridade: rapidez com qualidade visual; Portal do Colaborador é outro repo e continua separado.

## Checkpoints
| Etapa | Entrega | Estado |
| --- | --- | --- |
| R00 | Documentação, referência e decisões | Concluído — documentação e PNG original verificado |
| R01 | Bootstrap Angular, lockfile real, scripts, base JSON e tokens | Renderização confirmada; avanço autorizado, log validate não recebido |
| R02 | Site completo fiel ao mockup, retrato e ativos, mobile | Redesign R02B implementado — validação visual e integrada pendente |
| R03 | Testes, SEO demo, revisão visual e validação integrada | Pendente |
| R04 | Cloudflare, homologação, CI/CD e demo pública autorizada | Pendente |
| R05 | Procedimento de replicação validado | Pendente |

## Evidências
- Mockup de Dra. Helena Monteiro aprovado explicitamente pelo proprietário.
- Repositório criado com README; commit inicial 1daed7a846cf4bdc2633a0d067a4cb5d38540818. Visibilidade consultada: pública, push autorizado.
- R00: nenhum código Angular, teste, deploy, domínio ou CI criado nessa etapa. R01 implementado conforme registro abaixo.
- PNG original em docs/reference/mockup-aprovado.png; upload confirmado no commit 7c6ccbbb6cabb75719cad21f20ab85ed310bea69. Git blob SHA 6b8f1bd3dc5c7bbe0a7fce5cff2e458b988e380c e tamanho 1813283 bytes idênticos ao arquivo original.
- Próximo: sincronizar main, executar npm run validate e avaliar redesign em desktop/mobile.

## Registro futuro
Acrescentar entradas com data, etapa, SHA real, alterações, validação efetivamente executada, limitações e próximo passo. Não reescrever história; atualizar tabela.

## R01 — implementação remota em 14/12/2026 (BRT)
- Commit `9c3fe194bd1acd3581a4bf318fccf0ceb65507f5`: bootstrap Angular standalone, configuração estrita TypeScript e templates, analytics desativado, package.json, lockfile, JSON tipado (demo e contatos nulos), tokens SCSS, favicon e tela mínima. Cinco testes de criação, nome, aviso demo, contatos vazios e áreas de atuação. Sem dependências novas, Tailwind/Lucide/Wrangler não incluídos; os pacotes padrão do starter foram mantidos para preservar a resolução.
- Lockfile original obtido do commit `116e176ff874f75f1c0b36e804372ecbd1da9b38` de chmoreira12/portfolio. Somente o nome na raiz e packages[""] mudou. Revisão remota confirmou equivalência integral das resoluções e correspondência das dependências com package.json. Angular 22.3.3, CLI 22.3.1, TypeScript 6.0.3, Vitest 5.1.2. Node 24.18.1, npm 11.16.0 previstos.
- Ambiente remoto retornou EAI_AGAIN ao consultar registry.npmjs.org; não houve instalação/execução independente neste projeto. Validação de lockfile estrutural não substitui npm ci/test/build. Sem CI/deploy. Não iniciar R02 antes de validar a base.

## R01 — retorno do proprietário
- Captura de localhost:4200 confirma renderização da tela mínima, nome, cores e aviso demonstrativo. Proprietário autorizou prosseguir. Não recebemos saída de npm run validate; não afirmar aprovação individual de testes/build.

## R02 — implementação visual
- Commit `abf646d805aecd343bb869c849b45068cd8626ee`: navbar/monograma, hero grande com degradê lateral/vertical, sobre marfim, áreas em cards, princípios, trajetória, contato e rodapé; navegação mobile com aria-expanded, fechamento por seleção/Escape, âncoras, skip link, foco e movimento reduzido. Oito testes previstos. Sem novas dependências, lockfile intacto, sem deploy.
- Conteúdo em lawyer.json e estilos/tokens em src/styles.scss; ícones originais em public/images/icons.svg. Mantida estrutura de um componente raiz, evitando camadas cerimoniais. CTA demo aponta à seção de contato; canais externos somente quando demo=false e dados válidos. Substituído o detalhe de estátua por balança SVG discreta; tipografia Georgia/system-ui nesta versão sem fonte externa.
- Retrato isolado extraído do PNG aprovado, região x550–1199/y45–402, WebP 649×357, 31748 bytes, SHA-256 6d29f8c4e7da5075b340a1ebb29eadfabdfe4e67d96acbb28f1d9d29adc5d044; blob Git esperado 8bf9d9152d08ba06547e4e173d12124ab4020acb. Arquivo gerado localmente, upload manual pendente em public/images/helena-hero.webp. JSON aponta ao asset; fallback visual caso indisponível. Não copiar o mockup completo para public.
- Revisão estática verificou destinos de âncoras, IDs de símbolos SVG e configuração de dados. Testes, build e conferência visual deste commit ainda não executados. Próximo: upload do WebP, npm run validate e npm start; conferir fidelidade/ajustar antes da publicação.

## R02 — upload do retrato confirmado
- Commit `e0e48c9d19d0cc9f613ce3e9292837c97b663dfa`: public/images/helena-hero.webp, 31748 bytes, blob Git `8bf9d9152d08ba06547e4e173d12124ab4020acb` igual ao esperado. Asset presente no caminho usado pelo JSON. Testes/build e aceite visual continuam pendentes; sem deploy.

## R02 — refinamento do retrato
- Proprietário rejeitou o recorte original por qualidade/enquadramento e autorizou experimentar novo retrato gerado de personagem fictícia, vertical, em escritório jurídico.
- Commit `270ce1f790ed251c673af16f310352410f683d32`: largura desktop da área de foto 58%, object-position ajustado, altura do hero ampliada, degradê lateral mais suave e empilhamento até 760px; dimensões HTML adequadas ao novo arquivo. Sem dependências novas.
- Novo WebP preparado localmente a partir do PNG gerado, 1122×1402, 88032 bytes, SHA-256 `8a6f98ea9e69abb2cd0f67261d604ce98ab1dc6bcc850521f8c584b9ebbe17f4`, blob Git esperado `2306685e7654787054bba487e27bcc503cceee39`. Substituir o mesmo caminho public/images/helena-hero.webp via upload manual. O arquivo antigo permanece no GitHub até essa substituição. Validação visual e testes/build pendentes; não há deploy.

## R02 — substituição do retrato confirmada
- Upload do proprietário no commit `d2834092bb4a066fca4b2b7546e2e9b5f68bdd19` chegou como public/images/helena-hero (1).webp. Blob Git `2306685e7654787054bba487e27bcc503cceee39`, 88032 bytes, idêntico ao novo retrato esperado. Normalizado no mesmo caminho usado pelo JSON (public/images/helena-hero.webp), removendo o duplicado (1); imagem antiga preservada no histórico. Testes/build e aceite visual pendentes.

## R02B — redesign clean e modular
- Pedido do proprietário: remover linha esquerda da foto, refazer visual mais moderno, clean e interativo, reduzir informações, permitir acrescentar/remover abas e usar cards com elevação.
- Commit `94a234b1e14cba8e48ed35bc99a3474d04a4e702`: substituiu composição anterior por hero contínuo com CSS mask-image, superfície clara, cards de elevação e details/summary; modelo sections no JSON e função visibleSections para menu/rodapé/módulos/destinos. Princípios desativados por padrão, conteúdo preservado. Áreas de atuação aparecem primeiro, sobre e formação compactos, contato final. Foto existente preservada; alt e dimensões configuráveis.
- Seções habilitadas: atuacao, sobre, trajetoria, contato. Módulo diferenciais desabilitado. Nova seção kind cards pode ser adicionada sem alterar HTML; ver PROJECT.md. Dez testes previstos incluindo filtro, ordem, módulo novo, detalhes, navegação e fallback da imagem.
- Revisão estática: IDs de ícones conferidos, máscara presente, sem novas dependências. Não executamos npm/test/build nem inspeção visual independente desta revisão. Não declarar que a emenda foi eliminada visualmente até conferir navegador. Sem deploy. Próximo: git pull --ff-only origin main, npm run validate, npm start; proprietário avalia captura.

## R02B — retorno visual e ajuste da paleta
- Proprietário informou melhora substancial do redesign, mas fundo excessivamente branco e cards pouco destacados. Alteração restrita a SCSS e documentação: areia quente, cartões claros com contorno dourado fosco, sombras mais visíveis e altura alinhada, painel Sobre em navy. Preservados hero/retrato, dados, módulos, navegação e interações. Nenhuma dependência nova. Validação visual e npm run validate pendentes.

## R02B — apresentação comercial e WhatsApp
- Proprietário pediu aparência realista nas informações e autorizou usar seu WhatsApp profissional. Removidos aviso repetitivo no hero, registro demonstrativo e qualificadores de formação; exemplos genéricos preservados, sem criar OAB, instituições ou contatos fictícios ativos. Identificação de ficção no rodapé e destinação do contato no bloco Contato. `portfolioWhatsapp` usa número profissional já informado pelo proprietário; separado dos contatos de advogada. Link wa.me com mensagem pré-preenchida sobre o modelo; noindex preservado, demo=true. Atualizado teste de segurança dos links. Sem deploy, sem dependências novas, validação local pendente.

## R02B — revisão de conteúdo
- Sobre ampliado para apresentar trajetória simulada, consultoria e atuação judicial/extrajudicial, áreas, escuta e acompanhamento; dados centralizados em sections[].paragraphs. Removidos número por extenso e frase longa do contato. Botão WhatsApp do portfólio conserva o link existente e mensagem sobre o site. Rodapé atualizado para Portfólio Profissional - nome, com identificação breve separada de perfil fictício. Ajuste responsivo do Sobre para texto longo e teste adicional de renderização. Sem dependências novas ou publicação; validação local pendente.

- Ajuste de rótulo solicitado: botão WhatsApp na seção Contato agora exibe “Fale comigo”. Destino, mensagem sobre o modelo e identificação de perfil fictício no rodapé permanecem. Teste atualizado; execução pendente.

- Ajuste de apresentação local: removido o rótulo “Perfil fictício” do canto direito do rodapé; mantido Portfólio Profissional - nome. Modo demo, noindex e mensagem WhatsApp sobre o modelo permanecem. Antes de autorizar publicação pública, revisar identificação clara do modelo fictício para não confundir visitantes com atendimento jurídico real. Teste atualizado, execução pendente.

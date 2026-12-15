# Design — direção vigente e histórico

Referência histórica (primeira versão, substituída pelo redesign a pedido do proprietário): [mockup aprovado](reference/mockup-aprovado.png) (original verificado, confira reference/README.md). O proprietário aprovou a imagem em conversa de 14/12/2026. A composição deve ser reproduzida como site responsivo com elementos HTML/CSS reais, não como screenshot clicável. A foto final será um asset isolado autorizado/gerado; não usar a página inteira como retrato.

## Paleta inicial
| Token | Cor | Uso |
| --- | --- | --- |
| --navy | #0D1723 | navbar, hero, áreas e trajetória |
| --navy-deep | #0B111B | rodapé, sombra e degradê |
| --ivory | #F5EFE5 | sobre, diferenciais, contato |
| --gold | #C49A57 | linhas, monograma, bordas e ícones |
| --gold-light | #E8BE78 | detalhes e CTA |
| --ink | #19232D | texto em fundo claro |
| --text-light | #F7F4EE | títulos em fundo escuro |

Cores inferidas do mockup como ponto de partida, não amostras exatas. Dourado fosco e controlado. Serif elegante editorial para títulos (ex.: Cormorant Garamond ou Playfair Display); sans-serif discreta para texto (ex.: Inter). Preferir fontes locais com licença e fallback Georgia/system-ui. Sem dependência externa desnecessária.

## Composição desktop (ordem exata da referência)
1. Navbar escura e baixa, largura útil ~1080–1200 px: monograma HM dourado + nome em caixa alta e subtítulo pequeno à esquerda, âncoras Início/Sobre/Áreas de Atuação/Trajetória/Contato no meio, CTA contornado dourado à direita. Logo tipográfico, sem brasão oficial.
2. Hero escuro de largura total, visual cinematográfico: foto grande ocupa cerca de 55–60% à direita, advogada com blazer escuro, postura séria, escritório/biblioteca e luz quente. Foto integra-se à esquerda por gradient horizontal (navy opaco → transparente) e sombra suave inferior se preciso; sem moldura, cartão, recorte circular ou borda dura. Nome em serif grande quebrado em duas linhas à esquerda; eyebrow espaçado, registro demonstrativo, linha dourada curta, frase e dois botões lado a lado (dourado preenchido e contorno neutro). Priorizar imagem e leitura; hero desktop ~520–650 px de altura como proposta responsiva, não altura literal da imagem.
3. Sobre em marfim: eyebrow e título serifado em duas linhas à esquerda, divisor fino vertical, dois parágrafos à direita, detalhe de escultura da Justiça discreto no fundo direito, sem comprometer contraste.
4. Áreas em navy: título central em caixa alta com tracking e linhas douradas laterais; quatro cards em uma fila, borda dourada fina, ícones lineares dourados, título serifado e descrição curta. Coluna arquitetônica sutil opcional ao fundo. Sem falsas ações clicáveis.
5. Diferenciais em marfim: título serifado à esquerda, divisor e quatro itens com ícones dourados e texto curto; não usar selos de premiação ou números inventados.
6. Trajetória/formação em navy: título central com linhas, quatro colunas (graduação, pós, cursos, experiência), divisores verticais leves, ícone dourado e títulos serifados.
7. Contato em marfim: título à esquerda, informações no centro, botões à direita; demo claramente identificada, contatos fictícios inativos.
8. Footer navy profundo: monograma, nome, navegação discreta, redes apenas se autorizadas; identificação de demonstração visível também no hero/rodapé.

## Responsividade
Container max 1160–1240px, margens fluidas; escala 8/16/24/32/48/64/96 px, bordas discretas 6–10px. Títulos fluidos via clamp. Em tablet cards 2x2; em celular, 1 coluna ou 2 apenas se legível. Hero mobile reordena texto e retrato grande, usa degradê vertical e object-position para preservar rosto. Menu colapsável acessível; CTA sem sobreposição. Testar ~360, 390, 768, 1024 e 1440 px. Evitar compactar o site só para reproduzir as proporções do mockup de página inteira.

## Acabamento
Animações discretas CSS, sem parallax ou brilho excessivo; respeitar prefers-reduced-motion. Contraste AA como alvo, foco visível. Ícones lineares consistentes, poucos detalhes clássicos, não poluir com símbolos de justiça repetidos. Fotos em WebP/AVIF otimizadas com dimensões e alt; hero prioritário, imagens abaixo da dobra lazy quando útil. A identidade deve transmitir seriedade, credibilidade e exclusividade.

## Implementação R02
Retrato extraído diretamente da área fotográfica do mockup, sem texto ou controles, convertido em WebP (649 × 357); arquivo final esperado em public/images/helena-hero.webp. Upload confirmado (commit e0e48c9, blob 8bf9d9152d08ba06547e4e173d12124ab4020acb). Gradientes e posicionamento são CSS responsivo, não parte da imagem do site inteiro. Fontes iniciais Georgia/system-ui; detalhe decorativo de balança em SVG local substitui a estátua da referência. Nenhuma dependência nova. Aceite visual pendente.

## Refinamento do retrato R02
O recorte anterior foi rejeitado pelo proprietário. Novo retrato fictício vertical (1122×1402), integrado em public/images/helena-hero.webp; upload conferido pelo blob 2306685e7654787054bba487e27bcc503cceee39. CSS ajustado no commit 270ce1f para proporção, degradê e responsividade. Aceite visual depende do teste com a imagem substituída.

## R02B — redesign clean e interativo (direção vigente)
O proprietário pediu refazer o visual com mesma estrutura, menos informação, mais interatividade, módulos removíveis/adicionáveis e cards com elevação. Esta seção prevalece sobre a composição original acima; a nova implementação ainda aguarda aceite visual.
- Hero escuro contínuo, retrato vertical existente, máscara de transparência horizontal com início totalmente transparente sobre fundo de cor uniforme para eliminar a emenda esquerda; em mobile foto acima do texto e fade inferior. Nome grande serifado, frase curta, metadados discretos, CTAs somente para destinos disponíveis.
- Navbar reduzida, links com sublinhado animado. Conteúdo em superfície marfim quase branca, espaços generosos, cards brancos com cantos arredondados e sombra discreta. Áreas de atuação primeiro; sobre compacto; trajetória em cards; contato escuro destacado; princípios preservados mas desativados por padrão.
- Cards elevam 8px no hover, ícone ganha escala discreta, borda e sombra respondem. Conteúdo complementar via details/summary nativo, acessível por toque/teclado. Movimento reduzido respeitado. Não depender de hover para revelar informações essenciais.
- Uma estrutura JSON ordenada controla módulos e menu. Adicionar/remover/ordenar/ativar módulos e cards sem editar HTML. Sem novas dependências, sem mudanças no retrato ou lockfile.

## R02B — ajuste de contraste
Feedback: excesso de branco após hero e cards camuflados. Mantida composição modular; fundo areia/marfim (#eae2d5, #e5dac9), cards marfim claro (#fffcf7), borda quente (#cdbda6), acento dourado superior, sombras mais definidas em repouso e hover. Sobre recebe painel azul-marinho (#162535 a #0d1723) para ritmo visual, com texto claro. Contato continua escuro. Tokens centralizados em styles.scss. Aceite visual pendente.

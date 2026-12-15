# Instruções para agentes — dr-helena-monteiro

## Objetivo
Construir um portfólio jurídico demonstrativo conforme direção vigente em DESIGN.md (redesign R02B), visual premium, com foco em venda e replicação rápida. Priorizar design, simplicidade e confiabilidade; não transformar em projeto acadêmico ou plataforma multi-tenant.

## Antes de modificar
1. Ler README, docs/PROJECT.md, docs/DESIGN.md, docs/CONTEXT.md, docs/RELEASE.md e a referência visual em docs/reference/.
2. Conferir o repositório correto, branch, HEAD, alterações locais informadas, últimos commits e checks. Não interferir em portfolio nem portal-colaborador.
3. Identificar próximo checkpoint. Preservar decisões aprovadas e não inventar resultados. Se a imagem não estiver acessível, usar a descrição como guia provisório e explicitar a limitação.

## Implementação
- ChatGPT implementa diretamente no GitHub; proprietário valida visual e autoriza publicação. Durante construção inicial, sem deploy conectado, commits coerentes na main são permitidos; após CI/CD, develop → PR → main. Nunca sobrescrever alterações, rebase, force-push, reset ou squash sem pedido explícito.
- Angular standalone, TypeScript estrito, SCSS/tokens e dados locais tipados. Sem serviços, repositórios, facades, state management ou roteamento complexos para página única. Dependências mínimas. Usar lockfile gerado pelo npm real; nunca inventar lockfile.
- Personalização centralizada em JSON, tokens e mídia local. Não duplicar nome, contatos, OAB ou especialidades em templates. Metadados devem ser consistentes com dados aprovados; automatizar se simples.
- Respeitar direção vigente: hero com foto grande e máscara de transparência lateral sem emenda, paleta azul-marinho/marfim/dourado, títulos serifados, módulos configuráveis e cards interativos. Mockup inicial é histórico, não deve prevalecer sobre o redesign solicitado. Sem mudar para layout genérico ou imagem de página inteira como interface.
- A personagem, retrato, formação e registro são demonstrativos. Identificar ficção no rodapé e junto ao contato; não ativar links para telefones, endereços, e-mails ou OAB inventados. Exceção autorizada: portfolioWhatsapp, contato profissional real do proprietário para interessados no modelo de site, somente no modo demo e com mensagem explícita sobre o site. Não apresentar esse número como atendimento jurídico. Sem promessas, resultados, depoimentos, preços de serviços jurídicos ou chamadas agressivas. Antes de cliente real, validar conteúdo e regras OAB vigentes com responsável.
- Sem segredos, dados pessoais de clientes ou imagens sem autorização. Não publicar, adquirir domínio, conectar serviços pagos ou alterar visibilidade sem autorização.
- Acessibilidade: semântica, foco, teclado, contraste, alt, menu mobile, movimento reduzido e sem overflow. Não esconder informação essencial no hover.

## Validação e continuidade
- Executar testes e build reais quando houver ambiente; registrar somente evidências reais. Se CI falhar, ler o log, corrigir causa e revalidar; não desabilitar testes para passar. Não misturar grandes mudanças não relacionadas.
- Atualizar docs/CONTEXT.md ao final de cada checkpoint: SHA, arquivos, decisões, testes, bloqueios e próximo passo. Evitar documentação repetitiva.
- Se nova conversa, usar o repo como fonte de verdade e seguir do último checkpoint confirmado.

- Módulos, menu e destinos devem derivar de sections no JSON; ocultar módulos desativados e não criar links órfãos. Manter personalização sem alterações de componentes para seções do tipo cards.

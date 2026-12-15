# Estado e roteiro de continuidade

Última atualização: 14/12/2026 (BRT).
Repo: chmoreira12/dr-helena-monteiro. Branch inicial main.
Objetivo: produto comercial reutilizável. Prioridade: rapidez com qualidade visual; Portal do Colaborador é outro repo e continua separado.

## Checkpoints
| Etapa | Entrega | Estado |
| --- | --- | --- |
| R00 | Documentação, referência e decisões | Concluído — documentação e PNG original verificado |
| R01 | Bootstrap Angular, lockfile real, scripts, base JSON e tokens | Implementado — aguarda npm ci e validate |
| R02 | Site completo fiel ao mockup, retrato e ativos, mobile | Pendente |
| R03 | Testes, SEO demo, revisão visual e validação integrada | Pendente |
| R04 | Cloudflare, homologação, CI/CD e demo pública autorizada | Pendente |
| R05 | Procedimento de replicação validado | Pendente |

## Evidências
- Mockup de Dra. Helena Monteiro aprovado explicitamente pelo proprietário.
- Repositório criado com README; commit inicial 1daed7a846cf4bdc2633a0d067a4cb5d38540818. Visibilidade consultada: pública, push autorizado.
- R00: nenhum código Angular, teste, deploy, domínio ou CI criado nessa etapa. R01 implementado conforme registro abaixo.
- PNG original em docs/reference/mockup-aprovado.png; upload confirmado no commit 7c6ccbbb6cabb75719cad21f20ab85ed310bea69. Git blob SHA 6b8f1bd3dc5c7bbe0a7fce5cff2e458b988e380c e tamanho 1813283 bytes idênticos ao arquivo original.
- Próximo: proprietário executa npm ci e npm run validate no clone deste repo, envia resultados. Após aprovação, R02: implementação visual fiel à referência.

## Registro futuro
Acrescentar entradas com data, etapa, SHA real, alterações, validação efetivamente executada, limitações e próximo passo. Não reescrever história; atualizar tabela.

## R01 — implementação remota em 14/12/2026 (BRT)
- Commit `9c3fe194bd1acd3581a4bf318fccf0ceb65507f5`: bootstrap Angular standalone, configuração estrita TypeScript e templates, analytics desativado, package.json, lockfile, JSON tipado (demo e contatos nulos), tokens SCSS, favicon e tela mínima. Cinco testes de criação, nome, aviso demo, contatos vazios e áreas de atuação. Sem dependências novas, Tailwind/Lucide/Wrangler não incluídos; os pacotes padrão do starter foram mantidos para preservar a resolução.
- Lockfile original obtido do commit `116e176ff874f75f1c0b36e804372ecbd1da9b38` de chmoreira12/portfolio. Somente o nome na raiz e packages[""] mudou. Revisão remota confirmou equivalência integral das resoluções e correspondência das dependências com package.json. Angular 22.3.3, CLI 22.3.1, TypeScript 6.0.3, Vitest 5.1.2. Node 24.18.1, npm 11.16.0 previstos.
- Ambiente remoto retornou EAI_AGAIN ao consultar registry.npmjs.org; não houve instalação/execução independente neste projeto. Validação de lockfile estrutural não substitui npm ci/test/build. Sem CI/deploy. Não iniciar R02 antes de validar a base.

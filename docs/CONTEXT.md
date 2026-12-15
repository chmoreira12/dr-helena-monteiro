# Estado e roteiro de continuidade

Última atualização: 14/12/2026 (BRT).
Repo: chmoreira12/dr-helena-monteiro. Branch inicial main.
Objetivo: produto comercial reutilizável. Prioridade: rapidez com qualidade visual; Portal do Colaborador é outro repo e continua separado.

## Checkpoints
| Etapa | Entrega | Estado |
| --- | --- | --- |
| R00 | Documentação, referência e decisões | Documentação registrada; upload PNG original pendente |
| R01 | Bootstrap Angular, lockfile real, scripts, base JSON e tokens | Próxima etapa após inserir referência |
| R02 | Site completo fiel ao mockup, retrato e ativos, mobile | Pendente |
| R03 | Testes, SEO demo, revisão visual e validação integrada | Pendente |
| R04 | Cloudflare, homologação, CI/CD e demo pública autorizada | Pendente |
| R05 | Procedimento de replicação validado | Pendente |

## Evidências
- Mockup de Dra. Helena Monteiro aprovado explicitamente pelo proprietário.
- Repositório criado com README; commit inicial 1daed7a846cf4bdc2633a0d067a4cb5d38540818. Visibilidade consultada: pública, push autorizado.
- Nenhum código Angular, teste, deploy, domínio ou CI criado nesta etapa. Não inferir versões do outro projeto sem verificar.
- PNG original existe na conversa anterior; precisa ser anexado a docs/reference/mockup-aprovado.png pelo proprietário, pois a integração disponível recebe texto/base64 literal e não recebe diretamente o arquivo binário local. Descrição visual completa em DESIGN.md.
- Próximo: verificar PNG no GitHub, escolher versões Angular/Node compatíveis, gerar bootstrap e lockfile em ambiente real; commit separado, validar npm ci/test/build. Depois implementar visual. Não aguardar tarefas em background.

## Registro futuro
Acrescentar entradas com data, etapa, SHA real, alterações, validação efetivamente executada, limitações e próximo passo. Não reescrever história; atualizar tabela.

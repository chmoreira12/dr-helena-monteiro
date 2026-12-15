# Validação, publicação e replicação

## Fluxo planejado
Inicialmente desenvolvimento sem hospedagem conectada. Após bootstrap, definir scripts npm start, npm test (modo não interativo), npm run build e npm run validate (testes + build, e verificações de assets/metadados se úteis). Fixar versões compatíveis e lockfile real. CI deve executar npm ci e validate; não duplicar pipelines sem necessidade.

Cloudflare Workers Static Assets + Workers Builds, um Worker/repo por cliente, produção main, develop preview no mesmo Worker. Confirmar diretório real do build, versão do Wrangler, comando preview/deploy e variáveis de branch na documentação vigente antes de configurar. Sem compra de domínio nem provisionamento até aceite. Previews podem ser públicos: noindex não protege acesso; usar controle de acesso se necessário. Demo fictícia deve manter noindex e nofollow inclusive produção demonstrativa; liberar SEO de cliente real só após aprovação, domínio canônico e teste. Não reaproveitar domínio chmoreira.dev como canonical deste projeto.

## Gate de qualidade
- Conferir build/testes e preview no SHA correto, desktop/mobile, menu e âncoras, contraste, foco, links, imagens e console.
- Demo: todas as identidades fictícias identificadas, sem contatos ativos para terceiros. Para clientes reais: nome, OAB, dados, foto e títulos confirmados pelo profissional; verificar publicidade jurídica vigente (referência inicial: Provimento OAB 205/2021, https://www.oab.org.br/leisnormas/legislacao/provimentos/205-2021 ; confirmar texto e normas atuais antes de lançar). Não oferecer promessa de resultado, captação indevida, divulgação promocional de honorários ou depoimentos sem revisão. Conteúdo informativo e sóbrio. Aprovação do cliente é obrigatória.
- PR para main após CI aprovado e autorização explícita. Conferir deploy e URL real; registrar versão. Se falhar, corrigir em develop; rollback somente após identificar versão segura e obter autorização.

## Replicar para cliente
1. Criar repo separado a partir da matriz validada, preferencialmente privado; preservar licença dos ativos/terceiros e acesso mínimo.
2. Receber informações, identidade visual, fotos e autorizações. Não armazenar documentos privados ou tokens no Git.
3. Alterar JSON, tokens CSS, logo e imagens; revisar nome/registro/meta/alt/contatos; retirar toda informação da demo. Nenhum telefone, endereço, SEO ou imagem de outro cliente pode sobrar.
4. Executar validação e obter aprovação visual, legal e de conteúdo; conectar Worker próprio e domínio do cliente, sem misturar DNS com outros sites.
5. Validar HTTPS, contato, canonical, indexação, sitemap quando aplicável e Search Console; registrar acesso, renovação e manutenção. Custos e termos comerciais da hospedagem/domínio devem ser confirmados, não presumidos.
6. Manutenção posterior via GitHub/PR e CI/CD; registrar mudanças por cliente, nunca editar matriz para corrigir dado exclusivo de um cliente.

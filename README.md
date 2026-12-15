# Dra. Helena Monteiro — portfólio jurídico

Modelo matriz de site jurídico premium, reutilizável comercialmente e personalizável para cada profissional. Helena Monteiro é uma personagem fictícia; este projeto não presta serviços jurídicos.

## Retomada em uma nova conversa
Comece por [AGENTS.md](AGENTS.md), [PROJECT.md](docs/PROJECT.md), [DESIGN.md](docs/DESIGN.md), [CONTEXT.md](docs/CONTEXT.md) e [RELEASE.md](docs/RELEASE.md). O mockup aprovado deve ficar em `docs/reference/mockup-aprovado.png` (original verificado; veja [referência](docs/reference/README.md)).

Mensagem sugerida: "Atualiza o contexto de https://github.com/chmoreira12/dr-helena-monteiro. Leia AGENTS.md e toda a documentação, confira o mockup aprovado, branches e histórico; continue do próximo checkpoint sem reinventar o layout."

## Estado
R00 concluído. R01 renderizado no navegador e avanço autorizado (log de validate não recebido). R02 implementado: interface completa, menu responsivo, SVGs locais e oito testes previstos. Retrato inicial confirmado, mas rejeitado visualmente; substituir public/images/helena-hero.webp pelo novo retrato vertical. CSS adaptado; validação integrada e visual pendentes. Sem hospedagem. Não há site publicado. Repositório criado por Carlos Henrique Moreira em 14/12/2026 (horário de Brasília). Visibilidade observada: pública; recomenda-se privada para o modelo comercial, a critério do proprietário.

## Stack e execução local
Angular standalone 22.3.3, CLI 22.3.1, TypeScript 6.0.3, Vitest 5.1.2, SCSS e JSON local. Node 24.18.1 e npm 11.16.0 conforme base previamente validada no portfólio pessoal. Sem Tailwind, Lucide, Wrangler ou backend nesta etapa. Lockfile reaproveitado de R01 do portfólio pessoal, alterando somente nome do projeto na raiz; instalação e build deste repo ainda precisam ser executados.

```bash
git clone https://github.com/chmoreira12/dr-helena-monteiro.git
cd dr-helena-monteiro
npm ci
npm run validate
npm start
```

Acesse http://localhost:4200/. A interface completa de R02 e o retrato isolado estão no repositório; sincronizar e validar antes de avaliar o hero. Saída prevista: dist/dr-helena-monteiro/browser. Não há deploy configurado.

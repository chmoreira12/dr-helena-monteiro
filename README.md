# Dra. Helena Monteiro — portfólio jurídico

Modelo matriz de site jurídico premium, reutilizável comercialmente e personalizável para cada profissional. Helena Monteiro é uma personagem fictícia; este projeto não presta serviços jurídicos.

## Retomada em uma nova conversa
Comece por [AGENTS.md](AGENTS.md), [PROJECT.md](docs/PROJECT.md), [DESIGN.md](docs/DESIGN.md), [CONTEXT.md](docs/CONTEXT.md) e [RELEASE.md](docs/RELEASE.md). O mockup aprovado deve ficar em `docs/reference/mockup-aprovado.png` (original verificado; veja [referência](docs/reference/README.md)).

Mensagem sugerida: "Atualiza o contexto de https://github.com/chmoreira12/dr-helena-monteiro. Leia AGENTS.md e toda a documentação, confira a direção vigente em DESIGN.md, o mockup histórico, branches e histórico; continue do próximo checkpoint."

## Estado
R00 concluído; R01 renderizado no navegador, log de validate não recebido. R02B: redesign clean e modular, retrato vertical integrado, máscara lateral, cards interativos, menu gerado pelo JSON e dez testes previstos. Validação integrada e visual pendentes. Sem hospedagem. Repositório criado em 14/12/2026 (BRT).

## Stack e execução local
Angular standalone 22.3.3, CLI 22.3.1, TypeScript 6.0.3, Vitest 5.1.2, SCSS e JSON local. Node 24.18.1 e npm 11.16.0 conforme base previamente validada no portfólio pessoal. Sem Tailwind, Lucide, Wrangler ou backend nesta etapa. Lockfile reaproveitado de R01 do portfólio pessoal, alterando somente nome do projeto na raiz; instalação e build deste repo ainda precisam ser executados.

```bash
git clone https://github.com/chmoreira12/dr-helena-monteiro.git
cd dr-helena-monteiro
npm ci
npm run validate
npm start
```

Acesse http://localhost:4200/. O redesign R02B está no repositório. Para personalizar módulos, ordem, textos e cards, edite src/app/data/lawyer.json (sections); ver docs/PROJECT.md. Sincronizar e validar antes de aprovar. Saída prevista: dist/dr-helena-monteiro/browser. Não há deploy configurado.

# Produto e arquitetura

## Escopo
Um site institucional de página única para advogados, começando pela Dra. Helena Monteiro. O dono quer vender versões personalizadas em repositórios separados, com domínio próprio e manutenção remota, sem reprogramar cada site. Meta operacional de replicar em menos de uma hora após receber conteúdo e ativos aprovados (meta, não garantia).

V1 inclui navbar, hero, módulos configuráveis de áreas de atuação, sobre, trajetória/formação, princípios opcionais e contato, além do footer. Sem blog, painel, formulário de envio, mapa obrigatório, backend ou banco. Artigos e expansão ficam para depois. PT-BR. Sem métricas ou claims fictícios publicados como reais.

## Personagem e conteúdo-base
- Dra. Helena Monteiro — Advocacia e Consultoria Jurídica; monograma HM. Belo Horizonte/MG, localização ilustrativa.
- OAB: "Registro demonstrativo" (o mockup mostra OAB/MG 000.000, que não deve ser tratado como número válido).
- Hero: "Advocacia especializada"; nome destacado; "Atuação jurídica com ética, técnica e atendimento humanizado."
- Sobre: "Compromisso com a sua segurança jurídica"; texto sobre atuação civil, familiar e empresarial, escuta atenta, responsabilidade e clareza.
- Áreas: Direito de Família (questões familiares); Direito Civil (direitos, obrigações e responsabilidade civil); Direito Contratual (elaboração e análise de contratos); Direito Empresarial (assessoria e prevenção de riscos).
- Diferenciais editoriais: atendimento personalizado; atuação técnica; comunicação clara; acompanhamento próximo. Não prometer resultados ou superioridade.
- Trajetória: graduação, pós-graduação, cursos/atualizações, experiência consultiva e contenciosa ilustrativas. Não atribuir títulos reais à personagem; instituições do mockup são exemplos, não credenciais.
- Contato: seção informativa; WhatsApp, e-mail, telefone, endereço e redes somente ativados após dados reais autorizados. Para demo, rótulo "Demonstração — sem atendimento jurídico", nenhuma ação externa para contatos inventados. Botões podem abrir aviso local claro; não simular envio.

## Arquitetura planejada
```text
public/
  images/                    # hero, retrato, imagens de apoio, logotipo
src/
  app/
    components/              # dividir apenas seções que ganham legibilidade/reuso
    data/
      lawyer.json             # fonte de conteúdo do cliente
    app.ts
    app.html
    app.scss
  styles.scss                # tokens, reset, tipografia e estilos compartilhados
  index.html                 # metadados e favicon
docs/                        # documentação e referência, não assets publicados
wrangler.jsonc               # somente após validar build e escolher Worker
package.json
package-lock.json
AGENTS.md
README.md
```
Possíveis componentes: navbar, hero, about, practice-areas, contact, footer; diferenciais e trajetória podem ficar em componente simples ou na composição. Não criar camadas sem necessidade.

JSON tipado deve conter modo demo, identidade, nome, título, registro, cidade, hero, sobre, áreas, diferenciais, formação, contatos, imagens e metadados. Dados opcionais vazios ocultam links/seções aplicáveis. Tokens CSS concentram cores, famílias, espaçamento e largura; evitar alterar dezenas de arquivos para trocar cliente. Imagens com nomes padronizados e caminhos relativos. Testar personalização trocando dados, logo e tokens sem alterar componentes.

## Critérios de aceite
- Visual clean e interativo conforme redesign R02B descrito em DESIGN.md; mobile adaptado, sem cortes de rosto, texto legível ou rolagem horizontal.
- Todas as seções acessíveis pelo menu; botões honestos, demo sinalizada; nenhuma credencial inventada apresentada como real.
- Build estático reproduzível e testes essenciais de dados, navegação e modo demo.
- Conteúdo editável centralizado, passos de replicação documentados.
- Sem publicação antes de aceite visual e autorização.

## Configuração modular (R02B)
Arquivo src/app/data/lawyer.json: array sections em ordem de exibição. Cada entrada contém id único (slug), label (menu), title, intro, kind (cards, about ou contact), enabled e items. A mesma lista filtrada gera navegação, rodapé, módulos e destinos do hero. Use enabled: false para esconder um módulo, reordene a lista para mover, ou acrescente módulo kind: "cards" com itens para novas informações. Cada item contém title, description, icon (ID existente em public/images/icons.svg), detail opcional e enabled opcional. Módulos de cards vazios são ocultados; ids inválidos ou duplicados são descartados. Manter tipos existentes para novas seções genéricas; novos tipos visuais exigem implementação.
```json
{
  "id": "publicacoes",
  "label": "Publicações",
  "title": "Publicações",
  "intro": "Conteúdo informativo",
  "kind": "cards",
  "enabled": true,
  "items": [
    { "title": "Título", "description": "Resumo", "icon": "book", "detail": "Texto complementar", "enabled": true }
  ]
}
```
Identidade, retrato (incluindo alt e dimensões), contatos e SEO continuam no mesmo JSON. Demo mantém contatos inativos. Princípios estão desativados por padrão para reduzir informação sem excluir o conteúdo. Revisar metadados estáticos ao replicar para cliente.

## Apresentação comercial do modelo
O proprietário pediu conteúdo com aparência realista, sem avisos repetitivos de demonstração, e seu WhatsApp profissional ativo. Textos de formação são exemplos genéricos, sem atribuir instituições, registro OAB válido ou credenciais específicas. Aviso conciso de ficção permanece no rodapé; seção contato identifica o número como do responsável pelo site. `portfolioWhatsapp` é separado de `contact.whatsapp` (cliente real), ativo somente quando demo=true e com mensagem sobre o modelo. Em réplica para profissional real, limpar portfolioWhatsapp, preencher dados verificados de contato/registro e revisar SEO. Manter noindex na demonstração.

### Refinamento editorial
Sobre pode incluir `paragraphs` (array opcional de parágrafos), além de intro. Biografia fictícia mais elaborada, sem atribuir credenciais específicas, número de OAB ou resultados. No modo demo o número do proprietário fica apenas no href do botão WhatsApp do portfólio, com mensagem sobre o modelo. Rodapé exibe o título dinâmico Portfólio Profissional - nome, acompanhado de indicação curta de perfil fictício.

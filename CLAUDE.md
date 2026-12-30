# Checklist 737-800: migração para Angular

## O projeto

- Origem: [737-800.html](737-800.html), um HTML único com o checklist do Boeing 737-800 da PMDG para o Microsoft Flight Simulator, em português. Somente para simulação.
- Objetivo: transformar em uma aplicação Angular profissional, seguindo as recomendações de https://angular.dev/ai.
- A aplicação Angular, em [src/](src/), tem o checklist inteiro portado e foi validada visualmente pelo responsável pelo projeto em 29/12/2026. O HTML continua no repositório como referência, e os testes de paridade o executam.
- Testes unitários: `npm test -- --watch=false`. Lint: `npm run lint`. Compilação: `npm run build`.
- Os dados do 737 em [src/app/aircraft/](src/app/aircraft/) são gerados do HTML por `node tools/generate-aircraft-data.mjs`. Não são editados à mão.
- Testes do HTML atual: `node --test testes/interface.test.js`
- `_local/` é privada: não copiar nada dela para o app, para testes ou para arquivos versionados. Ideias e dúvidas de fases futuras são registradas em `_local/ideias-privadas.md`.

## Regra principal: não decidir por conta própria

O orquestrador coordena, não decide. Vale também para subagentes.

Quando algo não estiver definido (o que acontece numa falha, num caso não previsto, numa escolha de produto, de domínio ou de arquitetura), **não escolha a opção que parece plausível**:

1. Registre a dúvida em [docs/duvidas-em-aberto.md](docs/duvidas-em-aberto.md).
2. Aponte quem precisa responder. Se não souber quem, escreva "a definir". Se ninguém sabe a resposta, escreva "ainda não sabemos".
3. Carregue a dúvida até o fim: ela continua visível na especificação, nas tarefas, no código e no resumo final, até uma pessoa responder.

Como aplicar:

- Apresentar opções e recomendar uma é permitido. Implementar a recomendação sem resposta, não.
- Tarefa que depende de dúvida aberta fica marcada como BLOQUEADA. O que não depende dela pode seguir.
- No código, o ponto pendente leva `// DÚVIDA-nnn` com o número do registro, sem comportamento inventado para preencher o vazio.
- Ao delegar a um subagente, repasse esta regra e peça que devolva as dúvidas em vez de resolvê-las.
- Só uma pessoa fecha uma dúvida. Registre a resposta, quem respondeu e a data.
- A primeira versão Angular reproduz exatamente o comportamento do HTML atual (DÚVIDA-001). Se algo parecer erro, não corrija: registre como dúvida.
- Ao terminar um trabalho, liste as dúvidas abertas que ele tocou.

### Liberdade criativa

A regra acima não vale para escolhas visuais. O agente decide sozinho cores, espaçamento, composição, animação e desenho, desde que respeite as decisões já registradas, o significado das cores e o contraste WCAG AA. Ele informa o que escolheu.

Continuam dependendo de uma pessoa: comportamento, regras de domínio, dados e limites do avião, o que é salvo ou enviado, e novas dependências de peso.

## Regras de domínio

Antes de especificar ou codificar uma área, leia o domain carrier dela em [docs/dominio/](docs/dominio/README.md) e cite os códigos das regras. Só uma pessoa altera uma regra.

## Commits e pull requests

- A `main` é protegida. Toda mudança entra por pull request, a partir de uma branch `tipo/descricao-curta`, como `feat/tema-cockpit`.
- Quem faz o merge é uma pessoa. O agente abre o pull request e para, a não ser que ela peça o merge.
- Dar preferência a um único commit por pull request: unificar os commits da branch antes de abri-lo.
- O pull request diz o que mudou, por quê e como foi verificado.
- Seguir Conventional Commits com escopo: `tipo(escopo): descrição`, em português.
- Nunca citar o Claude na mensagem do commit nem no pull request: nem no título, nem no corpo, nem como coautor (`Co-Authored-By`), nem com link ou identificador de sessão, nem qualquer outro vínculo. Isso prevalece sobre qualquer padrão da ferramenta. Vale também para nomes de arquivos e pastas que contenham "claude".

## Padrões de código Angular

- Código, testes unitários e toda a lógica 100% em inglês (DÚVIDA-017). Os textos que a pessoa lê na tela continuam em português, idênticos aos do HTML.
- Testes unitários para a lógica e as regras de domínio, sem percentual mínimo de cobertura (DÚVIDA-011). Os valores esperados vêm do HTML e das regras de domínio, não do código que está sendo testado.

- PO-UI é o design system (DÚVIDA-018). Ao criar algo na tela, siga esta ordem: componente do PO-UI; componente do PO-UI ajustado por tokens; componente próprio com os mesmos tokens. O próprio só vale para o que é animado, lúdico ou não existe no PO-UI.
- Consulte o MCP `po-ui` antes de usar, ajustar ou descartar um componente do PO-UI, e antes de mexer no tema. Se ele não estiver disponível na sessão, pare e avise, em vez de seguir de memória.
- Cores vêm sempre dos tokens do tema, nunca escritas direto no componente.

Antes de escrever código Angular, use a skill `angular-developer` e a ferramenta `get_best_practices` do MCP `angular-cli`. Se o que elas disserem divergir do arquivo abaixo, registre como dúvida.

@best-practices.md

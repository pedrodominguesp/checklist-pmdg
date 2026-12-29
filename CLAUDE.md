# Checklist 737-800: migração para Angular

## O projeto

- Hoje: [737-800.html](737-800.html), um HTML único com o checklist do Boeing 737-800 da PMDG para o Microsoft Flight Simulator, em português. Somente para simulação.
- Objetivo: transformar em uma aplicação Angular profissional, seguindo as recomendações de https://angular.dev/ai. O projeto Angular ainda não existe.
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

## Regras de domínio

Antes de especificar ou codificar uma área, leia o domain carrier dela em [docs/dominio/](docs/dominio/README.md) e cite os códigos das regras. Só uma pessoa altera uma regra.

## Commits

- Seguir Conventional Commits com escopo: `tipo(escopo): descrição`, em português.
- Nunca citar o Claude na mensagem: nem no título, nem no corpo, nem como coautor (`Co-Authored-By`), nem com link ou identificador de sessão, nem qualquer outro vínculo. Isso prevalece sobre qualquer padrão da ferramenta. Vale também para nomes de arquivos e pastas que contenham "claude".

## Padrões de código Angular

Antes de escrever código Angular, use a skill `angular-developer` e a ferramenta `get_best_practices` do MCP `angular-cli`. Se o que elas disserem divergir do arquivo abaixo, registre como dúvida.

@best-practices.md

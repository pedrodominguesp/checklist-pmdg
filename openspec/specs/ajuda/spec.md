# ajuda Specification

## Purpose

Dar à pessoa um prompt pronto sobre qualquer item, para levar a um chat de IA, sem que a aplicação converse com a IA.

## Requirements

### Requirement: Prompt por item

Cada item SHALL ter um prompt com fase, item, observação, itens vizinhos e dados do voo preenchidos, com o mesmo texto do HTML. Ele pede resposta curta em português, proíbe inventar números, pede a origem de cada valor e avisa sobre incerteza. Itens com termos específicos recebem perguntas extras; itens "conforme necessário" perguntam quando fazer. Origem: AJ-01, AJ-03, AJ-04, AJ-05 e AJ-06.

#### Scenario: Primeiro item da fase
- **WHEN** a pessoa abre a ajuda do primeiro item
- **THEN** o prompt não traz item anterior

### Requirement: Dúvida da pessoa

A pessoa SHALL poder acrescentar a própria dúvida, apagada ao abrir a ajuda de outro item. Origem: AJ-02.

#### Scenario: Reabrir o mesmo item
- **WHEN** a pessoa fecha e reabre a ajuda do mesmo item
- **THEN** a dúvida digitada continua lá

### Requirement: Copiar e abrir o chat

A pessoa SHALL poder copiar o prompt, ou copiar e abrir o ChatGPT com o texto no link. Nada é enviado sem clique, e o nome do comandante não entra no prompt. Origem: AJ-07 e AJ-09.

#### Scenario: Cópia bloqueada
- **WHEN** a cópia automática falha
- **THEN** o texto fica selecionado e a tela orienta usar Ctrl+C (AJ-08)

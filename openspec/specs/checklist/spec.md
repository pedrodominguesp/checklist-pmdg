# checklist Specification

## Purpose

Conduzir a pessoa pelas fases do voo, item por item, mostrando o que está feito, o que falta e o que vem a seguir.

## Requirements

### Requirement: Fases e itens

O checklist SHALL ter 15 fases em sequência, com 245 itens, e uma lista de arremetida com 11 itens, fora da sequência e do total. Textos, ordem, grupos e gatilhos são idênticos aos do HTML. Origem: CK-01.

#### Scenario: Total
- **WHEN** todos os itens das 15 fases e nenhum da arremetida estão marcados
- **THEN** o contador mostra 245 de 245

### Requirement: Marcar e desmarcar

Marcar um item SHALL gravar o horário e levar o item atual ao próximo pendente da fase, voltando ao início depois do último. Desmarcar SHALL apagar o horário e deixar o item atual nele. Itens e fases aceitam qualquer ordem. Origem: CK-02, CK-03 e CK-04.

#### Scenario: Último item com pendência no início
- **WHEN** a pessoa marca o último item e o primeiro está pendente
- **THEN** o item atual passa a ser o primeiro

#### Scenario: Desmarcar
- **WHEN** a pessoa desmarca um item
- **THEN** o horário dele some e ele vira o item atual

### Requirement: Navegação entre fases

Abrir uma fase SHALL posicionar no primeiro item pendente. O botão principal marca o item atual; com a fase completa, leva à próxima; na última, leva à primeira incompleta ou, com tudo feito, inicia novo voo. Origem: CK-05 e CK-06.

#### Scenario: Última fase com pendência
- **WHEN** a última fase está completa e há uma fase incompleta
- **THEN** o botão principal leva à primeira fase incompleta

#### Scenario: Voo completo
- **WHEN** as 15 fases estão completas e a pessoa aciona o botão principal na última
- **THEN** um novo voo começa

### Requirement: Pendências anteriores

Itens pendentes em fases anteriores MUST NOT bloquear a pessoa. Um aviso SHALL dizer quantos são e levar à primeira fase incompleta, exceto na arremetida. Origem: CK-07.

#### Scenario: Pular uma fase
- **WHEN** a pessoa abre a segunda fase com a primeira incompleta
- **THEN** o aviso mostra a quantidade pendente e a segunda fase funciona normalmente

### Requirement: Limpar fase e novo voo

"Limpar fase" SHALL desmarcar só a fase atual. "Novo voo" SHALL apagar marcações, dados do voo e dados do plano, sem confirmação, e manter alias, unidade, voz e dicas. As duas ações podem ser desfeitas. Origem: CK-08 e CK-09.

#### Scenario: Novo voo por engano
- **WHEN** a pessoa aciona "Novo voo" e depois "Desfazer"
- **THEN** marcações, dados do voo e dados do plano voltam ao que eram

### Requirement: Arremetida

O comando Arremeter SHALL funcionar em qualquer fase, desmarcar a lista de arremetida e guardar a fase de origem, com destaque em Aproximação e Pouso. Abrir a lista pelo menu não desmarca nada. "Voltar" leva à fase de origem. Com a lista completa, o botão principal desmarca arremetida, aproximação e pouso e volta à aproximação. Origem: CK-10 a CK-13.

#### Scenario: Arremeter no pouso
- **WHEN** a pessoa arremete no pouso e completa a lista
- **THEN** o botão principal volta à aproximação, com aproximação e pouso desmarcados
- **AND** isso pode ser desfeito

#### Scenario: Acionar de novo na arremetida
- **WHEN** a pessoa já está na arremetida
- **THEN** o comando não faz nada

### Requirement: Busca

A busca SHALL procurar em nome, ação, dica e observação, em todas as fases e na arremetida, sem diferenciar acentos ou maiúsculas. Escolher um resultado vai até o item e limpa a busca, sem marcá-lo. Origem: CK-14 e CK-15.

#### Scenario: Sem acento
- **WHEN** a pessoa busca "combustivel"
- **THEN** aparecem os itens com "combustível"

#### Scenario: Nada encontrado
- **WHEN** nenhum item corresponde
- **THEN** a tela informa isso e sugere o nome em inglês

### Requirement: Tempos do voo

Quatro itens SHALL registrar Calços fora, Decolagem, Pouso e Calços, com o horário do computador. O tempo de voo vai da Decolagem ao Pouso, e o total, de Calços fora a Calços. Origem: CK-16 a CK-19.

#### Scenario: Evento ausente ou ordem invertida
- **WHEN** falta um dos eventos ou o resultado seria negativo
- **THEN** a duração não aparece

### Requirement: Dados do voo nos itens

Um item SHALL mostrar os valores de Dados do voo ligados a ele, com o nome do campo como na FMC. Campo vazio não aparece. Com a rota preenchida, origem e destino não aparecem soltos. Origem: CK-20 e CK-21.

#### Scenario: Campo vazio
- **WHEN** o squawk não foi preenchido
- **THEN** o item do transponder não mostra valor

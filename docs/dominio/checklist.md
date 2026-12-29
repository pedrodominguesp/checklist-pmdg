# Checklist: domain carrier

## Linguagem

- **Fase:** etapa do voo com sua lista de itens. São 15 fases em sequência, da Preparação da cabine ao Desligamento.
- **Arremetida:** lista à parte, fora da sequência e fora do total.
- **Item:** nome e ação em inglês, como no painel; dica e observação em português.
- **Grupo** (`~`) e **gatilho** (`#`): títulos entre os itens. O gatilho diz quando fazer. Nenhum dos dois é marcável.
- **Item atual:** o que o botão principal vai marcar.

## Regras

| Código | Regra | Teste |
|---|---|---|
| CK-01 | O total é de 245 itens, somando as 15 fases. A arremetida, com 11 itens, não conta. | Sim |
| CK-02 | Marcar um item grava o horário e leva o item atual ao próximo pendente da fase. Depois do último, volta a procurar do início. | |
| CK-03 | Desmarcar apaga o horário e deixa o item atual nele mesmo. | |
| CK-04 | Itens podem ser marcados em qualquer ordem, e fases podem ser abertas em qualquer ordem. | |
| CK-05 | Abrir uma fase posiciona no primeiro item pendente. | |
| CK-06 | Com a fase completa, o botão principal leva à próxima. Na última fase, leva à primeira fase incompleta ou, com tudo feito, inicia novo voo. | Sim |
| CK-07 | Pendências em fases anteriores não bloqueiam. Um aviso mostra quantas são e leva à primeira fase incompleta. Ele não aparece na arremetida. | |
| CK-08 | "Limpar fase" desmarca a fase atual. Pode ser desfeito. | |
| CK-09 | "Novo voo" apaga marcações, dados do voo e dados do plano, sem pedir confirmação. Mantém alias, unidade, voz e dicas. Pode ser desfeito. | Sim |

### Arremetida

| Código | Regra | Teste |
|---|---|---|
| CK-10 | O comando Arremeter funciona em qualquer fase, e ganha destaque em Aproximação e Pouso. Ele desmarca a lista de arremetida e guarda a fase de origem. | |
| CK-11 | Abrir a arremetida pelo menu de fases não desmarca a lista. | |
| CK-12 | "Voltar" sai da arremetida para a fase de origem. | |
| CK-13 | Com a arremetida completa, o botão principal desmarca arremetida, aproximação e pouso, e volta à aproximação. Pode ser desfeito. | Sim |

### Busca

| Código | Regra | Teste |
|---|---|---|
| CK-14 | A busca olha nome, ação, dica e observação, em todas as fases e na arremetida, sem diferenciar acentos ou maiúsculas. | Em parte |
| CK-15 | Escolher um resultado vai até o item e limpa a busca. Não marca o item. | |

### Tempos do voo

| Código | Regra | Teste |
|---|---|---|
| CK-16 | Quatro itens registram eventos: PUSHBACK (Calços fora), CLOCK (Decolagem), SPEED BRAKES após o toque (Pouso) e PARKING BRAKE no estacionamento (Calços). | Sim |
| CK-17 | Tempo de voo vai da Decolagem ao Pouso. Tempo total vai de Calços fora a Calços. | Em parte |
| CK-18 | O horário é o do computador no momento da marcação, não o do simulador. | |
| CK-19 | Sem um dos eventos, ou com resultado negativo, a duração não aparece. | |

### Dados do voo nos itens

| Código | Regra | Teste |
|---|---|---|
| CK-20 | Um item pode mostrar valores de Dados do voo, com o nome do campo como aparece na FMC. Campo vazio não aparece. | Sim |
| CK-21 | Com a rota preenchida, origem e destino não aparecem soltos no item, porque já estão na rota. | |

## Dados do 737, separados da lógica

Fases, itens, dicas, observações, grupos, gatilhos e eventos de tempo. Também as posições especiais: última fase, aproximação e arremetida.

## Não inventar

- Itens, ações ou dicas que não estão no HTML, nem correções de texto.
- Bloqueio de fase por item pendente.
- Confirmação antes de "Novo voo".

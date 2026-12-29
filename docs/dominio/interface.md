# Interface: domain carrier

## Cores

Seguem o padrão das telas de cockpit e têm significado. Não são decoração.

| Cor | Significado |
|---|---|
| Branco | Pendente |
| Verde | Feito |
| Ciano | Valor |
| Magenta | Trecho ou fase ativa |
| Âmbar | Atenção |
| Vermelho | Limite ou erro |

## Decidido para a versão Angular

- A paridade vale para o comportamento. A aparência segue o PO-UI, com tema próprio (DÚVIDA-018 e DÚVIDA-019).
- As cores acima e seus significados são mantidos no tema escuro, que é o padrão.
- Há também um tema claro, que não existe no HTML (DÚVIDA-020). Ele usa tons mais escuros das mesmas cores, com os mesmos significados. O branco de "pendente" vira a cor principal do texto.

## Regras

| Código | Regra | Teste |
|---|---|---|
| IF-01 | Nenhuma tela ou janela passa da largura, de 320 a 1024 px. | Sim |
| IF-02 | Abaixo de 900 px, o menu lateral de fases dá lugar a uma lista de seleção. | |
| IF-03 | O desenho do perfil de voo mostra a fase atual e as completas, e permite abrir uma fase. O trem aparece no solo e a partir da aproximação. | |
| IF-04 | Dados do voo, METAR, Limites e Ajuda abrem em janelas. Clicar fora fecha. | |
| IF-05 | O botão Dicas mostra ou esconde as dicas. As observações importantes aparecem sempre. | |
| IF-06 | Com movimento reduzido no sistema, não há transições. | |

### Atalhos

| Código | Tecla | Ação | Teste |
|---|---|---|---|
| IF-07 | Espaço ou Enter | Botão principal. Segurar a tecla não repete. | |
| IF-08 | ↑ ↓ | Item anterior ou próximo | |
| IF-09 | ← → | Fase anterior ou próxima | |
| IF-10 | G, D, M, L | Arremeter, Dados do voo, METAR, Limites | Sim |
| IF-11 | H, Z, / | Ajuda do item, desfazer, busca | |

| Código | Regra | Teste |
|---|---|---|
| IF-12 | Atalhos não funcionam com uma janela aberta, com Ctrl, Alt ou Cmd, nem dentro de uma lista de seleção. | |
| IF-13 | Durante uma busca, só G, D, M, L e / funcionam. Com o cursor no campo de busca, só Esc, que limpa. | |

### Voz

| Código | Regra | Teste |
|---|---|---|
| IF-14 | Começa desligada. Ligada, lê em inglês o item atual a cada mudança e avisa quando a fase está completa. | |
| IF-15 | Siglas são lidas por extenso ou letra a letra, conforme uma lista de pronúncia. | |
| IF-16 | Sem suporte a voz no navegador, o botão não aparece. | |

## Dados do 737, separados da lógica

O perfil de altura de cada fase no desenho e a lista de pronúncia.

## Não inventar

- Mudança de texto, fonte ou significado de cor durante a migração.
- Atalhos novos.
- Correção de acessibilidade que altere o comportamento: informar e registrar como débito técnico (DÚVIDA-007).

## Dúvidas ligadas a esta área

- DÚVIDA-014: uso sem internet depois da publicação. Adiada.
- DÚVIDA-021: segurar Enter na linha atual marca vários itens, apesar da IF-07. Fechada em 29/12/2026: manter o comportamento atual.

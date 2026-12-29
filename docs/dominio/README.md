# Domain carriers

Um domain carrier reúne as regras de domínio de uma área. Ele é escrito antes da especificação, para que o agente leve as regras adiante em vez de completá-las por conta própria.

| Área | Código | O que cobre |
|---|---|---|
| [Checklist](checklist.md) | CK | Fases, itens, progresso, arremetida, busca e tempos |
| [Dados do voo](dados-do-voo.md) | DV | Campos, pesos, limites, vento e avisos |
| [SimBrief](simbrief.md) | SB | Importação do plano de voo |
| [Meteorologia](meteorologia.md) | MT | METAR, TAF e uso no checklist |
| [Ajuda](ajuda.md) | AJ | Prompt de ajuda por item |
| [Estado](estado.md) | ES | O que é salvo e o que pode ser desfeito |
| [Interface](interface.md) | IF | Atalhos, voz, janelas e telas |

## Como ler

- As regras foram extraídas do [737-800.html](../../737-800.html). Pela DÚVIDA-001, a primeira versão Angular reproduz esse comportamento exatamente, inclusive o que parecer estranho.
- Cada regra tem um código estável, como `SB-03`. As especificações citam esse código.
- **Teste** indica que [testes/interface.test.js](../../testes/interface.test.js) exercita a regra, ao menos em parte. As regras sem essa marca foram lidas no código e não têm teste de tela no HTML.
- Na versão Angular, os testes unitários em [src/](../../src/) citam no título o código da regra que verificam.
- "Não inventar" lista casos que o HTML não define. Se um deles aparecer, vira dúvida em [duvidas-em-aberto.md](../duvidas-em-aberto.md).

## Como mudar

Só uma pessoa altera uma regra. O agente pode propor a mudança, registrada como dúvida. Se o código e o carrier divergirem durante a migração, o HTML é a referência, e a divergência é informada.

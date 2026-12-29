# Ajuda: domain carrier

## Autoridade

A IA explica. Quem marca itens e preenche dados é a pessoa. O checklist funciona inteiro sem IA.

## Regras

| Código | Regra | Teste |
|---|---|---|
| AJ-01 | Cada item tem um prompt pronto, com fase, item, observação, itens vizinhos e os dados do voo preenchidos. | Em parte |
| AJ-02 | A pessoa pode acrescentar a própria dúvida. Ela é apagada ao abrir a ajuda de outro item. | |
| AJ-03 | O prompt pede resposta em português, curta, com o que é, onde fica, o que conferir e erros comuns. | |
| AJ-04 | O prompt proíbe inventar números, pede a origem de cada valor e pede para avisar quando houver incerteza ou diferença entre simulador e avião real. | |
| AJ-05 | Itens com termos específicos, como V2, ILS ou IRS, recebem perguntas extras. | |
| AJ-06 | Itens com ação "conforme necessário" perguntam quando fazer. Os demais perguntam o valor ou a indicação esperada. | |
| AJ-07 | A pessoa pode copiar o prompt, ou copiar e abrir o ChatGPT com o texto no link. | |
| AJ-08 | Se a cópia automática falhar, o texto fica selecionado e a tela orienta usar Ctrl+C. | |
| AJ-09 | Nada é enviado sem a pessoa clicar. O nome do comandante não entra no prompt. | |

## Dados do 737, separados da lógica

O texto de abertura do prompt e a lista de perguntas extras por item.

## Não inventar

- Chamada a um modelo de IA dentro do app (DÚVIDA-003).
- Uso da resposta da IA para marcar item ou preencher campo.
- Mudança no texto do prompt.

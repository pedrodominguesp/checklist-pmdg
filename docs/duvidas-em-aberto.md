# Dúvidas em aberto

Regra de uso em [CLAUDE.md](../CLAUDE.md). Só uma pessoa fecha uma dúvida. Dúvidas fechadas continuam aqui, com a resposta.

## Abertas

| Nº | Dúvida | Quem responde |
|---|---|---|
| — | Nenhuma no momento. | — |

## Adiadas para depois da migração

A primeira versão reproduz o comportamento atual (DÚVIDA-001).

| Nº | Dúvida | Situação |
|---|---|---|
| DÚVIDA-010 | Assunto de uma fase futura, detalhado em notas privadas. | Adiada |
| DÚVIDA-013 | Ao levar o vento do METAR para o checklist, a rajada fica de fora, e os avisos de limite não a consideram. Manter assim? | Adiada em 29/12/2026 |
| DÚVIDA-014 | O HTML abre sem internet por ser um arquivo local. Publicado no GitHub Pages, o app deve abrir sem internet também? | Adiada em 29/12/2026: por enquanto o trabalho é local, sem publicação |
| DÚVIDA-015 | O cruzeiro importado só aparece como FL a partir de 18.000 pés, mesmo onde a altitude de transição é menor. Manter assim? | Adiada em 29/12/2026 |

## Fechadas

Respondidas pelo responsável pelo projeto em 28/12/2026, salvo quando a resposta traz outra data.

| Nº | Dúvida | Resposta |
|---|---|---|
| DÚVIDA-001 | A primeira versão Angular reproduz o comportamento do HTML? | Sim, exatamente. Primeiro migração, depois evolução. |
| DÚVIDA-002 | Onde fica o projeto Angular e o que acontece com o HTML? | O projeto fica na pasta atual. Depois da migração, o HTML continua na raiz, renomeado para "Página-inicial" (detalhes na DÚVIDA-009). |
| DÚVIDA-003 | A ajuda por IA continua abrindo o chat ou responde dentro do app? | Por enquanto continua abrindo o chat com o prompt pronto. |
| DÚVIDA-004 | Onde o app será publicado, e haverá servidor? | GitHub Pages inicialmente, sem servidor. |
| DÚVIDA-005 | Os dados já salvos no navegador precisam ser aproveitados? | Não neste momento. |
| DÚVIDA-006 | Os dados e limites do 737 já ficam separados da lógica? | Sim, incluindo dicas e variações de velocidade, sem mudar o comportamento. |
| DÚVIDA-007 | Se o HTML não passar em AXE e WCAG AA, o que prevalece? | A paridade. A falha deve ser informada ao responsável, registrada como débito técnico e tratada depois. |
| DÚVIDA-008 | O banco na nuvem entra na migração ou na evolução? | Na evolução. A migração mantém `localStorage`, como o HTML, pela paridade da DÚVIDA-001. |
| DÚVIDA-009 | Qual o nome do HTML renomeado, e ele é publicado? | `pagina-inicial.html`, sem acento. Serve só de referência no repositório. |
| DÚVIDA-011 | Os testes de paridade continuam no formato atual ou passam para o Playwright? | Os testes de tela atuais ficam como estão. O Playwright entra depois da migração. Durante ela, há testes unitários da lógica e das regras, sem percentual mínimo de cobertura (resposta complementada em 29/12/2026). |
| DÚVIDA-012 | O vento no pouso, em Limites e nos avisos, usa o curso magnético do ILS, mas o METAR informa vento em relação ao norte verdadeiro. A tela de METAR usa o curso verdadeiro, e as duas podem divergir: com 170°/25 kt na 20L do plano de teste, o cruzado dá 11 kt em uma e 2 kt na outra. Quando corrigir? | Depois da migração (29/12/2026). A primeira versão reproduz a diferença. |
| DÚVIDA-016 | O projeto adota o ESLint? | Sim (29/12/2026). |
| DÚVIDA-017 | Os nomes no código ficam em português ou em inglês? | Código, testes unitários e toda a lógica 100% em inglês (29/12/2026). |
| DÚVIDA-018 | O app usa o PO-UI? Em quais partes? | Sim, como design system: janelas, formulários, botões, seletores e tema próprio pelo `PoThemeService`. O que é animado, lúdico ou não existe no PO-UI pode ser próprio ou vir de outra fonte, com os mesmos tokens (29/12/2026). |
| DÚVIDA-019 | A paridade vale também para a aparência? | Não. Vale para o comportamento. A aparência segue o PO-UI com o tema cockpit, mantendo as cores e seus significados (29/12/2026). |
| DÚVIDA-020 | O tema claro entra na migração ou depois? | Na migração. As cores e o botão de troca ficam a critério do agente, dentro da liberdade criativa definida no CLAUDE.md (29/12/2026). |
| DÚVIDA-021 | A IF-07 diz que segurar Espaço ou Enter não repete. No HTML, isso vale só com o foco fora dos botões. Depois de marcar um item, o foco fica na linha atual, e segurar Enter nela marca vários itens seguidos. Medido nas duas versões em 29/12/2026: a Angular reproduz o HTML (DÚVIDA-001). Vale a regra ou o comportamento? | Manter o comportamento do código atual (29/12/2026). |

# Dúvidas em aberto

Regra de uso em [CLAUDE.md](../CLAUDE.md). Só uma pessoa fecha uma dúvida. Dúvidas fechadas continuam aqui, com a resposta.

## Abertas

Nenhuma delas bloqueia a migração. Nas dúvidas 012, 013 e 015, a primeira versão reproduz o comportamento atual (DÚVIDA-001).

| Nº | Dúvida | Quem responde |
|---|---|---|
| DÚVIDA-012 | O vento no pouso, em Limites e nos avisos, usa o curso magnético do ILS, mas o METAR informa vento em relação ao norte verdadeiro. A tela de METAR usa o curso verdadeiro, e as duas podem divergir: com 170°/25 kt na 20L do plano de teste, o cruzado dá 11 kt em uma e 2 kt na outra. Corrigir depois da migração? | Responsável pelo projeto |
| DÚVIDA-013 | Ao levar o vento do METAR para o checklist, a rajada fica de fora, e os avisos de limite não a consideram. Manter assim depois da migração? | Responsável pelo projeto |
| DÚVIDA-014 | O HTML abre sem internet por ser um arquivo local. Publicado no GitHub Pages, o app deve abrir sem internet também? Precisa de resposta antes da publicação. | Responsável pelo projeto |
| DÚVIDA-015 | O cruzeiro importado só aparece como FL a partir de 18.000 pés, mesmo onde a altitude de transição é menor. Manter assim depois da migração? | Responsável pelo projeto |
| DÚVIDA-010 | Assunto de uma fase futura, detalhado em notas privadas. Não bloqueia a migração. | Responsável pelo projeto |

## Fechadas

Respondidas pelo responsável pelo projeto em 28/12/2026.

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
| DÚVIDA-011 | Os testes de paridade continuam no formato atual ou passam para o Playwright? | Continuam no formato atual por enquanto. |

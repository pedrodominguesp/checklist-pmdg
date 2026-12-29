# Proposta: portar o checklist

## Why

A base Angular existe, mas ainda não faz nada: para voar, a pessoa usa o `737-800.html`. Portar todas as áreas conclui a primeira versão Angular, com o mesmo comportamento do HTML (DÚVIDA-001).

## What Changes

- Portar as 15 fases, a arremetida, a busca, os tempos do voo e os valores do voo mostrados nos itens.
- Portar o que é salvo no navegador e o desfazer.
- Portar Dados do voo, com avisos, e a janela de Limites.
- Portar a importação do SimBrief.
- Portar METAR e TAF.
- Portar a ajuda por item, com o prompt pronto.
- Portar os atalhos de teclado, a leitura em voz alta e o desenho do perfil de voo.
- Remover da spec `pagina` a proibição de mostrar controles de áreas não portadas, que deixa de ter objeto.

## Capabilities

### New Capabilities

- `checklist`: fases, itens, progresso, arremetida, busca, tempos e valores do voo nos itens.
- `estado`: o que é salvo no navegador e o que pode ser desfeito.
- `interface`: navegação, janelas, perfil de voo, atalhos e voz.
- `dados-do-voo`: campos, pesos, unidade, rota, avisos, vento no pouso e limites do avião.
- `simbrief`: importação do último plano da conta.
- `meteorologia`: METAR e TAF, leitura, cálculo de vento e uso no checklist.
- `ajuda`: prompt de ajuda por item.

### Modified Capabilities

- `pagina`: o subtítulo ganha o contador de itens, os créditos passam a acompanhar o aviso, e sai o requisito sobre áreas não portadas.

## Impact

- **Código:** `src/app/`, com uma pasta por área e os dados do 737 separados da lógica (DÚVIDA-006).
- **Serviços externos:** SimBrief, VATSIM e MET Norway, os mesmos do HTML, consultados só quando a pessoa pede.
- **Dependências:** nenhuma nova.
- **Documentação:** `README.md` e `CLAUDE.md`, que ainda dizem que a versão Angular não faz nada ou não existe.
- **Sem alteração:** `737-800.html` e `testes/`.

### Domain carriers envolvidos

Todos: Checklist (CK), Estado (ES), Interface (IF), Dados do voo (DV), SimBrief (SB), Meteorologia (MT) e Ajuda (AJ).

### Fora do escopo

- Qualquer mudança de comportamento em relação ao HTML, mesmo onde parecer erro.
- Ler os dados salvos pela versão HTML (DÚVIDA-005).
- Renomear o `737-800.html`. Decisão de 29/12/2026: só depois de a versão Angular ser validada.
- Playwright (DÚVIDA-011), publicação e uso sem internet (DÚVIDA-014).

### Dúvidas relacionadas

Nenhuma em aberto. As adiadas DÚVIDA-012, DÚVIDA-013 e DÚVIDA-015 mantêm o comportamento do HTML.

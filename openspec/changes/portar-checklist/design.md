# Design

## Context

Motivação em [proposal.md](proposal.md). O que condiciona a solução:

- O HTML tem cerca de 850 linhas de lógica em um único bloco, com um estado global e a tela redesenhada a cada ação.
- Os testes de tela da versão Angular vêm depois, com o Playwright (DÚVIDA-011). A paridade precisa de outra prova até lá.
- O PO-UI é o design system, com tokens do tema cockpit (DÚVIDA-018).

## Goals / Non-Goals

**Goals:**
- Provar a paridade da lógica comparando com o próprio HTML, e não com valores copiados à mão.
- Deixar dados do 737, regras e tela em lugares diferentes.

**Non-Goals:**
- Melhorar regras, textos ou o formato salvo.
- Dividir a aplicação em rotas. O HTML tem um único endereço.

## Decisions

### Pastas por área

| Pasta em `src/app/` | Conteúdo |
|---|---|
| `aircraft/` | Só dados do 737: fases e itens, limites, campos, perfil, pronúncia e textos do prompt |
| `flight/` | Estado do voo, gravação no navegador e desfazer |
| `checklist/` | Regras de fases e itens, lista, navegação, busca e tempos |
| `flight-data/` | Pesos, rota, avisos, vento no pouso, formulário e limites |
| `simbrief/`, `weather/`, `help/` | Uma por área |
| `shell/` | Cabeçalho, janelas, atalhos, voz e perfil de voo |

### Regras como funções puras
As regras recebem o estado e devolvem outro, sem tocar em tela ou navegador. Um único serviço guarda o estado em signals, salva e desfaz.
- *Alternativa: biblioteca de estado.* Dependência nova sem necessidade.

### Paridade contra o HTML
Os testes unitários carregam o `737-800.html` como texto e executam as funções dele. O mesmo valor de entrada passa pelas duas versões, e as respostas precisam ser iguais. Os dados do 737 são gerados a partir do HTML por um script e comparados do mesmo jeito.
- *Alternativa: valores esperados copiados à mão.* Cobriria menos casos e poderia repetir um erro de leitura.

Para o fluxo completo, um roteiro no navegador faz as mesmas ações nas duas versões e compara o que aparece. Ele não entra no repositório, porque os testes de tela da versão Angular vêm com o Playwright (DÚVIDA-011).

### Nome dos campos
Campos têm nomes em inglês no código (DÚVIDA-017). A chave de gravação é nova, `checklist-pmdg:flight`, porque os dados do HTML não são aproveitados (DÚVIDA-005).

### Componentes

| Parte | Escolha |
|---|---|
| Botões, campos, seletores, busca, janelas, mensagens, tabelas | PO-UI |
| Dicas e Voz | `po-switch`, porque são liga e desliga |
| Linha do item | Própria: o PO-UI não tem uma caixa de marcação com ação, dica, observação e valores |
| Menu de fases | Próprio: o `po-menu` não mostra fase feita, pendente e progresso |
| Perfil de voo, bússola e nuvens | Próprios: são desenhos |

As cores dos desenhos entram como tokens do tema.

### Formulários
Signal Forms, como recomenda o `best-practices.md`, com os campos do PO-UI. Se a integração não funcionar, isso vira dúvida.

### O que o PO-UI 22.5.0 instalado faz
Lido no código do pacote instalado. Falta confirmar no navegador.

| Componente | Comportamento | Consequência |
|---|---|---|
| `po-modal` | Tem `p-click-out`, fora da documentação do MCP. Fecha com Esc, prende o foco e o devolve ao fechar | Usar `p-click-out` (IF-04) e testar o clique fora |
| `po-modal` | Não declara `role="dialog"` | Declarar o papel e o nome em um elemento próprio em volta |
| `po-select` | Usa um `select` nativo. Com `p-placeholder`, a opção vazia fica desabilitada | "Escolher" precisa ser uma opção comum, com valor próprio, para a pessoa poder limpar o campo |
| `po-search` | Não recebe valor de fora. Só tem `clearSearch()` e emite o texto em minúsculas | Limpar a busca pelo método |
| `po-switch` | É um `div` com `role="switch"`, não um `button` | O atalho Espaço precisa ignorá-lo, como ignora botões |
| `po-button-group` | Não informa ao leitor de tela qual está selecionado | Conferir antes de usar nos aeroportos do METAR |
| `po-input` e `po-select` | O evento nativo `change` chega ao elemento em volta | Serve para atualizar a rota só ao sair do campo (DV-05), como no HTML |

### Janelas criadas ao abrir
O conteúdo de uma janela só existe enquanto ela está aberta. Assim, reabrir Dados do voo descarta o plano não confirmado (SB-15) sem código específico.

### Consultas externas
`HttpClient`, com limite de 20 segundos. O SimBrief responde erro HTTP com um JSON que explica o motivo, então o corpo do erro também é lido. Nas consultas de texto, resposta com erro vira texto vazio, como no HTML.

## Risks / Trade-offs

- **Um PR grande** → um commit só, com a lógica verificada por comparação automática e a tela por roteiro.
- **Voz e cópia dependem do navegador** → testadas com substitutos; a pronúncia real precisa de uma pessoa ouvindo.
- **Serviços reais podem mudar** → testes usam respostas fictícias, iguais às dos testes do HTML.
- **Componentes do PO-UI podem falhar no AXE** → registrar como débito técnico (DÚVIDA-007).

## Migration Plan

O HTML continua na raiz e em uso até a versão Angular ser validada por uma pessoa. Para voltar atrás, basta reverter o commit.

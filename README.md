# Checklist 737-800

![Engenharia AI-Native, desenvolvimento com agentes autônomos: do domínio à especificação, aos agentes e à validação. Ao lado, a tela do checklist do Boeing 737-800.](docs/ai-native.png)

Boas-vindas ao **Checklist 737-800**, um checklist interativo do Boeing 737-800 da PMDG para o Microsoft Flight Simulator, feito para acompanhar voos simulados do dia a dia, da preparação da cabine ao desligamento.

> [!WARNING]
> Somente para simulação. Não use em voo real.

Este repositório foi construído para servir de **projeto de estudo didático para Engenharia AI-Native**, demonstrando como levar uma página HTML estática até uma aplicação Angular moderna, de forma colaborativa com um agente de inteligência artificial.

---

## Objetivos Educacionais & Desenvolvimento Agêntico

Este projeto não segue o caminho tradicional de desenvolvimento. Ele é uma demonstração prática da transição de uma página estática até o código de produção, com fluxos de trabalho dirigidos por IA e decisões tomadas por uma pessoa.

O ponto de partida é o [737-800.html](737-800.html), uma página única que já funciona, com 245 itens de checklist e testes de tela. O desafio é migrar para Angular sem mudar o comportamento:

```mermaid
graph TD
    A["HTML estático em uso<br/>737-800.html"] -- "O agente extrai as regras" --> B["Domain carrier<br/>regras de cada área"]
    B -- "O que não está definido" --> C["Dúvida registrada"]
    C -- "Uma pessoa responde" --> B
    B -- "OpenSpec" --> D["Especificação e tarefas"]
    D -- "Claude Code, MCP e skills do Angular" --> E["Angular"]
    E -- "Comparação com o HTML" --> F["Paridade comprovada por testes"]
```

### O agente coordena, não decide

Quando falta uma definição, um modelo de linguagem tende a escolher uma resposta plausível e seguir em frente. Aqui a regra é a oposta:

1. O agente registra a dúvida e aponta quem precisa responder.
2. A tarefa que depende dela fica bloqueada.
3. Só uma pessoa fecha a dúvida, e a resposta fica registrada.

O resultado está em [docs/duvidas-em-aberto.md](docs/duvidas-em-aberto.md): cada decisão do projeto, com a pergunta que a originou.

### Ferramentas de IA & Extensibilidade Agêntica

| Ferramenta | Papel no projeto | Onde ver |
|---|---|---|
| Claude Code | Agente de desenvolvimento | [CLAUDE.md](CLAUDE.md), com as regras que ele segue |
| Boas práticas do Angular | Padrões de código lidos em toda sessão | [best-practices.md](best-practices.md) |
| [Skills do Angular](https://github.com/angular/skills) | Orientação oficial para gerar código Angular atual | [.claude/skills/](.claude/skills/), com versão fixada em [skills-lock.json](skills-lock.json) |
| MCP do Angular CLI | Dá ao agente acesso à documentação e aos comandos do Angular | [.mcp.json](.mcp.json) |
| MCP do [PO-UI](https://po-ui.io) | Dá ao agente a documentação, os exemplos e o guia de tema do design system | [.mcp.json](.mcp.json) |
| [OpenSpec](https://github.com/Fission-AI/OpenSpec) | Especificação antes do código | [openspec/](openspec/) |
| Domain carriers | Regras de domínio de cada área, escritas antes da especificação | [docs/dominio/](docs/dominio/README.md) |

O uso de IA segue as recomendações de [angular.dev/ai](https://angular.dev/ai). O conceito de domain carrier vem de [AI-Augmented Domain-Driven Design](https://github.com/PacktPublishing/AI-Augmented-Domain-Driven-Design), de Alberto Acerbis e Alessandro Colla.

---

## Versão Angular

**O checklist inteiro foi portado.** A versão Angular tem as mesmas funções do `737-800.html`, com os mesmos textos, mais o tema claro. Ela foi validada visualmente pelo responsável pelo projeto em 29/12/2026. O HTML continua no repositório só como referência.

Os dados salvos pela versão HTML não são lidos pela versão Angular: ela começa um voo novo.

Requer Node.js `^22.22.3`, `^24.15.0` ou `26.0.0` em diante, a exigência do Angular 22 instalado.

| Para | Comando |
|---|---|
| Instalar as dependências | `npm ci` |
| Executar em http://localhost:4200 | `npm start` |
| Rodar os testes unitários, acompanhando as mudanças | `npm test` |
| Rodar os testes unitários uma vez | `npm test -- --watch=false` |
| Verificar o código com o ESLint | `npm run lint` |
| Gerar a aplicação em `dist/` | `npm run build` |

A interface usa o [PO-UI](https://po-ui.io) 22 como design system, com o tema próprio **cockpit**, em [src/app/theme/](src/app/theme/). As versões do PO-UI são fixas, para que uma mudança visual não entre sem revisão. Os testes unitários executam as funções do próprio `737-800.html` e comparam os resultados com os da versão Angular. Os dados do 737 são gerados do HTML:

```
node tools/generate-aircraft-data.mjs
```

---

## O checklist

- 15 fases de voo, mais a arremetida
- Importação do último plano do SimBrief pelo alias da conta
- METAR e TAF dos aeroportos do voo ou de qualquer outro
- Avisos de peso, velocidades, vento e squawk
- Leitura em voz alta e atalhos de teclado, listados no rodapé da página
- Ajuda por item, com um prompt pronto para levar ao ChatGPT

### Usar a versão HTML

Abra `737-800.html` no navegador. Não precisa instalar nada. SimBrief e METAR precisam de internet; o resto funciona sem conexão.

### Testar a versão HTML

Requer Node.js 22 ou mais novo e Chrome ou Edge. Estes testes não precisam de dependências instaladas.

```
node --test testes/interface.test.js
```

Os testes abrem a página em um navegador real, com SimBrief e meteorologia simulados e dados fictícios. Se o navegador não for encontrado, defina `CHROME_PATH` com o caminho dele.

## Créditos

Checklist inspirado no trabalho de ElectroxSoldier. Proposta didática inspirada no [Culling Games Control Panel](https://github.com/alvarocamillont/Culling-Games-Control-Panel), de Alvaro Camillo Neto.

Dados de meteorologia: VATSIM e MET Norway (CC BY 4.0). Planos de voo: SimBrief, da Navigraph. Projeto sem vínculo com Boeing, PMDG ou Navigraph.

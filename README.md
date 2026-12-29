# Checklist 737-800

Checklist interativo do Boeing 737-800 da PMDG para o Microsoft Flight Simulator, em português. **Somente para simulação. Não use em voo real.**

## Usar

Abra `737-800.html` no navegador. Não precisa instalar nada.

- 15 fases de voo, mais a arremetida
- Importação do último plano do SimBrief pelo alias da conta
- METAR e TAF dos aeroportos do voo ou de qualquer outro
- Avisos de peso, velocidades, vento e squawk
- Leitura em voz alta e atalhos de teclado, listados no rodapé da página

SimBrief e METAR precisam de internet. O resto funciona sem conexão.

## Arquivos

| Caminho | Conteúdo |
|---|---|
| `737-800.html` | Checklist do 737-800 |
| `testes/` | Testes de tela, com dados fictícios |

## Testar

Requer Node.js 22 ou mais novo e Chrome ou Edge. Não há dependências para instalar.

```
node --test testes/interface.test.js
```

Se o navegador não for encontrado, defina `CHROME_PATH` com o caminho dele.

## Como este projeto é desenvolvido com IA

O checklist está sendo migrado para Angular com apoio de agentes de IA, seguindo as recomendações de [angular.dev/ai](https://angular.dev/ai). A regra principal: o agente não decide o que ninguém definiu. Ele registra a dúvida, e uma pessoa responde.

| Evidência | O que mostra |
|---|---|
| [CLAUDE.md](CLAUDE.md) | As regras do agente, incluindo a de não decidir sozinho |
| [best-practices.md](best-practices.md) | Padrões de código do Angular para ferramentas de IA |
| [docs/duvidas-em-aberto.md](docs/duvidas-em-aberto.md) | As decisões tomadas por uma pessoa, uma a uma |
| [Skills do Angular](.claude/skills/) e [skills-lock.json](skills-lock.json) | Skills oficiais de [angular/skills](https://github.com/angular/skills), com versão fixada |
| [.mcp.json](.mcp.json) | O servidor MCP do Angular CLI configurado no projeto |
| [testes/](testes/) | O comportamento atual, referência para a migração |
| Domain carriers e especificações OpenSpec (a criar) | Regras de cada área e especificação antes do código |

## Créditos

Inspirado no trabalho de ElectroxSoldier. Dados de meteorologia: VATSIM e MET Norway (CC BY 4.0). Planos de voo: SimBrief, da Navigraph. Projeto sem vínculo com Boeing, PMDG ou Navigraph.

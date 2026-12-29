# Tasks

Nenhuma tarefa está bloqueada por dúvida aberta. Código e testes em inglês; textos da tela em português.

## 1. Projeto Angular

- [x] 1.1 Confirmar que os servidores MCP `po-ui` e `angular-cli` estão disponíveis na sessão e ler, no `po-ui`, os guias `getting-started` e `theme-service`. Verificar: os dois respondem; se algum não responder, parar e avisar.
- [x] 1.2 Gerar o projeto em pasta temporária com as opções do design e copiar para a raiz, sem `README.md` e `.gitignore`. Verificar: nenhum arquivo já versionado foi alterado e a lista de arquivos copiados está completa.
- [x] 1.3 Acrescentar ao `.gitignore` as linhas que faltam. Verificar: `_local/`, `node_modules/` e `dist/` continuam ignorados.
- [x] 1.4 Instalar as dependências. Verificar: `package-lock.json` criado e `npx ng build` conclui sem erros.

## 2. Verificações automáticas

- [x] 2.1 Configurar o ESLint conforme o design. Verificar: `npx ng lint` passa e reprova um `any` proposital, que é removido.
- [x] 2.2 Confirmar a verificação estrita de tipos. Verificar: um erro de tipo proposital faz a compilação falhar; o erro é removido.

## 3. PO-UI e tema cockpit

- [x] 3.1 Instalar o PO-UI com versão fixa e ajustar o limite de tamanho. Verificar: `npx ng build` passa, sem `zone.js` na aplicação gerada, e o tamanho é informado.
- [x] 3.2 Criar o tema cockpit, escuro e claro, e aplicá-lo ao iniciar. Verificar: testes de unidade comparam as cores do escuro com as do `737-800.html` e cobrem o escuro como padrão.
- [x] 3.3 Criar o botão de troca de tema e guardar a escolha. Verificar: testes de unidade cobrem troca, escolha guardada e valor inválido.
- [x] 3.4 Conferir os dois temas em componentes reais, consultando antes a documentação de cada um no MCP `po-ui`. Verificar: em uma página temporária, botão, campo, seletor e janela usam as cores do cockpit e respondem a cliques; capturas de tela apresentadas e página removida.
- [x] 3.5 Conferir o primeiro acesso com o sistema em modo claro e com o armazenamento do navegador bloqueado. Verificar: abre escuro nos dois casos, a troca funciona e não há erro no console.

## 4. Página mínima

- [x] 4.1 Trocar a página de exemplo pela identificação e pelo aviso, com `lang="pt-BR"` e sem o ícone do Angular. Verificar: testes de unidade cobrem título, subtítulo e aviso.
- [x] 4.2 Verificar a paridade dos textos com o `737-800.html`. Verificar: título da aba, título principal, subtítulo e aviso são idênticos.
- [x] 4.3 Conferir a página no navegador em 320 e 1024 px. Verificar: não há rolagem horizontal nem erro no console.
- [x] 4.4 Rodar a checagem AXE nos dois temas. Verificar: sem falha de contraste; outras falhas registradas como débito técnico (DÚVIDA-007).
- [x] 4.5 Atualizar o README com instalação, execução, testes, lint, PO-UI, a versão de Node.js exigida pelo Angular instalado e a informação de que a migração está em andamento. Verificar: cada comando documentado funciona como escrito.

## 5. Verificação final

- [x] 5.1 Rodar compilação, lint, testes de unidade e testes de tela do HTML. Verificar: todos passam, e `737-800.html` e `testes/` não têm alterações.
- [x] 5.2 Conferir a aplicação gerada. Verificar: `737-800.html`, `_local/` e `testes/` não estão em `dist/`.

## Workflow follow-up

- Arquivar esta mudança depois da revisão.
- Propor a primeira área a ser portada.

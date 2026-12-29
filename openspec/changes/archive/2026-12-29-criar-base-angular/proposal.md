# Proposta: criar a base Angular

## Why

A migração do `737-800.html` precisa de um projeto Angular onde cada área possa ser portada com padrão de qualidade desde o primeiro arquivo. Definir agora o design system, o tema e as verificações automáticas evita refazer cada área depois.

## What Changes

- Criar o projeto Angular na pasta atual, sem apagar nem sobrescrever o que já existe.
- Adotar o PO-UI como design system, com o tema próprio **cockpit**, em versão escura, com as cores do HTML, e clara, criada para esta aplicação.
- Criar o botão de troca de tema, com a escolha guardada no navegador.
- Trocar a página de exemplo do Angular por uma página mínima, com a identificação do checklist e o aviso de simulação.
- Adotar o ESLint e testes unitários para a lógica.
- Usar o MCP do PO-UI, já configurado no projeto, como fonte da documentação dos componentes e do tema.
- Documentar no README como executar e testar.

## Capabilities

### New Capabilities

- `pagina`: identificação do checklist, aviso de simulação e adaptação à largura da tela.
- `tema`: cores com significado, iguais em toda a aplicação, em versões escura e clara.

### Modified Capabilities

Nenhuma.

## Impact

- **Arquivos novos:** configuração do Angular e do ESLint na raiz, `src/`, `package.json` e `package-lock.json`.
- **Arquivos alterados:** `README.md` e `.gitignore`.
- **Sem alteração:** `737-800.html` e `testes/`. Os testes de tela continuam verificando só o HTML (DÚVIDA-011).
- **Dependências:** Angular 22, PO-UI 22 e angular-eslint.
- **Tamanho:** em um protótipo com cinco componentes do PO-UI, o carregamento inicial passou de 37 kB para 578 kB transferidos. O limite padrão do Angular precisa subir.

### Domain carriers envolvidos

- Interface (`docs/dominio/interface.md`): cores, regra IF-01 e a lista "Não inventar".
- Estado (`docs/dominio/estado.md`): só a regra ES-04, sobre o navegador que não permite salvar.

Os demais não são tocados.

### Fora do escopo

- Portar qualquer funcionalidade, dado do 737 ou atalho.
- Definir a organização das pastas por área. Fica para a primeira área portada.
- Playwright, publicação e integração contínua.
- Renomear o HTML, o que só acontece depois da migração (DÚVIDA-009).

### Dúvidas relacionadas

Nenhuma em aberto.

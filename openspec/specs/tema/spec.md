# tema Specification

## Purpose

Dar à aplicação uma aparência única, no padrão das telas de cockpit, em que cada cor tem sempre o mesmo significado.

## Requirements

### Requirement: Cores com significado

A aplicação SHALL manter um significado para cada cor, nos dois temas: cor principal do texto para pendente, verde para feito, ciano para valor, magenta para trecho ou fase ativa, âmbar para atenção e vermelho para limite ou erro. No tema escuro, as cores são as do HTML de referência. Origem: seção "Cores" do domain carrier de Interface.

#### Scenario: Mesma cor em partes diferentes
- **WHEN** duas partes da aplicação mostram o mesmo significado
- **THEN** as duas usam a mesma cor

#### Scenario: Cor sem significado definido
- **WHEN** uma parte nova precisa de uma cor para um significado que não está na lista
- **THEN** a cor não é escolhida sem uma decisão registrada

### Requirement: Tema escuro como padrão

A aplicação SHALL abrir no tema escuro quando não houver escolha guardada, qualquer que seja a preferência de cor do sistema. Origem: DÚVIDA-001 e DÚVIDA-020.

#### Scenario: Primeiro acesso em sistema claro
- **WHEN** a pessoa abre a aplicação pela primeira vez em um sistema configurado para modo claro
- **THEN** a aplicação abre no tema escuro

#### Scenario: Escolha guardada inválida
- **WHEN** a escolha guardada não corresponde a um tema existente
- **THEN** a aplicação abre no tema escuro, sem erro

### Requirement: Troca de tema

A pessoa SHALL poder trocar entre os temas escuro e claro, e a escolha SHALL valer nos próximos acessos. Origem: DÚVIDA-020.

#### Scenario: Trocar para o claro
- **WHEN** a pessoa aciona a troca de tema no escuro
- **THEN** toda a aplicação passa para o tema claro, sem recarregar

#### Scenario: Recarregar depois da troca
- **WHEN** a pessoa escolhe o tema claro e recarrega a página
- **THEN** a aplicação abre no tema claro

#### Scenario: Navegador que não permite salvar
- **WHEN** o navegador não permite salvar dados e a pessoa troca o tema
- **THEN** a troca vale até a página ser fechada, sem erro (ES-04)

### Requirement: Leitura nos dois temas

Todo texto MUST ter contraste de pelo menos 4,5 para 1 com o fundo nos dois temas. Origem: `best-practices.md`, WCAG AA.

#### Scenario: Checagem de contraste
- **WHEN** a checagem AXE é executada em cada tema
- **THEN** não há falha de contraste

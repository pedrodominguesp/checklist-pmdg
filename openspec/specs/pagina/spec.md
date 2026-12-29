# pagina Specification

## Purpose

Identificar o checklist para quem abre a aplicação, deixar claro que ele serve somente para simulação e manter a página legível em qualquer largura de tela.

## Requirements

### Requirement: Identificação do checklist

A página SHALL se identificar com os mesmos textos do HTML de referência e declarar o português do Brasil como idioma. Origem: DÚVIDA-001; não há regra própria no domain carrier.

#### Scenario: Abrir a aplicação
- **WHEN** a pessoa abre a aplicação
- **THEN** o título da aba é "Checklist Boeing 737-800 PMDG"
- **AND** o título principal da página é "Boeing 737-800 PMDG"
- **AND** o idioma declarado da página é `pt-BR`

#### Scenario: Conteúdo de exemplo
- **WHEN** a pessoa abre a aplicação
- **THEN** não aparece texto, link, logotipo ou ícone de exemplo do Angular

### Requirement: Aviso de simulação

A página MUST mostrar o aviso "Somente para simulação. Não use em voo real." sem exigir nenhuma ação. Origem: DÚVIDA-001; não há regra própria no domain carrier.

#### Scenario: Aviso visível
- **WHEN** a pessoa abre a aplicação
- **THEN** o aviso está presente na página, fora de janelas ou menus

### Requirement: Funcionalidade não portada não é apresentada

A página MUST NOT mostrar controles de uma área que ainda não foi portada. Origem: lista "Não inventar" do domain carrier de Interface.

#### Scenario: Área ainda não portada
- **WHEN** a pessoa abre a aplicação antes de uma área ser portada
- **THEN** não há botão, campo ou valor dessa área, nem mensagem que sugira que ela funciona

### Requirement: Página dentro da largura da tela

A página SHALL caber na largura da tela, sem rolagem horizontal, de 320 a 1024 px. Origem: IF-01.

#### Scenario: Celular estreito
- **WHEN** a aplicação é aberta em uma tela de 320 px de largura
- **THEN** não há rolagem horizontal

#### Scenario: Tela larga
- **WHEN** a aplicação é aberta em uma tela de 1024 px de largura
- **THEN** não há rolagem horizontal

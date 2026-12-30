# Spec Delta

## MODIFIED Requirements

### Requirement: Identificação do checklist

A página SHALL se identificar com os mesmos textos do HTML de referência, mostrar no subtítulo quantos itens do total estão feitos e declarar o português do Brasil como idioma. Origem: DÚVIDA-001 e CK-01.

#### Scenario: Abrir a aplicação
- **WHEN** a pessoa abre a aplicação
- **THEN** o título da aba é "Checklist Boeing 737-800 PMDG"
- **AND** o título principal da página é "Boeing 737-800 PMDG"
- **AND** o idioma declarado da página é `pt-BR`

#### Scenario: Contador de itens
- **WHEN** nenhum item foi marcado
- **THEN** o subtítulo é "Microsoft Flight Simulator · 0 de 245 itens feitos"

#### Scenario: Conteúdo de exemplo
- **WHEN** a pessoa abre a aplicação
- **THEN** não aparece texto, link, logotipo ou ícone de exemplo do Angular

### Requirement: Aviso de simulação

A página MUST mostrar o aviso "Somente para simulação. Não use em voo real." sem exigir nenhuma ação, junto da versão e dos créditos do checklist. Origem: DÚVIDA-001; não há regra própria no domain carrier.

#### Scenario: Aviso visível
- **WHEN** a pessoa abre a aplicação
- **THEN** o aviso está presente na página, fora de janelas ou menus

## REMOVED Requirements

### Requirement: Funcionalidade não portada não é apresentada

**Reason**: Todas as áreas do HTML passam a existir na aplicação.
**Migration**: Nenhuma.

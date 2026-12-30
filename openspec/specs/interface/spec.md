# interface Specification

## Purpose

Permitir usar o checklist durante o voo, no computador ou no celular, com o mínimo de cliques.

## Requirements

### Requirement: Telas dentro da largura

Nenhuma tela ou janela SHALL passar da largura, de 320 a 1024 px. Abaixo de 900 px, o menu lateral de fases dá lugar a uma lista de seleção. Origem: IF-01 e IF-02.

#### Scenario: Celular estreito
- **WHEN** a pessoa abre qualquer fase ou janela em 320 px
- **THEN** não há rolagem horizontal da página nem da janela

### Requirement: Perfil de voo

O desenho do perfil SHALL mostrar a fase atual e as completas, e permitir abrir uma fase. O trem aparece no solo e a partir da aproximação. Origem: IF-03.

#### Scenario: Abrir pelo desenho
- **WHEN** a pessoa clica no trecho de uma fase
- **THEN** essa fase abre

### Requirement: Janelas

Dados do voo, METAR, Limites e Ajuda SHALL abrir em janelas. Clicar fora ou usar Esc fecha. Origem: IF-04.

#### Scenario: Clicar fora
- **WHEN** uma janela está aberta e a pessoa clica fora dela
- **THEN** a janela fecha

### Requirement: Dicas

O controle Dicas SHALL mostrar ou esconder as dicas. As observações importantes aparecem sempre. Origem: IF-05.

#### Scenario: Esconder dicas
- **WHEN** a pessoa desliga as dicas
- **THEN** as dicas somem e as observações continuam

### Requirement: Movimento reduzido

Com movimento reduzido no sistema, a aplicação MUST NOT ter transições. Origem: IF-06.

#### Scenario: Preferência do sistema
- **WHEN** o sistema pede movimento reduzido
- **THEN** as mudanças de tela acontecem sem transição

### Requirement: Atalhos de teclado

A aplicação SHALL aceitar Espaço ou Enter (botão principal, sem repetir ao segurar), ↑ ↓ (item), ← → (fase), G (arremeter), D (dados), M (METAR), L (limites), H (ajuda), Z (desfazer) e / (busca). Origem: IF-07 a IF-11.

#### Scenario: Segurar a tecla
- **WHEN** a pessoa segura Espaço fora de um botão
- **THEN** só um item é marcado

#### Scenario: Segurar Enter na linha atual
- **WHEN** a pessoa segura Enter com o foco na linha do item atual
- **THEN** vários itens são marcados, como no HTML (DÚVIDA-021, fechada em 29/12/2026)

### Requirement: Quando os atalhos não valem

Atalhos MUST NOT funcionar com janela aberta, com Ctrl, Alt ou Cmd, nem em uma lista de seleção. Durante uma busca, só G, D, M, L e / funcionam. No campo de busca, só Esc, que limpa. Origem: IF-12 e IF-13.

#### Scenario: Janela aberta
- **WHEN** Dados do voo está aberto e a pessoa digita "g" em um campo
- **THEN** a letra entra no campo e nada mais acontece

### Requirement: Voz

A voz SHALL começar desligada. Ligada, lê em inglês o item atual a cada mudança, com siglas por extenso ou letra a letra, e avisa quando a fase está completa. Origem: IF-14 e IF-15.

#### Scenario: Fase completa
- **WHEN** a voz está ligada e a pessoa marca o último item pendente
- **THEN** a leitura informa que o checklist da fase está completo

#### Scenario: Navegador sem voz
- **WHEN** o navegador não tem suporte a voz
- **THEN** o controle Voz não aparece (IF-16)

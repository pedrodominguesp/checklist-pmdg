# estado Specification

## Purpose

Guardar o andamento do voo no navegador, para que a pessoa volte ao mesmo ponto, e permitir desfazer ações.

## Requirements

### Requirement: Salvar no navegador

A aplicação SHALL salvar no navegador, a cada ação, fase e item atuais, marcações com horário, dados do voo, dados do plano, unidade, alias, voz, dicas e o último item de ajuda com a dúvida digitada. Não há conta nem servidor. Origem: ES-01, ES-02 e ES-03.

#### Scenario: Recarregar
- **WHEN** a pessoa marca itens, preenche dados e recarrega a página
- **THEN** tudo volta ao mesmo ponto

### Requirement: Falhas ao salvar e ao ler

Se o navegador não permitir salvar, o checklist MUST continuar funcionando, sem aviso. Dados ilegíveis são ignorados. Origem: ES-04 e ES-05.

#### Scenario: Armazenamento bloqueado
- **WHEN** o navegador bloqueia o armazenamento e a pessoa marca itens
- **THEN** o checklist funciona, sem erro nem aviso

#### Scenario: Dados ilegíveis
- **WHEN** o valor salvo não pode ser lido
- **THEN** o checklist abre vazio, sem erro

### Requirement: Desfazer

A pessoa SHALL poder desfazer, uma por vez, até 200 ações: marcar, desmarcar, limpar fase, novo voo, arremeter, refazer aproximação, importar plano e usar METAR. Digitação em Dados do voo, unidade, voz e dicas não entram. O histórico some ao recarregar. Origem: ES-06, ES-07 e ES-08.

#### Scenario: Nada para desfazer
- **WHEN** a página acabou de ser aberta
- **THEN** "Desfazer" está desabilitado

### Requirement: Desfazer restaura Dados do voo por inteiro

Desfazer uma ação que mexeu em Dados do voo SHALL restaurar todos os campos daquele momento, inclusive os editados depois dela. Origem: ES-09.

#### Scenario: Edição depois da importação
- **WHEN** a pessoa importa um plano, altera um campo e desfaz a importação
- **THEN** todos os campos voltam ao que eram antes da importação

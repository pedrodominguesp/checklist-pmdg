# meteorologia Specification

## Purpose

Mostrar a condição observada e a previsão dos aeroportos do voo, traduzidas e com o texto original, e levar QNH e vento para o checklist quando a pessoa pedir.

## Requirements

### Requirement: Observações

As observações de VATSIM e MET Norway SHALL ser unidas sem repetir horário, e a mais recente é a atual. Se uma fonte falha, a outra basta. Observação com mais de 90 minutos é marcada como velha. O QNH aparece na unidade da estação e, se em inHg, também em hPa. Origem: MT-01, MT-02, MT-06 e MT-07.

#### Scenario: Uma fonte fora do ar
- **WHEN** a VATSIM não responde e a MET Norway responde
- **THEN** o METAR aparece normalmente

### Requirement: Escolha do aeroporto

A tela SHALL abrir no último aeroporto visto, se for do voo; senão, no destino a partir do Cruzeiro, e na origem antes disso. Qualquer aeroporto pode ser consultado pelo código ICAO. Resposta atrasada de um aeroporto anterior é ignorada. Origem: MT-03, MT-04 e MT-05.

#### Scenario: Trocar antes da resposta
- **WHEN** a pessoa escolhe outro aeroporto antes de o primeiro responder
- **THEN** só o segundo aparece

### Requirement: Condição de voo

A condição SHALL ser o pior entre teto e visibilidade: LIFR abaixo de 500 ft ou 1 SM; IFR abaixo de 1.000 ft ou 3 SM; MVFR até 3.000 ft ou 5 SM; VFR acima disso. Origem: MT-08 a MT-11.

#### Scenario: Sem visibilidade
- **WHEN** o METAR não traz visibilidade
- **THEN** a condição não é calculada

### Requirement: Vento e pista

Proa e cruzado SHALL usar o curso verdadeiro da pista, quando o plano o traz; senão, o número da pista, com aviso. Com mais de uma pista, a de maior proa é indicada. A rajada aparece no cruzado. Com vento variável, não há cálculo. Origem: MT-12 a MT-15.

#### Scenario: Vento variável
- **WHEN** o vento é variável
- **THEN** a tela diz para considerar a maior intensidade em qualquer direção

### Requirement: Uso no checklist

Nada SHALL ir para Dados do voo sem a pessoa pedir. A origem leva só o QNH; o destino, QNH e vento médio, apagando o vento anterior se o novo for variável ou ausente. A alternativa não envia valores. A ação pode ser desfeita. A rajada fica de fora (DÚVIDA-013). Origem: MT-16 a MT-20.

#### Scenario: Destino com vento variável
- **WHEN** a pessoa usa o METAR do destino com vento variável
- **THEN** o QNH entra, e direção e velocidade anteriores são apagadas

### Requirement: Falhas de meteorologia

Cada consulta MUST ter limite de 20 segundos, e a atualização é manual. Origem: MT-21 a MT-24.

#### Scenario: Sem resposta
- **WHEN** as duas fontes de METAR ficam sem resposta
- **THEN** a tela pede para conferir a internet

#### Scenario: Aeroporto sem METAR
- **WHEN** não há METAR ou o serviço responde com erro
- **THEN** a tela diz que não há e sugere conferir o código

#### Scenario: Aeroporto sem TAF
- **WHEN** não há TAF
- **THEN** a tela informa isso, e o METAR aparece

#### Scenario: Código inválido
- **WHEN** o código não tem o formato ICAO
- **THEN** a tela pede o código, sem consultar

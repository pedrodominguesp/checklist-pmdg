# dados-do-voo Specification

## Purpose

Reunir os valores do voo, conferi-los contra os limites do 737-800 e mostrá-los onde são usados.

## Requirements

### Requirement: Preenchimento opcional

Todos os campos SHALL ser opcionais e salvos a cada alteração. Apagar o valor remove o campo. Origem: DV-01.

#### Scenario: Apagar
- **WHEN** a pessoa apaga o conteúdo de um campo
- **THEN** ele deixa de aparecer nos itens

### Requirement: Pesos e unidade

Trocar a unidade SHALL converter os seis pesos pelo fator 0,45359237 e arredondar para inteiro. Ponto, vírgula e espaço são separadores de milhar. ZFW e RESERVES aparecem em milhares, com uma casa: reservas arredondam para cima, ZFW para o mais próximo. Origem: DV-02, DV-03 e DV-04.

#### Scenario: De kg para lb
- **WHEN** a decolagem é "82.000" kg e a unidade passa a lb
- **THEN** o campo mostra 180779

#### Scenario: Peso que não é número
- **WHEN** um peso é "abc" e a unidade muda
- **THEN** ele fica como está

### Requirement: Pontas da rota

Com a rota preenchida, trocar aeroporto ou pista SHALL atualizar as pontas no formato ICAO/pista e remover DCT solto nas pontas. Origem: DV-05.

#### Scenario: Trocar a pista
- **WHEN** a rota é "SBSP/17R NIBRU SBRJ/20L" e a pista de decolagem passa a 35L
- **THEN** a rota passa a "SBSP/35L NIBRU SBRJ/20L"

### Requirement: Avisos

A aplicação SHALL avisar, sem impedir nenhuma ação, sobre velocidades fora de ordem, squawk, vento de cruzeiro, T/C OAT e ILS fora do formato ou da faixa, peso não reconhecido, acima do limite ou fora de ordem, e vento de proa, cauda ou cruzado acima do limite. A quantidade aparece no botão Dados do voo. Origem: DV-06 a DV-18.

#### Scenario: Peso acima do limite
- **WHEN** a decolagem é 82.000 kg
- **THEN** um aviso vermelho mostra o limite e o excesso, e os itens continuam marcáveis

#### Scenario: Tolerância
- **WHEN** o peso passa do limite em 3 unidades
- **THEN** não há aviso

#### Scenario: Cauda na faixa de atenção
- **WHEN** a cauda está acima de 10 e até 15 kt
- **THEN** o aviso é âmbar; acima de 15 kt, vermelho

### Requirement: Vento no pouso

O cálculo SHALL usar o curso do ILS ou, sem ele, o número da pista vezes 10, e dizer qual usou. Sem direção, velocidade ou pista, não há cálculo nem aviso. A diferença de referência do curso (DÚVIDA-012) é mantida. Origem: DV-19 e DV-20.

#### Scenario: Sem dados
- **WHEN** a velocidade do vento está vazia
- **THEN** o vento no pouso não é calculado

### Requirement: Limites do avião

A janela Limites SHALL mostrar pesos máximos, limites de autoland, velocidades de flap e os avisos de peso e vento do voo, informando que há versões com pesos menores. Origem: seção "Dados do 737" do domain carrier.

#### Scenario: Peso do voo ao lado do limite
- **WHEN** a pessoa preencheu o peso de decolagem
- **THEN** ele aparece junto do limite correspondente

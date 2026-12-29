# Dados do voo: domain carrier

## Linguagem

- **Dados do voo:** valores digitados pela pessoa ou importados. Todos são opcionais.
- **Pesos:** ZFW (sem combustível), combustível, reservas, táxi, decolagem e pouso, na unidade escolhida (kg ou lb).
- **Aviso:** alerta na tela. Vermelho para erro ou limite passado, âmbar para atenção.
- **Proa, cauda e cruzado:** componentes do vento em relação à pista.

## Regras

| Código | Regra | Teste |
|---|---|---|
| DV-01 | Cada alteração é salva na hora. Apagar o valor remove o campo. | |
| DV-02 | Trocar a unidade converte os seis pesos (fator 0,45359237) e arredonda para inteiro. | Sim |
| DV-03 | Em pesos, ponto, vírgula e espaço são separadores de milhar, nunca decimais. | Sim |
| DV-04 | ZFW e RESERVES aparecem para a FMC em milhares, com uma casa. Reservas arredondam para cima; ZFW, para o mais próximo. | Em parte |
| DV-05 | Com a rota preenchida, trocar aeroporto ou pista atualiza as pontas da rota, no formato ICAO/pista. DCT solto nas pontas é removido. | Sim |
| DV-06 | Avisos nunca impedem salvar, marcar itens ou seguir. A quantidade aparece no botão Dados do voo. | |

### Avisos

| Código | Condição | Cor | Teste |
|---|---|---|---|
| DV-07 | V1 > VR, VR > V2 ou V1 > V2 | Vermelho | Sim |
| DV-08 | Squawk diferente de 4 dígitos de 0 a 7 | Vermelho | Sim |
| DV-09 | Vento de cruzeiro fora do formato `260°/054` | Âmbar | Sim |
| DV-10 | T/C OAT que não seja um número de até 2 dígitos, com ou sem sinal | Âmbar | Sim |
| DV-11 | ILS fora de 108.10 a 111.95 | Âmbar | Sim |
| DV-12 | Peso não reconhecido como número | Vermelho | |
| DV-13 | Peso acima do máximo, com tolerância de 3 unidades | Vermelho | Sim |
| DV-14 | Pesos fora da ordem ZFW, pouso, decolagem, táxi, entre os preenchidos | Âmbar | |
| DV-15 | Proa acima de 25 kt | Vermelho | |
| DV-16 | Cauda acima de 10 kt até 15 kt | Âmbar | |
| DV-17 | Cauda acima de 15 kt | Vermelho | |
| DV-18 | Cruzado acima de 25 kt | Vermelho | Sim |

DV-12 e DV-13 valem para táxi, decolagem, pouso e ZFW. Combustível e reservas não têm limite.

### Vento no pouso

| Código | Regra | Teste |
|---|---|---|
| DV-19 | O cálculo usa o curso do ILS. Sem ele, usa o número da pista vezes 10. A tela informa qual foi usado. | |
| DV-20 | Falta de direção, velocidade ou pista faz o cálculo e os avisos não aparecerem. | |

## Dados do 737, separados da lógica

| Peso máximo | kg | lb |
|---|---|---|
| Táxi | 79.242 | 174.700 |
| Decolagem | 79.015 | 174.200 |
| Pouso | 66.360 | 146.300 |
| Sem combustível | 62.731 | 138.300 |

São os valores da versão mais pesada, e a tela avisa que há versões com menos. Também são dados do 737: limites de autoland, velocidades máximas por flap, opções de flap e de autobrake, e a faixa de cada aviso de vento.

## Não inventar

- Valores ou limites de outra versão do avião.
- Preenchimento de V1, VR, V2 ou VREF por cálculo ou estimativa.
- Bloqueio da pessoa por causa de um aviso.

## Dúvidas ligadas a esta área

- DÚVIDA-012: referência do curso no cálculo do vento.
- DÚVIDA-013: rajada fora dos avisos.

# Meteorologia: domain carrier

## Autoridade

Os serviços são donos da observação e da previsão. O checklist traduz e calcula, e sempre mostra o texto original ao lado.

| Dado | Fonte |
|---|---|
| METAR atual | VATSIM e MET Norway, consultadas ao mesmo tempo |
| Últimas horas | MET Norway |
| TAF | MET Norway |

## Linguagem

- **METAR:** condição observada. **TAF:** previsão.
- **Teto:** a camada mais baixa entre BKN, OVC e VV.
- **Condição:** VFR, MVFR, IFR ou LIFR, calculada por teto e visibilidade.

## Regras

| Código | Regra | Teste |
|---|---|---|
| MT-01 | As observações das duas fontes são unidas, sem repetir horário. A mais recente é a atual. | |
| MT-02 | Se uma fonte falha, a outra basta. | |
| MT-03 | A tela abre no último aeroporto visto, se ele for do voo. Senão, no destino a partir da fase de Cruzeiro, e na origem antes disso. | Em parte |
| MT-04 | Qualquer aeroporto pode ser consultado pelo código ICAO, de 4 caracteres. | Sim |
| MT-05 | Uma resposta atrasada de um aeroporto anterior é ignorada. | |
| MT-06 | Observação com mais de 90 minutos é marcada como velha, com a orientação de conferir o ATIS. | |
| MT-07 | O QNH aparece na unidade da estação. Se vier em inHg, mostra também em hPa. | Sim |

### Condição

Vale o pior entre teto e visibilidade.

| Código | Condição | Teto | Visibilidade | Teste |
|---|---|---|---|---|
| MT-08 | LIFR | abaixo de 500 ft | abaixo de 1 SM | |
| MT-09 | IFR | abaixo de 1.000 ft | abaixo de 3 SM | Sim |
| MT-10 | MVFR | até 3.000 ft | até 5 SM | |
| MT-11 | VFR | acima de 3.000 ft | acima de 5 SM | |

Sem visibilidade no METAR, a condição não é calculada.

### Vento e pista

| Código | Regra | Teste |
|---|---|---|
| MT-12 | Proa e cruzado são calculados com o curso verdadeiro da pista, quando o plano do SimBrief traz as pistas. Senão, pelo número da pista, com aviso de que pode variar alguns graus. | Em parte |
| MT-13 | Com mais de uma pista conhecida, a de maior vento de proa é indicada. A escolha continua sendo da pessoa. | |
| MT-14 | A rajada aparece no vento cruzado de cada pista. | |
| MT-15 | Com vento variável, não há cálculo: a tela diz para considerar a maior intensidade em qualquer direção. | |

### Uso no checklist

| Código | Regra | Teste |
|---|---|---|
| MT-16 | Nada vai para Dados do voo sem a pessoa pedir. | |
| MT-17 | Na origem, leva só o QNH. No destino, leva QNH e vento médio. | Em parte |
| MT-18 | No destino com vento variável ou ausente, a direção e a velocidade anteriores são apagadas. | |
| MT-19 | O aeroporto de alternativa pode ser consultado, mas não envia valores. | |
| MT-20 | A ação pode ser desfeita. | |

### Falhas

| Código | Situação | Resposta | Teste |
|---|---|---|---|
| MT-21 | As duas fontes de METAR ficam sem resposta | Pede para conferir a internet | |
| MT-22 | Aeroporto sem METAR, ou serviço que respondeu com erro | Diz que não há e sugere conferir o código | Sim |
| MT-23 | Aeroporto sem TAF | Informa, sem afetar o METAR | |
| MT-24 | Código inválido | Pede o ICAO de 4 letras, sem consultar | |

O limite de cada consulta é de 20 segundos. A atualização é manual.

## Não inventar

- Tradução de um grupo do METAR ou TAF que o HTML não decodifica. O texto original já aparece.
- Atualização automática, cache ou aviso sonoro.
- Recomendação de pousar, alternar ou arremeter.

## Dúvidas ligadas a esta área

- DÚVIDA-012: referência do curso no cálculo do vento.
- DÚVIDA-013: rajada fora dos avisos.

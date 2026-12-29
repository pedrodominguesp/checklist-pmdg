# SimBrief: domain carrier

## Autoridade

O SimBrief é dono do plano. O checklist lê e mostra; nunca altera o plano nem completa o que ele não trouxe.

## Linguagem

- **Alias:** identificação da conta. Só com números, é tratado como ID de usuário; senão, como nome.
- **Plano:** o último gerado na conta. A API pública só devolve esse.
- **Voo anterior:** os dados que já estavam em Dados do voo antes da importação.

## Regras

| Código | Regra | Teste |
|---|---|---|
| SB-01 | Nada é alterado até a pessoa confirmar "É o meu voo". Recusar mantém tudo como estava. | Sim |
| SB-02 | Antes da confirmação, a tela mostra rota, voo, comandante, avião, horários e alternativa. | Em parte |
| SB-03 | A tela lista o que vai ser trocado, com valor antigo e novo, e o que vai ser apagado. | Sim |
| SB-04 | A tela lista o que ainda precisa ser preenchido à mão, como squawk, trim, altitude inicial, mínimos e altitude de arremetida. | |
| SB-05 | Só entra o que o plano trouxe. Campo vazio no plano não gera valor; o que já estava digitado segue a SB-06. | Sim |
| SB-06 | Dados digitados que o plano não traz são mantidos se origem e destino forem os mesmos, ou estiverem vazios. Se a rota mudou, são apagados. | Em parte |
| SB-07 | A unidade passa a ser a do plano. Se ela mudou, pesos digitados que o plano não traz são apagados. | |
| SB-08 | Se o avião não é B738, a tela avisa e as velocidades e flaps não são importados. O resto pode ser. | Em parte |
| SB-09 | V1, VR, V2 e flaps vêm da pista de decolagem do plano. VREF e flaps de pouso seguem a condição da pista, seca ou molhada. | Em parte |
| SB-10 | Plano gerado há mais de 12 horas recebe um aviso. Não é recusado. | |
| SB-11 | Reservas são a soma de combustível de alternativa e reserva final. | Sim |
| SB-12 | Cruzeiro a partir de 18.000 pés aparece como FL. Abaixo disso, em pés. | Em parte |
| SB-13 | QNH e vento de chegada vêm do METAR contido no plano. A tela avisa que podem estar velhos. | Em parte |
| SB-14 | A importação confirmada pode ser desfeita, com dados, unidade e plano voltando ao que eram. | Em parte |
| SB-15 | Reabrir Dados do voo descarta um plano ainda não confirmado. | |
| SB-16 | Texto vindo do plano é sempre exibido como texto, nunca interpretado como HTML. | Sim |

### Falhas

| Código | Situação | Resposta | Teste |
|---|---|---|---|
| SB-17 | Alias vazio | Pede o alias, sem consultar o serviço | |
| SB-18 | Conta desconhecida | Diz que o SimBrief não conhece o alias e onde conferir | Sim |
| SB-19 | Outra resposta sem sucesso | Mostra a resposta recebida | |
| SB-20 | Sem conexão, erro ou mais de 20 segundos | Pede para conferir a internet e tentar de novo | |

Em toda falha, os dados do voo ficam intactos. Não há nova tentativa automática.

## Dados do 737, separados da lógica

O tipo de avião aceito (`B738`) e as opções válidas de flap de decolagem e de pouso.

## Não inventar

- Escolha de um plano que não seja o último.
- Conversão de velocidades de outro avião.
- Nova tentativa automática, cache do plano ou uso de um plano antigo em caso de falha.

## Dúvidas ligadas a esta área

- DÚVIDA-015: cruzeiro abaixo de 18.000 pés.

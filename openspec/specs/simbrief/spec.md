# simbrief Specification

## Purpose

Trazer para o checklist os dados do último plano da conta do SimBrief, sempre com a confirmação da pessoa.

## Requirements

### Requirement: Confirmação antes de alterar

Nada SHALL mudar até a pessoa confirmar "É o meu voo". Antes disso, a tela mostra rota, voo, comandante, avião, horários e alternativa, o que vai ser trocado, o que vai ser apagado e o que falta preencher à mão. Recusar mantém tudo. Reabrir Dados do voo descarta o plano não confirmado. Origem: SB-01 a SB-04 e SB-15.

#### Scenario: Recusar
- **WHEN** a pessoa escolhe "Não é o meu"
- **THEN** os dados do voo ficam como estavam

### Requirement: O que entra do plano

Só SHALL entrar o que o plano trouxe. Dados digitados que o plano não traz são mantidos se a rota for a mesma, e apagados se mudou. A unidade passa a ser a do plano; se mudou, pesos digitados que o plano não traz são apagados. Origem: SB-05, SB-06 e SB-07.

#### Scenario: Rota diferente
- **WHEN** a origem digitada é SBGR e a do plano é SBSP
- **THEN** o squawk digitado é listado para apagar e some na confirmação

### Requirement: Valores calculados do plano

V1, VR, V2 e flaps SHALL vir da pista de decolagem do plano; VREF e flaps de pouso, da condição da pista. Reservas somam alternativa e reserva final. Cruzeiro a partir de 18.000 pés aparece como FL (DÚVIDA-015). QNH e vento de chegada vêm do METAR do plano, com aviso de que podem estar velhos. Origem: SB-09, SB-11, SB-12 e SB-13.

#### Scenario: Pista molhada
- **WHEN** a condição da pista de pouso é molhada
- **THEN** a VREF é a da distância em pista molhada

### Requirement: Plano de outro avião ou antigo

Se o avião não é B738, a tela MUST avisar, e velocidades e flaps não são importados. Plano com mais de 12 horas recebe um aviso, sem recusa. Origem: SB-08 e SB-10.

#### Scenario: Plano de A320
- **WHEN** o plano é de um A320
- **THEN** a tela avisa e as velocidades não entram

### Requirement: Desfazer a importação

A importação confirmada SHALL poder ser desfeita, com dados, unidade e plano voltando ao que eram. Origem: SB-14.

#### Scenario: Desfazer
- **WHEN** a pessoa importa e desfaz
- **THEN** os dados digitados antes voltam

### Requirement: Texto do plano é só texto

Texto vindo do plano MUST ser exibido como texto, nunca interpretado como HTML. Origem: SB-16.

#### Scenario: Nome com marcação
- **WHEN** o nome do avião contém uma marcação HTML
- **THEN** ela aparece escrita, sem efeito

### Requirement: Falhas do SimBrief

Em toda falha, os dados do voo MUST ficar intactos, sem nova tentativa automática. Origem: SB-17 a SB-20.

#### Scenario: Alias vazio
- **WHEN** a pessoa importa sem alias
- **THEN** a tela pede o alias e não consulta o serviço

#### Scenario: Conta desconhecida
- **WHEN** o SimBrief não conhece o alias
- **THEN** a tela diz isso e onde conferir

#### Scenario: Outra resposta sem sucesso
- **WHEN** o SimBrief responde sem sucesso por outro motivo
- **THEN** a tela mostra a resposta recebida

#### Scenario: Sem conexão
- **WHEN** não há conexão, ocorre erro ou passam 20 segundos
- **THEN** a tela pede para conferir a internet e tentar de novo

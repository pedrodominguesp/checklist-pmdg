// Generated from 737-800.html by tools/generate-aircraft-data.mjs. Do not edit.
import { Phase } from './models';

/** The 15 phases in order, followed by the go-around list. */
export const PHASES: readonly Phase[] = [
  {
    id: 'secure',
    title: 'Preparação da cabine',
    englishName: 'COCKPIT PREPARATION',
    items: [
      {
        name: 'PARKING BRAKE',
        action: 'SET',
        tip: 'Pedestal. O avião não pode se mover durante a preparação.',
      },
      {
        name: 'LANDING GEAR LEVER',
        action: 'DOWN',
        tip: 'Painel principal. Confira antes de ligar qualquer bomba hidráulica.',
      },
      {
        name: 'SPEED BRAKE LEVER',
        action: 'DOWN',
        tip: 'À esquerda das manetes, encaixada na posição mais à frente.',
      },
      {
        name: 'FLAP LEVER',
        action: 'UP',
        tip: 'À direita das manetes. Alavanca e indicador devem mostrar a mesma posição.',
      },
      {
        name: 'ELECTRIC HYDRAULIC PUMPS',
        action: 'OFF',
        tip: 'Overhead (painel superior): ELEC 1 e ELEC 2.',
      },
      {
        name: 'FUEL PUMPS',
        action: 'OFF',
        tip: 'Overhead: as seis bombas.',
      },
      {
        name: 'BATTERY SWITCH',
        action: 'ON, GUARD CLOSED',
        tip: 'Overhead, parte elétrica.',
      },
      {
        name: 'STANDBY POWER SWITCH',
        action: 'AUTO, GUARD CLOSED',
        tip: 'Overhead, parte elétrica.',
      },
      {
        name: 'DC METER',
        action: 'BAT',
        tip: 'Seletor da esquerda no painel elétrico. Confira a tensão da bateria.',
      },
      {
        name: 'AC METER',
        action: 'STBY PWR',
        tip: 'Seletor da direita. Mostra se a barra reserva tem energia.',
      },
      {
        name: 'EXTERNAL POWER',
        action: 'CONNECT',
        tip: 'Espere acender a luz azul GRD POWER AVAILABLE.',
        note: 'Tecla MENU, FS ACTIONS>, GROUND SERVICES>. Coloque os calços (CHOCKS) primeiro: sem eles, a PMDG não libera nenhum serviço de solo.',
      },
      {
        name: 'AC METER',
        action: 'GRD PWR',
        tip: 'Antes de usar a fonte, confira cerca de 115 V e 400 Hz.',
      },
      {
        name: 'GROUND POWER SWITCH',
        action: 'ON',
        tip: 'Overhead: baixe a chave GRD PWR por um instante.',
      },
      {
        name: 'CAB/UTIL AND IFE/PASS SEAT',
        action: 'ON',
        tip: 'Overhead: energia da cabine e dos assentos.',
      },
      {
        name: 'PANEL AND FLOOD LIGHTS',
        action: 'AS REQUIRED',
        tip: 'Pedestal, painel principal e overhead, conforme a luz do dia.',
      },
      {
        name: 'MASTER CAUTION',
        action: 'RESET',
        tip: 'Leia o que está aceso e então pressione para cancelar.',
      },
      {
        name: 'FIRE WARNING SYSTEM',
        action: 'TEST',
        tip: 'Pedestal: teste FAULT/INOP, OVHT/FIRE e os extintores.',
      },
      {
        name: 'STALL AND OVERSPEED WARNINGS',
        action: 'TEST',
        tip: 'Overhead traseiro. Com energia recente, o teste de stall pode demorar a funcionar.',
      },
      {
        name: 'ANNUNCIATOR LIGHTS',
        action: 'TEST',
        tip: 'Chave LIGHTS no painel principal: todas acendem. Depois volte para BRT ou DIM.',
      },
      {
        name: 'OXYGEN MASKS',
        action: 'TEST',
        tip: 'Caixa da máscara, no painel lateral.',
      },
      {
        name: 'IRS MODE SELECTORS',
        action: 'NAV',
        tip: 'Overhead traseiro. O alinhamento leva alguns minutos: não mova o avião.',
      },
      {
        name: 'YAW DAMPER',
        action: 'ON',
        tip: 'Confirme a luz âmbar apagada quando os IRS terminarem de alinhar.',
      },
      {
        name: 'EMERGENCY EXIT LIGHTS',
        action: 'ARMED, GUARD CLOSED',
        tip: 'A guarda fechada mantém o sistema armado.',
      },
      {
        name: 'SEAT BELT SIGN',
        action: 'AUTO OR ON',
        tip: 'Durante o abastecimento, siga a regra que você costuma usar.',
      },
      {
        name: 'WINDOW HEAT',
        action: 'ON',
        tip: 'As quatro chaves.',
      },
      {
        name: 'WING AND ENGINE ANTI-ICE',
        action: 'OFF',
        tip: 'Só entra em uso com os motores ligados.',
      },
      {
        name: 'TRIM AIR',
        action: 'ON',
        tip: 'Controle de temperatura da cabine.',
      },
      {
        name: 'RECIRCULATION FANS',
        action: 'AUTO',
        tip: 'As duas chaves.',
      },
      {
        name: 'PACKS',
        action: 'AUTO',
        tip: 'As duas chaves.',
      },
      {
        name: 'ISOLATION VALVE',
        action: 'OPEN',
        tip: 'Permite à APU alimentar os dois lados do sistema de ar.',
      },
      {
        name: 'ENGINE BLEEDS',
        action: 'ON',
        tip: 'BLEED 1 e BLEED 2.',
      },
      {
        name: 'FLIGHT ALTITUDE',
        action: 'SET',
        tip: 'Pressurização: janela FLT ALT com a altitude de cruzeiro.',
        fields: [
          {
            key: 'cruiseAltitude',
          },
        ],
      },
      {
        name: 'LANDING ALTITUDE',
        action: 'SET',
        tip: 'Pressurização: janela LAND ALT com a elevação do destino.',
        fields: [
          {
            key: 'destinationElevation',
          },
        ],
      },
      {
        name: 'POSITION LIGHTS',
        action: 'STEADY',
        tip: 'Luzes de navegação acesas, strobe apagado.',
      },
      {
        name: 'LOGO, WING AND WHEEL WELL LIGHTS',
        action: 'AS REQUIRED',
        tip: 'Úteis à noite e na inspeção externa.',
      },
      {
        name: 'FUEL / PAYLOAD',
        action: 'LOAD',
        tip: 'Duas páginas da PMDG. Carregue antes do PERF INIT, para os pesos baterem.',
        note: 'Tecla MENU, FS ACTIONS>, páginas FUEL e PAYLOAD.',
        fields: [
          {
            key: 'fuel',
          },
          {
            key: 'zfw',
          },
        ],
      },
      {
        name: 'IDENT / POS INIT',
        action: 'CHECK, SET IRS POS',
        tip: 'IDENT: modelo e validade da base de dados. POS INIT: informe a posição em SET IRS POS, se os IRS ainda estiverem alinhando.',
      },
      {
        name: 'RTE',
        action: 'ENTER, ACTIVATE, EXEC',
        tip: 'Rota: preencha ORIGIN, DEST, FLT NO e as aerovias.',
        fields: [
          {
            key: 'route',
          },
          {
            key: 'origin',
            label: 'ORIGIN',
          },
          {
            key: 'destination',
            label: 'DEST',
          },
          {
            key: 'flightNumber',
            label: 'FLT NO',
          },
        ],
      },
      {
        name: 'PERF INIT',
        action: 'COMPLETE, EXEC',
        tip: 'Tecla INIT REF. Desempenho do voo. ZFW e RESERVES entram em milhares.',
        fields: [
          {
            key: 'zfwThousands',
          },
          {
            key: 'reservesThousands',
          },
          {
            key: 'costIndex',
            label: 'COST INDEX',
          },
          {
            key: 'cruiseAltitude',
            label: 'TRIP/CRZ ALT',
          },
          {
            key: 'cruiseWind',
          },
          {
            key: 'topOfClimbOat',
          },
          {
            key: 'transitionAltitude',
            label: 'TRANS ALT',
          },
        ],
      },
      {
        name: 'ATC CLEARANCE',
        action: 'OBTAIN',
        tip: 'Anote pista, saída, altitude inicial e squawk em Dados do voo.',
      },
      {
        name: 'DEPARTURES',
        action: 'SELECT RUNWAY AND SID, EXEC',
        tip: 'Tecla DEP ARR, depois <DEP na linha da origem.',
        fields: [
          {
            key: 'departureRunway',
            label: 'RUNWAY',
          },
          {
            key: 'sid',
            label: 'SID',
          },
        ],
      },
      {
        name: 'RTE LEGS',
        action: 'VERIFY',
        tip: 'Tecla LEGS. Compare com a rota do plano e resolva ROUTE DISCONTINUITY. Confira o desenho no ND.',
        fields: [
          {
            key: 'route',
          },
        ],
      },
      {
        name: 'N1 LIMIT / TAKEOFF REF',
        action: 'COMPLETE',
        tip: 'N1 LIMIT: potência de decolagem. TAKEOFF REF: FLAPS, CG, TRIM e velocidades V.',
        fields: [
          {
            key: 'takeoffFlaps',
            label: 'FLAPS',
          },
          {
            key: 'trim',
            label: 'TRIM',
          },
          {
            key: 'v1',
          },
          {
            key: 'vr',
          },
          {
            key: 'v2',
          },
        ],
      },
      {
        name: 'ALTIMETERS',
        action: 'SET QNH',
        tip: 'Nos dois lados e no instrumento reserva.',
        fields: [
          {
            key: 'originQnh',
          },
        ],
      },
      {
        name: 'FLIGHT DIRECTORS',
        action: 'ON',
        tip: 'Painel MCP: ligue primeiro o lado de quem vai voar.',
      },
      {
        name: 'MCP SPEED',
        action: 'SET V2',
        tip: 'Janela IAS/MACH.',
        fields: [
          {
            key: 'v2',
          },
        ],
      },
      {
        name: 'MCP HEADING AND COURSE',
        action: 'SET',
        tip: 'Rumo da pista e curso da saída.',
        fields: [
          {
            key: 'departureRunway',
          },
        ],
      },
      {
        name: 'MCP ALTITUDE',
        action: 'SET INITIAL ALTITUDE',
        tip: 'Altitude autorizada pelo controle.',
        fields: [
          {
            key: 'initialAltitude',
          },
        ],
      },
      {
        name: 'LNAV AND VNAV',
        action: 'AS REQUIRED',
        tip: 'Arme se a rota e a saída permitirem.',
      },
      {
        name: 'AUTOPILOTS',
        action: 'DISENGAGED',
        tip: 'CMD A e CMD B apagados.',
      },
      {
        name: 'AUTOBRAKE',
        action: 'RTO',
        tip: 'Freia com força total se você rejeitar a decolagem.',
      },
      {
        name: 'RADIOS',
        action: 'SET',
        tip: 'Frequências de comunicação e navegação.',
        fields: [
          {
            key: 'comFrequencies',
          },
        ],
      },
      {
        name: 'TRANSPONDER CODE',
        action: 'SET',
        tip: 'Pedestal.',
        fields: [
          {
            key: 'squawk',
          },
        ],
      },
      {
        name: 'FUEL PUMP 1 FWD',
        action: 'ON',
        tip: 'Bomba dianteira do tanque 1. Alimenta a APU e poupa a bomba da própria APU.',
      },
      {
        name: 'APU',
        action: 'START',
        tip: 'Segure em START por um instante e solte. Espere a luz azul APU GEN OFF BUS.',
      },
      {
        name: 'APU GENERATORS',
        action: 'ON',
        tip: 'As duas chaves, uma para cada lado.',
      },
      {
        name: 'AC METER',
        action: 'APU GEN',
        tip: 'Confira tensão e frequência.',
      },
      {
        name: 'APU BLEED',
        action: 'ON',
        tip: 'Deixe a APU girar cerca de um minuto antes de tirar ar dela.',
      },
      {
        name: 'GROUND POWER',
        action: 'DISCONNECT',
        tip: 'Só com a APU já alimentando o avião.',
      },
    ],
    headings: {
      '0': '~Segurança e energia',
      '16': '~Testes',
      '20': '~Painel superior',
      '35': '~FMC',
      '43': '~Painel principal e pedestal',
      '53': '~APU',
    },
  },
  {
    id: 'before_start',
    title: 'Antes da partida',
    englishName: 'BEFORE START',
    items: [
      {
        name: 'DOORS',
        action: 'CLOSED',
        tip: 'Overhead: todas as luzes de porta apagadas.',
      },
      {
        name: 'GROUND EQUIPMENT',
        action: 'REMOVE',
        tip: 'Ponte ou escada, esteiras e caminhões.',
        note: 'Tecla MENU, FS ACTIONS>, GROUND SERVICES>.',
      },
      {
        name: 'TAKEOFF BRIEFING',
        action: 'COMPLETE',
        tip: 'Pista, saída, velocidades, altitude inicial e o que fazer em uma falha.',
        fields: [
          {
            key: 'departureRunway',
          },
          {
            key: 'sid',
          },
          {
            key: 'v1',
          },
          {
            key: 'vr',
          },
          {
            key: 'v2',
          },
          {
            key: 'initialAltitude',
          },
        ],
      },
      {
        name: 'FUEL PUMPS',
        action: 'ON FOR TANKS IN USE',
        tip: 'Tanques 1 e 2 sempre. Centrais só com combustível no tanque central.',
      },
      {
        name: 'CROSSFEED VALVE',
        action: 'TEST, THEN CLOSE',
        tip: 'A luz azul brilha enquanto a válvula se move e fica fraca quando ela abre.',
      },
      {
        name: 'HYDRAULIC PUMPS',
        action: 'ON',
        tip: 'As quatro chaves: duas elétricas e duas dos motores.',
      },
      {
        name: 'STABILIZER TRIM',
        action: 'SET',
        tip: 'Use o valor TRIM da página TAKEOFF REF, dentro da faixa verde.',
        fields: [
          {
            key: 'trim',
          },
        ],
      },
      {
        name: 'PARKING BRAKE',
        action: 'SET',
        tip: 'Luz vermelha acesa.',
      },
      {
        name: 'WHEEL CHOCKS',
        action: 'REMOVE',
        tip: 'Só com o freio aplicado.',
        note: 'Tecla MENU, FS ACTIONS>, GROUND SERVICES>.',
      },
      {
        name: 'PUSHBACK AND START CLEARANCE',
        action: 'OBTAIN',
        tip: 'Fale com o controle antes de acender a luz anticolisão.',
      },
      {
        name: 'ANTI-COLLISION LIGHT',
        action: 'ON',
        tip: 'Avisa a equipe de solo que os motores vão girar.',
      },
      {
        name: 'TRANSPONDER',
        action: 'ALT OFF',
        tip: 'Alguns aeroportos pedem outro modo no solo: siga a carta.',
        fields: [
          {
            key: 'squawk',
          },
        ],
      },
      {
        name: 'PACKS',
        action: 'OFF',
        tip: 'Todo o ar da APU vai para a partida.',
      },
      {
        name: 'LOWER DISPLAY',
        action: 'ENG',
        tip: 'Botão ENG: mostra N2, óleo e fluxo de combustível.',
      },
      {
        name: 'ENGINE AREA',
        action: 'CLEAR',
        tip: 'Ninguém e nada perto dos motores.',
      },
    ],
    headings: {},
  },
  {
    id: 'engine_start',
    title: 'Partida dos motores',
    englishName: 'ENGINE START',
    items: [
      {
        name: 'PUSHBACK',
        action: 'START',
        tip: 'Solte o freio quando a equipe de solo pedir.',
        event: 'offBlocks',
      },
      {
        name: 'DUCT PRESSURE',
        action: 'CHECK, ABOUT 30 PSI',
        tip: 'Overhead, parte pneumática: os dois ponteiros.',
      },
      {
        name: 'IGNITION SELECTOR',
        action: 'ALTERNATE',
        tip: 'IGN L em um voo, IGN R no outro.',
      },
      {
        name: 'ENGINE 1 START SWITCH',
        action: 'GRD',
        tip: 'O N2 começa a subir na tela inferior.',
      },
      {
        name: 'ENGINE 1 START LEVER',
        action: 'IDLE AT 25% N2',
        tip: 'Alavanca de corte, abaixo das manetes.',
        note: 'Se o N2 parar antes de 25%, só avance acima do mínimo marcado no indicador.',
      },
      {
        name: 'ENGINE 1 EGT AND OIL PRESSURE',
        action: 'MONITOR',
        tip: 'EGT sobe e volta a cair; o óleo precisa ganhar pressão. Se a EGT disparar, corte.',
      },
      {
        name: 'ENGINE 1 STARTER CUTOUT',
        action: 'CHECK, ABOUT 56% N2',
        tip: 'A chave volta sozinha. Se não voltar, desligue-a.',
      },
      {
        name: 'ENGINE 2 START SWITCH',
        action: 'GRD',
        tip: 'Só com o motor 1 estável em marcha lenta.',
      },
      {
        name: 'ENGINE 2 START LEVER',
        action: 'IDLE AT 25% N2',
        tip: 'Mesma regra do motor 1.',
      },
      {
        name: 'ENGINE 2 EGT AND OIL PRESSURE',
        action: 'MONITOR',
        tip: 'Mesma atenção do motor 1.',
      },
      {
        name: 'ENGINE 2 STARTER CUTOUT',
        action: 'CHECK, ABOUT 56% N2',
        tip: 'Espere os dois motores estáveis antes de seguir.',
      },
    ],
    headings: {
      '3': '~Motor 1 (esquerdo)',
      '7': '~Motor 2 (direito)',
    },
  },
  {
    id: 'before_taxi',
    title: 'Antes do táxi',
    englishName: 'BEFORE TAXI',
    items: [
      {
        name: 'ENGINE GENERATORS',
        action: 'ON',
        tip: 'As duas chaves. As luzes GEN OFF BUS apagam.',
      },
      {
        name: 'AC METER',
        action: 'GEN 1, THEN GEN 2',
        tip: 'Confira tensão e frequência dos dois geradores.',
      },
      {
        name: 'PROBE HEAT',
        action: 'ON',
        tip: 'As duas chaves. As luzes âmbar apagam.',
      },
      {
        name: 'ENGINE ANTI-ICE',
        action: 'AS REQUIRED',
        tip: 'Use com 10 °C ou menos e umidade visível, inclusive no solo.',
      },
      {
        name: 'PACKS',
        action: 'AUTO',
        tip: 'As duas chaves, agora com ar dos motores.',
      },
      {
        name: 'ISOLATION VALVE',
        action: 'AUTO',
        tip: 'Separa os dois lados sozinha quando for preciso.',
      },
      {
        name: 'APU BLEED',
        action: 'OFF',
        tip: 'Antes de desligar a APU.',
      },
      {
        name: 'APU',
        action: 'OFF',
        tip: 'Só com os geradores dos motores alimentando o avião.',
      },
      {
        name: 'ENGINE START SWITCHES',
        action: 'CONT',
        tip: 'As duas chaves: mantém a ignição ligada na decolagem.',
      },
      {
        name: 'FLAPS',
        action: 'SET FOR TAKEOFF',
        tip: 'Mesma posição da página TAKEOFF REF. Luz verde acesa.',
        fields: [
          {
            key: 'takeoffFlaps',
          },
        ],
      },
      {
        name: 'FLIGHT CONTROLS',
        action: 'CHECK',
        tip: 'Curso total e livre de volante, coluna e pedais.',
      },
      {
        name: 'STABILIZER TRIM',
        action: 'VERIFY',
        tip: 'Compare outra vez com TRIM na página TAKEOFF REF.',
        fields: [
          {
            key: 'trim',
          },
        ],
      },
      {
        name: 'RECALL',
        action: 'CHECK',
        tip: 'Pressione o painel de avisos: nada deve continuar aceso.',
      },
      {
        name: 'LOWER DISPLAY',
        action: 'BLANK',
        tip: 'Pressione ENG de novo até apagar.',
      },
      {
        name: 'TCAS',
        action: 'TEST',
        tip: 'Painel do transponder, no pedestal.',
      },
      {
        name: 'TAXI CLEARANCE',
        action: 'OBTAIN',
        tip: 'Anote o caminho e os pontos de espera.',
      },
      {
        name: 'TAXI LIGHT',
        action: 'ON',
        tip: 'Acesa enquanto o avião se move.',
      },
      {
        name: 'RUNWAY TURNOFF LIGHTS',
        action: 'AS REQUIRED',
        tip: 'Iluminam as laterais nas curvas.',
      },
    ],
    headings: {
      '0': '~Sistemas',
      '9': '~Comandos de voo',
      '14': '~Para sair',
    },
  },
  {
    id: 'taxi',
    title: 'Táxi',
    englishName: 'TAXI',
    items: [
      {
        name: 'BRAKES',
        action: 'CHECK',
        tip: 'Teste logo no início do movimento, com um toque suave.',
      },
      {
        name: 'FLIGHT INSTRUMENTS',
        action: 'CHECK IN TURNS',
        tip: 'Proa e mapa acompanham as curvas; o horizonte fica nivelado.',
      },
      {
        name: 'APRON',
        action: '15 KT OR LESS',
        tip: 'Entre aviões e equipamentos, vá mais devagar ainda.',
      },
      {
        name: 'TURNS',
        action: 'ABOUT 10 KT',
        tip: 'Reduza antes de entrar na curva, não durante.',
      },
      {
        name: 'STRAIGHT TAXIWAY',
        action: '30 KT MAX',
        tip: 'Use o freio em aplicações curtas, sem arrastar.',
      },
      {
        name: 'RUNWAY BACKTRACK',
        action: '50 KT MAX',
        tip: 'Só ao percorrer a própria pista até a cabeceira.',
      },
    ],
    headings: {
      '2': '~Velocidade no solo (GS, no ND)',
    },
  },
  {
    id: 'before_takeoff',
    title: 'Antes da decolagem',
    englishName: 'BEFORE TAKEOFF',
    items: [
      {
        name: 'PARKING BRAKE',
        action: 'SET WHILE HOLDING',
        tip: 'Se estiver em fila, use os freios dos pedais.',
      },
      {
        name: 'TAKEOFF DATA',
        action: 'REVIEW',
        tip: 'Pista, flaps e velocidades iguais em TAKEOFF REF e na fita do PFD.',
        fields: [
          {
            key: 'departureRunway',
          },
          {
            key: 'takeoffFlaps',
          },
          {
            key: 'v1',
          },
          {
            key: 'vr',
          },
          {
            key: 'v2',
          },
        ],
      },
      {
        name: 'FLAPS AND TRIM',
        action: 'CONFIRM',
        tip: 'Luz verde dos flaps e trim na faixa verde.',
        fields: [
          {
            key: 'takeoffFlaps',
          },
          {
            key: 'trim',
          },
        ],
      },
      {
        name: 'FLIGHT INSTRUMENTS',
        action: 'CROSSCHECK',
        tip: 'Altitude, proa e atitude iguais nos dois lados.',
        fields: [
          {
            key: 'originQnh',
          },
        ],
      },
      {
        name: 'NAVIGATION DISPLAY',
        action: 'CHECK',
        tip: 'Rota, primeira curva e altitude inicial corretas.',
        fields: [
          {
            key: 'sid',
          },
          {
            key: 'initialAltitude',
          },
        ],
      },
      {
        name: 'ENGINE INSTRUMENTS',
        action: 'CHECK',
        tip: 'N1, EGT, N2 e óleo na faixa normal.',
      },
      {
        name: 'BRAKE TEMPERATURE',
        action: 'CHECK',
        tip: 'Freio quente rende menos se você precisar abortar.',
      },
      {
        name: 'CENTER FUEL PUMPS',
        action: 'AS REQUIRED',
        tip: 'Ligadas se houver combustível no tanque central.',
      },
      {
        name: 'ENGINE AND WING ANTI-ICE',
        action: 'AS REQUIRED',
        tip: 'Reavalie temperatura e umidade agora.',
      },
      {
        name: 'CABIN LIGHTS',
        action: 'AS REQUIRED',
        tip: 'À noite, reduza.',
      },
      {
        name: 'RUNWAY',
        action: 'VERIFY',
        tip: 'Número pintado, proa e ND mostram a mesma pista.',
        fields: [
          {
            key: 'departureRunway',
          },
        ],
      },
      {
        name: 'PARKING BRAKE',
        action: 'RELEASE',
        tip: 'Luz vermelha apagada.',
      },
      {
        name: 'LANDING LIGHTS',
        action: 'ON',
        tip: 'Overhead.',
      },
      {
        name: 'RUNWAY TURNOFF LIGHTS',
        action: 'ON',
        tip: 'Overhead.',
      },
      {
        name: 'POSITION LIGHTS',
        action: 'STROBE & STEADY',
        tip: 'Liga também o strobe.',
      },
      {
        name: 'TAXI LIGHT',
        action: 'OFF',
        tip: 'Overhead.',
      },
      {
        name: 'TRANSPONDER',
        action: 'TA/RA',
        tip: 'Ativa alertas e instruções de desvio do TCAS.',
        fields: [
          {
            key: 'squawk',
          },
        ],
      },
      {
        name: 'TRAFFIC DISPLAY',
        action: 'ON',
        tip: 'Botão TFC do painel EFIS.',
      },
      {
        name: 'AUTOTHROTTLE',
        action: 'ARM',
        tip: 'Painel MCP: chave A/T.',
      },
      {
        name: 'CLOCK',
        action: 'START',
        tip: 'Marca o início do voo no registro de tempos.',
        event: 'takeoff',
      },
      {
        name: 'THRUST LEVERS',
        action: 'ABOUT 40% N1',
        tip: 'Espere os dois motores estabilizarem juntos.',
      },
      {
        name: 'TO/GA',
        action: 'PRESS',
        tip: 'A potência sobe até o N1 calculado. Confira antes de 60 nós.',
      },
    ],
    headings: {
      '0': '~No ponto de espera',
      '10': '#Autorizado a entrar na pista',
      '19': '#Autorizado a decolar',
    },
  },
  {
    id: 'after_takeoff',
    title: 'Após a decolagem',
    englishName: 'AFTER TAKEOFF',
    items: [
      {
        name: 'POSITIVE RATE',
        action: 'GEAR UP',
        tip: 'Altímetro e razão de subida confirmam que o avião está subindo.',
      },
      {
        name: 'LATERAL AND VERTICAL MODES',
        action: 'VERIFY',
        tip: 'Leia no topo do PFD o modo que realmente está ativo.',
      },
      {
        name: 'AUTOPILOT',
        action: 'CMD AS REQUIRED',
        tip: 'Ligue com o avião compensado e seguindo o diretor de voo.',
      },
      {
        name: 'FLAPS',
        action: 'RETRACT ON SCHEDULE',
        tip: 'Um estágio por vez, ao passar cada marca da fita de velocidade.',
      },
      {
        name: 'LANDING GEAR LEVER',
        action: 'OFF',
        tip: 'Depois que todas as luzes do trem apagarem.',
      },
      {
        name: 'ENGINE START SWITCHES',
        action: 'OFF',
        tip: 'Mantenha CONT com chuva forte, gelo ou turbulência severa.',
      },
      {
        name: 'AUTOBRAKE',
        action: 'OFF',
        tip: 'Painel principal.',
      },
      {
        name: 'BLEEDS AND PACKS',
        action: 'CHECK ON AND AUTO',
        tip: 'Sem isso, a cabine não pressuriza.',
      },
      {
        name: 'RUNWAY TURNOFF LIGHTS',
        action: 'OFF',
        tip: 'Overhead.',
      },
      {
        name: 'CABIN LIGHTS',
        action: 'AS REQUIRED',
        tip: '',
      },
    ],
    headings: {
      '4': '~Com flaps recolhidos',
    },
  },
  {
    id: 'climb',
    title: 'Subida',
    englishName: 'CLIMB',
    items: [
      {
        name: 'SPEED BELOW 10,000 FT',
        action: '250 KT MAX',
        tip: 'Regra geral. O controle pode liberar ou restringir.',
      },
      {
        name: 'ALTIMETERS',
        action: 'STD',
        tip: 'Pressione o centro do botão BARO, nos dois lados.',
        fields: [
          {
            key: 'transitionAltitude',
          },
        ],
      },
      {
        name: 'LANDING LIGHTS',
        action: 'OFF',
        tip: 'Overhead.',
      },
      {
        name: 'CABIN PRESSURIZATION',
        action: 'CHECK',
        tip: 'A altitude da cabine sobe devagar e o diferencial aumenta.',
      },
      {
        name: 'SEAT BELT SIGN',
        action: 'AUTO OR OFF',
        tip: 'Mantenha ligado com turbulência.',
      },
      {
        name: 'CENTER FUEL PUMPS',
        action: 'AS REQUIRED',
        tip: 'Desligue quando o tanque central esvaziar.',
      },
      {
        name: 'ENGINE AND WING ANTI-ICE',
        action: 'AS REQUIRED',
        tip: 'Reavalie antes de entrar em nuvens.',
      },
    ],
    headings: {
      '1': '#Na altitude de transição',
      '2': '#Ao passar 10.000 pés',
    },
  },
  {
    id: 'cruise',
    title: 'Cruzeiro e preparação da descida',
    englishName: 'CRUISE AND DESCENT PREPARATION',
    items: [
      {
        name: 'ENGINES AND SYSTEMS',
        action: 'MONITOR',
        tip: 'Dê uma olhada geral no overhead a cada meia hora.',
        fields: [
          {
            key: 'cruiseAltitude',
          },
        ],
      },
      {
        name: 'FUEL',
        action: 'COMPARE WITH PLAN',
        tip: 'Tecla PROG: página PROGRESS. Compare com o plano de voo.',
        fields: [
          {
            key: 'fuel',
          },
        ],
      },
      {
        name: 'CENTER FUEL PUMPS',
        action: 'OFF WHEN EMPTY',
        tip: 'As luzes LOW PRESSURE do tanque central avisam a hora.',
      },
      {
        name: 'EXTERIOR LIGHTS',
        action: 'AS REQUIRED',
        tip: '',
      },
      {
        name: 'DESTINATION WEATHER',
        action: 'CHECK',
        tip: 'Abra METAR (tecla M) e leve QNH e vento para o checklist.',
        fields: [
          {
            key: 'arrivalRunway',
          },
          {
            key: 'wind',
          },
          {
            key: 'destinationQnh',
          },
        ],
      },
      {
        name: 'ARRIVALS',
        action: 'SELECT STAR AND APPROACH, EXEC',
        tip: 'Tecla DEP ARR, depois ARR> na linha do destino. Em seguida confira RTE LEGS.',
        fields: [
          {
            key: 'arrivalRunway',
            label: 'RUNWAY',
          },
        ],
      },
      {
        name: 'DES FORECASTS',
        action: 'ENTER, EXEC',
        tip: 'Tecla DES, depois FORECAST. Preencha TRANS LVL, TAI ON/OFF (antigelo), ISA DEV/QNH e ventos.',
        fields: [
          {
            key: 'transitionLevel',
            label: 'TRANS LVL',
          },
          {
            key: 'destinationQnh',
          },
        ],
      },
      {
        name: 'APPROACH REF',
        action: 'SELECT FLAPS AND VREF',
        tip: 'Tecla INIT REF, durante o voo.',
        fields: [
          {
            key: 'landingFlaps',
            label: 'FLAPS',
          },
          {
            key: 'vref',
          },
        ],
      },
      {
        name: 'ILS FREQUENCY',
        action: 'SET',
        tip: 'NAV 1 e NAV 2, no pedestal.',
        fields: [
          {
            key: 'ilsFrequency',
          },
        ],
      },
      {
        name: 'FINAL COURSE',
        action: 'SET',
        tip: 'Janelas COURSE dos dois lados do MCP.',
        fields: [
          {
            key: 'ilsCourse',
          },
        ],
      },
      {
        name: 'MINIMUMS',
        action: 'SET',
        tip: 'Botão MINS: BARO para DA ou MDA, RADIO para DH.',
        fields: [
          {
            key: 'minimums',
          },
        ],
      },
      {
        name: 'AUTOBRAKE',
        action: 'SELECT',
        tip: 'Pista curta ou molhada pede ajuste mais forte.',
        fields: [
          {
            key: 'autobrake',
          },
        ],
      },
      {
        name: 'RADIOS',
        action: 'SET',
        tip: 'Deixe prontas as frequências da chegada.',
        fields: [
          {
            key: 'comFrequencies',
          },
        ],
      },
      {
        name: 'APPROACH BRIEFING',
        action: 'COMPLETE',
        tip: 'Chegada, mínimos, pista, saída da pista e arremetida.',
        fields: [
          {
            key: 'goAroundAltitude',
          },
        ],
      },
      {
        name: 'MCP ALTITUDE',
        action: 'SET CLEARED ALTITUDE',
        tip: 'Sem uma altitude mais baixa aqui, o VNAV não inicia a descida.',
        fields: [
          {
            key: 'descentAltitude',
          },
        ],
      },
    ],
    headings: {
      '4': '#Cerca de 40 milhas antes da descida',
    },
  },
  {
    id: 'descent',
    title: 'Descida',
    englishName: 'DESCENT',
    items: [
      {
        name: 'ENGINE AND WING ANTI-ICE',
        action: 'AS REQUIRED',
        tip: 'Ligue antes de entrar na condição de gelo.',
      },
      {
        name: 'LANDING ALTITUDE',
        action: 'VERIFY',
        tip: 'Pressurização: elevação do destino.',
        fields: [
          {
            key: 'destinationElevation',
          },
        ],
      },
      {
        name: 'RECALL',
        action: 'CHECK',
        tip: 'Nada deve continuar aceso no painel de avisos.',
      },
      {
        name: 'ALTIMETERS',
        action: 'SET QNH',
        tip: 'Nos dois lados e no instrumento reserva.',
        fields: [
          {
            key: 'transitionLevel',
          },
          {
            key: 'destinationQnh',
          },
        ],
      },
      {
        name: 'SPEED',
        action: '250 KT MAX',
        tip: 'Comece a reduzir antes: o 737 demora a perder velocidade descendo.',
      },
      {
        name: 'LANDING LIGHTS',
        action: 'ON',
        tip: 'Overhead.',
      },
      {
        name: 'SEAT BELT SIGN',
        action: 'ON',
        tip: 'Overhead.',
      },
    ],
    headings: {
      '3': '#No nível de transição',
      '4': '#Antes de cruzar 10.000 pés',
    },
  },
  {
    id: 'approach',
    title: 'Aproximação',
    englishName: 'APPROACH',
    items: [
      {
        name: 'ALTIMETERS',
        action: 'CROSSCHECK',
        tip: 'Mesmo QNH e mesma altitude nos dois lados.',
        fields: [
          {
            key: 'destinationQnh',
          },
        ],
      },
      {
        name: 'ILS IDENT AND COURSE',
        action: 'VERIFY',
        tip: 'O identificador do ILS aparece no PFD.',
        fields: [
          {
            key: 'ilsFrequency',
          },
          {
            key: 'ilsCourse',
          },
        ],
      },
      {
        name: 'FLAPS 1 TO 5',
        action: 'EXTEND ON SCHEDULE',
        tip: 'Reduza até a marca de cada posição antes de baixar a próxima.',
      },
      {
        name: 'APP MODE',
        action: 'ARM',
        tip: 'Só depois de autorizado e em rota de interceptação do localizador.',
      },
      {
        name: 'SECOND AUTOPILOT',
        action: 'CMD FOR AUTOLAND ONLY',
        tip: 'Com NAV 1 e NAV 2 no mesmo ILS.',
      },
      {
        name: 'LANDING GEAR',
        action: 'DOWN, THREE GREEN',
        tip: 'Perto da captura do glideslope.',
      },
      {
        name: 'FLAPS',
        action: '15',
        tip: 'Junto com o trem.',
      },
      {
        name: 'SPEED BRAKE',
        action: 'ARM',
        tip: 'Luz verde SPEED BRAKE ARMED.',
      },
      {
        name: 'ENGINE START SWITCHES',
        action: 'CONT',
        tip: 'As duas chaves.',
      },
      {
        name: 'LANDING FLAPS',
        action: 'SET',
        tip: 'Flaps 30 ou 40, conforme o planejado.',
        fields: [
          {
            key: 'landingFlaps',
          },
        ],
      },
      {
        name: 'FINAL APPROACH SPEED',
        action: 'SET',
        tip: 'VREF mais correção de vento. Com vento fraco, VREF + 5.',
        fields: [
          {
            key: 'vref',
          },
          {
            key: 'wind',
          },
        ],
      },
      {
        name: 'MISSED APPROACH ALTITUDE',
        action: 'SET',
        tip: 'Ajuste no MCP depois de capturar o glideslope.',
        fields: [
          {
            key: 'goAroundAltitude',
          },
        ],
      },
      {
        name: 'STABILIZED APPROACH',
        action: 'CONFIRM BY 1,000 FT',
        tip: 'Trem, flaps, velocidade, razão e potência no lugar. Se não estiver, arremeta (tecla G).',
      },
    ],
    headings: {
      '5': '~Configuração de pouso',
    },
  },
  {
    id: 'landing',
    title: 'Pouso',
    englishName: 'LANDING',
    items: [
      {
        name: 'LANDING CLEARANCE',
        action: 'CONFIRM',
        tip: 'Pista certa e livre.',
        fields: [
          {
            key: 'arrivalRunway',
          },
        ],
      },
      {
        name: 'GEAR, FLAPS AND SPEED BRAKE',
        action: 'FINAL CHECK',
        tip: 'Três verdes, flaps de pouso e speed brake armado.',
      },
      {
        name: 'RUNWAY TURNOFF LIGHTS',
        action: 'ON',
        tip: 'Overhead.',
      },
      {
        name: 'AUTOPILOT AND AUTOTHROTTLE',
        action: 'AS REQUIRED',
        tip: 'Pouso manual: desligue os dois. Autoland: mantenha.',
        fields: [
          {
            key: 'minimums',
          },
          {
            key: 'wind',
          },
        ],
      },
      {
        name: 'SPEED BRAKES',
        action: 'VERIFY UP',
        tip: 'Se a alavanca não subir sozinha, puxe-a.',
        event: 'landing',
      },
      {
        name: 'THRUST REVERSERS',
        action: 'DEPLOY',
        tip: 'Com as rodas principais no chão.',
      },
      {
        name: 'REVERSE THRUST',
        action: 'REDUCE FROM 60 KT',
        tip: 'Chegue à marcha lenta reversa na velocidade de táxi.',
      },
      {
        name: 'AUTOBRAKE',
        action: 'DISARM BY 30 KT',
        tip: 'Assuma a frenagem nos pedais.',
      },
      {
        name: 'AUTOPILOT',
        action: 'DISENGAGED',
        tip: 'Depois de um autoland, desligue antes de sair do eixo da pista.',
      },
    ],
    headings: {
      '4': '#Após o toque',
    },
  },
  {
    id: 'after_landing',
    title: 'Após o pouso',
    englishName: 'AFTER LANDING',
    items: [
      {
        name: 'SPEED BRAKE LEVER',
        action: 'DOWN',
        tip: 'Totalmente à frente.',
      },
      {
        name: 'FLAPS',
        action: 'UP',
        tip: 'Acompanhe o indicador até o fim.',
      },
      {
        name: 'LANDING LIGHTS',
        action: 'OFF',
        tip: 'Overhead.',
      },
      {
        name: 'TAXI LIGHT',
        action: 'ON',
        tip: 'Overhead.',
      },
      {
        name: 'POSITION LIGHTS',
        action: 'STEADY',
        tip: 'Desliga o strobe.',
      },
      {
        name: 'TRANSPONDER',
        action: 'ALT OFF',
        tip: 'Alguns aeroportos pedem outro modo no solo: siga a carta.',
      },
      {
        name: 'TRAFFIC DISPLAY',
        action: 'OFF',
        tip: 'Botão TFC do painel EFIS.',
      },
      {
        name: 'APU',
        action: 'START',
        tip: 'Ligue alguns minutos antes de chegar à posição.',
      },
      {
        name: 'PROBE HEAT',
        action: 'OFF',
        tip: 'As duas chaves.',
      },
      {
        name: 'ENGINE START SWITCHES',
        action: 'OFF',
        tip: 'As duas chaves.',
      },
      {
        name: 'ENGINE ANTI-ICE',
        action: 'AS REQUIRED',
        tip: 'No solo vale a mesma regra: 10 °C ou menos e umidade.',
      },
      {
        name: 'AUTOBRAKE',
        action: 'OFF',
        tip: 'Painel principal.',
      },
      {
        name: 'FLIGHT DIRECTORS',
        action: 'OFF',
        tip: 'As duas chaves.',
      },
      {
        name: 'CABIN LIGHTS',
        action: 'AS REQUIRED',
        tip: '',
      },
      {
        name: 'BRAKE TEMPERATURE',
        action: 'CHECK',
        tip: 'Freios quentes pedem mais tempo de solo.',
      },
      {
        name: 'APU GENERATORS',
        action: 'ON',
        tip: 'A APU assume a energia antes do corte dos motores.',
      },
      {
        name: 'AC METER',
        action: 'APU GEN',
        tip: 'Confira tensão e frequência.',
      },
      {
        name: 'APU BLEED',
        action: 'ON',
        tip: 'Mantém o ar-condicionado após o corte.',
      },
      {
        name: 'LOWER DISPLAY',
        action: 'ENG',
        tip: 'Para acompanhar o corte dos motores.',
      },
      {
        name: 'RUNWAY TURNOFF LIGHTS',
        action: 'OFF',
        tip: 'Overhead.',
      },
      {
        name: 'TAXI LIGHT',
        action: 'OFF',
        tip: 'Ao virar para a posição, para não ofuscar a equipe de solo.',
      },
    ],
    headings: {
      '0': '~Fora da pista',
      '15': '#Chegando à posição',
    },
  },
  {
    id: 'parking',
    title: 'Estacionamento',
    englishName: 'PARKING',
    items: [
      {
        name: 'PARKING BRAKE',
        action: 'SET',
        tip: 'Luz vermelha acesa.',
        event: 'onBlocks',
      },
      {
        name: 'ELECTRICAL POWER',
        action: 'CONFIRM ON APU',
        tip: 'Se cortar os motores sem isso, o avião perde energia.',
      },
      {
        name: 'ENGINE START LEVERS',
        action: 'CUTOFF',
        tip: 'Dê cerca de 3 minutos em marcha lenta para esfriar, contando o táxi.',
      },
      {
        name: 'ANTI-COLLISION LIGHT',
        action: 'OFF',
        tip: 'Quando os dois motores pararem de girar.',
      },
      {
        name: 'SEAT BELT SIGN',
        action: 'OFF',
        tip: 'Libera os passageiros.',
      },
      {
        name: 'WHEEL CHOCKS',
        action: 'SET',
        tip: 'Obrigatório antes de pedir qualquer serviço de solo.',
        note: 'Tecla MENU, FS ACTIONS>, GROUND SERVICES>.',
      },
      {
        name: 'GROUND EQUIPMENT',
        action: 'CONNECT',
        tip: 'Ponte ou escada, bagagem e combustível.',
        note: 'Tecla MENU, FS ACTIONS>, GROUND SERVICES>.',
      },
      {
        name: 'HYDRAULIC PUMPS',
        action: 'ELECTRIC OFF',
        tip: 'ELEC 1 e ELEC 2.',
      },
      {
        name: 'YAW DAMPER',
        action: 'OFF',
        tip: 'Overhead.',
      },
      {
        name: 'FUEL PUMPS',
        action: 'OFF, EXCEPT 1 FWD',
        tip: 'A bomba dianteira do tanque 1 continua alimentando a APU.',
      },
      {
        name: 'ISOLATION VALVE',
        action: 'OPEN',
        tip: 'A APU volta a atender os dois lados.',
      },
      {
        name: 'GROUND POWER SWITCH',
        action: 'ON',
        tip: 'Primeiro confira a luz azul GRD POWER AVAILABLE.',
      },
      {
        name: 'AC METER',
        action: 'GRD PWR',
        tip: 'Cerca de 115 V e 400 Hz.',
      },
      {
        name: 'APU BLEED',
        action: 'OFF',
        tip: 'Antes de desligar a APU.',
      },
      {
        name: 'APU',
        action: 'OFF',
        tip: 'Só com a fonte externa alimentando o avião.',
      },
      {
        name: 'FUEL PUMP 1 FWD',
        action: 'OFF',
        tip: 'Depois que a APU parar.',
      },
      {
        name: 'ENGINE START SWITCHES',
        action: 'CHECK OFF',
        tip: 'As duas chaves.',
      },
      {
        name: 'TRANSPONDER',
        action: 'STBY, CODE 2000',
        tip: 'Pronto para o próximo voo.',
      },
      {
        name: 'MASTER CAUTION',
        action: 'CHECK AND RESET',
        tip: 'Entenda cada aviso antes de cancelar.',
      },
    ],
    headings: {
      '11': '~Trocar a APU pela fonte externa',
      '16': '~Conferência final',
    },
    canRestart: true,
  },
  {
    id: 'shutdown',
    title: 'Desligamento',
    englishName: 'SECURE',
    items: [
      {
        name: 'IRS MODE SELECTORS',
        action: 'OFF',
        tip: 'Overhead traseiro. Espere alguns segundos antes de cortar a energia.',
      },
      {
        name: 'EMERGENCY EXIT LIGHTS',
        action: 'OFF',
        tip: 'Abra a guarda. Se ficar armado, o sistema acende ao perder energia.',
      },
      {
        name: 'WINDOW HEAT',
        action: 'OFF',
        tip: 'As quatro chaves.',
      },
      {
        name: 'PACKS',
        action: 'OFF',
        tip: 'As duas chaves.',
      },
      {
        name: 'RECIRCULATION FANS',
        action: 'OFF',
        tip: 'As duas chaves.',
      },
      {
        name: 'TRIM AIR',
        action: 'OFF',
        tip: 'Overhead.',
      },
      {
        name: 'ENGINE BLEEDS',
        action: 'OFF',
        tip: 'BLEED 1 e BLEED 2.',
      },
      {
        name: 'EXTERIOR LIGHTS',
        action: 'OFF',
        tip: 'Overhead, fileira inferior.',
      },
      {
        name: 'CAB/UTIL AND IFE/PASS SEAT',
        action: 'OFF',
        tip: 'Overhead.',
      },
      {
        name: 'PANEL AND FLOOD LIGHTS',
        action: 'OFF',
        tip: 'Deixe só o que precisar para sair.',
      },
      {
        name: 'GROUND POWER SWITCH',
        action: 'OFF',
        tip: 'A partir daqui, só a bateria: siga sem demora.',
      },
      {
        name: 'STANDBY POWER SWITCH',
        action: 'OFF',
        tip: 'Abra a guarda.',
      },
      {
        name: 'BATTERY SWITCH',
        action: 'OFF',
        tip: 'Último item: o avião fica sem energia.',
      },
    ],
    headings: {},
  },
  {
    id: 'goaround',
    title: 'Arremetida',
    englishName: 'GO-AROUND',
    items: [
      {
        name: 'TO/GA',
        action: 'PRESS',
        tip: 'Decida, anuncie e pressione. Não volte atrás.',
      },
      {
        name: 'GO-AROUND ATTITUDE',
        action: 'ABOUT 15° NOSE UP',
        tip: 'Depois siga o diretor de voo.',
      },
      {
        name: 'FLAPS',
        action: '15',
        tip: 'Peça assim que iniciar a arremetida.',
      },
      {
        name: 'GO-AROUND THRUST',
        action: 'VERIFY',
        tip: 'Se a potência não subir, leve as manetes à frente.',
      },
      {
        name: 'POSITIVE RATE',
        action: 'GEAR UP',
        tip: 'Só com subida confirmada no altímetro.',
      },
      {
        name: 'ABOVE 400 FT',
        action: 'LNAV OR HDG SEL',
        tip: 'Siga a carta ou a instrução do controle.',
      },
      {
        name: 'FLAPS',
        action: 'RETRACT ON SCHEDULE',
        tip: 'Um estágio por vez, acelerando pelas marcas da fita.',
      },
      {
        name: 'CLIMB MODE',
        action: 'VNAV OR LVL CHG',
        tip: 'Depois de recolher os flaps. Confira a altitude no MCP.',
        fields: [
          {
            key: 'goAroundAltitude',
          },
        ],
      },
      {
        name: 'LANDING GEAR LEVER',
        action: 'OFF',
        tip: 'Com todas as luzes do trem apagadas.',
      },
      {
        name: 'ENGINE START SWITCHES',
        action: 'AS REQUIRED',
        tip: 'CONT com chuva forte, gelo ou turbulência severa.',
      },
      {
        name: 'MISSED APPROACH',
        action: 'FOLLOW CHART AND ATC',
        tip: 'Avise o controle e combine a próxima tentativa.',
      },
    ],
    headings: {},
  },
];

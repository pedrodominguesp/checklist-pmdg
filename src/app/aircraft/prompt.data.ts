// Generated from 737-800.html by tools/generate-aircraft-data.mjs. Do not edit.
import { ExtraQuestion } from './models';

export const PROMPT_TEXTS = {
  intro:
    'Você é um instrutor experiente do Boeing 737-800 da PMDG no Microsoft Flight Simulator. Estou voando o 737-800 no simulador e preciso de ajuda com um item do checklist.',
  answerHeader: 'Responda em português, de forma curta e prática:',
  meaning: '- O que este item significa e por que ele é feito nesta fase.',
  location: '- Onde fica no cockpit ou em qual página da FMC, com o passo a passo no PMDG.',
  whenRequired: '- Em quais situações é necessário e em quais não é.',
  expectedValue: '- Qual valor, posição ou indicação devo ver para considerar o item feito.',
  mistakes: '- Erros comuns e o que fazer se não funcionar.',
  closing:
    'Se faltar algum dado do voo para responder, me pergunte antes. Não invente números: diga de onde vem cada valor e avise quando não tiver certeza ou quando o simulador for diferente do avião real.',
};

export const EXTRA_QUESTIONS: readonly ExtraQuestion[] = [
  {
    pattern: /V2|TAKEOFF (DATA|REF)/,
    question:
      'Explique V1, VR e V2, de quais dados dependem e como obtê-las na FMC ou no tablet do PMDG.',
  },
  {
    pattern: /APPROACH REF|LANDING FLAPS|FINAL APPROACH SPEED/,
    question: 'Explique VREF, a correção de vento e como escolher entre flaps 30 e 40.',
  },
  { pattern: /ALTIMETERS/, question: 'Explique QNH, STD e altitude/nível de transição.' },
  {
    pattern: /ANTI-ICE/,
    question: 'Explique em quais condições ligar o antigelo de motor e o de asa.',
  },
  {
    pattern: /LNAV|VNAV|LATERAL AND/,
    question: 'Compare LNAV, HDG SEL, VNAV, LVL CHG e V/S e diga quando usar cada um nesta fase.',
  },
  {
    pattern: /IRS/,
    question: 'Explique o alinhamento, quanto tempo leva e como informar a posição.',
  },
  {
    pattern: /AUTOLAND/,
    question: 'Explique passo a passo um autoland com os dois pilotos automáticos.',
  },
  {
    pattern: /^(IDENT|RTE|PERF INIT|DEPARTURES|N1 LIMIT|ARRIVALS|DES FORECASTS|APPROACH REF)/,
    question: 'Mostre as páginas da FMC, tecla por tecla.',
  },
  {
    pattern: /MINIMUMS/,
    question: 'Explique a diferença entre DA, DH e MDA e onde achar o valor na carta.',
  },
  {
    pattern: /STABILIZED/,
    question: 'Liste os critérios de uma aproximação estabilizada e quando arremeter.',
  },
];

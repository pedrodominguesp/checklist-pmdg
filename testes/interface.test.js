// Testes de tela do 737-800.html. Sem dependências e sem internet: usa o Chrome (ou Edge) instalado.
// Rodar: node --test testes/interface.test.js     Navegador em outro lugar: defina CHROME_PATH.
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const { pathToFileURL } = require('node:url');

const PAGE = pathToFileURL(path.join(__dirname, '..', '737-800.html')).href;
const PLAN = JSON.parse(fs.readFileSync(path.join(__dirname, 'dados', 'simbrief-ficticio.json'), 'utf8'));
const CHROME = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(p => p && fs.existsSync(p));
const sleep = ms => new Promise(r => setTimeout(r, ms));
let chrome, ws, profile, seq = 0;
const waiting = new Map(), errors = new Map();

function send(method, params = {}, sessionId) {
  return new Promise((ok, fail) => { waiting.set(++seq, { ok, fail }); ws.send(JSON.stringify({ id: seq, method, params, sessionId })); });
}
before(async () => {
  assert.ok(CHROME, 'Chrome não encontrado. Defina CHROME_PATH.');
  profile = fs.mkdtempSync(path.join(os.tmpdir(), 'checklist-'));
  chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + profile, '--no-first-run', 'about:blank']);
  const url = await new Promise((ok, fail) => {
    let log = '';
    chrome.stderr.on('data', d => { log += d; const m = log.match(/ws:\/\/\S+/); if (m) ok(m[0]); });
    chrome.on('exit', () => fail(Error('O navegador fechou: ' + log)));
  });
  ws = new WebSocket(url);
  await new Promise(r => { ws.onopen = r; });
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    if (m.id) { const w = waiting.get(m.id); waiting.delete(m.id); m.error ? w.fail(Error(m.error.message)) : w.ok(m.result); }
    else if (m.method === 'Runtime.exceptionThrown') errors.get(m.sessionId)?.push(m.params.exceptionDetails.exception?.description);
  };
});
after(async () => {
  await send('Browser.close').catch(() => {});
  ws?.close();
  await sleep(500);
  try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { /* o sistema limpa depois */ }
});

// Abre a página em um contexto isolado (localStorage próprio), com SimBrief e meteorologia simulados
async function open(width = 1280, height = 900) {
  const { browserContextId } = await send('Target.createBrowserContext');
  const { targetId } = await send('Target.createTarget', { url: 'about:blank', browserContextId });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  errors.set(sessionId, []);
  const mock = `
    const p2=n=>String(n).padStart(2,'0'),d=new Date(Date.now()-6e5),t=p2(d.getUTCDate())+p2(d.getUTCHours())+p2(d.getUTCMinutes())+'Z';
    const METAR={SBSP:'SBSP '+t+' 14010KT 8000 BKN007 FEW040TCU 24/21 Q1019',SBRJ:'SBRJ '+t+' 17012G22KT 9999 SCT009 BKN050 27/22 Q1015',KJFK:'KJFK '+t+' 02020G34KT 1 1/2SM -RA BKN015 OVC043 08/M07 A2939 RMK AO2'};
    window.PLAN=${JSON.stringify(PLAN)};
    window.fetch=async u=>{
      if(/simbrief/.test(u))return /inexistente/.test(u)?{ok:false,json:async()=>({fetch:{status:'Error: Unknown UserID'}})}:{ok:true,json:async()=>window.PLAN};
      const i=u.slice(-4),taf=i+' 010000Z 0100/0206 14008KT 9999 BKN013 TEMPO 0118/0122 32013KT 6000 TSRA FEW040CB PROB30 TEMPO 0123/0124 3000 BR';
      return {ok:true,text:async()=>!METAR[i]?'':/taf\\.txt/.test(u)?taf+'=':METAR[i]+(/met\\.no/.test(u)?'=':'')};
    };
    window.q=i=>document.getElementById(i);
    window.key=k=>document.body.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true,cancelable:true}));
    window.field=k=>document.querySelector('[data-f='+k+'],[data-s='+k+']');
    window.set=(k,v)=>{const e=field(k);e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))};
    window.until=async f=>{for(let i=0;i<100;i++){if(f())return;await new Promise(r=>setTimeout(r,50))}throw Error('tempo esgotado: '+f)};
    window.importPlan=async a=>{q('alias').value=a;q('alias').oninput({target:q('alias')});q('sbGo').click();await until(()=>!q('sbGo').disabled)};`;
  await send('Runtime.enable', {}, sessionId);
  await send('Page.enable', {}, sessionId);
  await send('Page.addScriptToEvaluateOnNewDocument', { source: mock }, sessionId);
  const size = (w, h = height) => send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 800 }, sessionId);
  await size(width);
  const run = async code => {
    const r = await send('Runtime.evaluate', { expression: `(async()=>{${code}})()`, returnByValue: true, awaitPromise: true }, sessionId);
    if (r.exceptionDetails) throw Error(r.exceptionDetails.exception?.description);
    return r.result.value;
  };
  const load = async () => {
    await send('Page.navigate', { url: PAGE }, sessionId);
    for (let i = 0; i < 100; i++) { await sleep(50); if (await run(`return document.readyState!=='loading'&&!!document.querySelector('.row')`).catch(() => false)) return; }
    throw Error('A página não carregou');
  };
  await load();
  return { run, size, load, done: () => { assert.deepEqual(errors.get(sessionId), [], 'erros de JavaScript na página'); return send('Target.closeTarget', { targetId }); } };
}

test('voo completo, tempos, novo voo, desfazer e recarregar', async () => {
  const p = await open();
  const r = await p.run(`let n=0;while(!/^Voo completo/.test(q('go').textContent)&&n++<400)q('go').click();return [q('total').textContent,q('log').innerText]`);
  assert.match(r[0], /^245 de 245/);
  for (const t of ['Calços fora', 'Decolagem', 'Pouso', 'Tempo total']) assert.ok(r[1].includes(t), t);
  assert.match(await p.run(`q('reset').click();return q('total').textContent`), /^0 de 245/);
  assert.match(await p.run(`q('undo').click();return q('total').textContent`), /^245 de 245/);
  await p.load();
  assert.match(await p.run(`return q('total').textContent`), /^245 de 245/);
  await p.done();
});

test('arremetida desmarca aproximação e pouso, e pode ser desfeita', async () => {
  const p = await open();
  await p.run(`for(const f of [10,11]){document.querySelector('#nav [data-p="'+f+'"]').click();while(!/^(Ir para|Voltar aos)/.test(q('go').textContent))q('go').click()}document.querySelector('#nav [data-p="11"]').click();key('g')`);
  assert.equal(await p.run(`return q('title').textContent`), 'Arremetida');
  await p.run(`while(!/^Refazer/.test(q('go').textContent))q('go').click();q('go').click()`);
  assert.deepEqual(await p.run(`return [q('title').textContent,document.querySelector('#nav [data-p="10"] span').textContent,document.querySelector('#nav [data-p="11"] span').textContent]`), ['Aproximação', '0/13', '0/9']);
  assert.equal(await p.run(`q('undo').click();return document.querySelector('#nav [data-p="11"] span').textContent`), '9/9');
  await p.done();
});

test('avisos de velocidade, squawk, peso, vento e formatos', async () => {
  const p = await open();
  const msg = `return q('dMsg').innerText`;
  const bad = await p.run(`key('d');for(const [k,v] of Object.entries({v1:'150',vr:'141',v2:'147',sqk:'4589',tow:'82.000',arw:'20L',wdir:'290',wspd:'30',crzw:'400/5',oat:'x',ils:'120.00'}))set(k,v);${msg}`);
  for (const t of ['Velocidades fora de ordem', 'Squawk inválido', '82.000 kg passa do limite do 737-800 (79.015 kg)', 'Vento cruzado de 30 kt', 'Vento de cruzeiro fora do formato', 'T/C OAT fora do formato', 'ILS fora da faixa']) assert.ok(bad.includes(t), t + '\n' + bad);
  assert.equal(await p.run(`set('unit','lb');return field('tow').value`), '180779');
  assert.equal(await p.run(`set('unit','kg');return field('tow').value`), '82000');
  assert.equal(await p.run(`for(const [k,v] of Object.entries({v1:'138',sqk:'4521',tow:'65000',wspd:'12',crzw:'260°/054',oat:'-48',ils:'109.30'}))set(k,v);${msg}`), '');
  await p.done();
});

test('SimBrief: erro, recusa, confirmação, rota e desfazer', async () => {
  const p = await open();
  assert.match(await p.run(`key('d');await importPlan('inexistente');return q('sbCard').innerText`), /não conhece esse alias/);
  const card = await p.run(`set('dep','SBGR');set('sqk','4521');await importPlan('teste');return q('sbCard').innerText`);
  for (const t of ['SBSP → SBRJ', 'PILOTO FICTICIO', 'Vai trocar: Origem (SBGR por SBSP)', 'Vai apagar do voo anterior: Squawk (4521)']) assert.ok(card.includes(t), t);
  assert.equal(await p.run(`q('sbNo').click();return field('dep').value`), 'SBGR');
  const fd = await p.run(`await importPlan('teste');q('sbYes').click();return Object.fromEntries([...document.querySelectorAll('[data-f]')].map(e=>[e.dataset.f,e.value]))`);
  const want = { rota: 'SBSP/17R NIBRU UZ171 KEVUN SBRJ/20L', crzw: '085°/024', oat: '-48', crz: 'FL360', v1: '138', vr: '141', v2: '147', tofl: '5', vref: '135', lfl: '40', qnh: '1019', aqnh: '1015', tl: 'FL080', crs: '196', ils: '', sqk: '' };
  for (const [k, v] of Object.entries(want)) assert.equal(fd[k], v, k);
  assert.equal(await p.run(`return window.XSS===undefined`), true, 'texto do plano foi interpretado como HTML');
  assert.equal(await p.run(`set('rwy','35L');const r=field('rota').value;set('rwy','17R');return r`), 'SBSP/35L NIBRU UZ171 KEVUN SBRJ/20L');
  const chips = await p.run(`return [...document.querySelectorAll('.chips i')].map(e=>e.textContent)`);
  for (const t of ['ZFW 58.0', 'RESERVES 2.3', 'TRIP/CRZ ALT FL360', 'CRZ WIND 085°/024', 'T/C OAT -48 °C', 'TRANS ALT 7000']) assert.ok(chips.includes(t), t);
  assert.deepEqual(await p.run(`q('data').close();q('undo').click();key('d');return [field('dep').value,field('sqk').value]`), ['SBGR', '4521']);
  assert.match(await p.run(`PLAN.aircraft.icaocode='A320';await importPlan('teste');return q('sbCard').innerText`), /não de um 737-800/);
  await p.done();
});

test('METAR e TAF: leitura, componentes de vento e uso no checklist', async () => {
  const p = await open();
  await p.run(`key('d');await importPlan('teste');q('sbYes').click();q('data').close();key('m');await until(()=>q('wxUse')&&!/Atualizando|Buscando/.test(q('wxBody').innerText))`);
  assert.equal(await p.run(`return q('wxTabs').innerText.replace(/\\s+/g,' ').trim()`), 'Origem SBSP Destino SBRJ Alternativa SBGL');
  const dep = await p.run(`return q('wxBody').innerText`);
  for (const t of ['IFR', '140° 10 kt', '8 km', '700 ft', '1019 hPa', 'trovoada com chuva', 'Chance de 30%', '10 kt\t1 kt da esquerda']) assert.ok(dep.includes(t), t);
  await p.run(`document.querySelector('[data-i=SBRJ]').click();await until(()=>/SBRJ/.test(q('wxBody').innerText)&&!/Atualizando|Buscando/.test(q('wxBody').innerText));q('wxUse').click();q('wx').close();key('d')`);
  assert.deepEqual(await p.run(`return [field('aqnh').value,field('wdir').value,field('wspd').value]`), ['1015', '170', '12']);
  const jfk = await p.run(`q('data').close();key('m');q('icao').value='kjfk';q('wxForm').requestSubmit();await until(()=>/KJFK/.test(q('wxBody').innerText)&&!/Atualizando|Buscando/.test(q('wxBody').innerText));return q('wxBody').innerText`);
  for (const t of ['1 1/2 SM', 'rajada 34', '29.39 inHg', '995 hPa', 'Orvalho -7 °C', 'chuva leve']) assert.ok(jfk.includes(t), t);
  assert.match(await p.run(`q('icao').value='zzzz';q('wxForm').requestSubmit();await until(()=>!/Buscando/.test(q('wxBody').innerText));return q('wxBody').innerText`), /Nenhum METAR para ZZZZ/);
  await p.done();
});

test('busca, ajuda e limites', async () => {
  const p = await open();
  assert.match(await p.run(`q('q').value='combustivel';q('q').dispatchEvent(new Event('input'));return q('status').textContent`), /^\d+ itens/);
  const prompt = await p.run(`q('q').value='';q('q').dispatchEvent(new Event('input'));document.querySelector('.ask').click();const t=q('prompt').value;q('help').close();return t`);
  assert.match(prompt, /Item: PARKING BRAKE: SET/);
  const lim = await p.run(`key('l');return q('lBody').innerText`);
  for (const t of ['79,242', '79,015', '66,360', '62,731', 'Autoland', 'Flaps']) assert.ok(lim.includes(t), t);
  await p.done();
});

test('nenhuma tela passa da largura, do celular ao computador', async () => {
  const p = await open(390, 844);
  await p.run(`key('d');await importPlan('teste');q('sbYes').click();q('data').close()`);
  for (const w of [320, 390, 768, 1024]) {
    await p.size(w, 844);
    assert.ok(await p.run(`let m=-99;const s=q('phase');for(let i=0;i<16;i++){s.value=i;s.onchange({target:s});m=Math.max(m,document.documentElement.scrollWidth-innerWidth)}return m`) <= 0, `página em ${w} px`);
    for (const [k, id] of [['d', 'data'], ['l', 'lim'], ['m', 'wx']]) assert.ok(await p.run(`key('${k}');if('${id}'==='wx')await until(()=>q('wxUse'));const e=q('${id}'),x=e.scrollWidth-e.clientWidth;e.close();return x`) <= 0, `janela ${id} em ${w} px`);
  }
  await p.done();
});

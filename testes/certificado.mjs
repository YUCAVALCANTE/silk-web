// Certificado com código de validação: abre o jogo com um Supabase falso e confere que
// 1) com conta e curso completo, o certificado é emitido pela conta (código + QR) e baixado com o código;
// 2) o progresso é enviado para a conta antes de pedir o certificado (o banco confere o que está salvo);
// 3) se o banco disser que falta lição, a mensagem diz quanto falta e dá para baixar sem código;
// 4) sem conta, o certificado continua local, sem código, com o convite para entrar;
// 5) a janela com o código passa na auditoria de acessibilidade (axe-core).
// O ajudante comum (js/certificado.js e js/vendor/qrcode.js) vem do hub da Code Fauna:
// pasta em CODE_FAUNA_DIR ou, se não houver, a main do repositório público no GitHub.
// Uso: node testes/certificado.mjs http://localhost:8000/
import { chromium } from 'playwright';
import { readFileSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';

const BASE = process.argv[2] || 'http://localhost:8000/';
const require = createRequire(import.meta.url);

async function doHub(caminho) {
  const dir = process.env.CODE_FAUNA_DIR;
  if (dir && existsSync(`${dir}/${caminho}`)) return readFileSync(`${dir}/${caminho}`, 'utf8');
  const r = await fetch(`https://raw.githubusercontent.com/YUCAVALCANTE/code-fauna/main/${caminho}`);
  return r.ok ? r.text() : null;
}
const ajudante = await doHub('js/certificado.js');
const qrcode = await doHub('js/vendor/qrcode.js');
if (!ajudante || !qrcode) {
  console.log('Ajudante de certificados ainda não está na main do hub da Code Fauna: teste pulado.');
  process.exit(0);
}
const axe = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

// Supabase falso: guarda o progresso enviado e emite o certificado com a mesma regra do banco
// (conta as lições em dados.done do progresso salvo e compara com o mínimo do curso).
const FAKE = `window.supabase={createClient(){const db=window.__db;return{
  auth:{getSession:async()=>({data:{session:db.sessao}}),onAuthStateChange(){},signOut:async()=>{},signInWithOAuth(){}},
  from(){return{select(){return{eq(){return{maybeSingle:async()=>({data:db.linha,error:null})}}}},
    upsert:async r=>{db.linha={dados:JSON.parse(JSON.stringify(r.dados))};db.envios++;return{error:null}}}},
  rpc:async(fn,a)=>{if(fn!=='emitir_certificado')return{data:null,error:null};db.pedidos.push({jogo:a.p_jogo,nome:a.p_nome,enviosAntes:db.envios});
    if(!db.sessao)return{data:null,error:{message:'precisa_entrar'}};
    const nome=String(a.p_nome).trim();if(nome.length<2)return{data:null,error:{message:'nome_invalido'}};
    if(db.espera)return{data:null,error:{message:'tempo_minimo',details:JSON.stringify({minutos:60,falta_segundos:1800})}};
    const feitos=Object.keys((db.linha&&db.linha.dados&&db.linha.dados.done)||{}).length;
    if(feitos<db.minimo)return{data:null,error:{message:'curso_incompleto',details:JSON.stringify({feitos,minimo:db.minimo})}};
    const codigo='CF-SWB-7K3M-Q9TX';
    return{data:{codigo,nome,jogo:'web',curso_pt:'Silk.web',curso_en:'Silk.web',emitido_em:'2026-12-12T15:00:00Z',url:'https://yucavalcante.com/code-fauna/validar/?c='+codigo},error:null}}}}};`;

let falhas = 0;
const ok = (cond, msg) => { console.log(`${cond ? 'ok  ' : 'FALHOU'} ${msg}`); if (!cond) falhas++; };

const browser = await chromium.launch();

async function abrir({ sessao, minimo = 82 }) {
  const ctx = await browser.newContext({ acceptDownloads: true, locale: 'pt-BR', bypassCSP: true });
  const page = await ctx.newPage();
  page.on('pageerror', e => { console.log('Erro na página:', e.message); falhas++; });
  await ctx.route(/supabase\.co/, r => r.abort());
  await ctx.route(/\/js\/vendor\/supabase\.js$/, r => r.fulfill({ contentType: 'text/javascript', body: FAKE }));
  await ctx.route(/\/code-fauna\/js\/certificado\.js$/, r => r.fulfill({ contentType: 'text/javascript', body: ajudante }));
  await ctx.route(/\/code-fauna\/js\/vendor\/qrcode\.js$/, r => r.fulfill({ contentType: 'text/javascript', body: qrcode }));
  await ctx.route(/js\/jogo\.js$/, async r => {
    const res = await r.fetch(); let js = await res.text();
    js = js.replace(/start\(\{\}\);\s*\}\s*$/, 'start({});window.__t={ids:()=>ALL.map(l=>l.id)};}');
    // A biblioteca falsa do Supabase não tem o hash de integridade da verdadeira.
    js = js.replace(/el\.integrity='[^']*';/, '');
    r.fulfill({ response: res, body: js });
  });
  await ctx.addInitScript(([s, m]) => {
    window.__db = { sessao: s, linha: null, envios: 0, pedidos: [], minimo: m };
    if (s) localStorage.setItem('sb-teste-auth-token', '1');
  }, [sessao ? { user: { id: 'u1', email: 'a@b.c', user_metadata: { name: 'Ana Teste' } } } : null, minimo]);
  // Primeira visita só para descobrir as lições; depois, antes de cada carga, marca todas como feitas.
  await page.goto(BASE);
  await page.waitForFunction(() => window.__t && window.__t.ids().length > 0);
  const ids = await page.evaluate(() => window.__t.ids());
  await ctx.addInitScript(lista => {
    const done = {}; lista.forEach(id => { done[id] = true; });
    let S = {}; try { S = JSON.parse(localStorage.getItem('silk-web-v1') || '{}') || {}; } catch (e) {}
    localStorage.setItem('silk-web-v1', JSON.stringify(Object.assign(S, { done, xp: Math.max(S.xp || 0, 2000), lang: 'pt', nivelFeito: true })));
    localStorage.setItem('silk-web-visitante', '1');
  }, ids);
  await page.reload();
  await page.locator('[data-act=cert][data-v=completo]').waitFor();
  return { ctx, page };
}

// 1, 2 e 5: com conta.
{
  const { ctx, page } = await abrir({ sessao: true });
  await page.waitForFunction(() => window.__db.linha !== undefined && document.querySelector('.foot') && /Ana Teste/.test(document.querySelector('.foot').textContent));
  await page.click('[data-act=cert][data-v=completo]');
  ok(await page.getByText('emitido pela sua conta').isVisible(), 'com conta, a janela explica que o certificado sai da conta');
  ok(/Emitir e baixar/.test(await page.locator('[data-act=cert-baixar]').textContent()), 'botão diz "Emitir e baixar certificado"');
  await page.fill('#certNome', '  Ana   Maria  Teste ');
  const dl = page.waitForEvent('download');
  await page.click('[data-act=cert-baixar]');
  const arquivo = await dl;
  ok(arquivo.suggestedFilename() === 'certificado-silk-web-CF-SWB-7K3M-Q9TX.png', `arquivo baixado com o código no nome (${arquivo.suggestedFilename()})`);
  const db = await page.evaluate(() => window.__db);
  ok(db.pedidos.length === 1 && db.pedidos[0].jogo === 'web', 'pediu o certificado do curso "web"');
  ok(db.pedidos[0].nome === 'Ana Maria Teste', `nome enviado limpo ("${db.pedidos[0].nome}")`);
  ok(db.pedidos[0].enviosAntes >= 1, 'o progresso foi enviado para a conta antes do pedido');
  ok((await page.locator('.cert-cod').textContent()) === 'CF-SWB-7K3M-Q9TX', 'o código aparece na janela');
  ok(await page.locator('.cert-qr svg path').count() > 0, 'o QR code aparece na janela');
  ok((await page.locator('.cert-ok a').getAttribute('href')).endsWith('/code-fauna/validar/?c=CF-SWB-7K3M-Q9TX'), 'link para o validador');
  if (process.env.SALVAR) { await arquivo.saveAs(process.env.SALVAR + '/certificado.png'); await page.locator('.mbox').screenshot({ path: process.env.SALVAR + '/janela.png' }); }
  const carga = await page.evaluate(() => window.CodeFaunaCertificado.cargaHoraria('web'));
  ok(Number.isInteger(carga) && carga > 0, `carga horária do curso vem do ajudante (${carga} horas)`);
  const png = readFileSync(await arquivo.path());
  ok(png.length > 50000, `PNG do certificado gerado (${Math.round(png.length / 1024)} KB)`);
  await page.addScriptTag({ content: axe });
  const r = await page.evaluate(async () => (await window.axe.run(document.querySelector('.modal'), { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] })).violations.map(v => v.id + ': ' + v.nodes.length));
  ok(r.length === 0, `acessibilidade da janela com o código${r.length ? ' — ' + r.join(', ') : ''}`);
  // Reabrir a janela mostra o mesmo código sem pedir de novo.
  await page.click('[data-act=cert-fechar]');
  await page.click('[data-act=cert][data-v=completo]');
  ok(await page.locator('.cert-cod').count() === 1, 'ao reabrir, o código emitido continua na janela');
  await ctx.close();
}

// 3: o banco diz que falta lição.
{
  const { ctx, page } = await abrir({ sessao: true, minimo: 999 });
  await page.waitForFunction(() => /Ana Teste/.test((document.querySelector('.foot') || {}).textContent || ''));
  await page.click('[data-act=cert][data-v=completo]');
  await page.click('[data-act=cert-baixar]');
  await page.locator('.cert-msg', { hasText: 'de 999 lições' }).waitFor();
  ok(true, 'curso incompleto no banco: a mensagem diz quantas lições a conta registra');
  ok(await page.locator('.cert-cod').count() === 0, 'sem código quando o banco recusa');
  const dl = page.waitForEvent('download');
  await page.click('[data-act=cert-local]');
  ok((await dl).suggestedFilename() === 'certificado-silk-web-completo.png', 'dá para baixar o certificado local, sem código');
  await ctx.close();
}

// 3b: falta o tempo mínimo de estudo. O ajudante abre a janela dele; depois dela, a tela repete a explicação.
{
  const { ctx, page } = await abrir({ sessao: true });
  await page.waitForFunction(() => /Ana Teste/.test((document.querySelector('.foot') || {}).textContent || ''));
  await page.evaluate(() => { window.__db.espera = true; });
  await page.click('[data-act=cert][data-v=completo]');
  await page.click('[data-act=cert-baixar]');
  await page.getByRole('button', { name: 'Entendi' }).click();
  await page.locator('.cert-msg', { hasNotText: 'Emitindo' }).waitFor(); // espera a resposta, não o aviso de que está emitindo
  const msg = await page.locator('.cert-msg').textContent();
  ok(/minuto/.test(msg) && !/Não deu para emitir agora/.test(msg), `tempo mínimo: a tela explica quanto falta ("${msg.trim()}")`);
  await ctx.close();
}

// 4: sem conta.
{
  const { ctx, page } = await abrir({ sessao: false });
  await page.waitForFunction(() => document.querySelector('[data-act=convite]'));
  await page.click('[data-act=cert][data-v=completo]');
  ok(await page.getByText('Para o certificado ter código de validação').isVisible(), 'sem conta: convite para entrar e ter o código');
  ok(await page.locator('.modal [data-act=entrar]').count() > 0, 'sem conta: botões de login na janela');
  await page.fill('#certNome', 'Ana Visitante');
  const dl = page.waitForEvent('download');
  await page.click('[data-act=cert-baixar]');
  ok((await dl).suggestedFilename() === 'certificado-silk-web-completo.png', 'sem conta: certificado local, sem código');
  ok((await page.evaluate(() => window.__db.pedidos.length)) === 0, 'sem conta: nenhum pedido ao banco');
  await ctx.close();
}

await browser.close();
console.log(falhas ? `\n${falhas} problema(s).` : '\nCertificado: tudo certo.');
process.exit(falhas ? 1 : 0);

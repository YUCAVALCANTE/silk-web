// O gesto de quem espera (js/espera.js): aparece com a pessoa parada, some sozinho, para na terceira vez,
// não aparece enquanto ela mexe na tela, com uma janela aberta nem para quem pede menos movimento.
// Confere também os níveis e o começo da primeira lição.
// Uso: node testes/espera.mjs http://localhost:8000/   (servidor na raiz do repositório)
import { createRequire } from 'module';
import { readFileSync } from 'fs';

const { chromium } = createRequire(import.meta.url)('playwright');
const BASE = (process.argv[2] || 'http://localhost:8000/').replace(/\/?$/, '/');
let oks = 0, falhas = 0;
const ok = (c, m) => { if (c) oks++; else { falhas++; console.log('  FALHOU:', m); } };
const b = await chromium.launch();
async function abrir(ms, opcoes = {}) {
  const p = await (await b.newContext({ locale: 'pt-BR', ...opcoes })).newPage();
  await p.addInitScript(ms => {
    window.ESPERA_MS = ms; window.OIS = 0;
    addEventListener('DOMContentLoaded', () => new MutationObserver(l => l.forEach(m => m.addedNodes.forEach(n => { if (n.classList?.contains('oi')) window.OIS++; }))).observe(document.body, { childList: true, subtree: true }));
  }, ms);
  await p.goto(BASE); await p.locator('[data-act=comecar]').click(); await p.locator('[data-act=open]').first().click(); await p.locator('.lbody').waitFor();
  return p;
}
await Promise.all([
  (async () => {
    const p = await abrir(700);
    await p.locator('.oi').waitFor({ timeout: 5000 }); ok(await p.locator('.oi').textContent() === 'Oi!', 'o bicho diz oi');
    ok(await p.locator('.oi').getAttribute('aria-hidden') === 'true', 'o leitor de tela não é interrompido');
    ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'o gesto não cria rolagem lateral');
    await p.waitForTimeout(9500); ok(await p.evaluate(() => window.OIS) === 3, `três gestos e para (${await p.evaluate(() => window.OIS)})`);
    ok(await p.locator('.oi, .acena').count() === 0, 'o gesto some sozinho');
  })(),
  (async () => {
    const p = await abrir(1500);
    for (let i = 0; i < 8; i++) { await p.keyboard.press('Shift'); await p.waitForTimeout(550); }
    ok(await p.evaluate(() => window.OIS) === 0, 'quem está mexendo na tela não vê o gesto');
    await p.evaluate(() => { const d = document.createElement('dialog'); document.body.append(d); d.showModal(); });
    await p.waitForTimeout(3500); ok(await p.evaluate(() => window.OIS) === 0, 'com uma janela aberta, nada de gesto');
  })(),
  (async () => { const p = await abrir(400, { reducedMotion: 'reduce' }); await p.waitForTimeout(2500); ok(await p.evaluate(() => window.OIS) === 0, 'com movimento reduzido, nada de gesto'); })(),
  (async () => {
    // os três níveis novos: ninguém perde nível, e o último chega perto do fim da campanha
    const fonte = readFileSync(new URL('../js/jogo.js', import.meta.url), 'utf8'), LV = JSON.parse(/const LV=(\[[^\]]+\])/.exec(fonte)[1]);
    ok(JSON.stringify(LV.slice(0, 9)) === '[0,25,60,110,180,270,380,520,700]' && LV.length === 12 && LV.every((x, i) => !i || x > LV[i - 1]), 'os nove primeiros níveis não mudaram e os três novos sobem em ordem');
    const nomes = [...fonte.matchAll(/(?:pt|en):\[[^\]]*(?:'Mestre da teia'|'Web weaver')[^\]]*\]/g)].map(m => m[0].split("','").length); ok(nomes.length === 2 && nomes.every(n => n === LV.length), 'cada nível tem nome em português e em inglês');
    const p = await abrir(60000), r = await p.evaluate(async () => {
      const pega = u => fetch(u).then(r => r.json()), c = await pega('conteudo/cidade.json'); let xp = 0, licoes = 0;
      for (const m of c.mundos) {
        for (const b of m.bairros) { const j = await pega('conteudo/' + b); licoes += j.licoes.length; xp += j.licoes.length * 10 + (j.desafio ? 10 : 0); }
        xp += (m.projeto ? 10 : 0) + (m.missoes || []).length * 10 + (m.transferencia ? 10 : 0) + 30;
      }
      return { xp, licoes };
    }), parte = LV.at(-1) / r.xp;
    ok(r.licoes === 82 && parte > .85 && parte < .97, `a campanha rende ${r.xp} XP; o último nível fica em ${Math.round(parte * 100)}%`);
  })(),
  (async () => {
    // a primeira pergunta chega em até dois cliques, a história do mundo continua à mão e nenhum cartão se perde
    const p = await abrir(60000);
    ok(await p.locator('.historia summary').count() === 1, 'a história do mundo está no primeiro cartão');
    let cliques = 0; while (!await p.locator('#go').count() && cliques < 6) { await p.locator('[data-act=main]').click(); cliques++; }
    ok(cliques <= 2, `a primeira pergunta chega em ${cliques} cliques`);
    ok(await p.locator('.historia').count() === 0, 'e a história não se repete');
    const c = await b.newContext({ locale: 'pt-BR', viewport: { width: 390, height: 844 } }), q = await c.newPage(); await q.goto(BASE);
    const cx = await q.locator('[data-act=comecar]').boundingBox(); ok(cx.y + cx.height < 780, `no celular, o botão de começar está na primeira tela (${Math.round(cx.y)})`);
    ok(await q.locator('.estatico').count() === 0, 'o texto estático sai quando o jogo abre');
  })(),
]);
await b.close();
console.log(`${oks} conferências ok, ${falhas} falharam`);
process.exit(falhas ? 1 : 0);

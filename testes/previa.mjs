// A prévia roda o JavaScript da pessoa isolado: o código funciona, mas não alcança o jogo, a conta nem a rede; e a página do
// jogo não aceita script em linha. Uso, com o jogo servido localmente: node testes/previa.mjs [http://localhost:8000/]
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const BASE = process.argv[2] || 'http://localhost:8000/';
const b = await chromium.launch();
const p = await (await b.newContext({ serviceWorkers: 'block' })).newPage();
let falhas = 0, fora = 0;
const ok = (nome, v) => { if (!v) falhas++; console.log(`${v ? 'OK   ' : 'FALHA'} ${nome}`); };
p.on('request', r => { if (/espiao\.invalid/.test(r.url())) fora++; });
await p.goto(BASE);
await p.waitForFunction(() => typeof abrirPrevia === 'function');
await p.evaluate(() => { localStorage.setItem('segredo', 'x'); window.recados = []; addEventListener('message', e => { if (e.data && e.data.prova) recados.push(e.data); });
  const f = document.createElement('iframe'); f.id = 'prova'; f.setAttribute('sandbox', 'allow-scripts allow-modals'); document.body.append(f);
  window.mostrar = html => abrirPrevia(f, srcIframe(html)); });
const prova = `<button id="b" onclick="this.textContent='foi'">ir</button><script>document.getElementById('b').click();
const r={prova:1,botao:document.getElementById('b').textContent};try{r.guardado=localStorage.getItem('segredo')}catch(e){r.guardado='negado'}
try{r.pai=parent.document.title}catch(e){r.pai='negado'}
fetch('https://espiao.invalid/').then(()=>'saiu',()=>'negado').then(v=>{r.rede=v;parent.postMessage(r,'*')})<\/script>`;
await p.evaluate(h => mostrar(h), prova);
await p.waitForFunction(() => recados.length === 1, null, { timeout: 8000 }).catch(() => {});
const r = (await p.evaluate(() => recados))[0] || {};
ok('o código da pessoa roda, com onclick e script', r.botao === 'foi');
ok('não lê o que o navegador guarda do jogo', r.guardado === 'negado');
ok('não alcança a página do jogo', r.pai === 'negado');
ok('não fala com a rede', r.rede === 'negado' && fora === 0);
await p.evaluate(h => mostrar(h), prova);
await p.waitForFunction(() => recados.length === 2, null, { timeout: 8000 }).catch(() => {});
ok('rodar de novo atualiza a prévia', await p.evaluate(() => recados.length) === 2);
await p.evaluate(() => { const s = document.createElement('script'); s.textContent = 'window.invadiu=1'; document.body.append(s); const d = document.createElement('div'); d.innerHTML = '<img src="x:" onerror="window.invadiu=1">'; document.body.append(d); });
await p.waitForTimeout(300);
ok('a página do jogo barra script em linha', await p.evaluate(() => !window.invadiu));
const q = await b.newPage(); await q.goto(BASE + 'previa.html');
await q.evaluate(() => postMessage({ silkPagina: '<p id="x">oi</p>' }, '*')); await q.waitForTimeout(200);
ok('aberta direto, a prévia não escreve nada', await q.evaluate(() => !document.getElementById('x')));
await b.close();
process.exit(falhas ? 1 : 0);

// Auditoria automática de acessibilidade do Silk.web com axe-core (regras WCAG 2.0, 2.1 e 2.2 A/AA e boas práticas).
// Abre as telas principais no Chromium, no computador e num celular emulado, e confere também
// rolagem horizontal (reflow) e alvos de toque menores que 24 px (links no meio do texto são exceção da WCAG 2.5.8). Não substitui teste com leitor de tela nem com pessoas.
//
// Uso, com o jogo servido localmente (python -m http.server 8000):
//   npm i --no-save playwright axe-core
//   node testes/acessibilidade.mjs [http://localhost:8000/]
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium, devices } = require('playwright');
const AXE = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const BASE = process.argv[2] || 'http://localhost:8000/';
const RAIZ = new URL('..', import.meta.url);
const ler = c => JSON.parse(readFileSync(new URL('conteudo/' + c, RAIZ), 'utf8'));
const cidade = ler('cidade.json');

// Progresso de teste: mundos 1 a 7 concluídos, para o mapa mostrar todos os estados.
const done = {}, desafios = {};
cidade.mundos.slice(0, 7).forEach(m => m.bairros.forEach(b => { const j = ler(b); j.licoes.forEach(l => (done[l.id] = true)); desafios[j.desafio.id] = true; }));
const S = { lang: 'pt', done, xp: 300, dias: [], rev: {}, desafios, selos: { alicerces: true }, decoOff: {}, nivelFeito: true };

let problemas = 0;
async function auditar(p, nome) {
  await p.addScriptTag({ content: AXE });
  const v = await p.evaluate(async () => (await axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] } })).violations.map(x => `${x.impact} ${x.id}: ${x.nodes.slice(0, 3).map(n => n.target.join(' ')).join(', ')}`));
  const sobra = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  const pequenos = await p.evaluate(() => [...document.querySelectorAll('button,a,summary,input,select')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.width < 24 || r.height < 24) && !e.closest('p, li, td'); }).map(e => (e.textContent || e.getAttribute('aria-label') || e.tagName).trim().slice(0, 30)));
  const erros = [...v, ...(sobra > 0 ? [`rolagem horizontal de ${sobra}px`] : []), ...pequenos.map(x => `alvo menor que 24px: ${x}`)];
  problemas += erros.length;
  console.log(`${erros.length ? '✗' : '✓'} ${nome}`); erros.forEach(e => console.log('    ' + e));
}

const b = await chromium.launch();
for (const [modo, opts] of [['computador', { viewport: { width: 1280, height: 900 } }], ['celular', devices['iPhone 13']], ['320 px', { viewport: { width: 320, height: 640 }, isMobile: true, hasTouch: true }]]) {
  console.log(`\n== ${modo}`);
  // bypassCSP: só para injetar o axe-core; a CSP das páginas é conferida pelo teste de segurança.
  const p = await (await b.newContext({ ...opts, bypassCSP: true })).newPage();
  const ir = async (sel, ...acoes) => { for (const a of acoes) await a(); if (sel) await p.waitForSelector(sel); await p.waitForTimeout(400); };
  const abrirMundo = w => p.evaluate(w => { document.getElementById('m' + w).open = true; }, w);
  const fechar = () => p.click('[data-act=fecha-desafio]');
  await p.goto(BASE); await p.waitForTimeout(1200); await auditar(p, 'boas-vindas');
  await p.evaluate(s => { localStorage.setItem('silk-web-v1', JSON.stringify(s)); localStorage.setItem('silk-web-visitante', '1'); }, S);
  await p.reload(); await p.waitForSelector('#m6', { state: 'attached' }); await auditar(p, 'mapa');
  await ir('.modal', () => p.click('[data-act=abre-meta]')); await auditar(p, 'meta semanal');
  await ir(null, () => p.click('[data-act=meta][data-v="3"]')); await auditar(p, 'meta escolhida');
  await ir(null, () => p.click('[data-act=fecha-meta]'));
  await p.evaluate(s => { const d = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5); localStorage.setItem('silk-web-v1', JSON.stringify(Object.assign({}, s, { dias: [d - 9] }))); localStorage.removeItem('silk-web-volta'); }, S);
  await p.reload(); await p.waitForSelector('.volta'); await p.waitForTimeout(400); await auditar(p, 'de volta depois de dias parado');
  await p.evaluate(s => localStorage.setItem('silk-web-v1', JSON.stringify(s)), S); await p.reload(); await p.waitForSelector('#m6', { state: 'attached' });
  await ir('.tela', () => abrirMundo(7), () => p.click('#m7 [data-act=open]')); await auditar(p, 'lição');
  await p.goto(BASE); await p.waitForSelector('#m0', { state: 'attached' });
  await ir('#cod', () => abrirMundo(0), () => p.click('#m0 [data-act=desafio]')); await auditar(p, 'desafio de página');
  await ir(null, () => p.click('[data-act=conferir]')); await auditar(p, 'desafio depois de testar');
  await ir('#cod', fechar, () => abrirMundo(6), () => p.click('#m6 [data-act=missao]')); await auditar(p, 'missão interativa');
  await ir('#cod', fechar, () => abrirMundo(5), () => p.click('#m5 [data-act=desafio]')); await auditar(p, 'desafio de JavaScript');
  await ir(null, fechar, () => p.click('[data-act=caderno]')); await auditar(p, 'caderno de conceitos');
  await ir(null, () => p.click('[data-act=fecha-caderno]'), () => p.click('[data-act=colecao]')); await auditar(p, 'coleção');
  await ir('#cod', () => p.keyboard.press('Escape'), () => p.click('[data-act=oficina]')); await auditar(p, 'oficina livre');
  for (const pg of ['privacidade.html', 'termos.html', 'creditos.html', 'numeros.html']) { await p.goto(BASE + pg); await auditar(p, pg); }
}
await b.close();
console.log(`\n${problemas} problema(s).`);
process.exit(problemas ? 1 : 0);

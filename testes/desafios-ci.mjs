// Roda testes/desafios.html no Chromium e falha se algum desafio de página não passar.
// Uso, com o jogo servido localmente (python -m http.server 8000):
//   node testes/desafios-ci.mjs [http://localhost:8000/]
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const BASE = process.argv[2] || 'http://localhost:8000/';
const b = await chromium.launch();
const p = await b.newPage();
const erros = [];
p.on('pageerror', e => erros.push(e.message));
await p.goto(BASE + 'testes/desafios.html');
await p.waitForFunction(() => !/Rodando/.test(document.getElementById('resumo').textContent), null, { timeout: 120000 });
const resumo = await p.textContent('#resumo');
const linhas = await p.$$eval('#linhas tr', trs => trs.map(t => t.innerText.replace(/\t/g, ' | ')).filter(t => /PROBLEMA/.test(t)));
await b.close();
console.log(resumo);
linhas.forEach(l => console.log('  ' + l));
erros.forEach(e => console.log('  erro na página: ' + e));
process.exit(/ 0 problema/.test(resumo) && !erros.length ? 0 : 1);

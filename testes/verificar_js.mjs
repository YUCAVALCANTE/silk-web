// Roda de verdade o JavaScript do Silk.web e confere as respostas:
//  - perguntas "O que aparece no console?" (escolha e digitar) com código;
//  - lacunas que têm "saida" (preenche as lacunas e roda);
//  - desafios e transferências js: a solução tem de dar a saída esperada e o código inicial, não.
// Usa o mesmo js/js-worker.js do jogo, para a formatação do console ser idêntica.
// Uso: node testes/verificar_js.mjs
import { readFileSync, readdirSync } from 'node:fs';
import vm from 'node:vm';

const RAIZ = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const fonte = readFileSync(RAIZ + 'js/js-worker.js', 'utf8');

function rodar(code) {
  return new Promise(fim => {
    const self = { postMessage: m => fim(m) };
    const ctx = vm.createContext({ self, setTimeout, clearTimeout, Promise, JSON, Math, Number, String, Object, Array, Error, Intl, Date });
    vm.runInContext(fonte, ctx);
    const t = setTimeout(() => fim({ ok: false, out: 'TEMPO ESGOTADO' }), 3000);
    self.onmessage = ctx.self.onmessage;
    const orig = self.postMessage;
    self.postMessage = m => { clearTimeout(t); orig(m); };
    ctx.self.onmessage({ data: { id: 1, code } });
  });
}

const norm = s => String(s).replace(/\r/g, '').replace(/[  ]/g, ' ').trim().split('\n').map(l => l.trimEnd()).join('\n');
const txt = x => (x && typeof x === 'object' ? x.pt : x);
const PERGUNTAS_SAIDA = ['out', 'typ'];

let total = 0, problemas = 0;
const falha = (id, msg) => { problemas++; console.log('✗', id, msg); };

// Os bairros de JavaScript estão espalhados pelos mundos de Loom, listados em conteudo/cidade.json.
const cidade = JSON.parse(readFileSync(RAIZ + 'conteudo/cidade.json', 'utf8'));
const bairros = cidade.mundos.flatMap(m => m.bairros).filter(b => b.startsWith('js/'));
for (const arq of bairros) {
  const m = JSON.parse(readFileSync(RAIZ + 'conteudo/' + arq, 'utf8'));
  for (const l of m.licoes) for (const e of l.exercicios) {
    if (PERGUNTAS_SAIDA.includes(e.pergunta) && e.codigo) {
      total++;
      const r = await rodar(e.codigo);
      const esperado = e.tipo === 'escolha' ? txt(e.opcoes[e.certa]) : e.resposta;
      if (norm(r.out) !== norm(esperado)) falha(e.id, `esperado ${JSON.stringify(esperado)}, saiu ${JSON.stringify(r.out)}`);
      if (e.tipo === 'escolha') {
        const outras = e.opcoes.filter((_, i) => i !== e.certa).map(txt);
        if (outras.some(o => norm(o) === norm(r.out))) falha(e.id, 'outra opção também bate com a saída');
      }
    }
    if (e.tipo === 'lacuna' && e.saida !== undefined) {
      total++;
      let i = 0;
      const code = e.codigo.replace(/___/g, () => e.lacunas[i++]);
      const r = await rodar(code);
      if (norm(r.out) !== norm(e.saida)) falha(e.id, `lacuna: esperado ${JSON.stringify(e.saida)}, saiu ${JSON.stringify(r.out)}`);
    }
  }
  const d = m.desafio;
  if (d && d.tipo === 'js') {
    total++;
    const s = await rodar(d.solucao);
    if (!s.ok || norm(s.out) !== norm(d.saida)) falha(d.id, `solução: esperado ${JSON.stringify(d.saida)}, saiu ${JSON.stringify(s.out)}`);
    const i = await rodar(d.inicial);
    if (i.ok && norm(i.out) === norm(d.saida)) falha(d.id, 'o código inicial já resolve o desafio');
  }
}
// Missões exemplares e transferências de JavaScript (o desafio do selo de cada mundo).
for (const d of cidade.mundos.flatMap(m => [...(m.missoes || []), m.transferencia])) {
  if (!d || d.tipo !== 'js') continue;
  total++;
  const s = await rodar(d.solucao);
  if (!s.ok || norm(s.out) !== norm(d.saida)) falha(d.id, `solução: esperado ${JSON.stringify(d.saida)}, saiu ${JSON.stringify(s.out)}`);
  const i = await rodar(d.inicial);
  if (i.ok && norm(i.out) === norm(d.saida)) falha(d.id, 'o código inicial já resolve o desafio');
}
console.log(`${total} trechos de JavaScript rodados, ${problemas} problemas`);
process.exit(problemas ? 1 : 0);

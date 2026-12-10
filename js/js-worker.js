// Roda o JavaScript dos desafios fora da página. Se o código travar num laço infinito,
// o jogo encerra este worker e cria outro, sem congelar a tela.
// Aqui não existe document nem window: só a linguagem, como no Node.
const fmt = v => {
  if (typeof v === 'string') return v;
  if (v === null || (typeof v !== 'object' && typeof v !== 'function')) return String(v);
  if (typeof v === 'function') return '[Function' + (v.name ? ': ' + v.name : ' (anonymous)') + ']';
  if (v instanceof Promise) return 'Promise { <pending> }';
  if (v instanceof Error) return v.name + ': ' + v.message;
  try {
    return JSON.stringify(v, (k, x) => (x === undefined ? null : x))
      .replace(/"([A-Za-z_$][\w$]*)":/g, '$1: ')
      .replace(/,(?=\S)/g, ', ')
      .replace(/^\{(.+)\}$/, '{ $1 }')
      .replace(/"/g, "'");
  } catch (e) {
    return String(v);
  }
};

self.onmessage = async e => {
  const { id, code } = e.data;
  const linhas = [];
  const log = (...a) => linhas.push(a.map(fmt).join(' '));
  const console = { log, info: log, warn: log, error: log, table: log };
  try {
    const fn = new Function('console', '"use strict";\nreturn (async () => {\n' + code + '\n})();');
    await fn(console);
    // dá tempo para setTimeout curtos e promessas terminarem
    await new Promise(r => setTimeout(r, 60));
    self.postMessage({ id, ok: true, out: linhas.join('\n') });
  } catch (err) {
    linhas.push((err && err.name ? err.name + ': ' + err.message : String(err)));
    self.postMessage({ id, ok: false, out: linhas.join('\n') });
  }
};

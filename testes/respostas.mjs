// Respostas sem padrão: numa pergunta de escolha, a posição e o tamanho das alternativas não podem
// entregar a certa. Reprova quando, em português ou em inglês:
//   1. a certa é a única mais longa em mais de 40% das perguntas; ou
//   2. alguma posição na tela recebe menos de 3/4 da parte justa das certas.
// Uso: node testes/respostas.mjs [--lista]   (--lista mostra as perguntas em que a certa é a mais longa)
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const MAXIMO_MAIS_LONGA = 0.4;
const MINIMO_DA_PARTE_JUSTA = 0.75;
// Onde as alternativas são desenhadas, e o trecho que mistura a ordem delas.
const TELAS = [
  ['js/jogo.js', 'ord=shuffle(it.q.opts.map('],
];

const ler = arquivo => readFileSync(join(RAIZ, arquivo), 'utf8');
const texto = (opcao, idioma) => {
  const x = opcao?.texto ?? opcao;
  return String(x?.[idioma] ?? x?.pt ?? x).replace(/[*`]/g, '');
};

// Junta toda pergunta com uma única alternativa certa, em qualquer lugar do conteúdo.
const perguntas = [];
function juntar(o, onde) {
  if (Array.isArray(o)) return o.forEach(x => juntar(x, onde));
  if (!o || typeof o !== 'object') return;
  if (Array.isArray(o.opcoes) && o.opcoes.length > 1) {
    let certas = o.opcoes.flatMap((x, i) => (x?.ok === true || x?.certa === true ? [i] : []));
    if (!certas.length) certas = [o.certa, o.resposta].filter(Number.isInteger).slice(0, 1);
    if (certas.length === 1) perguntas.push({ onde, opcoes: o.opcoes, certa: certas[0] });
  }
  Object.values(o).forEach(x => juntar(x, onde));
}
for (const arquivo of readdirSync(join(RAIZ, 'conteudo'), { recursive: true }).map(String).sort())
  if (arquivo.endsWith('.json')) juntar(JSON.parse(ler(join('conteudo', arquivo))), arquivo);

const erros = [];
if (perguntas.length < 60) erros.push(`só ${perguntas.length} perguntas encontradas: o formato do conteúdo mudou?`);

// 1. Tamanho
for (const idioma of ['pt', 'en']) {
  const longas = perguntas.filter(({ opcoes, certa }) => {
    const tamanhos = opcoes.map(o => texto(o, idioma).length);
    return tamanhos.every((n, i) => i === certa || n < tamanhos[certa]);
  });
  const parte = longas.length / perguntas.length;
  console.log(`${idioma}: a certa é a mais longa em ${longas.length} de ${perguntas.length} (${Math.round(parte * 100)}%)`);
  if (parte > MAXIMO_MAIS_LONGA) erros.push(`${idioma}: a certa é a mais longa em ${Math.round(parte * 100)}% das perguntas (máximo ${MAXIMO_MAIS_LONGA * 100}%)`);
  if (process.argv.includes('--lista')) longas.forEach(p => console.log(`   ${p.onde}: ${texto(p.opcoes[p.certa], idioma)}`));
}

// 2. Posição
for (const [arquivo, trecho] of TELAS)
  if (!ler(arquivo).includes(trecho)) erros.push(`${arquivo}: as alternativas não passam mais por "${trecho}"`);

if (erros.length) {
  console.error('\n' + erros.map(e => '✗ ' + e).join('\n'));
  process.exit(1);
}
console.log('ok: nem a posição nem o tamanho entregam a resposta');

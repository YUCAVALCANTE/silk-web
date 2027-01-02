// Deixa o Silk.web jogável sem internet depois da primeira visita.
// Arquivos do próprio jogo: tenta a rede primeiro (para as atualizações chegarem) e usa a cópia guardada se estiver offline.
// Fontes do Google: usa a cópia guardada e atualiza por trás. O banco (Supabase) nunca é guardado.
const VERSAO = 'silk-web-v10';
const BASICO = [
  "./",
  "index.html",
  "css/jogo.css",
  "js/jogo.js",
  "js/cidade.js",
  "js/cuidados.js",
  "js/espera.js",
  "js/voz.js",
  "js/caminho.js",
  "js/js-worker.js",
  "js/previa.js",
  "previa.html",
  "manifest.webmanifest",
  "img/icone.svg",
  "img/icone-192.png",
  "conteudo/cidade.json",
  "conteudo/html/01-o-que-e-a-web.json",
  "conteudo/html/02-texto.json",
  "conteudo/html/03-links-e-imagens.json",
  "conteudo/html/04-listas.json",
  "conteudo/html/05-a-pagina-inteira.json",
  "conteudo/html/06-estrutura-semantica.json",
  "conteudo/html/07-tabelas.json",
  "conteudo/html/08-formularios.json",
  "conteudo/html/09-css-seletores.json",
  "conteudo/html/10-cores-e-cascata.json",
  "conteudo/html/11-modelo-de-caixa.json",
  "conteudo/html/12-texto-e-unidades.json",
  "conteudo/html/13-flexbox.json",
  "conteudo/html/14-grid.json",
  "conteudo/js/01-ola-console.json",
  "conteudo/js/02-variaveis-e-tipos.json",
  "conteudo/js/03-textos.json",
  "conteudo/js/04-numeros-e-contas.json",
  "conteudo/js/05-comparacoes-e-logica.json",
  "conteudo/js/06-decisoes.json",
  "conteudo/js/07-lacos.json",
  "conteudo/js/08-funcoes.json",
  "conteudo/js/09-listas.json",
  "conteudo/js/10-map-filter-reduce.json",
  "conteudo/js/11-objetos.json",
  "conteudo/js/13-o-dom.json",
  "conteudo/js/14-eventos.json",
  "conteudo/html/15-responsivo-e-posicao.json",
  "conteudo/js/12-json-e-dados.json",
  "conteudo/js/15-assincrono.json",
  "conteudo/html/16-graficos-svg.json",
  "conteudo/html/17-lendo-um-relatorio.json",
  "conteudo/html/18-ferramentas-do-navegador.json",
  "conteudo/js/16-lendo-o-js-de-um-relatorio.json",
  "conteudo/html/19-imprimir-compartilhar-proteger.json"
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(BASICO)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const guardar = (req, resp) => {
  if (resp && (resp.ok || resp.type === 'opaque')) {
    const copia = resp.clone();
    caches.open(VERSAO).then(c => c.put(req, copia));
  }
  return resp;
};

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin) {
    e.respondWith(fetch(req).then(r => guardar(req, r))
      .catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
    return;
  }
  const externo = /(^|\.)(fonts\.googleapis\.com|fonts\.gstatic\.com)$/.test(url.hostname);
  if (!externo) return;
  e.respondWith(caches.match(req).then(guardado => {
    const rede = fetch(req).then(r => guardar(req, r)).catch(() => guardado);
    return guardado || rede;
  }));
});

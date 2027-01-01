// Prévia do Silk.web: avisa o jogo que abriu, recebe a página da pessoa e a escreve aqui dentro.
// Fora do iframe isolado não faz nada: sem isso, um link direto poderia rodar código no endereço do jogo.
if (self !== top && self.origin === 'null') {
  addEventListener('message', function ouvir(e) {
    if (e.source !== parent || !e.data || typeof e.data.silkPagina !== 'string') return;
    removeEventListener('message', ouvir);
    document.open(); document.write(e.data.silkPagina); document.close();
  });
  parent.postMessage({ silkPrevia: 1 }, '*');
}

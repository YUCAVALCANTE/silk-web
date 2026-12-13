# Acessibilidade do Silk.web

O GDD (seção 11) define como meta **avaliar a aderência à WCAG 2.2 nível AA, sem alegar conformidade antes de uma auditoria**. Este arquivo registra o que já foi conferido, o que foi corrigido e o que ainda falta. Ele não é uma declaração de conformidade.

## Auditoria automática de 12/12/2026

**Como foi feita:** axe-core 4.14 no Chromium (Playwright 1.63), com as regras WCAG 2.0, 2.1 e 2.2 A/AA e as boas práticas do axe. Rodou em dois tamanhos: computador (1280 × 900) e celular emulado (iPhone 13). Além do axe, o teste conferiu a rolagem horizontal (reflow) e os alvos de toque menores que 24 px. O script está em `testes/acessibilidade.mjs`.

**Telas auditadas:** boas-vindas, mapa da cidade, lição, desafio de página (antes e depois de testar), missão interativa, desafio de JavaScript, caderno de conceitos, coleção, oficina livre, privacidade, termos, créditos e números abertos.

### O que foi encontrado e corrigido

| Problema | Critério | Correção |
|---|---|---|
| A ilustração da cidade era uma imagem (`role="img"`) com links dentro, e os links recebiam foco pelo Tab fora de ordem (Alicerces, Cores, Criação, Quarteirões...) | 4.1.2, 2.4.3 | A ilustração virou um grupo com nome, e os links saíram da ordem do Tab. Pelo teclado, a lista de mundos logo abaixo leva aos mesmos lugares, na ordem certa. |
| As telas do jogo não tinham título de nível 1 | 1.3.1, 2.4.6 (boa prática) | O mapa ganhou um `<h1>` para leitores de tela, e a barra das lições e dos desafios virou o `<h1>` da tela ("Silk.web / Alicerces"). A lista de mundos ganhou um `<h2>`, e os títulos dos bairros ficaram na ordem certa. |
| No celular, o link da marca ficava sem nome quando o texto "Silk.web" some | 2.4.4, 4.1.2 | O link ganhou `aria-label="Silk.web"`. |
| Na coleção, o texto dos enfeites travados tinha contraste de 3,0:1, porque o item inteiro ficava transparente | 1.4.3 | Só o desenho do enfeite fica apagado. O texto mantém o contraste normal. |
| Os links do rodapé ("Apagar progresso", "Privacidade", "GitHub"...) e o seletor de idioma das páginas de texto tinham 23 px de altura | 2.5.8 | Altura mínima de 24 px. |
| A coleção decidia os enfeites pela regra nova do selo e esconderia os enfeites de quem já tinha ganhado selos | (não é WCAG) | A coleção passa a usar os selos guardados. |

**Resultado depois das correções:** 0 problemas no axe nas 14 telas, no computador e no celular. Nenhuma tela tem rolagem horizontal em 320 px de largura, e não sobrou nenhum alvo menor que 24 px fora de links no meio do texto (que são exceção da WCAG 2.5.8).

### Conferido à mão

- **Teclado:** o Tab percorre a barra do topo, as ações do mapa, os mundos e as lições na ordem visual, e todo elemento focado mostra um contorno de 3 px.
- **Movimento:** o confete e as animações respeitam a preferência "reduzir movimento" do sistema e a opção "Movimento: calmo" do jogo.
- **Texto maior:** a opção "Texto: maior" do jogo continua funcionando com as telas novas.
- **Desafio interativo:** o farol e o painel de horários usam `<button>` com `aria-pressed` ou `aria-expanded`, e o próprio desafio exige isso de quem joga.

## Revisão de 13/12/2026

A auditoria passou a rodar também numa tela de 320 px de largura (o menor tamanho que a WCAG 1.4.10 pede sem rolagem lateral), além do computador e do iPhone 13.

| Problema | Critério | Correção |
|---|---|---|
| Em 320 px, o aviso "Que bom te ver de volta!" (depois de dias parado) ficava 12 px mais largo que a tela | 1.4.10 | Em telas estreitas, a Silk fica em cima do balão e o balão ocupa a largura toda. |

**Resultado:** 0 problemas nas 17 telas, nos três tamanhos.

## Teste no celular (emulado)

- O jogo cabe na tela de 390 px sem rolagem lateral, e todas as telas auditadas funcionam por toque.
- Na tela do desafio, a ordem é: metas, oficina (editor), prévia e a fala do guia. No celular, você precisa rolar para ver a prévia depois de editar. Funciona, mas vale testar com pessoas se a prévia deveria ficar logo abaixo do editor.
- Escrever código no teclado virtual é possível, mas cansativo. O GDD já pede para validar a edição no celular antes de prometê-la, e isso continua em aberto.

## O que ainda falta

1. **Leitor de tela de verdade:** testar com NVDA (Windows), VoiceOver (macOS e iOS) e TalkBack (Android), principalmente o editor, as metas que mudam ao vivo e as mensagens dos guias.
2. **Teste com pessoas**, incluindo quem usa só teclado, ampliação de tela ou leitor de tela, seguindo a seção 12 do GDD.
3. **Celular real:** o teste foi feito com emulação. Faltam aparelhos de verdade, com teclado virtual e zoom do navegador.
4. **Modo escuro:** o jogo usa só o tema claro. Não é exigência da WCAG, mas pode ser pedido por jogadores.
5. ~~**Rodar a auditoria a cada mudança.**~~ Feito: `testes/acessibilidade.mjs` roda no GitHub a cada envio e a cada pull request (job "navegador" em `.github/workflows/testes.yml`), junto com os desafios de página.

## Como rodar

```
python -m http.server 8000
npm i --no-save playwright axe-core
node testes/acessibilidade.mjs http://localhost:8000/
```

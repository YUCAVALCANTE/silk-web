# Silk.web

**Learn to weave the web.** Jogo grátis e open source para aprender **HTML, CSS e JavaScript** do zero, em português e inglês. A cidade de Loom perdeu os fios que a ligavam: cada linha de código que você escreve tece um fio de volta e um prédio da cidade se ergue. O objetivo final é prático: **conseguir abrir, ler e entender um relatório em HTML**, como os que o pandas, o Jupyter, o Plotly e o Excel geram, e criar páginas suas.

**Jogar:** https://yucavalcante.com/silk-web/ · Irmão do [Coral.py](https://yucavalcante.com/coral-py/), que ensina Python. O Silk.web substitui o antigo Coral Web: o endereço antigo redireciona para cá e o progresso continua o mesmo.

*English below.*

## A jornada

Quatro guias acompanham você: **Silk**, a aranha tecelã; **Milo**, o besouro cartógrafo (layout); **Luma**, a mariposa do farol (eventos e estado); e **Nia**, a abelha mensageira (dados).

| | Mundo | O que se aprende |
|---|---|---|
| 01 | Alicerces | HTML semântico: texto, links, imagens, listas, a página inteira, tabelas, formulários |
| 02 | Cores | CSS: seletores, especificidade, cores e cascata |
| 03 | Quarteirões | modelo de caixa, unidades e tipografia |
| 04 | Conexões | flexbox |
| 05 | Metrópole | grid |
| 06 | Despertar | JavaScript: console, variáveis, textos, números, lógica, decisões, laços, funções, arrays, map/filter/reduce, objetos |
| 07 | Interação | DOM e eventos |
| 08 | Transformação | responsivo e position |
| 09 | Redes | JSON e dados, código assíncrono e fetch, gráficos em SVG |
| 10 | Criação | ler um relatório HTML e o JS dele, ferramentas do navegador, imprimir e proteger, e o **projeto final** |

São 10 mundos, 35 bairros, 82 lições, 410 exercícios, 35 desafios, 4 missões e 9 transferências. No projeto final você escolhe um lugar de Loom (biblioteca, mercado, jardim ou centro cultural) e cria a página dele do seu jeito: as metas conferem estrutura semântica, layout que se adapta, pelo menos uma interação em JavaScript e acessibilidade básica.

## Como se joga

- **Sem vidas, sem relógio, sem ranking.** Errar faz parte: a pergunta volta no fim da lição e ninguém é comparado com ninguém.
- **Pistas em 3 níveis**: lembrar o objetivo, rever o conceito, um empurrãozinho (tirar opções, mostrar o começo da resposta). Nos desafios, depois de tentar, dá para ver a solução comentada e testar de novo.
- **Observar, prever, construir, testar, refletir**: antes de ver a prévia de um exemplo, você pensa no que vai aparecer.
- **Desafios** com cena isométrica: cada meta cumprida ergue um bloco. Desafios de página são conferidos na hora (seletor, texto, CSS calculado); desafios de JavaScript rodam de verdade num Web Worker.
- **Missões**: quatro missões guiadas da cidade (a biblioteca que todos entendem, a praça dos encontros, o farol que responde e a estação sem notícias), nos mundos 1, 4, 7 e 9. Você escreve uma previsão antes de testar e, no fim, lê por que a solução funciona.
- **Selos de competência**: ganhos na **transferência** de cada mundo, um desafio que pede o mesmo conceito numa situação nova, sem solução pronta (pistas valem: o conceito e um exemplo parecido). No mundo Criação, a transferência é o projeto final. Selos já ganhos nunca expiram. Cada selo libera uma decoração para a cidade, que você liga ou desliga na coleção.
- **XP**: 10 por missão, 5 por revisão, 30 por selo. Sem bônus de velocidade. O que libera o próximo mundo são os objetivos essenciais, não o XP.
- **Para não desistir:** quem volta depois de 3 dias ou mais é recebido com um aquecimento de 3 perguntas de onde parou; a pessoa escolhe uma meta de 2, 3 ou 5 dias por semana (e pode baixar um lembrete para o calendário); cada lição mostra o tempo estimado e quanto falta para o desafio do bairro; terminar um bairro é comemorado; depois de algumas tentativas num desafio, a guia lembra que ele não trava o caminho e oferece seguir e voltar depois.
- **Revisar** (revisão espaçada, com as perguntas que mais confundiram primeiro), **reforçar um mundo**, **diagnóstico** opcional para pular o que já sabe, **caderno de conceitos** e **oficina livre** (HTML, CSS e JS, sem conferência) sempre à mão.
- Ritmo de estudo opcional: dias estudados na semana, sem "perder a sequência".
- Acessível: teclado em tudo, foco visível, fonte maior, movimento reduzido, som opcional e o mapa também como lista.
- A primeira lição é livre, sem conta. Para continuar, entre com Google, Microsoft ou GitHub: é grátis, e o progresso fica salvo na nuvem (a conta é a mesma do Coral.py).
- Funciona offline depois da primeira visita. Certificados de HTML & CSS (mundos 1 a 5) e completo. O completo, emitido com a conta aberta, tem código de validação e QR code, conferidos no [validador da Code Fauna](https://yucavalcante.com/code-fauna/validar/).

## Como está organizado

```
index.html              a página do jogo
css/jogo.css            visual isométrico (lavanda, turquesa, pêssego, sálvia e marfim)
js/jogo.js              o motor: mapa e cidade, guias, missões, pistas, desafios, projeto, progresso, login
js/cidade.js            a arte isométrica: a cidade do mapa, as casas das lições e a rua que aparece nas lições
js/js-worker.js         roda o JavaScript dos desafios fora da página (com limite de 3 s)
conteudo/
  cidade.json             os 10 mundos de Loom: nome, guia, cor, narrativa, bairros e o projeto final
  html/NN-nome.json       um bairro por arquivo (lições + desafio)
  js/NN-nome.json         idem, bairros de JavaScript
  ids-publicados.txt      ids que já existem e não podem sumir
testes/
  verificar_conteudo.py   estrutura, traduções, ids, mundos, projeto, lista offline
  verificar_js.mjs        roda o JavaScript de cada exercício e desafio
  desafios.html           confere no navegador as metas dos desafios de página, das transferências e do projeto final
  acessibilidade.mjs      auditoria automática (axe-core, WCAG 2.2 AA) no computador e no celular
  desafios-ci.mjs         roda desafios.html no Chromium e falha se algum desafio não passar
supabase/esquema.sql    banco: progresso_web, apagar conta, métricas anônimas
```

O projeto final e a oficina livre rodam a página num `iframe` com `sandbox="allow-scripts"`, isolado do jogo; as metas são conferidas numa cópia sem scripts.

## Rodar localmente

```
python -m http.server 8000
```

e abra http://localhost:8000/. O login só funciona no endereço publicado; no `localhost`, todas as lições ficam abertas sem conta.

## Testes

```
python testes/verificar_conteudo.py   # estrutura, traduções, ids
node testes/verificar_js.mjs          # roda cada "o que aparece no console?", cada lacuna e cada desafio de JS
```

Para os desafios de página, abra http://localhost:8000/testes/desafios.html: ele desenha a solução e o código inicial de cada desafio (e do projeto final, nos 4 lugares) e confere que a solução cumpre todas as metas e o código inicial não.

Para a acessibilidade, com o servidor local no ar: `npm i --no-save playwright axe-core` e `node testes/acessibilidade.mjs http://localhost:8000/`. Os dois testes de navegador (desafios de página e acessibilidade) também rodam sozinhos no GitHub a cada envio, no job "navegador" de `.github/workflows/testes.yml`. O resultado da última auditoria, o que foi corrigido e o que ainda falta estão em [ACESSIBILIDADE.md](ACESSIBILIDADE.md).

## Banco de dados (Supabase)

O Silk.web usa o mesmo projeto Supabase do Coral.py. Rode `supabase/esquema.sql` no SQL Editor. Ele cria:

- `progresso_web`: uma linha por pessoa logada, que só ela lê e grava (RLS);
- `apagar_minha_conta()`: apaga a conta de quem chamou, e o progresso dos dois jogos vai junto (cascade);
- `eventos` com a coluna `jogo` (`py` ou `web`): métricas anônimas, só de escrita; os números saem agregados por `painel(dias, jogo)` (página `numeros.html`).

A parte compartilhada é idêntica no `esquema.sql` do Coral.py, então tanto faz a ordem em que os dois rodam. A chave no código é a **publicável**, feita para ficar no navegador; quem protege os dados são as regras de RLS.

## Privacidade

Sem conta, nada sai do navegador. O código que você escreve nunca é enviado. As métricas são anônimas, sem cookies, e respeitam Do Not Track e Global Privacy Control. Detalhes em [privacidade.html](privacidade.html).

## Contribuir

Veja [CONTRIBUTING.md](CONTRIBUTING.md).

## Licenças

- Código: [AGPL-3.0](LICENSE). Pode estudar, modificar e redistribuir, mas quem publicar uma cópia ou versão modificada, mesmo só hospedando num site, precisa manter o código aberto sob a mesma licença.
- Conteúdo (`conteudo/`) e arte original (`img/`): [CC BY-NC-SA 4.0](conteudo/LICENSE). Use em aulas e projetos sem fins lucrativos, citando a fonte. Uso comercial não é permitido.
- Nomes e logos da Code Fauna e do Silk.web: [política de marca](https://github.com/YUCAVALCANTE/code-fauna/blob/main/MARCA.md).
- Versões publicadas até 12/12/2026 seguem sob MIT e CC BY 4.0 ([decisão 0009](https://github.com/YUCAVALCANTE/code-fauna/blob/main/decisoes/0009-licencas-da-colecao.md)).
- Créditos e referências: [creditos.html](creditos.html).

---

## English

**Learn to weave the web.** A free, open source game to learn HTML, CSS and JavaScript from scratch, in Portuguese and English. The city of Loom lost its threads: every line of code you write weaves one back and raises a building. The goal is practical: being able to open, read and understand an HTML report (like the ones pandas, Jupyter, Plotly or Excel produce) and to build your own pages.

- 10 worlds (Foundations, Colors, Districts, Connections, Metropolis, Awakening, Interaction, Transformation, Networks, Creator), 82 lessons, 410 exercises, 35 challenges, 4 guided missions, 9 transfer challenges and a final project, with four guides: Silk, Milo, Luma and Nia.
- No lives, no timers, no ranking. Three-level hints, predict-then-check previews, competence seals earned in each world’s transfer challenge (same concept, new situation, no ready-made solution), cosmetic decorations, optional diagnostic, review mode, concept notebook and a free workshop.
- Page challenges checked against goals, JavaScript challenges running in a Web Worker, final project and workshop in a sandboxed iframe.
- Content lives in `conteudo/cidade.json` (the worlds) and `conteudo/{html,js}/` (one district per JSON file, `{ "pt": ..., "en": ... }` texts). `testes/verificar_js.mjs` runs every JavaScript answer.
- Code is AGPL-3.0; content and art are CC BY-NC-SA 4.0 (no commercial use); names and logos follow the [trademark policy](https://github.com/YUCAVALCANTE/code-fauna/blob/main/MARCA.md). See [CONTRIBUTING.md](CONTRIBUTING.md).

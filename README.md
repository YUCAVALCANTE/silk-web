# Coral Web

Jogo grátis e open source para aprender **HTML, CSS e JavaScript** do zero, em português e inglês, com visual inspirado na Bauhaus. O objetivo final é prático: **conseguir abrir, ler e entender um relatório em HTML**, como os que o pandas, o Jupyter, o Plotly e o Excel geram, e escrever o seu.

**Jogar:** https://yucavalcante.com/coral-web/ · Irmão do [Coral.py](https://yucavalcante.com/coral-py/), que ensina Python.

*English below.*

## O que tem

Duas trilhas, cada uma com mundos, lições curtas e um desafio no fim de cada mundo.

**HTML & CSS (19 mundos, 38 lições)**: tags, texto, links, imagens, listas, a página inteira, estrutura semântica, tabelas, formulários, seletores e especificidade, cores e cascata, modelo de caixa, unidades, flexbox, grid, responsivo e position, gráficos em SVG, **lendo um relatório HTML** (pandas, Styler, Plotly, Excel), ferramentas do navegador (F12) e **imprimir, compartilhar e proteger** (o que um arquivo HTML revela).

**JavaScript (16 mundos, 32 lições)**: console, variáveis e tipos, textos, números, lógica, decisões, laços, funções, arrays, map/filter/reduce, objetos, JSON e as contas de relatório (agrupar, médias, datas), DOM, eventos (o filtro de tabela), código assíncrono e fetch, e **lendo o JS de um relatório** com segurança (innerHTML, XSS, escapar dados).

Além disso:

- **Prévia ao vivo** nos cartões: o HTML do exemplo aparece desenhado ao lado do código.
- **Desafios de página** com metas conferidas na hora (seletor, texto, CSS calculado) e **desafios de JavaScript** rodando de verdade num Web Worker, sem travar a página.
- Exercícios de escolher, digitar, montar com blocos e completar lacunas.
- **Treinar** (revisão espaçada), **teste de nivelamento**, certificado por trilha, fonte maior opcional.
- Jogue sem conta, ou entre com Google ou GitHub para guardar o progresso na nuvem (a conta é a mesma do Coral.py).
- Funciona offline depois da primeira visita.

## Como está organizado

```
index.html              a página do jogo
css/jogo.css            visual (Bauhaus/brutalista)
js/jogo.js              o motor: telas, exercícios, prévia, desafios, progresso, login
js/js-worker.js         roda o JavaScript dos desafios fora da página (com limite de 3 s)
conteudo/
  trilhas.json            as trilhas e a ordem delas
  html/indice.json        ordem dos mundos da trilha HTML & CSS
  html/NN-nome.json       um arquivo por mundo
  js/...                  idem, trilha JavaScript
  ids-publicados.txt      ids que já existem e não podem sumir
testes/
  verificar_conteudo.py   estrutura, traduções, ids, lista offline
  verificar_js.mjs        roda o JavaScript de cada exercício e desafio
  desafios.html           confere no navegador as metas dos desafios de página
supabase/esquema.sql    banco: progresso_web, apagar conta, métricas anônimas
```

## Rodar localmente

```
python -m http.server 8000
```

e abra http://localhost:8000/. O login só funciona no endereço publicado; jogar sem conta funciona em qualquer lugar.

## Testes

```
python testes/verificar_conteudo.py   # estrutura, traduções, ids
node testes/verificar_js.mjs          # roda cada "o que aparece no console?", cada lacuna e cada desafio de JS
```

Para os desafios de página, abra http://localhost:8000/testes/desafios.html: ele desenha a solução e o código inicial de cada desafio e confere que a solução cumpre todas as metas e o código inicial não.

## Banco de dados (Supabase)

O Coral Web usa o mesmo projeto Supabase do Coral.py. Rode `supabase/esquema.sql` no SQL Editor. Ele cria:

- `progresso_web`: uma linha por pessoa logada, que só ela lê e grava (RLS);
- `apagar_minha_conta()`: apaga a conta de quem chamou, e o progresso dos dois jogos vai junto (cascade);
- `eventos` com a coluna `jogo` (`py` ou `web`): métricas anônimas, só de escrita; os números saem agregados por `painel(dias, jogo)` (página `numeros.html`).

A parte compartilhada é idêntica no `esquema.sql` do Coral.py, então tanto faz a ordem em que os dois rodam. A chave no código é a **publicável**, feita para ficar no navegador; quem protege os dados são as regras de RLS.

## Privacidade

Sem conta, nada sai do navegador. As métricas são anônimas, sem cookies, e respeitam Do Not Track e Global Privacy Control. Detalhes em [privacidade.html](privacidade.html).

## Contribuir

Veja [CONTRIBUTING.md](CONTRIBUTING.md).

## Licenças

- Código: [MIT](LICENSE).
- Conteúdo das lições (`conteudo/`): [CC BY 4.0](conteudo/LICENSE). Use no trabalho e em aulas, citando a fonte.
- Créditos: [creditos.html](creditos.html).

---

## English

Free, open source game to learn HTML, CSS and JavaScript from scratch, in Portuguese and English, with a Bauhaus look. The goal is practical: being able to open, read and understand an HTML report (like the ones pandas, Jupyter, Plotly or Excel produce) and to write your own.

- Two trails: HTML & CSS (19 worlds) and JavaScript (16 worlds), each world ending in a challenge.
- Live preview on cards, page challenges checked against goals, JavaScript challenges running in a Web Worker.
- Spaced-repetition practice, placement test, per-trail certificate, offline play, optional sign-in.
- Lessons live in `conteudo/<trail>/` as JSON with `{ "pt": ..., "en": ... }` texts. `testes/verificar_js.mjs` runs every JavaScript answer.
- Code is MIT; lesson content is CC BY 4.0. See [CONTRIBUTING.md](CONTRIBUTING.md).

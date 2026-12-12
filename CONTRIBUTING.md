# Como contribuir

Obrigado por querer ajudar! *English summary at the end.*

## Achou um erro numa lição?

Abra uma [issue](https://github.com/YUCAVALCANTE/silk-web/issues) dizendo o mundo, o bairro, a lição, a pergunta e o que está errado.

## Mudar ou criar conteúdo

Os 10 mundos de Loom ficam em `conteudo/cidade.json` (nome, guia, cor, narrativa, a lista de bairros e o projeto final). Cada bairro é um JSON em `conteudo/html/` ou `conteudo/js/`, com lições e um desafio. Um arquivo novo precisa entrar na lista `bairros` de um mundo e na lista `BASICO` do `sw.js` (o teste avisa). Cada texto tem as duas línguas:

```json
{ "pt": "Olá", "en": "Hello" }
```

Tipos de exercício (`tipo`):

| tipo | o que a pessoa faz | campos |
|---|---|---|
| `escolha` | escolhe uma opção | `opcoes`, `certa` (índice) |
| `digitar` | digita a resposta | `resposta` |
| `montar` | monta o código com blocos | `blocos` (na ordem certa), `extras` |
| `lacuna` | completa os `___` do código | `codigo` com `___`, `lacunas`, `extras`, `saida` (opcional) |

A `pergunta` pode ser um texto `{pt, en}` ou um atalho: `out` e `typ` ("o que aparece no console?"), `tela` ("o que aparece na página?"), `tp` (tipo do valor), `gap`, `tag`, `prop`, `pick`. Os atalhos `out`, `typ`, `tp` e `tela` precisam de `codigo`.

Cartões podem ter `codigo` e `previa` (HTML desenhado ao vivo ao lado; scripts são removidos).

Desafios:

- `"tipo": "pagina"`: a pessoa escreve HTML e CSS; `checagens` é uma lista de metas, cada uma com `descricao` e `sel` (seletor CSS) e no máximo um destes: `conta` (pelo menos N elementos), `texto`, `attr`, `css` (valor calculado, cores em qualquer formato), `rotulado` (campo ligado a um label), `colunas` (colunas de um grid), `base` (y + height das formas SVG), `cheio` (ocupa a largura do pai), `comentario` (procura num comentário do código), `fonte` (procura um trecho no código, sem comentários; dispensa `sel`). `"nao": true` inverte a meta, `"algum": true` aceita se pelo menos um elemento cumprir, `"vazioOk": true` aceita quando não há nenhum elemento.
- `"tipo": "projeto"` (só o projeto final, em `cidade.json`): como o de página, mas com `temas` (cada um com `nome` e `inicial`), e a página roda num `iframe` com sandbox, scripts incluídos.
- `"tipo": "js"`: a pessoa escreve JavaScript; `saida` é o console esperado.
- `"tipo": "interativo"` (por enquanto só em transferências): a página roda num `iframe` com scripts. Além das `checagens`, tem `interacoes`: metas conferidas em ordem, na mesma página, cada uma com `descricao`, `sel`, `clicar` opcional (lista de seletores clicados antes de conferir) e `attr` ou `texto`; `"nao": true` inverte.

Missões: um mundo pode ter `missoes` em `cidade.json`, as missões exemplares do GDD. Têm os campos de um desafio, duas `pistas` e uma `explicacao` (`{pt, en}`) de por que a solução funciona, mostrada quando a pessoa conclui. A solução comentada aparece depois de tentar. A missão abre quando as lições do mundo terminam, e a transferência só abre depois dela.

Transferências: cada mundo de 1 a 9 tem em `cidade.json` uma `transferencia`, o desafio que dá o selo. Ela tem os mesmos campos de um desafio e duas `pistas` próprias (`texto` e `codigo` opcional): a primeira lembra o conceito, a segunda mostra um exemplo parecido em outro contexto. O jogo não mostra a solução da transferência; ela existe só para os testes. No mundo 10, a transferência é o projeto final.

Regras importantes:

1. **Nunca troque nem apague o `id` de um exercício ou lição que já foi publicado.** É ele que guarda o progresso e a revisão das pessoas. O teste impede que um id de `ids-publicados.txt` suma.
2. Escreva em português simples, frases curtas, sempre com a versão em inglês. O tom é acolhedor: nada de punição, pressa ou comparação entre pessoas.
3. Se a pergunta mostra código, a resposta precisa ser exatamente o que o console mostra. Para listas e objetos, prefira `join` ou `JSON.stringify` no exemplo.

Antes de abrir o pull request:

```
python testes/verificar_conteudo.py
node testes/verificar_js.mjs
```

e, se mexeu em desafios de página, abra `testes/desafios.html` por um servidor local (o GitHub também roda os desafios de página e a auditoria de acessibilidade em cada pull request). Se criou exercícios novos, registre os ids com `python testes/verificar_conteudo.py --atualizar`. Se mudou mundos, bairros ou o número de lições, rode `python ferramentas/pagina_estatica.py` para atualizar o texto do `index.html` que os buscadores leem.

## Mudar o código

HTML, CSS e JavaScript puros, sem etapa de build. Rode `python -m http.server 8000` e abra http://localhost:8000/. Teste no celular (ou com a tela estreita) e só com o teclado.

## Licença das contribuições

Ao contribuir, você concorda que o código entra sob a licença AGPL-3.0 e o conteúdo e a arte sob CC BY-NC-SA 4.0, como o resto do projeto.

---

**English.** Worlds are listed in `conteudo/cidade.json`; each district is a JSON file in `conteudo/html/` or `conteudo/js/`, with `{ "pt", "en" }` texts. Never change or remove a published `id` (it stores people’s progress). Run `python testes/verificar_conteudo.py` and `node testes/verificar_js.mjs` before opening a pull request, and open `testes/desafios.html` if you changed page challenges. Code contributions are AGPL-3.0; content and art contributions are CC BY-NC-SA 4.0.

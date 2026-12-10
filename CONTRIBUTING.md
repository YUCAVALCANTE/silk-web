# Como contribuir

Obrigado por querer ajudar! *English summary at the end.*

## Achou um erro numa lição?

Abra uma [issue](https://github.com/YUCAVALCANTE/coral-web/issues) dizendo a trilha, o mundo, a lição, a pergunta e o que está errado.

## Mudar ou criar conteúdo

O conteúdo fica em `conteudo/<trilha>/` (`html` ou `js`), um JSON por mundo, listado em `indice.json`. Cada texto tem as duas línguas:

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

- `"tipo": "pagina"`: a pessoa escreve HTML e CSS; `checagens` é uma lista de metas, cada uma com `descricao` e `sel` (seletor CSS) e no máximo um destes: `conta` (pelo menos N elementos), `texto`, `attr`, `css` (valor calculado, cores em qualquer formato), `rotulado` (campo ligado a um label), `colunas` (colunas de um grid), `base` (y + height das formas SVG), `cheio` (ocupa a largura do pai), `comentario` (procura num comentário do código). `"nao": true` inverte a meta.
- `"tipo": "js"`: a pessoa escreve JavaScript; `saida` é o console esperado.

Regras importantes:

1. **Nunca troque nem apague o `id` de um exercício ou lição que já foi publicado.** É ele que guarda o progresso e a revisão das pessoas. O teste impede que um id de `ids-publicados.txt` suma.
2. Escreva em português simples, frases curtas, sempre com a versão em inglês.
3. Se a pergunta mostra código, a resposta precisa ser exatamente o que o console mostra. Para listas e objetos, prefira `join` ou `JSON.stringify` no exemplo.

Antes de abrir o pull request:

```
python testes/verificar_conteudo.py
node testes/verificar_js.mjs
```

e, se mexeu em desafios de página, abra `testes/desafios.html` por um servidor local. Se criou exercícios novos, registre os ids com `python testes/verificar_conteudo.py --atualizar`.

## Mudar o código

HTML, CSS e JavaScript puros, sem etapa de build. Rode `python -m http.server 8000` e abra http://localhost:8000/. Teste no celular (ou com a tela estreita) e só com o teclado.

## Licença das contribuições

Ao contribuir, você concorda que o código entra sob a licença MIT e o conteúdo das lições sob CC BY 4.0, como o resto do projeto.

---

**English.** Lessons are JSON files in `conteudo/<trail>/`, with `{ "pt", "en" }` texts. Never change or remove a published `id` (it stores people’s progress). Run `python testes/verificar_conteudo.py` and `node testes/verificar_js.mjs` before opening a pull request, and open `testes/desafios.html` if you changed page challenges. Code contributions are MIT; content contributions are CC BY 4.0.

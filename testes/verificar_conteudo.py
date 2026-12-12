"""Confere a estrutura do conteúdo do Silk.web antes de publicar.

- conteudo/cidade.json tem os 10 mundos de Loom, e cada arquivo de html/ e js/ é bairro de um só mundo;

- todo texto tem português e inglês;
- cada exercício tem o que o seu tipo precisa (a resposta certa existe, há blocos para montar...);
- desafios de página têm metas com descrição e seletor; desafios de JS têm a saída esperada;
- missões exemplares (GDD, seção 10) têm explicação de por que a solução funciona e duas pistas;
- os mundos 1 a 9 têm uma transferência (o desafio do selo) com duas pistas próprias; no mundo 10 ela é o projeto final;
- ids de lições e exercícios são únicos em todo o jogo;
- nenhum id já publicado sumiu: o progresso e a revisão das pessoas ficam guardados por id.
  Os ids publicados ficam em conteudo/ids-publicados.txt (rode com --atualizar para acrescentar
  os novos depois de conferir).

As respostas de JavaScript são conferidas rodando o código: node testes/verificar_js.mjs.
Os desafios de página são conferidos no navegador: abra testes/desafios.html.

Uso: python testes/verificar_conteudo.py [--atualizar]
"""
import json
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
CONTEUDO = RAIZ / "conteudo"
PUBLICADOS = CONTEUDO / "ids-publicados.txt"
PERGUNTAS_PADRAO = {"out", "tp", "pick", "typ", "gap", "tela", "tag", "prop"}
TIPOS = {"escolha", "digitar", "montar", "lacuna"}
METAS = {"conta", "texto", "attr", "css", "rotulado", "colunas", "base", "cheio", "comentario"}


def texto_ok(x):
    return isinstance(x, dict) and str(x.get("pt", "")).strip() and str(x.get("en", "")).strip()


def conferir_exercicio(e, o, erros):
    if e.get("tipo") not in TIPOS:
        erros.append(f"{o}: tipo desconhecido {e.get('tipo')!r}")
        return
    p = e.get("pergunta")
    if not ((isinstance(p, str) and p in PERGUNTAS_PADRAO) or texto_ok(p)):
        erros.append(f"{o}: pergunta sem pt e en")
    if isinstance(p, str) and p in {"out", "typ", "tp", "tela"} and not e.get("codigo"):
        erros.append(f"{o}: a pergunta {p!r} precisa de código para fazer sentido")
    if not texto_ok(e.get("explicacao")):
        erros.append(f"{o}: explicação sem pt e en")
    if e["tipo"] == "escolha":
        op = e.get("opcoes", [])
        if len(op) < 2 or not isinstance(e.get("certa"), int) or not 0 <= e["certa"] < len(op):
            erros.append(f"{o}: opções ou resposta certa inválidas")
        vistos = [json.dumps(x, ensure_ascii=False) for x in op]
        if len(set(vistos)) != len(vistos):
            erros.append(f"{o}: opções repetidas")
    elif e["tipo"] == "digitar" and not str(e.get("resposta", "")).strip():
        erros.append(f"{o}: falta a resposta")
    elif e["tipo"] == "montar" and not e.get("blocos"):
        erros.append(f"{o}: faltam os blocos")
    elif e["tipo"] == "lacuna":
        lac = e.get("lacunas", [])
        if not lac or e.get("codigo", "").count("___") != len(lac):
            erros.append(f"{o}: o número de ___ no código precisa ser igual ao de lacunas")
        if set(lac) & set(e.get("extras", [])):
            erros.append(f"{o}: um bloco extra é igual a uma resposta certa")


def conferir_metas(metas, nome, erros):
    if len(metas) < 2:
        erros.append(f"{nome}: menos de 2 metas")
    for i, m in enumerate(metas, 1):
        if not texto_ok(m.get("descricao")):
            erros.append(f"{nome} meta {i}: falta descrição em pt e en")
        if "fonte" in m:
            if not str(m["fonte"]).strip():
                erros.append(f"{nome} meta {i}: 'fonte' vazio")
            continue
        if not str(m.get("sel", "")).strip():
            erros.append(f"{nome} meta {i}: falta o seletor")
        extras = set(m) - {"descricao", "sel", "nao", "algum", "vazioOk"}
        if len(extras - METAS) or len(extras) > 1:
            erros.append(f"{nome} meta {i}: tipo de conferência desconhecido ou mais de um: {sorted(extras)}")


def conferir_interacoes(metas, nome, erros):
    if not metas:
        erros.append(f"{nome}: página interativa sem metas de interação")
    for i, m in enumerate(metas, 1):
        if not texto_ok(m.get("descricao")):
            erros.append(f"{nome} interação {i}: falta descrição em pt e en")
        if not str(m.get("sel", "")).strip():
            erros.append(f"{nome} interação {i}: falta o seletor")
        if not isinstance(m.get("clicar", []), list):
            erros.append(f"{nome} interação {i}: 'clicar' deve ser uma lista de seletores")
        extras = set(m) - {"descricao", "sel", "nao", "clicar"}
        if not extras <= {"attr", "texto"} or len(extras) > 1:
            erros.append(f"{nome} interação {i}: confere com 'attr' ou 'texto', um só: {sorted(extras)}")


def conferir_missao(d, nome, erros):
    conferir_transferencia(d, nome, erros)
    if not texto_ok(d.get("explicacao")):
        erros.append(f"{nome}: falta a explicação de por que a solução funciona, em pt e en")


def conferir_transferencia(d, nome, erros):
    conferir_desafio(d, nome, erros, ("pagina", "js", "interativo"))
    pistas = d.get("pistas", [])
    if len(pistas) != 2:
        erros.append(f"{nome}: a transferência precisa de 2 pistas (o conceito e um exemplo parecido)")
    for i, p in enumerate(pistas, 1):
        if not texto_ok(p.get("texto")):
            erros.append(f"{nome} pista {i}: falta texto em pt e en")


def conferir_desafio(d, nome, erros, tipos=("pagina", "js")):
    for campo in ("titulo", "enunciado"):
        if not texto_ok(d.get(campo)):
            erros.append(f"{nome} desafio: falta {campo} em pt e en")
    for campo in ("inicial", "solucao"):
        if not str(d.get(campo, "")).strip():
            erros.append(f"{nome} desafio: falta {campo}")
    if d.get("tipo") not in tipos:
        erros.append(f"{nome} desafio: tipo deve ser um destes: {', '.join(tipos)}")
    elif d.get("tipo") in ("pagina", "interativo"):
        conferir_metas(d.get("checagens", []), nome, erros)
        if d["tipo"] == "interativo":
            conferir_interacoes(d.get("interacoes", []), nome, erros)
    elif d.get("tipo") == "js":
        if not str(d.get("saida", "")).strip():
            erros.append(f"{nome} desafio: falta a saída esperada")


GUIAS = {"silk", "milo", "luma", "nia"}


def conferir_projeto(pj, erros):
    nome = "projeto final"
    for campo in ("titulo", "enunciado"):
        if not texto_ok(pj.get(campo)):
            erros.append(f"{nome}: falta {campo} em pt e en")
    temas = pj.get("temas", [])
    if len(temas) < 2:
        erros.append(f"{nome}: menos de 2 lugares para escolher")
    for t in temas:
        if not texto_ok(t.get("nome")) or not texto_ok(t.get("inicial")):
            erros.append(f"{nome} tema {t.get('id')}: falta nome ou código inicial em pt e en")
    sol = pj.get("solucao")
    if not (texto_ok(sol) or (isinstance(sol, str) and sol.strip())):
        erros.append(f"{nome}: falta a solução")
    conferir_metas(pj.get("checagens", []), nome, erros)


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    erros, ids = [], []
    cidade = json.loads((CONTEUDO / "cidade.json").read_text(encoding="utf-8"))["mundos"]
    if len(cidade) != 10:
        erros.append(f"cidade.json deve ter os 10 mundos de Loom, tem {len(cidade)}")
    bairros = [b for m in cidade for b in m.get("bairros", [])]
    if len(set(bairros)) != len(bairros):
        erros.append("um bairro aparece em mais de um mundo")
    arquivos = sorted(f"{p.parent.name}/{p.name}" for pasta in ("html", "js") for p in (CONTEUDO / pasta).glob("[0-9]*.json"))
    if sorted(bairros) != arquivos:
        erros.append(f"cidade.json não lista exatamente os arquivos de conteudo/html e conteudo/js: {sorted(set(bairros) ^ set(arquivos))}")
    n_lic = n_ex = n_des = n_tr = n_ms = 0
    for k, mundo in enumerate(cidade, 1):
        onde_w = f"mundo {k} ({mundo.get('id')})"
        for campo in ("nome", "competencia", "resultado", "abertura"):
            if not texto_ok(mundo.get(campo)):
                erros.append(f"{onde_w}: falta {campo} em pt e en")
        if mundo.get("guia") not in GUIAS:
            erros.append(f"{onde_w}: guia desconhecido {mundo.get('guia')!r}")
        if not mundo.get("bairros"):
            erros.append(f"{onde_w}: mundo sem bairros")
        for nome in mundo.get("bairros", []):
            caminho = CONTEUDO / nome
            if not caminho.exists():
                continue
            m = json.loads(caminho.read_text(encoding="utf-8"))
            for campo in ("titulo", "descricao"):
                if not texto_ok(m.get(campo)):
                    erros.append(f"{nome}: falta {campo} em pt e en")
            for l in m["licoes"]:
                ids.append(l["id"])
                n_lic += 1
                onde = f'{nome} {l["id"]}'
                if not texto_ok(l.get("titulo")):
                    erros.append(f"{onde}: título sem pt e en")
                if not l.get("cartoes"):
                    erros.append(f"{onde}: lição sem cartão de explicação")
                for i, c in enumerate(l.get("cartoes", []), 1):
                    if not texto_ok(c.get("texto")):
                        erros.append(f"{onde} cartão {i}: texto sem pt e en")
                    if c.get("previa") is not None and not str(c["previa"]).strip():
                        erros.append(f"{onde} cartão {i}: prévia vazia")
                if len(l.get("exercicios", [])) < 3:
                    erros.append(f"{onde}: menos de 3 exercícios")
                for e in l.get("exercicios", []):
                    ids.append(e.get("id", "?"))
                    n_ex += 1
                    conferir_exercicio(e, f'{onde} {e.get("id")}', erros)
            d = m.get("desafio")
            if d:
                ids.append(d.get("id", "?"))
                n_des += 1
                conferir_desafio(d, nome, erros)
        for ms in mundo.get("missoes", []):
            ids.append(ms.get("id", "?"))
            n_ms += 1
            conferir_missao(ms, f"{onde_w} missão {ms.get('id')}", erros)
        tf = mundo.get("transferencia")
        if tf:
            ids.append(tf.get("id", "?"))
            n_tr += 1
            conferir_transferencia(tf, f"{onde_w} transferência", erros)
        elif not mundo.get("projeto"):
            erros.append(f"{onde_w}: falta a transferência (o desafio que dá o selo)")
        if mundo.get("projeto"):
            ids.append(mundo["projeto"].get("id", "?"))
            conferir_projeto(mundo["projeto"], erros)
    if not cidade or not cidade[-1].get("projeto"):
        erros.append("o último mundo precisa do projeto final")
    resumo = [f"{len(cidade)} mundos, {len(bairros)} bairros, {n_lic} lições, {n_des} desafios, {n_ms} missões, {n_tr} transferências, {n_ex} exercícios"]
    sw = (RAIZ / "sw.js").read_text(encoding="utf-8")
    for nome in ["cidade.json"] + bairros:
        if f'"conteudo/{nome}"' not in sw:
            erros.append(f"sw.js não guarda conteudo/{nome} para jogar sem internet (acrescente à lista BASICO)")
    repetidos = sorted({i for i in ids if ids.count(i) > 1})
    if repetidos:
        erros.append(f"ids repetidos: {repetidos}")
    publicados = PUBLICADOS.read_text(encoding="utf-8").split() if PUBLICADOS.exists() else []
    sumiram = [i for i in publicados if i not in ids]
    if sumiram:
        erros.append(f"ids já publicados sumiram (o progresso das pessoas usa esses ids; não apague nem renomeie): {sumiram}")
    novos = [i for i in ids if i not in publicados]
    if "--atualizar" in sys.argv and not erros:
        PUBLICADOS.write_text("\n".join(publicados + novos) + "\n", encoding="utf-8")
        print(f"{len(novos)} ids novos registrados em {PUBLICADOS.name}.")
    elif novos:
        print(f"{len(novos)} ids novos ainda não registrados (rode com --atualizar depois de conferir).")
    print("; ".join(resumo) + f". {len(erros)} problema(s).")
    for e in erros:
        print("  ✗ " + e)
    return 1 if erros else 0


if __name__ == "__main__":
    sys.exit(main())

"""Confere a estrutura do conteúdo de todas as trilhas antes de publicar.

- todo texto tem português e inglês;
- cada exercício tem o que o seu tipo precisa (a resposta certa existe, há blocos para montar...);
- desafios de página têm metas com descrição e seletor; desafios de JS têm a saída esperada;
- ids de lições e exercícios são únicos entre as trilhas;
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


def conferir_desafio(d, nome, erros):
    for campo in ("titulo", "enunciado"):
        if not texto_ok(d.get(campo)):
            erros.append(f"{nome} desafio: falta {campo} em pt e en")
    for campo in ("inicial", "solucao"):
        if not str(d.get(campo, "")).strip():
            erros.append(f"{nome} desafio: falta {campo}")
    if d.get("tipo") == "pagina":
        metas = d.get("checagens", [])
        if len(metas) < 2:
            erros.append(f"{nome} desafio: menos de 2 metas")
        for i, m in enumerate(metas, 1):
            if not texto_ok(m.get("descricao")) or not str(m.get("sel", "")).strip():
                erros.append(f"{nome} meta {i}: falta descrição (pt e en) ou seletor")
            extras = set(m) - {"descricao", "sel", "nao"}
            if len(extras - METAS) or len(extras) > 1:
                erros.append(f"{nome} meta {i}: tipo de conferência desconhecido ou mais de um: {sorted(extras)}")
    elif d.get("tipo") == "js":
        if not str(d.get("saida", "")).strip():
            erros.append(f"{nome} desafio: falta a saída esperada")
    else:
        erros.append(f"{nome} desafio: tipo deve ser 'pagina' ou 'js'")


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    erros, ids, resumo = [], [], []
    trilhas = json.loads((CONTEUDO / "trilhas.json").read_text(encoding="utf-8"))["trilhas"]
    for t in trilhas:
        if not texto_ok(t.get("titulo")):
            erros.append(f"trilha {t.get('id')}: título sem pt e en")
        pasta = CONTEUDO / t["id"]
        indice = json.loads((pasta / "indice.json").read_text(encoding="utf-8"))["mundos"]
        arquivos = sorted(p.name for p in pasta.glob("[0-9]*.json"))
        if sorted(indice) != arquivos:
            erros.append(f"{t['id']}/indice.json não lista exatamente os mundos da pasta: {sorted(set(indice) ^ set(arquivos))}")
        n_lic = n_ex = n_des = 0
        for nome in indice:
            m = json.loads((pasta / nome).read_text(encoding="utf-8"))
            onde_m = f"{t['id']}/{nome}"
            for campo in ("titulo", "descricao"):
                if not texto_ok(m.get(campo)):
                    erros.append(f"{onde_m}: falta {campo} em pt e en")
            for l in m["licoes"]:
                ids.append(l["id"])
                n_lic += 1
                onde = f'{onde_m} {l["id"]}'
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
                conferir_desafio(d, onde_m, erros)
        resumo.append(f"{t['id']}: {len(indice)} mundos, {n_lic} lições, {n_des} desafios, {n_ex} exercícios")
    sw = (RAIZ / "sw.js").read_text(encoding="utf-8")
    for t in trilhas:
        for nome in ["indice.json"] + json.loads((CONTEUDO / t["id"] / "indice.json").read_text(encoding="utf-8"))["mundos"]:
            if f'"conteudo/{t['id']}/{nome}"' not in sw:
                erros.append(f"sw.js não guarda conteudo/{t['id']}/{nome} para jogar sem internet (acrescente à lista BASICO)")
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

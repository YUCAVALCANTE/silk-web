#!/usr/bin/env python3
"""Gera ementa/index.html: o curso inteiro numa página, em português e inglês.

Lê conteudo/cidade.json e os bairros: cada mundo com a competência, o resultado,
os bairros com as lições, as missões e a transferência. Mesmo formato das páginas
de texto (privacidade, termos): as duas línguas na página, uma depois da outra.

Uso: python ferramentas/gerar_ementa.py            (escreve a página)
     python ferramentas/gerar_ementa.py --conferir (falha se estiver desatualizada)"""
import html, json, sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
URL = "https://yucavalcante.com/silk-web/ementa/"
ler = lambda c: json.loads((RAIZ / "conteudo" / c).read_text(encoding="utf-8"))
e = lambda s: html.escape(s, quote=False)
cidade = ler("cidade.json")
mundos = []
for m in cidade["mundos"]:
    m = dict(m, _bairros=[ler(b) for b in m["bairros"]])
    mundos.append(m)
n_lic = sum(len(b["licoes"]) for m in mundos for b in m["_bairros"])
n_ex = sum(len(l["exercicios"]) for m in mundos for b in m["_bairros"] for l in b["licoes"])

TX = {
    "pt": dict(h1="Ementa do curso de HTML, CSS e JavaScript grátis",
               intro=f"O Silk.web é um curso gratuito e open source em forma de jogo: você reconstrói Loom, uma cidade que perdeu os fios, aprendendo HTML, CSS e JavaScript do zero. São {len(mundos)} mundos, {n_lic} lições e {n_ex} exercícios, com desafios de prévia ao vivo, revisão espaçada e certificado com código de validação para quem conclui com uma conta. Sem instalar nada e sem cadastro obrigatório.",
               quem="<strong>Para quem é:</strong> quem nunca programou e quem quer revisar o básico de front-end. O curso fecha com um projeto: uma página sua, do seu jeito.",
               jogar="Começar o curso", mundo="Mundo", comp="Competência", res="Resultado", bairros="Bairros e lições",
               missao="Missão", transf="Situação nova", outro="Read in English"),
    "en": dict(h1="Free HTML, CSS and JavaScript course syllabus",
               intro=f"Silk.web is a free, open source course shaped like a game: you rebuild Loom, a city that lost its threads, learning HTML, CSS and JavaScript from scratch. It has {len(mundos)} worlds, {n_lic} lessons and {n_ex} exercises, with live-preview challenges, spaced review and a certificate with a validation code for people who finish with an account. Nothing to install and no sign-up required.",
               quem="<strong>Who it is for:</strong> people who have never coded and people who want to review front-end basics. The course ends with a project: a page of your own, your way.",
               jogar="Start the course", mundo="World", comp="Skill", res="Result", bairros="Districts and lessons",
               missao="Mission", transf="New situation", outro="Ler em português"),
}


def artigo(lg):
    t = TX[lg]
    partes = [f'<article id="{lg}" lang="{"pt-BR" if lg == "pt" else "en"}">', f"<h1>{t['h1']}</h1>",
              f"<p>{e(t['intro'])}</p>", f"<p>{t['quem']}</p>", f'<p><a class="botao" href="../">{t["jogar"]}</a></p>']
    for i, m in enumerate(mundos, 1):
        partes.append(f"<h2>{t['mundo']} {i}: {e(m['nome'][lg])}</h2>")
        partes.append(f"<p><strong>{t['comp']}:</strong> {e(m['competencia'][lg])}. <strong>{t['res']}:</strong> {e(m['resultado'][lg])}.</p>")
        itens = "".join(f"<li><strong>{e(b['titulo'][lg])}</strong>: {e(' · '.join(l['titulo'][lg] for l in b['licoes']))}</li>" for b in m["_bairros"])
        partes.append(f"<h3>{t['bairros']}</h3><ul>{itens}</ul>")
        for ms in m.get("missoes", []):
            partes.append(f"<p><strong>{t['missao']}:</strong> {e(ms['titulo'][lg])}</p>")
        if m.get("transferencia"):
            partes.append(f"<p><strong>{t['transf']}:</strong> {e(m['transferencia']['titulo'][lg])}</p>")
    partes.append(f'<p><a class="botao" href="../">{t["jogar"]}</a></p></article>')
    return "\n".join(partes)


ld = {"@context": "https://schema.org", "@type": "Course", "name": "Curso de HTML, CSS e JavaScript grátis · Silk.web",
      "description": f"Ementa do Silk.web: {len(mundos)} mundos, {n_lic} lições e {n_ex} exercícios de HTML, CSS e JavaScript, do zero e jogando.",
      "url": URL, "inLanguage": ["pt-BR", "en"], "isAccessibleForFree": True, "educationalLevel": "Iniciante",
      "provider": {"@type": "Organization", "name": "Code Fauna", "url": "https://yucavalcante.com/code-fauna/"},
      "syllabusSections": [{"@type": "Syllabus", "name": f"Mundo {i}: {m['nome']['pt']}", "description": m["competencia"]["pt"]}
                           for i, m in enumerate(mundos, 1)]}
desc = f"Ementa completa do Silk.web, curso de HTML, CSS e JavaScript grátis e jogando: {len(mundos)} mundos, {n_lic} lições e {n_ex} exercícios, do HTML semântico ao JavaScript."
pagina = f"""<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<!-- Gerado por ferramentas/gerar_ementa.py a partir de conteudo/. Não edite à mão. -->
<title>Ementa do curso de HTML, CSS e JavaScript grátis · Silk.web</title>
<meta name="description" content="{html.escape(desc)}">
<meta name="theme-color" content="#2a2046">
<link rel="icon" href="../img/icone.svg" type="image/svg+xml">
<link rel="canonical" href="{URL}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Silk.web">
<meta property="og:title" content="Ementa do curso de HTML, CSS e JavaScript grátis · Silk.web">
<meta property="og:description" content="{html.escape(desc)}">
<meta property="og:url" content="{URL}">
<meta property="og:image" content="https://yucavalcante.com/silk-web/img/og.png">
<meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Nunito:wght@800&display=swap">
<link rel="stylesheet" href="../css/paginas.css">
<script type="application/ld+json">
{json.dumps(ld, ensure_ascii=False, indent=1)}
</script>
</head>
<body>
<header><span class="topo-esq"><a class="voltar-cf" href="/code-fauna/" aria-label="Voltar para a Code Fauna / Back to Code Fauna"><span aria-hidden="true">&lt;</span><span class="voltar-tx" aria-hidden="true"> Code Fauna</span></a><a href="../">Silk.web</a></span><nav class="idioma" aria-label="Idioma / Language"><a href="#pt" lang="pt-BR">Português</a> · <a href="#en" lang="en">English</a></nav></header>
<main>
{artigo("pt")}
{artigo("en")}
</main>
</body>
</html>
"""
arq = RAIZ / "ementa" / "index.html"
if "--conferir" in sys.argv:
    if not arq.exists() or arq.read_text(encoding="utf-8") != pagina:
        print("ementa/index.html desatualizada: rode python ferramentas/gerar_ementa.py"); sys.exit(1)
    print("ementa/index.html em dia com o conteúdo."); sys.exit(0)
arq.parent.mkdir(exist_ok=True)
arq.write_text(pagina, encoding="utf-8")
print(f"ementa/index.html: {len(mundos)} mundos, {n_lic} lições, {n_ex} exercícios.")

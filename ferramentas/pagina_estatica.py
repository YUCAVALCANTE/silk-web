#!/usr/bin/env python3
"""Escreve no index.html o texto que o Google lê antes do JavaScript rodar.

O jogo é montado por JavaScript, então sem isto o index.html fica quase vazio para buscadores.
Este script gera, a partir de conteudo/, dois blocos entre marcadores no index.html:
  - <!-- curso:inicio --> ... <!-- curso:fim -->: dados estruturados Course (schema.org), no <head>;
  - <!-- estatico:inicio --> ... <!-- estatico:fim -->: h1, o que o curso ensina, para quem é e a
    lista dos 10 mundos, dentro de <div id="app">. O jogo troca esse bloco quando carrega.
Padrão de SEO da Code Fauna: docs/seo-dos-jogos.md no repositório code-fauna.

Uso: python ferramentas/pagina_estatica.py            (atualiza o index.html)
     python ferramentas/pagina_estatica.py --conferir (falha se o index.html estiver desatualizado)"""
import json, re, sys, html
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
URL = "https://yucavalcante.com/silk-web/"
ler = lambda c: json.loads((RAIZ / "conteudo" / c).read_text(encoding="utf-8"))
cidade = ler("cidade.json")
mundos = []
licoes = exercicios = 0
for m in cidade["mundos"]:
    bairros = [ler(b) for b in m["bairros"]]
    licoes += sum(len(b["licoes"]) for b in bairros)
    exercicios += sum(len(l["exercicios"]) for b in bairros for l in b["licoes"])
    mundos.append((m["nome"]["pt"], m["competencia"]["pt"], [b["titulo"]["pt"] for b in bairros]))
esc = lambda s: html.escape(s, quote=False)

itens = "\n".join(
    f'    <li><h3>{i}. {esc(n)}: {esc(c)}</h3><p>{esc(" · ".join(bs))}.</p></li>'
    for i, (n, c, bs) in enumerate(mundos, 1))
estatico = f"""<!-- estatico:inicio -->
<main class="wrap estatico">
  <h1>Curso de HTML, CSS e JavaScript grátis, jogando</h1>
  <p class="lema">Silk.web · Learn to weave the web.</p>
  <p>Aprenda HTML, CSS e JavaScript do zero reconstruindo Loom, uma cidade que perdeu os fios. Cada lição tem uma ideia nova, exemplos e exercícios curtos; cada bairro termina num desafio com prévia ao vivo, e o curso fecha com um projeto: uma página sua, do seu jeito.</p>
  <p>São {len(mundos)} mundos, {licoes} lições e {exercicios} exercícios, em português e inglês. É grátis, open source, sem cadastro obrigatório, sem vidas e sem pressa. Feito para quem nunca programou e para quem quer revisar o básico de front-end.</p>
  <h2>O que você vai aprender</h2>
  <ol class="estatico-mundos">
{itens}
  </ol>
  <p><a href="ementa/">Ver a ementa completa, com todas as lições</a></p>
  <p><a class="btn grande" href="./">Começar o curso grátis</a></p>
  <noscript><p>O jogo precisa de JavaScript ligado no navegador.</p></noscript>
</main>
<!-- estatico:fim -->"""

curso = {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": "Curso de HTML, CSS e JavaScript grátis, jogando · Silk.web",
    "description": f"Aprenda HTML, CSS e JavaScript do zero jogando: {len(mundos)} mundos, {licoes} lições e {exercicios} exercícios com prévia ao vivo, em português e inglês.",
    "url": URL,
    "inLanguage": ["pt-BR", "en"],
    "isAccessibleForFree": True,
    "educationalLevel": "Iniciante",
    "teaches": ["HTML", "CSS", "JavaScript", "acessibilidade na web", "DOM"],
    "image": URL + "img/og.png",
    "provider": {"@type": "Organization", "name": "Code Fauna", "url": "https://yucavalcante.com/code-fauna/"},
    "author": {"@type": "Person", "name": "Yury Cavalcante", "url": "https://yucavalcante.com/"},
    "offers": {"@type": "Offer", "price": 0, "priceCurrency": "BRL", "category": "Free"},
    "hasCourseInstance": {"@type": "CourseInstance", "courseMode": "Online", "courseWorkload": "PT15H"},
    "syllabusSections": [{"@type": "Syllabus", "name": f"Mundo {i}: {n}", "description": f"{c}: {' · '.join(bs)}"}
                         for i, (n, c, bs) in enumerate(mundos, 1)],
}
bloco_curso = ('<!-- curso:inicio -->\n<script type="application/ld+json">\n'
               + json.dumps(curso, ensure_ascii=False, indent=1) + '\n</script>\n<!-- curso:fim -->')

arq = RAIZ / "index.html"
atual = arq.read_text(encoding="utf-8")
novo = re.sub(r"<!-- estatico:inicio -->.*?<!-- estatico:fim -->", lambda _: estatico, atual, flags=re.S)
novo = re.sub(r"<!-- curso:inicio -->.*?<!-- curso:fim -->", lambda _: bloco_curso, novo, flags=re.S)
if "--conferir" in sys.argv:
    if novo != atual:
        print("index.html desatualizado: rode python ferramentas/pagina_estatica.py"); sys.exit(1)
    print("index.html em dia com o conteúdo."); sys.exit(0)
arq.write_text(novo, encoding="utf-8")
print(f"index.html atualizado: {len(mundos)} mundos, {licoes} lições, {exercicios} exercícios.")

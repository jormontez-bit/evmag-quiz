"""Capas dos Jogos EVMag no estilo dos cartões das Ferramentas (fundo azul-claro, círculo branco, traço #24508F)."""
import subprocess, os

FONT = "node_modules/@fontsource/montserrat/files/montserrat-latin-800-normal.woff2"
S = 'stroke="#24508F" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"'

FUNDO = '''<defs><pattern id="quad" width="64" height="64" patternUnits="userSpaceOnUse">
    <rect x="4" y="4" width="56" height="56" rx="8" fill="none" stroke="#BFE6D2" stroke-width="2"/></pattern></defs>
  <rect width="1200" height="800" fill="#D5F0E2"/>
  <rect width="1200" height="800" fill="url(#quad)"/>
  <circle cx="600" cy="400" r="372" fill="#E9F8F0"/>
  <circle cx="600" cy="400" r="360" fill="#FFFFFF"/>'''

def quiz(x, y):
    # cartão de pergunta com três opções; a primeira certa
    return f'''<g transform="translate({x},{y})" {S}>
    <rect x="0" y="0" width="250" height="320" rx="22" fill="#FFFFFF"/>
    <circle cx="125" cy="62" r="34" fill="#E4EFFA"/>
    <path d="M112 52 Q112 38 125 38 Q139 38 139 51 Q139 60 128 65 Q125 67 125 74" fill="none" stroke-width="8"/>
    <circle cx="125" cy="86" r="4.5" fill="#24508F" stroke="none"/>
    <rect x="30" y="128" width="190" height="44" rx="22" fill="#E3F5EA" stroke="#3BAA5C"/>
    <circle cx="56" cy="150" r="9" fill="#3BAA5C" stroke="none"/>
    <rect x="76" y="144" width="110" height="12" rx="6" fill="#3BAA5C" stroke="none" opacity=".45"/>
    <rect x="30" y="188" width="190" height="44" rx="22" fill="#FFFFFF"/>
    <circle cx="56" cy="210" r="9" fill="#9DB7D9" stroke="none"/>
    <rect x="76" y="204" width="90" height="12" rx="6" fill="#DCE8F6" stroke="none"/>
    <rect x="30" y="248" width="190" height="44" rx="22" fill="#FFFFFF"/>
    <circle cx="56" cy="270" r="9" fill="#9DB7D9" stroke="none"/>
    <rect x="76" y="264" width="120" height="12" rx="6" fill="#DCE8F6" stroke="none"/>
  </g>'''

def selo(x, y):
    return f'''<g transform="translate({x},{y})" {S}>
    <circle cx="0" cy="0" r="46" fill="#FFFFFF"/>
    <path d="M-20 1 L-6 16 L22 -14" fill="none" stroke="#3BAA5C" stroke-width="11"/>
  </g>'''

def grelha(x, y, c=56):
    # EVMAG na vertical a cruzar JOGOS na horizontal, no G
    casas = [(2, r, l) for r, l in enumerate("EVMA")] + [(i, 4, l) for i, l in enumerate("JOGOS")]
    out = [f'<g transform="translate({x},{y})">']
    for col, row, letra in casas:
        cx, cy = col * c, row * c
        fundo = "#E3F5EA" if (col, row) == (2, 4) else "#FFFFFF"
        out.append(f'<rect x="{cx}" y="{cy}" width="{c}" height="{c}" rx="8" fill="{fundo}" stroke="#24508F" stroke-width="7" stroke-linejoin="round"/>')
        cor = "#3BAA5C" if (col, row) == (2, 4) else "#1F3E73"
        out.append(f'<text x="{cx + c/2}" y="{cy + c/2 + 12}" text-anchor="middle" font-family="Mont" font-weight="800" font-size="32" fill="{cor}">{letra}</text>')
    # raio amarelo, sinal elétrico, no canto da grelha
    out.append(f'<g transform="translate({4*c-6},{c-10}) scale(1.5)"><path d="M22 0 L0 31 L18 31 L8 54 L34 20 L16 20 Z" fill="#F2C230" stroke="#24508F" stroke-width="4" stroke-linejoin="round"/></g>')
    out.append('</g>')
    return "\n".join(out)

def svg(corpo, texto=None, escala=None):
    ilu = corpo if not escala else f'<g transform="{escala}">{corpo}</g>'
    txt = ""
    if texto:
        linhas = texto if isinstance(texto, list) else [texto]
        base = 660 if len(linhas) == 1 else 642
        txt = '<g font-family="Mont" font-weight="800" fill="#1F3E73" text-anchor="middle">' + "".join(
            f'<text x="600" y="{base + i*52}" font-size="44" letter-spacing="0.5">{l}</text>' for i, l in enumerate(linhas)) + "</g>"
    return f'''<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:'Mont';font-weight:800;src:url('{FONT}') format('woff2')}}
html,body{{margin:0;padding:0}}svg{{display:block}}</style></head><body>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">{FUNDO}{ilu}{txt}</svg></body></html>'''

# grelha 5x5 casas de 56 = 280; o G (casa partilhada) fica na coluna 2
JOGOS = quiz(300, 230) + grelha(610, 270) + selo(545, 470)
QUIZ = quiz(475, 240) + selo(712, 500)
CRUZ = grelha(460, 260)

pecas = {
    "jogos-evmag": svg(JOGOS),
    "jogos-evmag-letring": svg(JOGOS, "JOGOS EVMAG", "translate(120,20) scale(0.8)"),
    "quiz-evmag": svg(QUIZ),
    "cruzadas-da-semana": svg(CRUZ),
}
for nome, html in pecas.items():
    open(f"{nome}.html", "w").write(html)
    subprocess.run(["google-chrome", "--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
                    "--window-size=1200,800", f"--screenshot={os.path.abspath(nome)}.png", f"file://{os.path.abspath(nome)}.html"],
                   check=True, capture_output=True)
    subprocess.run(["convert", f"{nome}.png", "-quality", "88", f"{nome}.webp"], check=True)
    print(nome, os.path.getsize(f"{nome}.webp"))

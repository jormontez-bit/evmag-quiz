// Gera o cartão das Palavras Cruzadas para as redes (1080 x 1350, PNG) com a grelha vazia da edição N,
// igual à que o site mostra (usa a mesma função de montagem do cruzadas.js).
// Uso: npm i --no-save @fontsource/montserrat@5 && node scripts/cartao-cruzadas.mjs N
// Resultado: imagens/cruzadas-N.png
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";

const N = Number(process.argv[2]);
if (!N) { console.error("Indica o número da edição."); process.exit(1); }
const ED = JSON.parse(readFileSync(`cruzadas/${N}.json`, "utf8"));

// Funções de montagem copiadas do motor do site, para a grelha ser exatamente a mesma.
const motor = readFileSync("cruzadas.js", "utf8");
const nucleo = motor.slice(motor.indexOf("function rng"), motor.indexOf("function el("));
const { layout, norm } = new Function(nucleo + "\nreturn { layout, norm };")();

const items = ED.palavras.map((x) => ({ a: norm(x.palavra), p: x.palavra, u: x.url })).filter((x) => x.a.length > 1);
const todas = items.every((x) => x.u);
const L = layout(items, (N || 1) * 7919 + items.length);
const W = L.pl.map((p) => ({ a: p.o.a, r: p.r, c: p.c, d: p.d }));
const casas = new Set(), num = {};
for (const w of W) for (let i = 0; i < w.a.length; i++) casas.add(`${w.r + (w.d === "D" ? i : 0)},${w.c + (w.d === "A" ? i : 0)}`);
let n = 0;
for (let r = 0; r < L.H; r++) for (let c = 0; c < L.W; c++) if (W.some((w) => w.r === r && w.c === c)) num[`${r},${c}`] = ++n;

const AREA_W = 920, AREA_H = 760, TOPO = 330;
const cel = Math.floor(Math.min(AREA_W / L.W, AREA_H / L.H));
const ox = (1080 - cel * L.W) / 2, oy = TOPO + (AREA_H - cel * L.H) / 2;
let grelha = "";
for (const k of casas) {
  const [r, c] = k.split(",").map(Number), x = ox + c * cel, y = oy + r * cel;
  grelha += `<rect x="${x + 2}" y="${y + 2}" width="${cel - 4}" height="${cel - 4}" rx="${Math.round(cel / 9)}" fill="#FFFFFF" stroke="#24508F" stroke-width="${Math.max(3, Math.round(cel / 14))}"/>`;
  if (num[k]) grelha += `<text x="${x + 7}" y="${y + Math.round(cel * 0.32)}" font-family="Mont" font-weight="800" font-size="${Math.round(cel * 0.24)}" fill="#55657A">${num[k]}</text>`;
}
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const fonte = resolve("node_modules/@fontsource/montserrat/files/montserrat-latin-800-normal.woff2");
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:'Mont';font-weight:800;src:url('file://${fonte}') format('woff2')}
html,body{margin:0}svg{display:block}</style></head><body>
<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350">
<defs><pattern id="q" width="60" height="60" patternUnits="userSpaceOnUse"><rect x="4" y="4" width="52" height="52" rx="8" fill="none" stroke="#BFE6D2" stroke-width="2"/></pattern></defs>
<rect width="1080" height="1350" fill="#D5F0E2"/><rect width="1080" height="1350" fill="url(#q)"/>
<rect x="60" y="60" width="960" height="230" rx="28" fill="#0F172A"/>
<text x="110" y="128" font-family="Mont" font-weight="800" font-size="30" fill="#02B169">EVMAG · JOGOS</text>
<text x="108" y="200" font-family="Mont" font-weight="800" font-size="66" fill="#FFFFFF" letter-spacing="-1">Palavras Cruzadas</text>
<text x="110" y="252" font-family="Mont" font-weight="800" font-size="28" fill="#CBD5E1">Edição ${N} · ${esc(ED.periodo)}</text>
<rect x="60" y="${TOPO - 20}" width="960" height="${AREA_H + 40}" rx="28" fill="#FFFFFF" opacity=".55"/>
${grelha}
<rect x="60" y="1150" width="960" height="140" rx="28" fill="#FFFFFF"/>
<text x="540" y="1212" text-anchor="middle" font-family="Mont" font-weight="800" font-size="34" fill="#1F3E73">${W.length} palavras${todas ? " das notícias da semana" : ": a semana elétrica e não só"}</text>
<text x="540" y="1260" text-anchor="middle" font-family="Mont" font-weight="800" font-size="30" fill="#037A4B">evmag.pt/jogos/cruzadas</text>
</svg></body></html>`;
mkdirSync("imagens", { recursive: true });
writeFileSync("/tmp/cartao-cruzadas.html", html);
execFileSync("google-chrome", ["--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars", "--allow-file-access-from-files",
  "--window-size=1080,1350", `--screenshot=${resolve(`imagens/cruzadas-${N}.png`)}`, "file:///tmp/cartao-cruzadas.html"], { stdio: "ignore" });
console.log(`imagens/cruzadas-${N}.png: ${W.length} de ${items.length} palavras (${items.filter((x) => x.u).length} com notícia), grelha ${L.H} x ${L.W}`);
if (W.length < items.length) console.log("Ficaram de fora: " + items.filter((x) => !W.some((w) => w.a === x.a)).map((x) => x.p).join(", "));
if (Math.max(L.H, L.W) > 16) console.log("Grelha com mais de 16 casas de lado: tira uma palavra sem notícia (de preferência das mais compridas) e repete.");

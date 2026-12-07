// Recolhe os artigos publicados no evmag.pt nos últimos 8 dias (API REST do WordPress)
// e grava um ficheiro por dia de publicação (hora de Lisboa) em fontes/AAAA-MM-DD.json.
import { writeFileSync, mkdirSync } from "node:fs";

const SITE = "https://evmag.pt/wp-json/wp/v2";
const UA = { "User-Agent": "EVMag-Quiz/1.0 (+https://evmag.pt)", Accept: "application/json" };

const lisboa = (iso) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Lisbon", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(iso));

function texto(html) {
  return html
    .replace(/<(script|style|svg|noscript)[\s\S]*?<\/\1>/gi, "")
    .replace(/<\/(p|h[1-6]|li|tr|div|blockquote|figcaption)>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/t[dh]>/gi, " | ")
    .replace(/<[^>]+>/g, "")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
    .replace(/[ \t]+/g, " ").replace(/\n\s*\n+/g, "\n").trim();
}

async function json(url) {
  for (let i = 0; i < 3; i++) {
    const r = await fetch(url, { headers: UA });
    if (r.ok) return r.json();
    await new Promise((s) => setTimeout(s, 3000));
  }
  throw new Error("Falhou: " + url);
}

const depois = new Date(Date.now() - 8 * 864e5).toISOString();
const posts = await json(`${SITE}/posts?after=${depois}&per_page=50&orderby=date&order=desc&_fields=id,date_gmt,link,title,content,categories`);
const catIds = [...new Set(posts.flatMap((p) => p.categories))];
const cats = catIds.length ? await json(`${SITE}/categories?include=${catIds.join(",")}&per_page=100&_fields=id,name`) : [];
const nomeCat = Object.fromEntries(cats.map((c) => [c.id, texto(c.name)]));

const porDia = {};
for (const p of posts) {
  const dia = lisboa(p.date_gmt + "Z");
  (porDia[dia] ||= []).push({
    titulo: texto(p.title.rendered),
    url: p.link,
    publicado: p.date_gmt + "Z",
    categorias: p.categories.map((c) => nomeCat[c]).filter(Boolean),
    texto: texto(p.content.rendered),
  });
}
mkdirSync("fontes", { recursive: true });
for (const [dia, artigos] of Object.entries(porDia)) {
  artigos.sort((a, b) => a.publicado.localeCompare(b.publicado));
  writeFileSync(`fontes/${dia}.json`, JSON.stringify({ dia, recolhido: new Date().toISOString(), artigos }, null, 1) + "\n");
}
// Ensaios (todos os mais recentes, sem limite de data): primeira reserva do quiz
// quando o dia tem menos de 5 artigos elegíveis. Grava fontes/ensaios.json.
const todasCats = await json(`${SITE}/categories?per_page=100&_fields=id,name,slug`);
const catEnsaio = todasCats.filter((c) => /^(ensaio|review|test-?drive)/i.test(c.slug) || /^(ensaio|review|test drive)/i.test(texto(c.name)));
if (catEnsaio.length) {
  const ens = await json(`${SITE}/posts?categories=${catEnsaio.map((c) => c.id).join(",")}&per_page=60&orderby=date&order=desc&_fields=id,date_gmt,link,title,content,categories`);
  const nomes = Object.fromEntries(todasCats.map((c) => [c.id, texto(c.name)]));
  const ensaios = ens.map((p) => ({
    titulo: texto(p.title.rendered),
    url: p.link,
    publicado: p.date_gmt + "Z",
    categorias: p.categories.map((c) => nomes[c]).filter(Boolean),
    texto: texto(p.content.rendered),
  }));
  writeFileSync("fontes/ensaios.json", JSON.stringify({ recolhido: new Date().toISOString(), categorias: catEnsaio.map((c) => texto(c.name)), artigos: ensaios }, null, 1) + "\n");
  console.log(`ensaios: ${ensaios.length} (${catEnsaio.map((c) => c.slug).join(", ")})`);
} else {
  console.log("ensaios: categoria não encontrada");
}
console.log(Object.entries(porDia).map(([d, a]) => `${d}: ${a.length}`).join("\n"));

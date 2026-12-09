// Exporta todos os artigos do evmag.pt (API REST do WordPress) para classificar as etiquetas temáticas.
// Só lê; não grava nada no site. Grava artigos/todos.json e artigos/etiquetas.json no ramo `artigos`.
import { writeFileSync, mkdirSync } from "node:fs";

const SITE = "https://evmag.pt/wp-json/wp/v2";
const UA = { "User-Agent": "EVMag-Quiz/1.0 (+https://evmag.pt)", Accept: "application/json" };

function texto(html) {
  return (html || "")
    .replace(/<(script|style|svg|noscript|audio|figure)[\s\S]*?<\/\1>/gi, "")
    .replace(/<\/(p|h[1-6]|li|div)>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
    .replace(/\s+/g, " ").trim();
}

async function pedir(url) {
  for (let i = 0; i < 4; i++) {
    const r = await fetch(url, { headers: UA });
    if (r.ok) return { dados: await r.json(), paginas: +(r.headers.get("x-wp-totalpages") || 1) };
    if (r.status === 400) return { dados: [], paginas: 0 }; // página para lá do fim
    await new Promise((s) => setTimeout(s, 4000));
  }
  throw new Error("Falhou: " + url);
}

async function tudo(base) {
  const out = [];
  let pag = 1, total = 1;
  do {
    const { dados, paginas } = await pedir(`${base}&page=${pag}`);
    out.push(...dados);
    total = paginas;
    pag++;
  } while (pag <= total);
  return out;
}

const etiquetas = await tudo(`${SITE}/tags?per_page=100&_fields=id,name,slug,count`);
const categorias = await tudo(`${SITE}/categories?per_page=100&_fields=id,name,slug,count`);
const posts = await tudo(`${SITE}/posts?per_page=50&orderby=date&order=desc&_fields=id,date_gmt,link,title,excerpt,content,tags,categories`);

const artigos = posts.map((p) => ({
  id: p.id,
  data: (p.date_gmt || "").slice(0, 10),
  titulo: texto(p.title?.rendered),
  url: p.link,
  categorias: p.categories,
  etiquetas: p.tags,
  excerto: texto(p.excerpt?.rendered).slice(0, 400),
  inicio: texto(p.content?.rendered).replace(/Ouve o resumo do artigo:.*?Resumo/, "").slice(0, 700),
}));

mkdirSync("artigos", { recursive: true });
writeFileSync("artigos/todos.json", JSON.stringify({ exportado: new Date().toISOString(), total: artigos.length, artigos }, null, 1) + "\n");
writeFileSync("artigos/etiquetas.json", JSON.stringify({ etiquetas: etiquetas.map((t) => ({ ...t, name: texto(t.name) })), categorias }, null, 1) + "\n");
console.log(`artigos: ${artigos.length}, etiquetas: ${etiquetas.length}, categorias: ${categorias.length}`);

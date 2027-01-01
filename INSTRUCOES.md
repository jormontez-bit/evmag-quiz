# Quiz EVMag: instruções para a tarefa noturna

Lidas todas as noites pela tarefa agendada que prepara o quiz (21h30, Lisboa). O quiz aprovado aparece no site às 7h00 do dia seguinte. O Jorge Montez (diretor do EVMag) aprova antes de publicar.

## Peças

- `quiz.js`: motor da página do quiz no evmag.pt (GitHub Pages).
- `quiz/AAAA-MM-DD.json`: um quiz por dia de notícias. `quiz/indice.json`: `{"quizzes": [{"data": "AAAA-MM-DD", "publicar": "…"}]}`, do mais recente para o mais antigo. `publicar` é a hora a partir da qual o quiz aparece no site, em ISO com fuso (por exemplo `2026-12-08T07:00:00Z` no inverno, `2027-06-09T06:00:00Z` no verão, ambos 7h00 em Lisboa). O site mostra como quiz do dia o mais recente cuja hora já passou e os restantes em acordeão. `quiz/atual.json`: cópia do mais recente (compatibilidade).
- `cruzadas.js`, `cruzadas/indice.json` e `cruzadas/N.json`: as Cruzadas da semana (não são tratadas por esta tarefa).
- `pendente/AAAA-MM-DD.json`: quiz preparado, à espera de aprovação.
- `usadas.json`: URLs de artigos já usados em quizzes publicados (não repetir).
- Ramo `fontes`: `fontes/AAAA-MM-DD.json` com os artigos publicados em cada dia (hora de Lisboa), recolhidos por uma GitHub Action às 20h05 UTC. Cada artigo tem `titulo`, `url`, `publicado`, `categorias` e `texto` (texto integral).

## Preparar o quiz (todas as noites)

Há quiz todos os dias, incluindo fins de semana e feriados (decisão do Jorge, 7/12/2026). Nunca deixar de preparar o quiz por falta de notícias do dia.

1. Clonar o repositório e o ramo `fontes`. Dia D = hoje (Lisboa). Se `fontes/D.json` não existir ou for anterior às 20h de hoje, disparar a Action `fontes.yml` (workflow_dispatch) e esperar até 5 minutos. Se continuar sem ficheiro, considerar que não houve artigos publicados em D e seguir para a reserva do passo 2.
2. Artigos elegíveis: os de D; excluir categoria "Opinião", artigos sem factos verificáveis e URLs que já estejam em `usadas.json`. Se houver menos de 5 elegíveis, completar com a reserva, por esta ordem (decisão do Jorge, 26/12/2026):
   1. Começar sempre pelo ensaio: o mais recente de `fontes/ensaios.json` (ramo `fontes`, atualizado pela mesma Action). O ensaio pode repetir, mesmo que o URL já esteja em `usadas.json`; não repetir é só a pergunta: procurar o URL em `quiz/*.json` e perguntar sobre outro facto. Num ensaio, perguntar só sobre factos escritos no texto (preço, bateria, potência, carregamento, dimensões, versões), nunca sobre a opinião ou a nota do ensaio.
   2. Depois, todas as notícias são reserva, qualquer que seja a data, da mais recente para a mais antiga, desde que o URL não esteja em `usadas.json`: primeiro `fontes/*.json` (texto integral, cerca de 21 dias); a seguir, `artigos/todos.json` no ramo `artigos` (exportação de todos os artigos, gerada pela Action `exportar-artigos.yml`). Nessa exportação, o campo `inicio` tem só os primeiros 700 caracteres do texto: perguntar e explicar apenas com o que lá está escrito.
   Mesmo com artigos mais antigos, `data` continua a ser D.
3. Escrever 5 perguntas, idealmente de 5 artigos diferentes (no máximo 2 do mesmo artigo).

## Regras das perguntas

- Português de Portugal, AO90, tratamento por "tu". Nunca usar travessões. Aspas «».
- A resposta certa tem de estar escrita no texto do artigo, tal como está. Nada de memória, nada de cálculos, nada de estimativas. Se o artigo tiver dois valores para a mesma coisa (por exemplo, comunicado e MOBI.Data), não perguntar sobre esse valor.
- Perguntar sobre o essencial da notícia (o que um leitor atento retém), não sobre pormenores obscuros.
- 4 opções, curtas, do mesmo tipo e plausíveis. Distratores numéricos claramente diferentes da resposta (não 19,6% contra 19,4%). Nenhum distrator pode ser também verdadeiro segundo o artigo.
- Variar a posição da resposta certa (0 a 3); não repetir a mesma posição em mais de 2 perguntas do dia.
- `explicacao`: 1 ou 2 frases, com factos do artigo, que acrescentem contexto à resposta.
- `categoria`, uma de: Mercado, Carregamento, Tecnologia, Lançamentos, Indústria, Legislação, Fórmula E, Preços.
- O EVMag cobre só elétricos a bateria: não fazer perguntas sobre híbridos plug-in.
- Não fazer perguntas sobre o Tesla Assisted Driving (decisão do Jorge, 1/1/2027): excluir dos elegíveis e da reserva todos os artigos sobre o tema.
- Preços em Portugal com IVA, tal como no artigo.
- `titulo` e `url` exatamente como no ficheiro de fontes.

## Formato

```json
{
  "data": "AAAA-MM-DD",
  "perguntas": [
    {
      "categoria": "Mercado",
      "pergunta": "…?",
      "opcoes": ["…", "…", "…", "…"],
      "certa": 2,
      "explicacao": "…",
      "titulo": "…",
      "url": "https://evmag.pt/…/"
    }
  ]
}
```

`data` é o dia D (o dia das notícias). O site mostra "Notícias de [dia D]".

## Verificação antes de enviar ao Jorge

Para cada pergunta, voltar ao texto do artigo e confirmar: a resposta está lá escrita; nenhum distrator é verdadeiro; a explicação não acrescenta nada que não esteja no artigo; ortografia e regras acima. Validar o JSON.

## Publicação (automática desde 9/12/2026)

Decisão do Jorge (9/12/2026): o quiz publica-se sem aprovação. A responsabilidade pela qualidade é de quem o prepara, por isso a verificação acima é obrigatória e feita com código: para cada pergunta, encontrar no texto do artigo a frase com a resposta certa e confirmar que nenhum distrator é verdadeiro. Uma pergunta cuja resposta não esteja escrita no artigo nunca é publicada: substitui-se.

1. Gravar `quiz/D.json` e `quiz/atual.json`, pôr `{"data": D, "publicar": 7h00 de Lisboa do dia seguinte a D}` no início de `quiz/indice.json` (sem duplicar), acrescentar os URLs a `usadas.json`, commit e push para `main`, e confirmar o push com `git ls-remote`.
2. Deixar uma mensagem curta com as 5 perguntas (certa assinalada, artigo) e a hora de entrada no site. Não pedir aprovação nem esperar resposta.
3. Se o Jorge pedir correções ou que o quiz seja retirado, aplicar e voltar a publicar.
4. Verificação das 7h05 (tarefa "Quiz EVMag: verificação das 7h"): se faltar o quiz do dia anterior, ou houver um ficheiro antigo em `pendente/`, prepara-o ou volta a verificá-lo e publica-o logo (hora de publicação = hora atual). Se estiver tudo publicado, não faz nada.
5. A pasta `pendente/` deixou de ser usada no fluxo normal.

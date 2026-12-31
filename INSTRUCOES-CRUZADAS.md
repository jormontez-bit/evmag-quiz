# Palavras Cruzadas: instruções para a tarefa de sexta-feira

Lidas pela tarefa agendada que prepara as Palavras Cruzadas à sexta-feira à noite. O Jorge Montez (diretor do EVMag) aprova antes de publicar. A edição aparece no site e nas redes no sábado às 7h00 (Lisboa).

## Ficheiros
- `cruzadas/N.json`: `{"edicao": N, "periodo": "7 a 11 de dezembro de 2026", "palavras": [{"palavra": "Colónia", "pista": "…", "url": "https://evmag.pt/…/"}, {"palavra": "Ampere", "pista": "…"}]}`. As palavras de conhecimento geral não levam `url`: o jogo não lhes mostra link para notícia.
- `cruzadas/indice.json`: lista `edicoes`, da mais recente para a mais antiga, com `{"n": N, "periodo": "…", "publicar": "AAAA-MM-DDT07:00:00Z"}`. `publicar` é sábado às 7h00 de Lisboa em UTC (`…T07:00:00Z` no inverno, `…T06:00:00Z` no verão). O site só mostra a edição a partir dessa hora.
- `pendente/cruzadas-N.json`: edição à espera de aprovação.
- `imagens/cruzadas-N.png`: cartão para as redes, gerado por `scripts/cartao-cruzadas.mjs` (mesma grelha do site).
- N = maior `n` do índice + 1. Depois de publicada, uma edição não muda de palavras (a grelha seria gerada de novo e quem já começou perdia o progresso). Corrigir o texto de uma pista ou um link não mexe na grelha.

## Preparar (sexta-feira à noite)
1. Disparar a Action `fontes.yml` (workflow_dispatch) e esperar que termine (até 5 minutos), para ter os artigos de sexta. Ler `fontes/AAAA-MM-DD.json` de segunda a sexta dessa semana (ramo `fontes`).
2. Escolher 18 a 20 palavras, todas relacionadas com mobilidade elétrica (decisões do Jorge, 8/12/2026: mais entradas, todas do tema, e nem todas ligadas a artigos do EVMag, para não frustrar quem joga):
   - 10 a 12 palavras das notícias da semana, cada uma de uma notícia diferente, com `url`. Excluir artigos de opinião. Diversidade: mercado, carregamento, tecnologia, indústria, lançamentos, Fórmula E.
   - 7 a 9 palavras de conhecimento geral sobre mobilidade elétrica, sem `url` e sem ligação a nenhum artigo: tecnologia, baterias e materiais, carregamento, eletricidade, condução, história do carro elétrico (ex.: AMPERE, LÍTIO, TOMADA, AUTONOMIA, CÁTODO, INVERSOR, VOLTA, em homenagem a Alessandro Volta). Preferir palavras portuguesas a estrangeirismos. Pistas de dificuldade fácil ou média.
   - Nada fora do tema, nas duas listas: cidades, países ou palavras comuns só entram se a pista as ligar à mobilidade elétrica. Não repetir palavras de edições anteriores.
3. Palavras simples de uma só palavra, de 3 a 10 letras; acentos permitidos (o jogo escreve sem acentos). Evitar palavras que sejam só uma sigla. Misturar comprimentos: palavras curtas (3 a 5 letras) ajudam a cruzar e abrem a grelha.
4. Gravar `pendente/cruzadas-N.json` e correr `npm i --no-save @fontsource/montserrat@5 && node scripts/cartao-cruzadas.mjs N` (com o ficheiro copiado temporariamente para `cruzadas/N.json`). Todas as palavras têm de caber na grelha: se o script disser que ficaram de fora, trocar ou retirar palavras e repetir. A grelha não pode passar de 16 casas de lado (no telemóvel, as casas ficariam pequenas demais para tocar): se o script avisar, tirar uma palavra de conhecimento geral, de preferência das mais compridas, e repetir. Não gravar `cruzadas/N.json` nem o índice antes da aprovação.

## Pistas
- Palavras de conhecimento geral: pista sobre mobilidade elétrica que se resolve sem ter lido nada do EVMag (definição, contexto, história). Sem referências a notícias. Rigor factual, como em tudo o resto.
- Palavras das notícias: sempre que possível, a pista junta uma parte de cultura geral e outra da notícia («Cidade alemã da catedral, onde a Ford…»), para quem não leu também lá chegar. Algumas podem premiar só quem leu.
- No total, pelo menos três quartos das pistas resolvem-se sem ter lido o EVMag.
- A parte da notícia na pista tem de estar escrita no artigo. Nada de estimativas nem de factos de memória.
- Português de Portugal, AO90, tratamento por "tu", sem travessões, aspas «».
- Rigor nas definições («Fluxo de eletricidade», não «Grandeza elétrica» para CORRENTE).
- A pista não pode conter a própria palavra nem uma forma dela.

## Posts para as redes (preparar com a edição)
Link: `https://evmag.pt/jogos/cruzadas/?utm_source=REDE&utm_medium=social&utm_campaign=jogos` (REDE = facebook ou linkedin). Fora do teste do link do Facebook: o link vai no corpo, porque um post agendado não pode levar comentário.
- **Facebook EVMag** (Windsor.ai, foto com o cartão): 60 a 110 palavras, tom de conversa, 1 ou 2 pistas da grelha como desafio (das que se resolvem sem ler), CTA 👇 a apontar para o link no fim. Sem pedidos de gostos ou de "comenta".
- **LinkedIn página EVMag** (página 101939330): 80 a 150 palavras, registo do projeto, o que é o jogo e porque existe (rever a semana de notícias), uma pista como exemplo, link no corpo, no máximo 1 hashtag.
- **LinkedIn Jorge** (perfil pessoal): primeira pessoa, frases curtas, uma pista como desafio, fecho com pergunta aberta. Nunca inventar ações do Jorge (nada de "fiz em 4 minutos").
- Os três textos diferentes entre si. Verificar o link.

## Aprovação
1. Mostrar ao Jorge: lista das palavras com as pistas e a notícia de cada uma (as de conhecimento geral à parte, assinaladas como tal), o tamanho da grelha, o cartão (enviar a imagem) e os três posts. Notificação push curta: "Palavras Cruzadas, edição N: prontas para aprovar. Saem sábado às 7h."
2. Esperar a resposta. Com "ok" (ou equivalente):
   - Gravar `cruzadas/N.json`, pôr a edição no início de `cruzadas/indice.json` com `publicar`, gravar `imagens/cruzadas-N.png`, apagar o pendente, commit e push. Esperar o GitHub Pages (até 2 minutos) e confirmar que `https://jormontez-bit.github.io/evmag-quiz/imagens/cruzadas-N.png` responde.
   - Facebook: Windsor.ai, conector `facebook_organic`, conta 240017209199000 (EVMag), ação `create_photo_post` com `image_url` do cartão, `caption` = post do Facebook e `scheduled_publish_time` = sábado 7h00 de Lisboa em UTC. Confirmar com `list_scheduled_posts`.
   - LinkedIn: no browser integrado da app Claude (sessão do Jorge já iniciada), agendar dois posts para sábado às 7h00, com o texto aprovado e o link no corpo (a pré-visualização do link mostra a capa da página): um como página EVMag (https://www.linkedin.com/company/101939330/admin/page-posts/published, botão de criar publicação, relógio para agendar) e outro no perfil do Jorge (https://www.linkedin.com/feed/, iniciar publicação, relógio para agendar). Confirmar que ambos aparecem como agendados. Se o browser integrado não estiver disponível, enviar ao Jorge os dois textos e o cartão para ele agendar, e dizê-lo.
   - Confirmar numa mensagem o que ficou agendado e onde.
3. Com correções: aplicar, mostrar só o que mudou e publicar quando ele aprovar. Com "não" ou "salta": apagar o pendente e não publicar nada.
4. Nunca publicar nem agendar sem a aprovação explícita do Jorge nessa sessão.

## No jogo
- Cada pista de notícia mostra sempre a ligação para o artigo, na lista de pistas e na barra da pista ativa (decisão do Jorge, 31/12/2026). As de conhecimento geral não têm ligação.
- Revelar letra e espreitar a notícia antes de resolver contam como ajudas; ler a notícia depois de resolver não conta.
- GA4: evento `ferramenta_evmag`, `ferramenta = cruzadas`, ações comecar, ajuda, artigo, partilhar, concluir.

/* Quiz EVMag: motor. Carregado pela página do quiz no evmag.pt.
   Lê o quiz aprovado mais recente em quiz/atual.json (GitHub Pages). */
(function () {
  "use strict";
  var BASE = "https://jormontez-bit.github.io/evmag-quiz/";
  var LS = "evmag-quiz";
  var MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  var DIAS = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];

  var CSS = [
    ".evq{--ink:#0F172A;--mut:#55657A;--card:#FFFFFF;--soft:#EEF3F0;--line:#D3DDD7;--g:#02B169;--gt:#037A4B;--gs:#E3F7EE;--r:#9F1239;--rs:#FBE9EE;--navy:#0F172A;font-family:Inter,system-ui,-apple-system,'Segoe UI',sans-serif;color:var(--ink);line-height:1.45;margin:2em 0;border-radius:16px;overflow:clip;background:var(--soft);max-width:760px}",
    ".evq *{box-sizing:border-box;min-width:0}",
    ".evq p,.evq h3,.evq ol,.evq ul,.evq li{margin:0;padding:0}",
    ".evq ol,.evq ul{list-style:none}.evq li::before,.evq li::marker{content:none}",
    ".evq h3{all:unset;display:block;font-family:inherit;color:inherit}",
    ".evq button{all:unset;box-sizing:border-box;cursor:pointer;font-family:inherit}",
    ".evq button:focus-visible,.evq a:focus-visible{outline:3px solid var(--g);outline-offset:2px}",
    ".evq a{color:var(--gt);font-weight:600}",
    ".evq-head{background:var(--navy);color:#fff;padding:16px 20px;display:flex;align-items:center;gap:14px;flex-wrap:wrap}",
    ".evq-head>div{flex:1}",
    ".evq-k{font-weight:900;font-size:15px;color:var(--g)}",
    ".evq-t{font-weight:900;font-size:clamp(24px,5vw,30px);line-height:1.05;letter-spacing:-.03em;color:#fff}",
    ".evq-d{font-size:13px;color:#CBD5E1;margin-top:4px}",
    ".evq-dots{display:flex;gap:6px}",
    ".evq-dots i{width:14px;height:14px;border-radius:4px;background:#2A3754;display:block}",
    ".evq-dots i.on{background:#fff}.evq-dots i.ok{background:var(--g)}.evq-dots i.ko{background:#E0566F}",
    ".evq-body{padding:18px}",
    ".evq .evq-cat{display:inline-block;font-size:13px;font-weight:700;color:var(--gt);background:var(--gs);border-radius:999px;padding:3px 10px;margin-bottom:10px}",
    ".evq .evq-q{font-size:clamp(19px,3.4vw,23px);font-weight:800;line-height:1.25;letter-spacing:-.01em;margin-bottom:16px;text-wrap:balance}",
    ".evq-ops{display:grid;gap:10px}",
    ".evq .evq-op{display:flex;align-items:center;gap:12px;min-height:54px;padding:12px 14px;border-radius:12px;background:var(--card);border:1.5px solid var(--line);font-size:17px;font-weight:600;color:var(--ink);transition:border-color .15s,background .15s}",
    ".evq .evq-op:hover:not([disabled]){border-color:var(--navy)}",
    ".evq-op b{flex:none;width:28px;height:28px;border-radius:8px;background:var(--soft);display:grid;place-items:center;font-size:14px;color:var(--mut)}",
    ".evq .evq-op.ok{background:var(--gs);border-color:var(--g);color:var(--gt)}.evq-op.ok b{background:var(--g);color:#fff}",
    ".evq .evq-op.ko{background:var(--rs);border-color:var(--r);color:var(--r)}.evq-op.ko b{background:var(--r);color:#fff}",
    ".evq .evq-op[disabled]{cursor:default}",
    ".evq-ex{margin-top:14px;background:var(--card);border-radius:12px;padding:14px 16px;border-left:4px solid var(--g);font-size:16px}",
    ".evq-ex.ko{border-left-color:var(--r)}",
    ".evq-ex strong{display:block;margin-bottom:4px}",
    ".evq-ex a{display:inline-block;margin-top:8px;font-size:15px}",
    ".evq .evq-btn{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 20px;border-radius:999px;background:var(--g);color:#04281A;font-weight:800;font-size:16px;margin-top:16px}",
    ".evq .evq-btn.sec{background:var(--card);color:var(--ink);border:1.5px solid var(--line)}",
    ".evq-end{text-align:left}",
    ".evq-score{font-size:clamp(48px,12vw,72px);font-weight:900;letter-spacing:-.04em;line-height:1;color:var(--navy)}",
    ".evq-score span{font-size:.45em;color:var(--mut)}",
    ".evq-msg{font-size:18px;font-weight:700;margin:6px 0 4px}",
    ".evq-st{display:flex;gap:18px;flex-wrap:wrap;font-size:14px;color:var(--mut);margin:10px 0 4px}",
    ".evq-st strong{display:block;font-size:22px;color:var(--ink)}",
    ".evq-row{display:flex;gap:10px;flex-wrap:wrap}",
    ".evq-list{margin-top:18px!important;display:grid;gap:8px}",
    ".evq-list li{background:var(--card);border-radius:12px;padding:12px 14px;font-size:15px;display:grid;grid-template-columns:22px minmax(0,1fr);gap:10px}",
    ".evq-list li>i{width:18px;height:18px;border-radius:5px;margin-top:2px;background:var(--g)}.evq-list li.ko>i{background:var(--r)}",
    ".evq-list small{display:block;color:var(--mut);font-size:14px}",
    ".evq-note{font-size:13px;color:var(--mut);margin-top:16px!important}",
    ".evq.arq{margin:0;border-radius:0 0 14px 14px}.evq.arq .evq-head{padding:12px 16px}.evq.arq .evq-k{display:none}",
    ".evq-acc{font-family:Inter,system-ui,-apple-system,'Segoe UI',sans-serif;color:#0F172A;max-width:760px;margin:28px 0}",
    ".evq-acc h3{all:unset;display:block;font-family:inherit;font-size:22px;font-weight:900;letter-spacing:-.02em;margin-bottom:12px}",
    ".evq-acc details{border:1.5px solid #D3DDD7;border-radius:14px;margin-bottom:10px;background:#fff;overflow:clip}",
    ".evq-acc summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:12px;min-height:52px;padding:10px 16px;font-weight:700;font-size:16px}",
    ".evq-acc summary::-webkit-details-marker{display:none}",
    ".evq-acc summary::after{content:'';margin-left:auto;width:10px;height:10px;border-right:2.5px solid #55657A;border-bottom:2.5px solid #55657A;transform:rotate(45deg);transition:transform .2s}",
    ".evq-acc details[open] summary::after{transform:rotate(-135deg)}",
    ".evq-acc summary:focus-visible{outline:3px solid #02B169;outline-offset:-3px}",
    ".evq-acc summary span{font-weight:500;color:#55657A;font-size:14px}",
    ".evq-acc summary small{font-weight:600;font-size:13px;color:#037A4B;background:#E3F7EE;border-radius:999px;padding:2px 9px}",
    ".evq-acc .mais{all:unset;cursor:pointer;display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border-radius:999px;border:1.5px solid #D3DDD7;font-weight:700;font-size:15px}",
    "@media (prefers-reduced-motion:reduce){.evq *{transition:none!important}}"
  ].join("\n");

  function el(t, c, txt) { var e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; }
  function hojeISO() { var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function dataLonga(iso) { var p = iso.split("-"), d = new Date(+p[0], +p[1] - 1, +p[2]); return DIAS[d.getDay()] + ", " + d.getDate() + " de " + MESES[d.getMonth()]; }
  function dataCurta(iso) { var p = iso.split("-"); return (+p[2]) + " " + MESES[+p[1] - 1].slice(0, 3) + "."; }
  function diasEntre(a, b) { var pa = a.split("-"), pb = b.split("-"); return Math.round((new Date(+pb[0], +pb[1] - 1, +pb[2]) - new Date(+pa[0], +pa[1] - 1, +pa[2])) / 864e5); }
  function ler() { try { return JSON.parse(localStorage.getItem(LS) || "{}"); } catch (e) { return {}; } }
  function gravar(s) { try { localStorage.setItem(LS, JSON.stringify(s)); } catch (e) {} }
  function evento(acao, extra) { try { if (window.gtag) window.gtag("event", "ferramenta_evmag", Object.assign({ ferramenta: "quiz", acao: acao }, extra || {})); } catch (e) {} }

  function montar(root, quiz, atual, num) {
    var st = ler(); st.jogos = st.jogos || {};
    var P = quiz.perguntas, n = P.length, jogo = st.jogos[quiz.data];
    var box = el("div", "evq" + (atual ? "" : " arq"));
    var head = el("div", "evq-head"), hl = el("div");
    hl.append(el("div", "evq-k", "EVMag"), el("div", "evq-t", atual ? "Quiz EVMag" : "Quiz " + num), el("div", "evq-d", "Notícias de " + dataLonga(quiz.data)));
    var dots = el("div", "evq-dots"); for (var i = 0; i < n; i++) dots.append(el("i"));
    head.append(hl, dots);
    var body = el("div", "evq-body");
    box.append(head, body); root.textContent = ""; root.append(box);

    var resp = jogo ? jogo.r.slice() : [], idx = resp.length;

    function pintaDots(atual) {
      [].forEach.call(dots.children, function (d, i) {
        d.className = i < resp.length ? (resp[i] === P[i].certa ? "ok" : "ko") : (i === atual ? "on" : "");
      });
    }

    function pergunta() {
      var q = P[idx]; body.textContent = ""; pintaDots(idx);
      body.append(el("span", "evq-cat", (idx + 1) + " de " + n + " · " + q.categoria), el("h3", "evq-q", q.pergunta));
      var ops = el("div", "evq-ops"), btns = [];
      q.opcoes.forEach(function (o, j) {
        var b = el("button", "evq-op"); b.type = "button";
        b.append(el("b", "", "ABCD"[j]), o);
        b.addEventListener("click", function () { responder(j, btns); });
        btns.push(b); ops.append(b);
      });
      body.append(ops);
    }

    function responder(j, btns) {
      var q = P[idx], certo = j === q.certa;
      if (!resp.length) evento("comecar", { modelo_a: quiz.data, origem: atual ? "atual" : "arquivo" });
      btns.forEach(function (b, k) { b.disabled = true; if (k === q.certa) b.classList.add("ok"); else if (k === j) b.classList.add("ko"); });
      resp.push(j); st = ler(); st.jogos = st.jogos || {}; st.jogos[quiz.data] = { r: resp.slice() }; gravar(st); pintaDots(-1);
      var ex = el("div", "evq-ex" + (certo ? "" : " ko"));
      ex.append(el("strong", "", certo ? "Certo." : "Não é essa. A resposta é " + q.opcoes[q.certa] + "."), q.explicacao);
      var a = el("a", "", "Ler a notícia"); a.href = q.url + "?de=quiz"; ex.append(document.createElement("br"), a);
      var seg = el("button", "evq-btn", idx + 1 < n ? "Pergunta seguinte" : "Ver resultado"); seg.type = "button";
      seg.addEventListener("click", function () { idx++; if (idx < n) pergunta(); else fim(true); });
      body.append(ex, seg); seg.focus({ preventScroll: true });
    }

    function fim(agora) {
      var pts = resp.filter(function (r, i) { return r === P[i].certa; }).length;
      st = ler(); st.jogos = st.jogos || {}; st.jogos[quiz.data] = st.jogos[quiz.data] || { r: resp.slice() };
      if (agora && !(st.jogos[quiz.data] && st.jogos[quiz.data].fim)) {
        st.jogos[quiz.data].fim = 1; gravar(st); evento("concluir", { modelo_a: quiz.data, valor: pts, origem: atual ? "atual" : "arquivo" });
      }
      if (agora && atual && st.ultimo !== quiz.data) {
        var hoje = quiz.data;
        if (st.ultimo && diasEntre(st.ultimo, hoje) === 1) st.seguidos = (st.seguidos || 0) + 1;
        else if (st.ultimo !== hoje) st.seguidos = 1;
        st.ultimo = hoje; st.recorde = Math.max(st.recorde || 0, st.seguidos);
        gravar(st);
      }
      if (agora) { st.feitos = (st.feitos || 0) + 1; gravar(st); }
      body.textContent = ""; pintaDots(-1);
      var end = el("div", "evq-end");
      var sc = el("div", "evq-score", String(pts)); sc.append(el("span", "", " de " + n));
      var msg = ["Hoje não correu bem. Amanhã há mais.", "Há notícias para pôr em dia.", "Meio caminho andado.", "Bem lido.", "Quase perfeito.", "Pleno. Leste tudo."][Math.round(pts / n * 5)];
      var stt = el("div", "evq-st");
      [["Dias seguidos", st.seguidos || 1], ["Recorde", st.recorde || 1], ["Quizzes feitos", st.feitos || 1]].forEach(function (x) { var d = el("div"); d.append(el("strong", "", String(x[1])), x[0]); stt.append(d); });
      var row = el("div", "evq-row"), sh = el("button", "evq-btn", "Copiar resultado"); sh.type = "button";
      sh.addEventListener("click", function () {
        var q = resp.map(function (r, i) { return r === P[i].certa ? "🟩" : "🟥"; }).join("");
        var txt = "Quiz EVMag · " + dataCurta(quiz.data) + "\n" + pts + "/" + n + " " + q + "\n" + location.href.split("#")[0].split("?")[0];
        var ok = function () { sh.textContent = "Copiado"; evento("partilhar", { modelo_a: quiz.data }); }, ko = function () { sh.textContent = "Não foi possível copiar"; };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, ko); else ko();
      });
      row.append(sh);
      var ul = el("ul", "evq-list");
      P.forEach(function (q, i) {
        var li = el("li", resp[i] === q.certa ? "" : "ko"), t = el("div"), a = el("a", "", q.titulo);
        a.href = q.url + "?de=quiz";
        t.append(a, el("small", "", q.pergunta + " Resposta: " + q.opcoes[q.certa] + "."));
        li.append(el("i"), t); ul.append(li);
      });
      end.append(sc, el("p", "evq-msg", msg)); if (atual) end.append(stt); end.append(row, ul); if (atual) end.append(el("p", "evq-note", "Há um quiz novo todas as manhãs, com as notícias da véspera do EVMag."));
      body.append(end);
    }

    if (idx >= n) fim(false); else pergunta();
  }

  function formulario(depois){
    // Formulário de subscrição da newsletter (beehiiv) no fim da página do jogo, em iframe direto:
    // o loader do beehiiv já corre na página (barra lateral) e não lê scripts acrescentados depois.
    var ID="5684404f-e809-41a2-9fdc-4e76f05e24fd";
    if(document.querySelector('iframe[src*="'+ID+'"],script[data-beehiiv-form="'+ID+'"]'))return;
    var w=document.createElement("div");w.className="evmag-jogos-newsletter";w.style.margin="32px 0";
    var f=document.createElement("iframe");f.title="Subscrever a newsletter do EVMag";f.loading="lazy";
    f.src="https://subscribe-forms.beehiiv.com/v3/forms/"+ID+"?referrer="+encodeURIComponent(encodeURIComponent(location.href.split("#")[0]));
    f.setAttribute("frameborder","0");f.setAttribute("scrolling","no");f.style.cssText="width:100%;height:360px;border:0;display:block";
    w.append(f);depois.after(w);
  }

  function obter(caminho) {
    return fetch(BASE + caminho + "?t=" + Date.now(), { cache: "no-store" }).then(function (r) { if (!r.ok) throw 0; return r.json(); });
  }

  function arquivo(root, datas) {
    if (!datas.length) return;
    var st = ler(), acc = el("section", "evq-acc"), lista = el("div"), mostrados = 0;
    acc.append(el("h3", "", "Quizzes anteriores"), lista);
    var mais = el("button", "mais", "Ver mais antigos"); mais.type = "button";
    function junta(n) {
      datas.slice(mostrados, mostrados + n).forEach(function (d) {
        var det = el("details"), sm = el("summary"), num = datas.length - datas.indexOf(d);
        sm.append("Quiz " + num + " ", el("span", "", dataLonga(d)));
        var j = st.jogos && st.jogos[d];
        if (j && j.fim) sm.append(el("small", "", "Feito"));
        else if (j && j.r && j.r.length) sm.append(el("small", "", "A meio"));
        var alvo = el("div"); det.append(sm, alvo);
        det.addEventListener("toggle", function () {
          if (!det.open || alvo.dataset.pronto) return; alvo.dataset.pronto = "1"; alvo.textContent = "A carregar…";
          obter("quiz/" + d + ".json").then(function (q) { montar(alvo, q, false, num); }, function () { alvo.textContent = "Não foi possível carregar este quiz."; });
        });
        lista.append(det);
      });
      mostrados += n; if (mostrados >= datas.length) mais.remove();
    }
    junta(10); if (mostrados < datas.length) acc.append(mais);
    mais.addEventListener("click", function () { junta(20); });
    root.after(acc);
  }

  function iniciar() {
    var root = document.getElementById("evmag-quiz"); if (!root || root.dataset.pronto) return; root.dataset.pronto = "1";
    if (!document.getElementById("evq-css")) { var s = document.createElement("style"); s.id = "evq-css"; s.textContent = CSS; document.head.append(s); }
    if (window.EVMAG_QUIZ_DATA) { montar(root, window.EVMAG_QUIZ_DATA, true); return; }
    root.textContent = "A carregar o quiz…";
    obter("quiz/indice.json")
      .then(function (ind) {
        // Só entram os quizzes cuja hora de publicação já passou (aprovados à noite, visíveis às 7h00)
        var datas = ind.quizzes ? ind.quizzes.filter(function (x) { return !x.publicar || Date.parse(x.publicar) <= Date.now(); }).map(function (x) { return x.data; }) : ind.datas;
        if (!datas.length) throw 0;
        return obter("quiz/" + datas[0] + ".json").then(function (q) { montar(root, q, true); arquivo(root, datas.slice(1)); var ult = root.nextElementSibling && root.nextElementSibling.classList.contains("evq-acc") ? root.nextElementSibling : root; formulario(ult); });
      })
      .catch(function () { root.textContent = "Não foi possível carregar o quiz. Tenta outra vez daqui a pouco."; });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar); else iniciar();
})();

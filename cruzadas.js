/* EVMag Cruzadas: motor. Carregado pela página das cruzadas no evmag.pt.
   Lê as edições em cruzadas/indice.json e cruzadas/N.json (GitHub Pages). */
(function(){
"use strict";
var CSS=".evc,.evc-over{--ink:#0F172A;--mut:#55657A;--card:#FFFFFF;--soft:#EEF3F0;--line:#C9D4CE;--g:#02B169;--gt:#037A4B;--gs:#D7F5E8;--hl:#EAF3FF;--r:#9F1239;--navy:#0F172A;font-family:Inter,system-ui,-apple-system,\"Segoe UI\",sans-serif;color:var(--ink);line-height:1.45}\n.evc *,.evc-over *{box-sizing:border-box;min-width:0}\n.evc{container-type:inline-size;margin:2em 0;border-radius:16px;overflow:clip;background:var(--soft)}\n.evc h3,.evc-over h3{all:unset;display:block;font-family:inherit;color:var(--ink)}\n.evc p,.evc-over p{margin:0;padding:0}\n.evc ol,.evc-over ul{margin:0;padding:0;list-style:none}\n.evc li,.evc-over li{margin:0;padding:0}\n.evc li::before,.evc li::marker{content:none}\n.evc button,.evc-over button{all:unset;box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;font-family:inherit;font-weight:700;font-size:15px;min-height:44px;padding:0 16px;border-radius:999px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}\n.evc button.go,.evc-over button.go{background:var(--g);border-color:var(--g);color:#04281A}\n.evc button:focus-visible,.evc-over button:focus-visible,.evc a:focus-visible{outline:3px solid var(--g);outline-offset:2px}\n.evc-head{background:var(--navy);color:#fff;padding:16px 20px;display:flex;align-items:center;gap:16px}\n.evc-head>div:first-child{flex:1}\n.evc-kicker{font-weight:900;font-size:15px;letter-spacing:-.01em;color:var(--g)}\n.evc-title{font-weight:900;font-size:clamp(22px,5cqi,30px);line-height:1.05;letter-spacing:-.03em;color:#fff}\n.evc-per{font-size:13px;color:#CBD5E1;margin-top:4px}\n.evc-clock{font-weight:800;font-size:20px;font-variant-numeric:tabular-nums;color:#fff}\n.evc-body{display:grid;grid-template-columns:minmax(0,1fr);gap:20px;padding:16px}\n.evc-bar{position:sticky;top:var(--evc-top,0px);z-index:5;background:var(--navy);color:#fff;border-radius:12px;padding:12px 14px;margin-bottom:10px;min-height:50px;font-size:15px;line-height:1.35}\n.evc-bar b{color:var(--g);margin-right:8px;white-space:nowrap}\n.evc .evc-bar a{color:#7CE0B0;font-size:14px;font-weight:600;display:inline-block;margin-top:4px}\n.evc .evc-bar a.evc-peek{color:#CBD5E1;font-weight:500;font-size:13px}\n.evc-board{display:grid;gap:2px;width:100%;max-width:600px;margin:0 auto}\n.evc-c{position:relative;aspect-ratio:1}\n.evc .evc-c input{all:unset;box-sizing:border-box;display:block;width:100%;height:100%;border:1px solid var(--line);border-radius:4px;background:var(--card);color:var(--ink);text-align:center;font:800 clamp(16px,3.6cqi,24px)/1 Inter,system-ui,sans-serif;text-transform:uppercase;caret-color:transparent;transition:background .15s}\n.evc .evc-c input:focus{border-color:var(--navy);box-shadow:0 0 0 2px var(--g)}\n.evc .evc-c.w input{background:var(--hl)}\n.evc .evc-c.ok input{background:var(--gs);color:var(--gt);border-color:var(--g)}\n.evc .evc-c.bad input{color:var(--r);border-color:var(--r)}\n.evc-c i{position:absolute;left:2px;top:1px;font:600 9px/1 Inter,system-ui,sans-serif;font-style:normal;color:var(--mut);pointer-events:none}\n.evc-tools{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}\n.evc-note{font-size:13px;color:var(--mut);margin-top:10px!important}\n.evc-clues{position:relative;max-height:420px;overflow-y:auto;overscroll-behavior:contain;background:var(--card);border:1.5px solid var(--line);border-radius:14px;padding:0 10px 8px 12px;scrollbar-width:thin}\n.evc-clues h3{position:sticky;top:0;z-index:1;background:var(--card);padding:12px 0 8px;font-size:18px;font-weight:800}\n.evc-clues ol{display:grid;gap:2px;margin-bottom:12px}\n.evc-clues li{display:grid;grid-template-columns:2em minmax(0,1fr);gap:6px;padding:8px;border-radius:10px;cursor:pointer;font-size:15px;line-height:1.4}\n.evc-clues li:hover,.evc-clues li.on{background:var(--hl)}\n.evc-clues li.on{box-shadow:inset 3px 0 0 var(--g)}\n.evc-clues li.done .t{color:var(--mut)}\n.evc-clues .k{font-weight:800}\n.evc a,.evc-over a{color:var(--gt);font-weight:600}\n.evc-clues a{font-size:14px;display:inline-block;margin-top:2px}\n.evc-clues a.evc-peek{color:var(--mut);font-weight:500;font-size:13px}\n.evc-stat{font-size:14px;font-weight:600;color:var(--gt);margin-top:10px!important}\n.evc-warn{background:#FFF4E5;color:#7A4A00;border-radius:10px;padding:10px 12px;font-size:14px;margin:0 16px 16px}\n@container (max-width:520px){.evc-body{padding:12px 8px}.evc-board{gap:1px}}\n@container (min-width:860px){.evc-body{grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);align-items:start}.evc-clues{position:sticky;top:var(--evc-top,0px);max-height:640px}}\n.evc-over{position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,.7);display:none;place-items:center;padding:16px}\n.evc-over.on{display:grid}\n.evc-box{background:var(--card);border-radius:20px;padding:24px;max-width:480px;width:100%;max-height:90vh;overflow:auto;display:grid;gap:10px;font-size:16px}\n.evc-box h3{font-size:28px;font-weight:900;line-height:1.05;letter-spacing:-.03em}\n.evc-box p{color:var(--mut)}\n.evc-box ul{display:grid;gap:6px;font-size:15px}\n.evc-box .evc-row{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:8px}\n@media (prefers-reduced-motion:reduce){.evc *{transition:none!important}}\n.evc.arq{margin:0;border-radius:0 0 14px 14px}.evc.arq .evc-head{padding:12px 16px}\n.evc-acc{font-family:Inter,system-ui,-apple-system,\"Segoe UI\",sans-serif;color:#0F172A;margin:28px 0}\n.evc-acc h3{all:unset;display:block;font-family:inherit;font-size:22px;font-weight:900;letter-spacing:-.02em;margin-bottom:12px}\n.evc-acc details{border:1.5px solid #C9D4CE;border-radius:14px;margin-bottom:10px;background:#fff;overflow:clip}\n.evc-acc summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:12px;min-height:52px;padding:10px 16px;font-weight:700;font-size:16px}\n.evc-acc summary::-webkit-details-marker{display:none}\n.evc-acc summary::after{content:\"\";margin-left:auto;width:10px;height:10px;border-right:2.5px solid #55657A;border-bottom:2.5px solid #55657A;transform:rotate(45deg);transition:transform .2s}\n.evc-acc details[open] summary::after{transform:rotate(-135deg)}\n.evc-acc summary:focus-visible{outline:3px solid #02B169;outline-offset:-3px}\n.evc-acc summary span{font-weight:500;color:#55657A;font-size:14px}\n.evc-acc summary small{font-weight:600;font-size:13px;color:#037A4B;background:#D7F5E8;border-radius:999px;padding:2px 9px}\n.evc-acc .mais{all:unset;cursor:pointer;display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border-radius:999px;border:1.5px solid #C9D4CE;font-weight:700;font-size:15px}";

function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function norm(s){return String(s).normalize("NFD").replace(/[^A-Za-z]/g,"").toUpperCase()}
var K=function(r,c){return r+","+c};

/* Monta a grelha a partir das palavras. A semente fixa garante a mesma grelha para todos os leitores. */
function layout(words,seed){
  var R=rng(seed),best=null;
  for(var at=0;at<400;at++){
    var ws=words.slice().sort(function(x,y){return y.a.length-x.a.length}),first=ws.shift();
    for(var i=ws.length-1;i>0;i--){var j=Math.floor(R()*(i+1)),tmp=ws[i];ws[i]=ws[j];ws[j]=tmp}
    var g=new Map(),pl=[];
    var can=function(w,r,c,d){
      var dr=d==="D"?1:0,dc=d==="A"?1:0,x=0;
      if(g.has(K(r-dr,c-dc))||g.has(K(r+dr*w.length,c+dc*w.length)))return 0;
      for(var i=0;i<w.length;i++){
        var rr=r+dr*i,cc=c+dc*i,v=g.get(K(rr,cc));
        if(v){if(v!==w[i])return 0;x++}
        else if(d==="A"?(g.has(K(rr-1,cc))||g.has(K(rr+1,cc))):(g.has(K(rr,cc-1))||g.has(K(rr,cc+1))))return 0;
      }
      return x;
    };
    var put=function(o,r,c,d){for(var i=0;i<o.a.length;i++)g.set(K(r+(d==="D"?i:0),c+(d==="A"?i:0)),o.a[i]);pl.push({o:o,r:r,c:c,d:d})};
    put(first,0,0,"A");
    for(var pass=0;pass<3;pass++)ws.forEach(function(o){
      if(pl.some(function(p){return p.o===o}))return;
      var w=o.a,r0=1e9,r1=-1e9,c0=1e9,c1=-1e9;
      g.forEach(function(_,k){var p=k.split(",");r0=Math.min(r0,+p[0]);r1=Math.max(r1,+p[0]);c0=Math.min(c0,+p[1]);c1=Math.max(c1,+p[1])});
      var bo=null,bs=1e9;
      g.forEach(function(ch,k){
        var p=k.split(","),r=+p[0],c=+p[1];
        for(var i=0;i<w.length;i++){if(w[i]!==ch)continue;["A","D"].forEach(function(d){
          var rr=d==="A"?r:r-i,cc=d==="A"?c-i:c,x=can(w,rr,cc,d);if(!x)return;
          var er=d==="D"?rr+w.length-1:rr,ec=d==="A"?cc+w.length-1:cc;
          var s=Math.max(Math.max(r1,er)-Math.min(r0,rr),Math.max(c1,ec)-Math.min(c0,cc))*10-x*3+R();
          if(s<bs){bs=s;bo=[rr,cc,d]}
        })}
      });
      if(bo)put(o,bo[0],bo[1],bo[2]);
    });
    var rs=[],cs=[];g.forEach(function(_,k){var p=k.split(",");rs.push(+p[0]);cs.push(+p[1])});
    var mr=Math.min.apply(null,rs),mc=Math.min.apply(null,cs),H=Math.max.apply(null,rs)-mr+1,Wd=Math.max.apply(null,cs)-mc+1;
    var sc=pl.length*1e6-Math.max(H,Wd)*1e3-H*Wd;
    if(!best||sc>best.sc)best={sc:sc,H:H,W:Wd,pl:pl.map(function(p){return{o:p.o,r:p.r-mr,c:p.c-mc,d:p.d}})};
  }
  return best;
}

function el(t,c,txt){var e=document.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e}
function evento(acao,x){try{if(window.gtag)window.gtag("event","ferramenta_evmag",Object.assign({ferramenta:"cruzadas",acao:acao},x||{}))}catch(e){}}
function estat(){try{return JSON.parse(localStorage.getItem("evmag-cruzadas-estat")||"{}")}catch(e){return{}}}
function resumoEstat(){
  var f=(estat().feitas)||{},ns=Object.keys(f).map(Number).sort(function(a,b){return b-a});if(!ns.length)return null;
  var soma=0;ns.forEach(function(n){soma+=f[n].t||0});
  var seg=1;for(var i=1;i<ns.length&&ns[i]===ns[i-1]-1;i++)seg++;
  return{feitas:ns.length,media:Math.round(soma/ns.length),seguidas:seg};
}
var fmtT=function(s){return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};

function build(root,ED,atual){
  var ed=String(ED.edicao),per=ED.periodo||"";
  var items=ED.palavras.map(function(x){return{a:norm(x.palavra),p:x.palavra,q:x.pista,u:x.url}}).filter(function(x){return x.a.length>1});
  var L=layout(items,(parseInt(ed,10)||1)*7919+items.length);
  var W=L.pl.map(function(p){return{a:p.o.a,p:p.o.p,q:p.o.q,u:p.o.u,r:p.r,c:p.c,d:p.d}});
  var cellsOf=function(w){var o=[];for(var i=0;i<w.a.length;i++)o.push(K(w.r+(w.d==="D"?i:0),w.c+(w.d==="A"?i:0)));return o};
  var sol={},num={},n=0;
  W.forEach(function(w){cellsOf(w).forEach(function(k,i){sol[k]=w.a[i]})});
  for(var r=0;r<L.H;r++)for(var c=0;c<L.W;c++){var st=W.filter(function(w){return w.r===r&&w.c===c});if(st.length){n++;num[K(r,c)]=n;st.forEach(function(w){w.n=n})}}
  W.sort(function(a,b){return a.n-b.n||(a.d==="A"?-1:1)});

  var box=el("div","evc"+(atual?"":" arq"));
  box.innerHTML='<div class="evc-head"><div><div class="evc-kicker">EVMag</div><div class="evc-title"></div><div class="evc-per"></div></div><div class="evc-clock">0:00</div></div>'
   +'<div class="evc-body"><div><div class="evc-bar" aria-live="polite"></div><div class="evc-board" role="grid" aria-label="Grelha de palavras cruzadas"></div>'
   +'<div class="evc-tools"><button type="button" class="go" data-a="check">Verificar</button><button type="button" data-a="hint">Revelar letra</button><button type="button" data-a="reset">Recomeçar</button><button type="button" data-a="share">Partilhar</button></div><p class="evc-stat" hidden></p>'
   +'<p class="evc-note"></p></div>'
   +'<div class="evc-clues"><h3>Horizontais</h3><ol data-l="A"></ol><h3>Verticais</h3><ol data-l="D"></ol></div></div>';
  var q=function(s){return box.querySelector(s)};
  var todas=items.every(function(x){return x.u});
  q(".evc-note").textContent=(todas?"Todas as respostas saíram no EVMag nesta semana.":"Parte das respostas saiu no EVMag nesta semana; as outras são de conhecimento geral sobre mobilidade elétrica.")+" Escreve sem acentos. Toca duas vezes numa casa para mudar entre horizontal e vertical.";
  q(".evc-kicker").textContent="Palavras Cruzadas";q(".evc-title").textContent=atual?"Edição "+ed:"Palavras Cruzadas "+ed;q(".evc-per").textContent=per;
  root.append(box);
  if(W.length<items.length&&document.body.classList.contains("logged-in")){
    var fora=items.filter(function(x){return!W.some(function(w){return w.a===x.a})}).map(function(x){return x.p}).join(", ");
    root.append(el("p","evc-warn","Só visível para quem tem sessão iniciada: não couberam na grelha as palavras "+fora+"."));
  }
  var over=el("div","evc-over");over.setAttribute("role","dialog");over.setAttribute("aria-modal","true");
  over.innerHTML='<div class="evc-box"><h3>Grelha completa</h3><p class="os"></p><p>As notícias desta semana:</p><ul></ul><div class="evc-row"><button type="button" class="go" data-a="share">Copiar resultado</button><button type="button" data-a="close">Fechar</button></div></div>';
  document.body.append(over);

  var board=q(".evc-board"),cells={};
  board.style.gridTemplateColumns="repeat("+L.W+",minmax(0,1fr))";
  for(r=0;r<L.H;r++)for(c=0;c<L.W;c++){
    var k=K(r,c),d=el("div","evc-c");
    if(sol[k]){
      var inp=document.createElement("input");inp.maxLength=1;inp.autocomplete="off";inp.setAttribute("autocapitalize","characters");inp.spellcheck=false;
      inp.setAttribute("aria-label","Linha "+(r+1)+", coluna "+(c+1));cells[k]=inp;d.append(inp);
      if(num[k])d.append(el("i","",num[k]));
    }
    board.append(d);
  }
  W.forEach(function(w){
    var li=el("li"),t=el("span","t",w.q+" ("+w.a.length+")"),a=null;
    if(w.u){a=el("a","evc-peek","");a.href=w.u;a.target="_blank";a.rel="noopener";
    a.addEventListener("click",function(){var r=solved(w);if(!r&&!w.peek){w.peek=1;hints++;update()}evento("artigo",{modelo_a:ed,origem:r?"resolvida":"ajuda"})});t.append(document.createElement("br"),a)}
    li.append(el("span","k",w.n),t);
    li.addEventListener("click",function(e){if(e.target.tagName!=="A")select(w,cellsOf(w)[0])});
    w.li=li;w.lk=a;
  });
  ["A","D"].forEach(function(d){W.filter(function(w){return w.d===d}).sort(function(a,b){return a.n-b.n}).forEach(function(w){q('ol[data-l="'+d+'"]').append(w.li)})});

  var KEY="evmag-cruzadas-"+ed,cur=W[0],pos=null,t0=Date.now(),elapsed=0,done=false,hints=0,started=false;
  var comecou=false;try{var s=JSON.parse(localStorage.getItem(KEY)||"null");if(s){elapsed=s.e||0;hints=s.h||0;comecou=!!s.c;(s.p||[]).forEach(function(a){W.forEach(function(w){if(w.a===a)w.peek=1})});for(var kk in s.v)if(cells[kk])cells[kk].value=s.v[kk];started=elapsed>0}}catch(e){}
  t0=Date.now()-elapsed*1000;
  var wordsAt=function(k){return W.filter(function(w){return cellsOf(w).indexOf(k)>-1})};
  var solved=function(w){return cellsOf(w).every(function(k){return cells[k].value.toUpperCase()===sol[k]})};
  var clues=q(".evc-clues"),bar=q(".evc-bar");
  var barLk=null;
  function linkTxt(w){return solved(w)?"Ler a notícia":(w.peek?"Ver a notícia (ajuda já contada)":"Espreitar a notícia (conta como ajuda)")}
  function fillBar(){
    bar.textContent="";bar.append(el("b","",cur.n+(cur.d==="A"?" Horizontal":" Vertical")),cur.q+" ("+cur.a.length+")");barLk=null;
    if(cur.u){var w=cur,a=el("a","evc-peek",linkTxt(w));a.href=w.u;a.target="_blank";a.rel="noopener";
    a.addEventListener("click",function(){var r=solved(w);if(!r&&!w.peek){w.peek=1;hints++;update()}evento("artigo",{modelo_a:ed,origem:r?"resolvida":"ajuda"})});
    bar.append(document.createElement("br"),a);barLk=a}
  }
  function paint(){
    for(var k in cells)cells[k].parentNode.classList.remove("w");
    cellsOf(cur).forEach(function(k){cells[k].parentNode.classList.add("w")});
    W.forEach(function(w){w.li.classList.toggle("on",w===cur)});
    fillBar();
    var top=cur.li.offsetTop;
    if(top<clues.scrollTop+48||top+cur.li.offsetHeight>clues.scrollTop+clues.clientHeight)clues.scrollTo({top:top-clues.clientHeight/3});
  }
  function select(w,k){cur=w;pos=k;paint();cells[k].focus({preventScroll:true})}
  function update(){
    var v={};for(var k in cells)v[k]=cells[k].value;
    for(k in cells)cells[k].parentNode.classList.remove("ok");
    W.forEach(function(w){var s=solved(w);w.li.classList.toggle("done",s);if(w.lk){w.lk.textContent=s?"Ler a notícia":(w.peek?"Ver a notícia (ajuda já contada)":"Espreitar a notícia (conta como ajuda)");w.lk.classList.toggle("evc-peek",!s)}if(s)cellsOf(w).forEach(function(k){cells[k].parentNode.classList.add("ok")})});
    if(barLk){barLk.textContent=linkTxt(cur);barLk.classList.toggle("evc-peek",!solved(cur))}
    try{localStorage.setItem(KEY,JSON.stringify({v:v,e:elapsed,h:hints,fim:W.every(solved)?1:0,c:comecou?1:0,p:W.filter(function(w){return w.peek}).map(function(w){return w.a})}))}catch(e){}
    if(!done&&W.every(solved))finish();
  }
  function step(dir){var ks=cellsOf(cur),j=ks.indexOf(pos)+dir;if(j>=0&&j<ks.length){pos=ks[j];cells[pos].focus({preventScroll:true})}}
  Object.keys(cells).forEach(function(k){
    var inp=cells[k];
    inp.addEventListener("focus",function(){started=true;pos=k;if(cellsOf(cur).indexOf(k)<0){var ws=wordsAt(k);cur=ws.filter(function(w){return w.d===cur.d})[0]||ws[0]}paint();inp.select()});
    var again=false;
    inp.addEventListener("pointerdown",function(){again=(pos===k&&document.activeElement===inp)});
    inp.addEventListener("click",function(){if(again){again=false;var ws=wordsAt(k);if(ws.length>1){cur=ws.filter(function(w){return w!==cur})[0];paint()}}});
    inp.addEventListener("input",function(){var v=inp.value.normalize("NFD").replace(/[^A-Za-z]/g,"").slice(-1).toUpperCase();inp.value=v;inp.parentNode.classList.remove("bad");if(v&&!comecou){comecou=true;evento("comecar",{modelo_a:ed,origem:atual?"atual":"arquivo"})}update();if(v)step(1)});
    inp.addEventListener("keydown",function(e){
      if(e.key==="Backspace"&&!inp.value){e.preventDefault();step(-1);cells[pos].value="";update()}
      else if(e.key.indexOf("Arrow")===0){
        e.preventDefault();var p=k.split(","),rr=+p[0],cc=+p[1],dd={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]}[e.key];
        for(var s=1;s<Math.max(L.H,L.W);s++){var nk=K(rr+dd[0]*s,cc+dd[1]*s);if(cells[nk]){var ws=wordsAt(nk);select(ws.filter(function(w){return w.d===(dd[0]?"D":"A")})[0]||ws[0],nk);break}}
      }
    });
  });
  var act={
    check:function(){for(var k in cells){var v=cells[k].value;cells[k].parentNode.classList.toggle("bad",!!v&&v!==sol[k])}},
    hint:function(){var k=(pos&&cells[pos].value!==sol[pos])?pos:cellsOf(cur).filter(function(k){return cells[k].value!==sol[k]})[0];if(!k)return;cells[k].value=sol[k];cells[k].parentNode.classList.remove("bad");hints++;started=true;evento("ajuda",{modelo_a:ed});update();step(1)},
    reset:function(){for(var k in cells){cells[k].value="";cells[k].parentNode.classList.remove("bad","ok")}hints=0;elapsed=0;t0=Date.now();done=false;started=false;W.forEach(function(w){w.peek=0});q(".evc-clock").textContent="0:00";update();select(W[0],cellsOf(W[0])[0])},
    close:function(){over.classList.remove("on")},
    share:function(e){
      var b=e.currentTarget,orig=b.textContent,url=location.href.split("#")[0].split("?")[0],aj=hints?" ("+hints+(hints===1?" ajuda)":" ajudas)"):" sem ajudas",txt;
      if(W.every(solved))txt="Fiz a edição "+ed+" das Palavras Cruzadas do EVMag em "+fmtT(elapsed)+aj+". Consegues fazer melhor? "+url;
      else txt="Já resolvi "+Math.round(W.filter(solved).length/W.length*100)+"% da edição "+ed+" das Palavras Cruzadas do EVMag, em "+fmtT(elapsed)+aj+". Consegues acabar primeiro? "+url;
      var ok=function(){b.textContent="Copiado";evento("partilhar",{modelo_a:ed,valor:W.filter(solved).length});setTimeout(function(){b.textContent=orig},2500)},bad=function(){b.textContent="Não foi possível copiar"};
      if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(ok,bad);else bad();
    }
  };
  box.addEventListener("click",function(e){var b=e.target.closest("[data-a]");if(b&&act[b.dataset.a])act[b.dataset.a](e)});
  over.addEventListener("click",function(e){if(e.target===over)act.close();var b=e.target.closest("[data-a]");if(b&&act[b.dataset.a])act[b.dataset.a]({currentTarget:b})});
  setInterval(function(){if(done||!started)return;elapsed=Math.floor((Date.now()-t0)/1000);q(".evc-clock").textContent=fmtT(elapsed)},1000);
  function finish(){
    done=true;q(".evc-clock").textContent=fmtT(elapsed);
    try{var es=estat();es.feitas=es.feitas||{};if(!es.feitas[ed]){es.feitas[ed]={t:elapsed,h:hints};localStorage.setItem("evmag-cruzadas-estat",JSON.stringify(es));evento("concluir",{modelo_a:ed,valor:elapsed,origem:atual?"atual":"arquivo"})}}catch(e){}
    var R=resumoEstat();
    over.querySelector(".os").textContent="Resolveste em "+fmtT(elapsed)+(hints?", com "+hints+(hints===1?" ajuda.":" ajudas."):", sem ajudas.")+(R?" Edições concluídas: "+R.feitas+". Tempo médio: "+fmtT(R.media)+". Semanas seguidas: "+R.seguidas+".":"");
    stat();
    var ul=over.querySelector("ul");ul.textContent="";
    W.filter(function(w){return w.u}).forEach(function(w){var l=el("li"),a=el("a","",w.p);a.href=w.u;l.append(a," · ",w.q);ul.append(l)});
    over.classList.add("on");over.querySelector(".go").focus();
  }
  if(elapsed)q(".evc-clock").textContent=fmtT(elapsed);
  fillBar();
  for(var k2 in cells)cells[k2].parentNode.classList.remove("ok");
  W.forEach(function(w){var s=solved(w);w.li.classList.toggle("done",s);if(w.lk){w.lk.textContent=s?"Ler a notícia":(w.peek?"Ver a notícia (ajuda já contada)":"Espreitar a notícia (conta como ajuda)");w.lk.classList.toggle("evc-peek",!s)}if(s)cellsOf(w).forEach(function(k){cells[k].parentNode.classList.add("ok")})});
  W[0].li.classList.add("on");
  function stat(){var p=q(".evc-stat"),R=resumoEstat();if(!atual||!R)return;p.hidden=false;p.textContent="As tuas cruzadas: "+R.feitas+(R.feitas===1?" edição concluída":" edições concluídas")+" · tempo médio "+fmtT(R.media)+" · "+R.seguidas+(R.seguidas===1?" semana seguida":" semanas seguidas");}
  stat();
  if(W.every(solved))done=true;
}

var BASE="https://jormontez-bit.github.io/evmag-quiz/";
function obter(c){return fetch(BASE+c+"?t="+Date.now(),{cache:"no-store"}).then(function(r){if(!r.ok)throw 0;return r.json()})}
function estado(n){try{var s=JSON.parse(localStorage.getItem("evmag-cruzadas-"+n)||"null");return s}catch(e){return null}}
function arquivo(root,eds){
  if(!eds.length)return;
  var acc=el("section","evc-acc"),lista=el("div"),vistos=0;acc.append(el("h3","","Edições anteriores"),lista);
  var mais=el("button","mais","Ver mais antigas");mais.type="button";
  function junta(n){
    eds.slice(vistos,vistos+n).forEach(function(e){
      var det=el("details"),sm=el("summary"),alvo=el("div");
      sm.append("Palavras Cruzadas "+e.n+" ",el("span","",e.periodo||""));
      var s=estado(e.n);if(s&&s.v&&Object.keys(s.v).some(function(k){return s.v[k]}))sm.append(el("small","",s.fim?"Feita":"A meio"));
      det.append(sm,alvo);
      det.addEventListener("toggle",function(){
        if(!det.open||alvo.dataset.pronto)return;alvo.dataset.pronto="1";alvo.textContent="A carregar…";
        obter("cruzadas/"+e.n+".json").then(function(ED){alvo.textContent="";build(alvo,ED,false)},function(){alvo.textContent="Não foi possível carregar esta edição."});
      });
      lista.append(det);
    });
    vistos+=n;if(vistos>=eds.length)mais.remove();
  }
  junta(8);if(vistos<eds.length)acc.append(mais);
  mais.addEventListener("click",function(){junta(16)});
  root.after(acc);
}
function formulario(depois){
    // Formulário de subscrição da newsletter (beehiiv) no fim da página do jogo, em iframe direto:
    // o loader do beehiiv já corre na página (barra lateral) e não lê scripts acrescentados depois.
    var ID="5684404f-e809-41a2-9fdc-4e76f05e24fd";
    if(document.querySelector('iframe[src*="'+ID+'"],script[data-beehiiv-form="'+ID+'"]'))return;
    var w=document.createElement("div");w.className="evmag-jogos-newsletter";w.style.margin="32px 0";
    var f=document.createElement("iframe");f.title="Subscrever a newsletter do EVMag";f.loading="lazy";
    f.src="https://subscribe-forms.beehiiv.com/v3/forms/"+ID+"?referrer="+encodeURIComponent(encodeURIComponent(location.href.split("#")[0]));
    f.setAttribute("frameborder","0");f.setAttribute("scrolling","no");f.style.cssText="width:100%;height:420px;border:0;display:block";
    w.append(f);depois.after(w);
  }
function init(){
  var root=document.getElementById("evmag-cruzadas");if(!root||root.dataset.pronto)return;root.dataset.pronto="1";
  if(!document.getElementById("evc-css")){var st=document.createElement("style");st.id="evc-css";st.textContent=CSS;document.head.append(st)}
  if(window.EVMAG_CRUZADAS_DATA){build(root,window.EVMAG_CRUZADAS_DATA,true);return}
  root.textContent="A carregar as cruzadas…";
  obter("cruzadas/indice.json").then(function(ind){
    var eds=ind.edicoes.filter(function(e){return !e.publicar||Date.parse(e.publicar)<=Date.now()});if(!eds.length)throw 0;
    return obter("cruzadas/"+eds[0].n+".json").then(function(ED){root.textContent="";build(root,ED,true);arquivo(root,eds.slice(1));var ult=root.nextElementSibling&&root.nextElementSibling.classList.contains("evc-acc")?root.nextElementSibling:root;formulario(ult)});
  }).catch(function(){root.textContent="Não foi possível carregar as cruzadas. Tenta outra vez daqui a pouco."});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();

/* ---------- Illustrations des exercices ----------
   Silhouette de profil (tournée vers la droite) calculée à partir d'angles en degrés :
   0 = droite, 90 = bas, 180 = gauche, -90 = haut.
   t : buste (bassin → cou), l1/l2 : [cuisse, tibia], a1/a2 : [bras, avant-bras],
   hd : inclinaison de la tête, up : décollage du sol. */
const FIGL={t:24,th:16,sh:16,ua:12,fa:11,hn:7,hr:5};
const STAND={t:-90,l1:[90,90],l2:[90,90],a1:[95,85],a2:[85,95]};
const P=(o)=>({...STAND,...o});
const POSES={
 stand:{b:P({})},
 squat:{a:P({a1:[-5,-5],a2:[-5,-5]}),b:P({t:-55,l1:[10,105],l2:[10,105],a1:[-5,-5],a2:[-5,-5]})},
 bbsquat:{a:P({a1:[120,-60],a2:[120,-60]}),b:P({t:-55,l1:[10,105],l2:[10,105],a1:[140,-40],a2:[140,-40]}),pr:"bbneck"},
 goblet:{a:P({a1:[80,-80],a2:[80,-80]}),b:P({t:-60,l1:[10,105],l2:[10,105],a1:[60,-70],a2:[60,-70]}),pr:"dbchest"},
 jsquat:{a:P({t:-55,l1:[10,105],l2:[10,105],a1:[110,110],a2:[110,110]}),b:P({a1:[-80,-80],a2:[-100,-100],up:7})},
 pushup:{a:P({t:-24,l1:[156,156],l2:[156,156],a1:[90,90],a2:[90,90],hd:10}),b:P({t:-8,l1:[172,172],l2:[172,172],a1:[160,25],a2:[160,25],hd:10})},
 kpushup:{a:P({t:-35,l1:[145,180],l2:[145,180],a1:[90,90],a2:[90,90],hd:10}),b:P({t:-11,l1:[169,190],l2:[169,190],a1:[160,25],a2:[160,25],hd:10})},
 dpushup:{a:P({t:-24,l1:[156,156],l2:[156,156],a1:[90,90],a2:[90,90],hd:10}),b:P({t:-8,l1:[172,172],l2:[172,172],a1:[160,25],a2:[160,25],hd:10}),pr:"diamond"},
 declpush:{a:P({t:-2,l1:[178,178],l2:[178,178],a1:[90,90],a2:[90,90],hd:10}),b:P({t:12,l1:[192,192],l2:[192,192],a1:[150,30],a2:[150,30],hd:10}),pr:"boxfeet"},
 wallpush:{a:P({t:-75,l1:[100,100],l2:[100,100],a1:[-10,-10],a2:[-10,-10]}),b:P({t:-70,l1:[100,100],l2:[100,100],a1:[150,-20],a2:[150,-20]}),pr:"wallhand"},
 plank:{b:P({t:-12,l1:[168,168],l2:[168,168],a1:[90,0],a2:[90,0],hd:10})},
 splank:{b:P({t:-14,l1:[166,166],l2:[166,166],a1:[90,0],a2:[-90,-90],hd:0})},
 lunge:{a:P({}),b:P({l1:[0,90],l2:[100,175]})},
 bulgare:{a:P({l1:[90,90],l2:[120,200]}),b:P({l1:[0,90],l2:[100,190]}),pr:"benchback"},
 bridge:{a:P({t:180,hd:45,l1:[-45,45],l2:[-45,45],a1:[0,0],a2:[0,0]}),b:P({t:155,hd:70,l1:[-15,63],l2:[-15,63],a1:[0,0],a2:[0,0]})},
 bridge1:{a:P({t:180,hd:45,l1:[-45,45],l2:[-70,-70],a1:[0,0],a2:[0,0]}),b:P({t:155,hd:70,l1:[-15,63],l2:[-40,-40],a1:[0,0],a2:[0,0]})},
 dips:{a:P({l1:[40,64],l2:[40,64],a1:[100,100],a2:[100,100]}),b:P({l1:[10,80],l2:[10,80],a1:[150,80],a2:[150,80]}),anc:"w1",pr:"chair"},
 invrow:{a:P({t:200,hd:30,l1:[20,20],l2:[20,20],a1:[-90,-90],a2:[-90,-90]}),b:P({t:212,hd:30,l1:[32,32],l2:[32,32],a1:[-135,-52],a2:[-135,-52]}),pr:"table"},
 pullup:{a:P({a1:[-90,-90],a2:[-90,-90],l1:[95,100],l2:[95,100]}),b:P({a1:[30,-110],a2:[30,-110],l1:[95,100],l2:[95,100]}),anc:"w1",ay:10,pr:"bar"},
 hlegraise:{a:P({a1:[-90,-90],a2:[-90,-90],l1:[92,92],l2:[92,92]}),b:P({a1:[-90,-90],a2:[-90,-90],l1:[0,0],l2:[0,0]}),anc:"w1",ay:10,pr:"bar"},
 climber:{a:P({t:-24,l1:[156,156],l2:[156,156],a1:[90,90],a2:[90,90],hd:10}),b:P({t:-24,l1:[30,160],l2:[156,156],a1:[90,90],a2:[90,90],hd:10})},
 burpee:{a:P({a1:[-80,-80],a2:[-100,-100],up:5}),b:P({t:-24,l1:[156,156],l2:[156,156],a1:[90,90],a2:[90,90],hd:10}),side:1},
 knees:{a:P({t:-88,l1:[0,90],a1:[150,60],a2:[60,-40]}),b:P({t:-88,l2:[0,90],a2:[150,60],a1:[60,-40]})},
 kicks:{a:P({l1:[100,215],a1:[60,-40],a2:[130,80]}),b:P({l2:[100,215],a2:[60,-40],a1:[130,80]})},
 jack:{a:P({a1:[100,100],a2:[80,80]}),b:P({l1:[70,70],l2:[110,110],a1:[-35,-35],a2:[-145,-145],up:3}),front:1},
 armcirc:{a:P({a1:[0,0],a2:[180,180]}),b:P({a1:[-45,-45],a2:[-135,-135]}),front:1,pr:"circles"},
 legswing:{a:P({l1:[140,140]}),b:P({l1:[30,30]}),pr:"wallfront"},
 hiprot:{a:P({t:-80,a1:[120,-20],a2:[120,-20]}),b:P({t:-100,a1:[120,-20],a2:[120,-20]}),front:1},
 wallsit:{b:P({l1:[0,90],l2:[0,90],a1:[90,90],a2:[90,90]}),pr:"wallback"},
 calf:{a:P({}),b:P({up:4}),pr:"step"},
 walk:{b:P({l1:[70,100],l2:[110,95],a1:[70,60],a2:[115,120]})},
 run:{b:P({t:-78,l1:[35,110],l2:[125,175],a1:[70,-20],a2:[120,150],up:3})},
 hill:{b:P({t:-70,l1:[20,100],l2:[120,165],a1:[70,-20],a2:[125,150]}),pr:"slope"},
 bike:{b:P({t:-55,l1:[10,95],l2:[50,130],a1:[-10,30],a2:[-10,30]}),pr:"bike"},
 bench:{a:P({t:180,hd:45,l1:[25,75],l2:[25,75],a1:[-90,-90],a2:[-90,-90]}),b:P({t:180,hd:45,l1:[25,75],l2:[25,75],a1:[75,-80],a2:[75,-80]}),pr:"bench"},
 ohp:{a:P({a1:[80,-95],a2:[80,-95]}),b:P({a1:[-88,-88],a2:[-88,-88]}),pr:"bbhand"},
 lateral:{a:P({a1:[100,100],a2:[80,80]}),b:P({a1:[-5,-5],a2:[185,185]}),front:1,pr:"dbhand"},
 pushdown:{a:P({t:-85,a1:[95,-30],a2:[95,-30]}),b:P({t:-85,a1:[95,80],a2:[95,80]}),pr:"cabletop"},
 deadlift:{a:P({t:-15,l1:[45,70],l2:[45,70],a1:[100,100],a2:[100,100]}),b:P({a1:[90,90],a2:[90,90]}),pr:"bbhand"},
 rdl:{a:P({a1:[90,90],a2:[90,90]}),b:P({t:-20,l1:[85,95],l2:[85,95],a1:[90,90],a2:[90,90]}),pr:"bbhand"},
 bbrow:{a:P({t:-30,l1:[70,100],l2:[70,100],a1:[90,90],a2:[90,90]}),b:P({t:-30,l1:[70,100],l2:[70,100],a1:[160,90],a2:[160,90]}),pr:"bbhand"},
 dbrow:{a:P({t:-20,l1:[70,100],l2:[100,90],a1:[90,90],a2:[60,95]}),b:P({t:-20,l1:[70,100],l2:[100,90],a1:[160,90],a2:[60,95]}),pr:"dbhand1"},
 facepull:{a:P({a1:[-5,-5],a2:[-5,-5]}),b:P({a1:[180,-30],a2:[180,-30]}),pr:"cablefront"},
 curl:{a:P({a1:[90,90],a2:[90,90]}),b:P({a1:[90,-80],a2:[90,-80]}),pr:"dbhand"},
 pulldown:{a:P({t:-95,l1:[0,90],l2:[0,90],a1:[-80,-80],a2:[-80,-80]}),b:P({t:-95,l1:[0,90],l2:[0,90],a1:[70,-100],a2:[70,-100]}),pr:"pulldown"},
 seatrow:{a:P({t:-90,l1:[0,5],l2:[0,5],a1:[0,0],a2:[0,0]}),b:P({t:-95,l1:[0,5],l2:[0,5],a1:[150,10],a2:[150,10]}),anc:"p",ay:60,pr:"seatrow"},
 legpress:{a:P({t:-135,l1:[-80,10],l2:[-80,10],a1:[90,90],a2:[90,90]}),b:P({t:-135,l1:[-35,-35],l2:[-35,-35],a1:[90,90],a2:[90,90]}),anc:"p",ay:58,pr:"legpress"},
 legcurl:{a:P({t:0,hd:-10,l1:[180,180],l2:[180,180],a1:[90,0],a2:[90,0]}),b:P({t:0,hd:-10,l1:[180,-70],l2:[180,-70],a1:[90,0],a2:[90,0]}),anc:"p",ay:50,pr:"benchunder"},
 crunch:{a:P({t:180,hd:45,l1:[-45,45],l2:[-45,45],a1:[0,0],a2:[0,0]}),b:P({t:208,hd:30,l1:[-45,45],l2:[-45,45],a1:[-15,-15],a2:[-15,-15]})},
 // étirements
 quadst:{b:P({l1:[95,240],a1:[110,130],a2:[100,80]})},
 hamst:{b:P({t:-30,l1:[0,0],l2:[0,0],a1:[15,10],a2:[15,10],hd:20})},
 calfst:{b:P({t:-60,l1:[50,100],l2:[128,128],a1:[-25,-25],a2:[-25,-25]}),pr:"wallhand"},
 hipst:{b:P({l1:[0,90],l2:[100,175],a1:[-90,-90],a2:[-90,-90]})},
 glutest:{b:P({t:180,hd:45,l1:[-120,0],l2:[-110,-10],a1:[-40,-100],a2:[-40,-100]})},
 chestst:{b:P({a1:[180,180]}),pr:"wallback2"},
 shoulderst:{b:P({a1:[0,170],a2:[20,-160]}),front:1},
 tricepsst:{b:P({a1:[-80,110],a2:[-50,-130]}),front:1},
 child:{b:P({t:15,hd:15,l1:[30,180],l2:[30,180],a1:[0,0],a2:[0,0]})},
 cobra:{b:P({t:-25,hd:-10,l1:[180,180],l2:[180,180],a1:[90,90],a2:[90,90]})}
};
function joints(q){
  const d=a=>[Math.cos(a*Math.PI/180),Math.sin(a*Math.PI/180)],L=FIGL,o={p:[0,0]};
  const add=(a,b,l,an)=>[a[0]+l*d(an)[0],a[1]+l*d(an)[1]];
  o.n=add(o.p,0,L.t,q.t);o.h=add(o.n,0,L.hn,q.t+(q.hd||0));
  o.k1=add(o.p,0,L.th,q.l1[0]);o.f1=add(o.k1,0,L.sh,q.l1[1]);
  o.k2=add(o.p,0,L.th,q.l2[0]);o.f2=add(o.k2,0,L.sh,q.l2[1]);
  o.e1=add(o.n,0,L.ua,q.a1[0]);o.w1=add(o.e1,0,L.fa,q.a1[1]);
  o.e2=add(o.n,0,L.ua,q.a2[0]);o.w2=add(o.e2,0,L.fa,q.a2[1]);
  return o;
}
const JN=["p","n","k1","f1","k2","f2","e1","w1","e2","w2"];
function shift(o,dx,dy){const r={};for(const k in o)r[k]=[o[k][0]+dx,o[k][1]+dy];return r}
function maxY(o){return Math.max(...JN.map(k=>o[k][1]),o.h[1]+FIGL.hr)}
function figSVG(key,big){
  const S=POSES[key];if(!S)return "";
  const G=73,anc=S.anc||"f1";
  let B=joints(S.b),A=S.a?joints(S.a):null;
  if(S.ay!=null)B=shift(B,0,S.ay-B[anc][1]);else B=shift(B,0,G-maxY(B)-(S.b.up||0));
  if(A){
    if(S.side){A=shift(A,0,G-maxY(A)-(S.a.up||0));}
    else{const dx=B[anc][0]-A[anc][0];A=shift(A,dx,S.ay!=null?B[anc][1]-A[anc][1]:G-maxY(A)-(S.a.up||0));}
  }
  // centrage
  const xs=o=>JN.map(k=>o[k][0]).concat([o.h[0]-5,o.h[0]+5]);
  if(S.side&&A){const ca=xs(A),cb=xs(B);A=shift(A,32-(Math.min(...ca)+Math.max(...ca))/2,0);B=shift(B,90-(Math.min(...cb)+Math.max(...cb))/2,0)}
  else{const all=xs(B).concat(A?xs(A):[]),dx=60-(Math.min(...all)+Math.max(...all))/2;B=shift(B,dx,0);if(A)A=shift(A,dx,0)}
  const body=(o,cls,front)=>{const ln=(a,b,w,op)=>`<line x1="${o[a][0].toFixed(1)}" y1="${o[a][1].toFixed(1)}" x2="${o[b][0].toFixed(1)}" y2="${o[b][1].toFixed(1)}" stroke-width="${w}"${op?` opacity="${op}"`:""}/>`;
    const far=front?"":".55";
    return `<g class="${cls}">${ln("p","k2",5,far)}${ln("k2","f2",4.5,far)}${ln("n","e2",4,far)}${ln("e2","w2",3.5,far)}${ln("p","n",6)}${ln("p","k1",5)}${ln("k1","f1",4.5)}${ln("n","e1",4)}${ln("e1","w1",3.5)}<circle cx="${o.h[0].toFixed(1)}" cy="${o.h[1].toFixed(1)}" r="${FIGL.hr}"/></g>`};
  const pr=S.pr?props(S.pr,B,A):"";
  const arrow=S.side?`<path d="M54 40h10m-4-4 4 4-4 4" class="fa"/>`:"";
  return `<svg viewBox="0 0 120 80" class="fig${big?" big":""}" aria-hidden="true"><line x1="2" y1="${G+1}" x2="118" y2="${G+1}" class="gr"/>${pr}${A?body(A,"fg0",S.front):""}${body(B,"fg1",S.front)}${arrow}</svg>`;
}
function props(k,B,A){
  const r=(x,y,w,h)=>`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w}" height="${h}" rx="1.5" class="pp"/>`;
  const l=(x1,y1,x2,y2,c)=>`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="${c||"pl"}"/>`;
  const plate=(o,rr)=>`<circle cx="${o[0].toFixed(1)}" cy="${o[1].toFixed(1)}" r="${rr}" class="pw"/>`;
  const db=o=>r(o[0]-5,o[1]-2,10,4);
  switch(k){
   case "bbneck":return [B,A].filter(Boolean).map(o=>plate([o.n[0]-2,o.n[1]],6)).join("");
   case "bbhand":return [B,A].filter(Boolean).map(o=>plate(o.w1,k==="bbhand"&&o===B&&false?5:6)).join("");
   case "dbhand":return [B,A].filter(Boolean).map(o=>db(o.w1)).join("");
   case "dbhand1":return [B,A].filter(Boolean).map(o=>db(o.w1)).join("")+r(B.w2[0]-4,B.w2[1],22,4)+l(B.w2[0]-2,B.w2[1]+4,B.w2[0]-2,73)+l(B.w2[0]+16,B.w2[1]+4,B.w2[0]+16,73);
   case "dbchest":return [B,A].filter(Boolean).map(o=>db(o.w1)).join("");
   case "diamond":return `<path d="M${B.w1[0]-3} ${B.w1[1]+1}l3-4 3 4z" class="pw"/>`;
   case "boxfeet":return r(B.f1[0]-6,B.f1[1]+3,14,73-B.f1[1]-3);
   case "wallhand":return l(B.w1[0]+2,4,B.w1[0]+2,74,"pk");
   case "wallback":return l(B.p[0]-4,4,B.p[0]-4,74,"pk");
   case "wallback2":return l(B.w1[0]-2,4,B.w1[0]-2,74,"pk");
   case "wallfront":return l(B.n[0]+14,4,B.n[0]+14,74,"pk")+l(B.n[0]+14,B.e1[1],B.w1[0],B.w1[1]);
   case "benchback":return r(B.f2[0]-10,B.f2[1]+2,20,4)+l(B.f2[0]-7,B.f2[1]+6,B.f2[0]-7,73)+l(B.f2[0]+7,B.f2[1]+6,B.f2[0]+7,73);
   case "chair":return r(B.w1[0]-14,B.w1[1]+1,18,4)+l(B.w1[0]-12,B.w1[1]+5,B.w1[0]-12,73)+l(B.w1[0]+2,B.w1[1]+5,B.w1[0]+2,73)+l(B.w1[0]-13,B.w1[1]+1,B.w1[0]-13,B.w1[1]-22);
   case "table":{const y=Math.min(B.w1[1],A?A.w1[1]:99)-2;return r(B.w1[0]-30,y-4,46,4)+l(B.w1[0]-28,y,B.w1[0]-28,73)+l(B.w1[0]+14,y,B.w1[0]+14,73)}
   case "bar":return l(B.w1[0]-24,B.w1[1]-1,B.w1[0]+24,B.w1[1]-1,"pk")+l(B.w1[0]-24,B.w1[1]-1,B.w1[0]-24,74)+l(B.w1[0]+24,B.w1[1]-1,B.w1[0]+24,74);
   case "step":return r(B.f1[0]-10,69,22,5);
   case "slope":return `<path d="M2 74 L118 48 L118 80 L2 80z" class="pf"/>`;
   case "circles":return `<path d="M${B.w1[0]-6} ${B.w1[1]}a6 6 0 1 0 6-6" class="fa"/><path d="M${B.w2[0]+6} ${B.w2[1]}a6 6 0 1 1-6-6" class="fa"/>`;
   case "bike":return `<circle cx="${B.p[0]-14}" cy="62" r="11" class="pl"/><circle cx="${B.p[0]+32}" cy="62" r="11" class="pl"/>`+l(B.p[0]-14,62,B.p[0],B.p[1]+3)+l(B.p[0],B.p[1]+3,B.p[0]+20,58)+l(B.p[0]+20,58,B.p[0]+32,62)+l(B.p[0]+20,58,B.w1[0],B.w1[1]);
   case "bench":return r(B.n[0]-4,B.p[1]+3,B.p[0]-B.n[0]+10,4)+l(B.n[0],B.p[1]+7,B.n[0],73)+l(B.p[0]+2,B.p[1]+7,B.p[0]+2,73)+[B,A].filter(Boolean).map(o=>plate(o.w1,6)).join("");
   case "benchunder":return r(B.f1[0]+4,B.p[1]+3,B.n[0]-B.f1[0]+6,4)+l(B.f1[0]+8,B.p[1]+7,B.f1[0]+8,73)+l(B.n[0]+6,B.p[1]+7,B.n[0]+6,73);
   case "cabletop":return l(B.w1[0]+6,3,B.w1[0]+6,74,"pk")+[B,A].filter(Boolean).map(o=>l(o.w1[0],o.w1[1],B.w1[0]+6,8)).join("");
   case "cablefront":return l(116,3,116,74,"pk")+[B,A].filter(Boolean).map(o=>l(o.w1[0],o.w1[1],116,B.n[1])).join("");
   case "pulldown":return r(B.p[0]-8,B.p[1]+3,16,4)+l(B.p[0],B.p[1]+7,B.p[0],73)+l(B.w1[0]-10,(A||B).w1[1],B.w1[0]+10,(A||B).w1[1],"pk")+l(B.w1[0],2,B.w1[0],(A||B).w1[1]);
   case "seatrow":return r(B.p[0]-8,B.p[1]+3,16,4)+l(B.p[0],B.p[1]+7,B.p[0],73)+r(B.f1[0]+1,B.f1[1]-12,4,16)+l(116,3,116,74,"pk")+[B,A].filter(Boolean).map(o=>l(o.w1[0],o.w1[1],116,o.w1[1])).join("");
   case "legpress":{const s=`<path d="M${B.p[0]-6} ${B.p[1]+4} L${B.p[0]+4} ${B.p[1]+4} L${B.n[0]+4} ${B.n[1]+4}" class="pl" fill="none"/>`;return s+l(B.p[0],B.p[1]+4,B.p[0],73)+[B,A].filter(Boolean).map(o=>l(o.f1[0]-4,o.f1[1]-7,o.f1[0]+6,o.f1[1]+7,"pk")).join("")}
  }
  return "";
}

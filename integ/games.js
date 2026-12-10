/* Games chosen per lesson from the activity library (Weeks 10-13, 9 Dec 2026). Loaded after w8/stages.js.
   sort   : Sort it - a photo, everyone points to the right box on 3-2-1, one child taps the box   (stage.sort)
   guess  : Mime it - a secret word, someone mimes it, the class guesses, then Show it            (stage.guess)
   mdoors : Mystery doors - numbered doors, each opens on a photo and a line to say             (stage.mdoors)
   pair   : Show your friend - the lesson question, modelled once, then pairs ask and answer     (stage.pair)
   Any stage may carry gw (word list) and gq (question) so core games (balloons, scratch, caller) use only that lesson's words. */
(function(){
if(typeof L==='undefined'||typeof S==='undefined')return;
const cur=()=>L.stages[S.st]||{};
const T=t=>{S.say={t,n:S.say.n+1}};
const FX=n=>{S.sfx={n:S.sfx.n+1,name:n}};
const MD=n=>{S.mood={n:S.mood.n+1,name:n}};
const push=()=>{send({type:'state',S});apply()};
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const VW=(w,d)=>{if(w&&typeof Tv==='function')Tv(w,d||250)};
let EP=0,TM=null;const stopT=()=>{clearInterval(TM);TM=null};

/* ---- per-stage word list for core games ---- */
const W0=L.words.slice(),Q0={mimeQ:L.mimeQ,doorsQ:L.doorsQ};
function gws(i){const s=(i!=null&&L.stages[i])||cur();const want=s.gw||W0;if(L.words.join('|')!==want.join('|'))L.words=want.slice();if(s.gpics)L.pics=Object.assign({},L.pics,s.gpics);if(s.caller)L.caller=s.caller}
gws();

document.head.insertAdjacentHTML('beforeend',`<style>
.gq{font:700 64px Fredoka,sans-serif;color:var(--ink);background:rgba(255,255,255,.92);border-radius:46px;padding:4px 42px;text-align:center;max-width:1450px}
.gcap{font:700 50px Fredoka,sans-serif;color:var(--ink);background:rgba(255,255,255,.94);border-radius:36px;padding:4px 32px;text-align:center;max-width:1400px}
.gph{position:relative;border-radius:34px;overflow:hidden;border:12px solid #fff;box-shadow:0 16px 0 #9ec9ea,0 26px 50px rgba(20,50,90,.28);background:#000}
.gph img.bgb{position:absolute;inset:-30px;width:calc(100% + 60px);height:calc(100% + 60px);object-fit:cover;filter:blur(24px) brightness(.85)}
.gph img.fg{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
.gph .lab{position:absolute;left:0;right:0;bottom:14px;text-align:center;font:700 84px Fredoka,sans-serif;color:#fff;-webkit-text-stroke:13px #16324F;paint-order:stroke fill;animation:pop .45s}
.gbtn{display:flex;gap:16px;justify-content:center}.gbtn button{font:700 38px Fredoka,sans-serif;border:0;border-radius:40px;padding:8px 30px;cursor:pointer;background:#fff;color:#16324F;box-shadow:0 7px 0 rgba(0,0,0,.2)}.gbtn button.y{background:#FFC83D}
.sow{display:flex;flex-direction:column;align-items:center;gap:16px;animation:sxin .45s ease-out}
.sobins{display:flex;gap:30px;justify-content:center}
.sob{position:relative;width:var(--bw);height:250px;border-radius:34px;background:#fff;border:10px solid var(--bc);box-shadow:0 12px 0 rgba(0,0,0,.15);cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding-top:10px;transition:transform .15s}
.sob:active{transform:scale(.95)}.sob .bi{width:120px;height:120px;border-radius:24px;object-fit:cover}
.sob .bt{font:700 54px/1.1 Fredoka,sans-serif;color:#16324F;white-space:nowrap}.sob.ni{justify-content:center;padding-top:0}.sob.ni .bt{font-size:96px}
.sob .in{position:absolute;right:12px;top:10px;display:flex;flex-wrap:wrap;width:120px;gap:4px;justify-content:flex-end}.sob .in img{width:54px;height:54px;border-radius:12px;object-fit:cover;border:3px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.3)}.sob.ni .in{left:12px;width:auto;flex-wrap:nowrap}
.sob.ok{background:#E3F8E3;animation:pop .45s}.sob.no{background:#FFE1E1;animation:thshake .45s}
.socd{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:700 300px/1 Fredoka,sans-serif;color:#fff;-webkit-text-stroke:22px #B91C1C;paint-order:stroke fill;pointer-events:none;z-index:30;animation:pop .35s}
.socd.pt{font-size:200px;-webkit-text-stroke-color:#1b7a34}
.sodots{display:flex;gap:10px}.sodots i{width:20px;height:20px;border-radius:50%;background:rgba(255,255,255,.7)}.sodots i.on{background:#FF8A5B}.sodots i.d{background:#8FD16B}
.guw{display:flex;flex-direction:column;align-items:center;gap:18px;animation:sxin .45s ease-out}
.guq{width:600px;height:360px;border-radius:34px;background:#16324F;border:12px solid #fff;box-shadow:0 16px 0 #9ec9ea;display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;font:700 260px/1 Fredoka,sans-serif}
.guq small{font:700 52px Fredoka,sans-serif;color:#FFC83D}
.gurow{display:flex;gap:18px;flex-wrap:wrap;justify-content:center;max-width:1500px}
.gurow div{width:170px;text-align:center;font:700 28px/1.1 Fredoka,sans-serif;color:#16324F;background:#fff;border-radius:22px;padding:8px;box-shadow:0 6px 0 #9ec9ea}
.gurow img{width:154px;height:110px;object-fit:cover;border-radius:16px;display:block;margin-bottom:4px}
.mdw{display:flex;flex-direction:column;align-items:center;gap:22px;animation:sxin .45s ease-out}
.mdg{display:grid;gap:26px}
.mdd{position:relative;width:400px;height:280px;perspective:1400px;cursor:pointer;border-radius:26px;overflow:hidden}
.mdd .ph{position:absolute;inset:0;border-radius:26px;overflow:hidden;border:10px solid #fff;background:#fff;box-shadow:0 10px 0 #9ec9ea}
.mdd .ph img{width:100%;height:100%;object-fit:cover}.mdd .ph b{position:absolute;left:0;right:0;bottom:6px;text-align:center;font:700 46px Fredoka,sans-serif;color:#fff;-webkit-text-stroke:9px #16324F;paint-order:stroke fill}
.mdd .dr{position:absolute;inset:0;border-radius:26px;background:linear-gradient(#C8743A,#9E5426);border:10px solid #7a3f1a;transform-origin:left center;transition:transform .9s cubic-bezier(.3,.8,.3,1);display:flex;align-items:center;justify-content:center;font:700 150px Fredoka,sans-serif;color:#FFE0A8;box-shadow:0 10px 0 #5e2f12}
.mdd .dr:after{content:'';position:absolute;right:30px;top:50%;width:26px;height:26px;border-radius:50%;background:#FFC83D;box-shadow:0 3px 0 #a87a00}
.mdd.o .dr{transform:rotateY(-82deg);opacity:.9}
.paw{display:flex;flex-direction:column;align-items:center;gap:18px;animation:sxin .45s ease-out}
.pab{font:700 72px Fredoka,sans-serif;color:#fff;background:#16324F;border-radius:50px;padding:6px 48px 12px;text-align:center;max-width:1450px}
.paa{font:700 60px Fredoka,sans-serif;color:#16324F;background:#FFE9A8;border-radius:50px;padding:6px 44px;text-align:center;max-width:1450px;animation:pop .45s}
.parow{display:flex;gap:22px;justify-content:center}.parow div{cursor:pointer;border-radius:26px;overflow:hidden;border:8px solid #fff;box-shadow:0 8px 0 #9ec9ea;width:var(--pw,250px);height:calc(var(--pw,250px)*.72);background:#fff}.parow div.on{border-color:#FFC83D;transform:scale(1.06)}
.parow img{width:100%;height:100%;object-fit:cover}
.pat{font:700 120px/1 Fredoka,sans-serif;color:#fff;-webkit-text-stroke:14px #16324F;paint-order:stroke fill}
.rcpill{position:absolute;left:50%;top:104px;transform:translateX(-50%);z-index:20;font:700 46px Fredoka,sans-serif;color:#fff;background:#8E6CF0;border-radius:40px;padding:2px 34px 6px;box-shadow:0 6px 0 rgba(0,0,0,.18);pointer-events:none}
.omw{display:flex;flex-direction:column;align-items:center;gap:20px;animation:sxin .45s ease-out}
.omg{display:flex;flex-wrap:wrap;gap:24px;justify-content:center;background:rgba(255,255,255,.9);border-radius:40px;padding:26px 34px}
.omi{object-fit:contain;filter:drop-shadow(0 6px 4px rgba(0,0,0,.25))}.omi.fly{animation:omfly .8s cubic-bezier(.2,.9,.3,1.2)}
@keyframes omfly{0%{transform:translate(600px,-500px) rotate(40deg) scale(.4);opacity:0}100%{transform:none;opacity:1}}
.omn{font:700 200px/1 Fredoka,sans-serif;color:#fff;-webkit-text-stroke:16px #16324F;paint-order:stroke fill;position:absolute;right:120px;top:300px;animation:pop .45s}
.miw{display:flex;flex-direction:column;align-items:center;gap:18px;animation:sxin .45s ease-out}
.mip{position:relative;width:760px;height:520px;border-radius:34px;overflow:hidden;border:12px solid #fff;box-shadow:0 16px 0 #9ec9ea;background:#fff;cursor:pointer;perspective:1600px}
.mih{position:absolute;top:0;bottom:0;width:50%;background-size:200% 100%;background-repeat:no-repeat}
.mih.l{left:0;background-position:0 0}.mih.r{right:0;background-position:100% 0;transform-origin:left center;transform:rotateY(-90deg);opacity:0;transition:transform 1s cubic-bezier(.3,.8,.3,1),opacity .3s}
.mih.r.o{transform:none;opacity:1}
.mic{position:absolute;right:0;top:0;bottom:0;width:50%;background:repeating-linear-gradient(45deg,#E8F4FF 0 30px,#D4EAFB 30px 60px);display:flex;align-items:center;justify-content:center;font:700 220px Fredoka,sans-serif;color:#9ec9ea;transition:opacity .4s}.mic.o{opacity:0;pointer-events:none}
.mil{position:absolute;left:50%;top:0;bottom:0;border-left:8px dashed #2F8FE0;transform:translateX(-4px)}
.mip .lab{position:absolute;left:0;right:0;bottom:14px;text-align:center;font:700 84px Fredoka,sans-serif;color:#fff;-webkit-text-stroke:13px #16324F;paint-order:stroke fill;animation:pop .45s}
</style>`);
const A={},R={},CT={},INIT={};

/* ---------- sort ---------- */
const SO=()=>cur().sort;
INIT.sort=()=>{S.so={i:0,pk:null,ok:0,cd:0,inb:{},k:(S.so?S.so.k:0)+1};T(SO().q||'Where does it go?');MD('think');VW(SO().items[0].w)};
const soIt=()=>SO().items[S.so.i];
A.sonext=p=>{const n=SO().items.length,j=S.so.i+(+p||1);if(j<0)return;if(j>=n){T(SO().end||'Well done! All sorted!');FX('win');return}
 const inb=Object.assign({},S.so.inb);if(p<0){/* going back: take that item out of its box */const it=SO().items[j];(inb[it.bin]=(inb[it.bin]||[]).filter(x=>x!==j))}
 S.so={i:j,pk:null,ok:0,cd:0,inb,k:S.so.k+1};T(SO().q||'Where does it go?');MD('think');VW(soIt().w)};
A.sopick=b=>{const O=S.so,it=soIt();if(!it||O.ok)return;if(b===it.bin){O.ok=1;O.pk=b;O.cd=0;const inb=Object.assign({},O.inb);inb[b]=(inb[b]||[]).concat(O.i);O.inb=inb;FX('good');MD('happy');T(it.say)}else{O.pk=b;O.bad=(O.bad||0)+1;FX('oops');MD('sad');T('Try again!')}};
A.sorev=()=>{const it=soIt();A.sopick(it.bin)};
A.sosay=()=>{const it=soIt();T(S.so.ok?it.say:(SO().q||'Where does it go?'));if(!S.so.ok)VW(it.w)};
A.socd=()=>{stopT();const ep=EP;S.so.cd=3;S.so.pk=null;FX('tap');T('3, 2, 1... point!');TM=setInterval(()=>{if(ep!==EP||!S.so||cur().res!=='sort'){stopT();return}S.so.cd--;if(S.so.cd===0){S.so.cd=-1;FX('win')}else if(S.so.cd<-1){S.so.cd=0;stopT()}else if(S.so.cd>0)FX('tap');push()},900)};
R.sort=()=>{const O=S.so,X=SO(),it=soIt(),bn=X.bins,bw=bn.length>2?400:460,n=X.items.length;
 const bins=bn.map(b=>`<div class="sob ${b.img?'':'ni'} ${O.pk===b.id?(O.ok?'ok':'no'):''}" data-k="${O.bad||0}" style="--bw:${bw}px;--bc:${b.c||'#6FC7F7'}" onclick="act('sopick','${b.id}')">${b.img?`<img class="bi" src="${b.img}">`:''}<div class="bt"${!b.img&&b.t.length>8?` style="font-size:${bw>400?82:70}px"`:''}>${esc(b.t)}</div><div class="in">${(O.inb[b.id]||[]).map(j=>`<img src="${X.items[j].img}">`).join('')}</div></div>`).join('');
 const dots=`<div class="sodots">${X.items.map((_,j)=>`<i class="${j===O.i?'on':j<O.i?'d':''}"></i>`).join('')}</div>`;
 const cd=O.cd>0?`<div class="socd">${O.cd}</div>`:O.cd<0?`<div class="socd pt">Point!</div>`:'';
 return `<div class="sow"><div class="gq">${esc(O.ok?it.say:(X.q||'Where does it go?'))}</div><div class="gph" style="width:${O.ok?600:700}px;height:${O.ok?338:394}px;transition:all .4s" onclick="act('sosay')"><img class="bgb" src="${it.img}"><img class="fg" src="${it.img}">${O.ok?`<div class="lab">${esc(it.w)}</div>`:''}</div><div class="sobins">${bins}</div>${dots}</div>${cd}`};
CT.sort=B=>{const O=S.so,n=SO().items.length;return B('&#9664; Back','sonext',-1,'g')+B('3-2-1 Point!','socd','','o')+(O.ok?B('Say it','sosay','','g'):B('Show answer','sorev','','y'))+B(O.i<n-1?'Next &#9654;':'Done','sonext',1,O.ok?'y':'g')+`<span class="lab">${O.i+1} / ${n} · ${O.ok?'':'Everyone points on 3-2-1, then one child taps the box'}</span>`};

/* ---------- guess (Mime it): the teacher (or a child) picks a picture in their head and mimes it; the class guesses;
   the teacher presses that word on the bar to show it. Nothing secret is shown anywhere, so it works on one screen too. ---------- */
const GU=()=>cur().guess;
INIT.guess=()=>{S.gu={r:-1,k:(S.gu?S.gu.k:0)+1};T(GU().intro||GU().q||'What is it?');MD('think')};
A.gushow=p=>{S.gu={r:+p,k:S.gu.k+1};const it=GU().items[+p];FX('good');MD('happy');T(it.say);VW(it.w,400)};
A.guhide=()=>{S.gu={r:-1,k:S.gu.k+1};T(GU().q||'What is it?');MD('think');FX('tap')};
A.gusay=()=>{const O=S.gu;T(O.r>=0?GU().items[O.r].say:(GU().q||'What is it?'))};
R.guess=()=>{const O=S.gu,X=GU(),it=O.r>=0?X.items[O.r]:null;
 const row=`<div class="gurow">${X.items.map(x=>`<div><img src="${x.img}">${esc(x.w)}</div>`).join('')}</div>`;
 if(!it)return`<div class="guw"><div class="gq">${esc(X.q||'What is it?')}</div><div class="guq">?<small>${esc(X.how||'Watch!')}</small></div>${row}</div>`;
 return`<div class="guw"><div class="gph" style="width:800px;height:450px"><img class="bgb" src="${it.img}"><img class="fg" src="${it.img}"><div class="lab">${esc(it.w)}</div></div><div class="gcap">${esc(it.say)}</div><div class="gbtn"><button class="y" onclick="act('guhide')">&#129323; Next mime</button></div></div>`};
CT.guess=B=>{const O=S.gu,X=GU();return X.items.map((x,i)=>B(esc(x.w),'gushow',i,O.r===i?'y':'g')).join('')+(O.r>=0?B('Next mime','guhide','','o'):'')+B('Say it','gusay','','g')+`<span class="lab">${esc(X.who||'Mime one. When they guess, press it')}</span>`};

/* ---------- mdoors (Mystery doors) ---------- */
const MDX=()=>cur().mdoors;
INIT.mdoors=()=>{S.md2={o:[],ord:MDX().items.map((_,i)=>i),k:(S.md2?S.md2.k:0)+1};T(MDX().q||'What is behind the door?');MD('think')};
A.mdopen=p=>{const O=S.md2;if(O.o.includes(+p))return;O.o=O.o.concat(+p);const it=MDX().items[O.ord[+p]];FX('good');MD('happy');T(it.say);VW(it.w,500)};
A.mdmix=()=>{S.md2={o:[],ord:sh(MDX().items.map((_,i)=>i)),k:S.md2.k+1};FX('tap');T(MDX().q||'What is behind the door?');MD('think')};
A.mdsay=()=>{const O=S.md2;if(!O.o.length){T(MDX().q||'What is behind the door?');return}T(MDX().items[O.ord[O.o[O.o.length-1]]].say)};
R.mdoors=()=>{const O=S.md2,X=MDX(),n=X.items.length,cols=n>4?3:2;
 return`<div class="mdw"><div class="gq">${esc(X.q||'What is behind the door?')}</div><div class="mdg" style="grid-template-columns:repeat(${cols},400px)">${O.ord.map((ix,i)=>{const it=X.items[ix];return`<div class="mdd ${O.o.includes(i)?'o':''}" onclick="act('mdopen',${i})"><div class="ph"><img src="${it.img}"><b>${esc(it.w)}</b></div><div class="dr">${i+1}</div></div>`}).join('')}</div></div>`};
CT.mdoors=B=>{const O=S.md2,X=MDX();return B('Close all and mix','mdmix','','y')+B('Say it','mdsay','','g')+`<span class="lab">${O.o.length} / ${X.items.length} open · ${esc(X.how||'A child picks a number; the class answers before you open it')}</span>`};

/* ---------- pair (Show your friend) ---------- */
const PA=()=>cur().pair;
INIT.pair=()=>{S.pa={s:-1,a:0,t:0,k:(S.pa?S.pa.k:0)+1};T(PA().head||'Show your friend!');MD('happy')};
const paQ=it=>((it&&it.q)||PA().q||'').replace('{w}',it?it.w:'...');
A.pasel=p=>{stopT();S.pa={s:+p,a:0,t:0,k:S.pa.k+1};const it=PA().items[+p];T(paQ(it));MD('think')};
A.paans=()=>{const O=S.pa;if(O.s<0)return;O.a=1;const it=PA().items[O.s];FX('good');MD('happy');T(it.a)};
A.patime=()=>{stopT();const ep=EP,sec=PA().sec||90;S.pa.t=Date.now()+sec*1000;S.pa.s=-1;S.pa.a=0;FX('tap');T(PA().how||'Turn to your friend. Ask and answer!');
 TM=setInterval(()=>{if(ep!==EP||cur().res!=='pair'||!S.pa.t){stopT();return}if(Date.now()>=S.pa.t){stopT();S.pa.t=0;FX('win');T('Stop! Well done!')}push()},1000)};
A.pastop=()=>{stopT();S.pa.t=0;T('Stop! Well done!')};
R.pair=()=>{const O=S.pa,X=PA(),it=O.s>=0?X.items[O.s]:null;
 const row=`<div class="parow" style="--pw:${X.items.length>4?205:250}px">${X.items.map((x,i)=>`<div class="${i===O.s?'on':''}" onclick="act('pasel',${i})"><img src="${x.img}"></div>`).join('')}</div>`;
 if(O.t){const left=Math.max(0,Math.ceil((O.t-Date.now())/1000));return`<div class="paw"><div class="gq">${esc(X.head||'Show your friend!')}</div><div class="pab">${esc(X.q.indexOf('{w}')>=0?X.q.replace('{w}','...'):X.q)}</div><div class="pat">${Math.floor(left/60)}:${String(left%60).padStart(2,'0')}</div><div class="gcap">${esc(X.how||'Turn to your friend. Ask and answer. Then swap!')}</div>${row}</div>`}
 return`<div class="paw"><div class="gq">${esc(X.head||'Show your friend!')}</div><div class="pab">${esc(it?paQ(it):X.q.replace('{w}','...'))}</div>${O.a&&it?`<div class="paa">${esc(it.a)}</div>`:`<div class="gcap">${esc(it?'Answer!':(X.tip||'Tap a picture. Ask a child.'))}</div>`}${row}<div class="gbtn">${it&&!O.a?`<button class="y" onclick="act('paans')">&#128172; Answer</button>`:''}<button onclick="act('patime')">&#9201; Pairs: go!</button></div></div>`};
CT.pair=B=>{const O=S.pa,X=PA();return (O.s>=0&&!O.a?B('Show the answer','paans','','y'):'')+(O.t?B('Stop','pastop','','o'):B('Pairs: go! ('+(X.sec||90)+'s)','patime','','y'))+`<span class="lab">${O.t?'Pairs talking':'Model with one child first: tap a picture, ask, show the answer'}</span>`};


/* ---------- onemore (One more!): a group of one photo; the class counts; One more flies one in; the number shows only when T. presses Show number. No number words are voiced. ---------- */
const OM=()=>cur().onemore;
INIT.onemore=()=>{const X=OM();S.om={n:X.start||3,show:0,add:0,k:(S.om?S.om.k:0)+1};T(X.q||'How many? Count with me!');MD('think')};
A.omplus=()=>{const X=OM(),O=S.om;if(O.n>=(X.max||8)){T('That is a lot! New group!');return}S.om={n:O.n+1,show:0,add:1,k:O.k+1};FX('tap');MD('happy');T('One more! How many now?')};
A.omshow=()=>{S.om.show=1;FX('good');MD('happy');T(String(S.om.n)+'!')};
A.omnew=()=>{const X=OM(),mx=(X.max||8)-1;let n;do{n=1+Math.floor(Math.random()*Math.min(mx,X.newMax||5))}while(n===S.om.n);S.om={n,show:0,add:0,k:S.om.k+1};FX('tap');MD('think');T(X.q||'How many? Count with me!')};
R.onemore=()=>{const X=OM(),O=S.om,sz=O.n>6?150:180;
 const items=[...Array(O.n)].map((_,i)=>`<img src="${X.img}" class="omi ${O.add&&i===O.n-1?'fly':''}" style="width:${sz}px;height:${sz}px">`).join('');
 return`<div class="omw"><div class="gq">${esc(O.show?(O.n+'!'):(X.q||'How many? Count with me!'))}</div><div class="omg" style="max-width:${4*(sz+24)}px">${items}</div>${O.show?`<div class="omn">${O.n}</div>`:''}<div class="gbtn"><button class="y" onclick="act('omplus')">&#10133; One more!</button></div></div>`};
CT.onemore=B=>{const O=S.om;return B('One more!','omplus','','y')+(O.show?'':B('Show number','omshow','','o'))+B('New group','omnew','','g')+`<span class="lab">${O.n} on screen · the class counts and says it, then press Show number</span>`};

/* ---------- mirror (Make it the same): left half of a photo; the right half swings in; Is it the same on both sides? ---------- */
const MI=()=>cur().mirror;
INIT.mirror=()=>{S.mi={i:0,rev:0,k:(S.mi?S.mi.k:0)+1};T(MI().q||'Is it the same on both sides?');MD('think')};
A.mirev=()=>{const it=MI().items[S.mi.i];S.mi.rev=1;FX(it.same?'good':'oops');MD(it.same?'happy':'think');T(it.say)};
A.minext=p=>{const n=MI().items.length,j=S.mi.i+(+p||1);if(j<0||j>=n){if(j>=n){T('Well done!');FX('win')}return}S.mi={i:j,rev:0,k:S.mi.k+1};T(MI().q||'Is it the same on both sides?');MD('think')};
A.misay=()=>{const it=MI().items[S.mi.i];T(S.mi.rev?it.say:(MI().q||'Is it the same on both sides?'))};
R.mirror=()=>{const X=MI(),O=S.mi,it=X.items[O.i];
 return`<div class="miw"><div class="gq">${esc(O.rev?it.say:(X.q||'Is it the same on both sides?'))}</div><div class="mip" onclick="act('mirev')"><div class="mih l" style="background-image:url('${it.img}')"></div><div class="mih r ${O.rev?'o':''}" style="background-image:url('${it.img}')"></div><div class="mic ${O.rev?'o':''}">?</div><div class="mil"></div>${O.rev?`<div class="lab">${esc(it.w)}</div>`:''}</div><div class="sodots">${X.items.map((_,j)=>`<i class="${j===O.i?'on':j<O.i?'d':''}"></i>`).join('')}</div></div>`};
CT.mirror=B=>{const O=S.mi,n=MI().items.length;return B('&#9664; Back','minext',-1,'g')+(O.rev?B('Say it','misay','','g'):B('Show the other half','mirev','','y'))+B(O.i<n-1?'Next &#9654;':'Done','minext',1,O.rev?'y':'g')+`<span class="lab">${O.i+1} / ${n} · thumbs up = the same, thumbs down = not the same, before you show it</span>`};

/* ---------- wiring ---------- */
const NM={sort:'Sort it',guess:'Mime it',mdoors:'Mystery doors',pair:'Show your friend',onemore:'One more!',mirror:'Make it the same'},KEY={sort:'so',guess:'gu',mdoors:'md2',pair:'pa',onemore:'om',mirror:'mi'};
for(const k in NM){DATA.RES_NAME[k]=NM[k];GB[k]=[];GI[k]=INIT[k]}
const _sh=stageHTML;stageHTML=function(){gws();const r=SR();if(R[r]){if(!S[KEY[r]]||S[KEY[r]]._st!==S.st){INIT[r]();S[KEY[r]]._st=S.st}return scene()+clouds()+prog()+`<div class="main">${R[r]()}</div>`+rcP()}return _sh()+rcP()};
function rcP(){const c=cur();return c&&(c.recap||/^Recap/i.test(c.name||''))&&SR()!=='reveal'?'<div class="rcpill">&#8634; Remember these?</div>'+(SR()==='mdoors'?'<style>.main{transform:translateY(56px)}</style>':''):''}
const _ctl=ctl;ctl=function(){gws();const r=SR();if(CT[r]){const B=(t,a,p,c)=>`<button class="b ${c||''}" onclick="act('${a}'${p!==undefined&&p!==''?','+JSON.stringify(p).replace(/"/g,"&quot;"):''})">${t}</button>`;$('ctl').innerHTML=CT[r](B);return}_ctl()};
const _act=act;act=function(a,p,fromNet){gws(a==='goto'?p:null);if(A[a]){if(VIEW==='student'){send({type:'act',a,p});return}const k=KEY[cur().res];if(!k||!S[k])return;A[a](p);if(S[k])S[k]._st=S.st;push();return}
 if(a==='goto'){EP++;stopT()}const out=_act(a,p,fromNet);
 if(a==='goto'||a==='next'||a==='prev'){gws();if(SR()==='doors'){S.doors=sh(L.words).map(w=>({w,o:0}))}}return out};
const _mount=mount;mount=function(root){_mount(root);try{if(R[SR()]&&MV)MV.style.display='none'}catch(e){}};
})();

/* Extra stage types for the Week 8 Integration lessons (Seasons and Natural Disasters).
   Loaded after senses_obs/stages.js at the end of player.html; wraps stageHTML / ctl / act / draw the same way.
   thumbs    : "Safe or not safe?" - a real photo, children show thumbs up or down, teacher reveals (L.thumbs)
   countdown : rocket countdown 10 -> 1, then "Blast off!" with a real launch clip (L.countdown) */
(function(){
if(typeof L==='undefined'||typeof S==='undefined')return;
const cur=()=>L.stages[S.st];
const T=t=>{S.say={t,n:S.say.n+1}};
const FX=n=>{S.sfx={n:S.sfx.n+1,name:n}};
const MD=n=>{S.mood={n:S.mood.n+1,name:n}};
const push=()=>{send({type:'state',S});apply()};
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
let EP=0;

document.head.insertAdjacentHTML('beforeend',`<style>
.thw{display:flex;flex-direction:column;align-items:center;gap:18px;animation:sxin .45s ease-out}
.thq{font:700 66px Fredoka,sans-serif;color:var(--ink);background:rgba(255,255,255,.88);border-radius:46px;padding:4px 40px}
.thp{position:relative;width:900px;height:506px;border-radius:34px;overflow:hidden;border:12px solid #fff;box-shadow:0 18px 0 #9ec9ea,0 30px 60px rgba(20,50,90,.3);background:#000}
.thp img.bgb{position:absolute;inset:-30px;width:calc(100% + 60px);height:calc(100% + 60px);object-fit:cover;filter:blur(26px) brightness(.85)}
.thp img.fg{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}
.thb{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;background:rgba(0,0,0,.18)}
.thb .ic{font-size:230px;line-height:1;filter:drop-shadow(0 10px 18px rgba(0,0,0,.45));animation:pop .5s}
.thb .tx{font:700 96px Fredoka,sans-serif;color:#fff;-webkit-text-stroke:14px #16324F;paint-order:stroke fill}
.thb.ok .tx{-webkit-text-stroke-color:#1b7a34}.thb.no .tx{-webkit-text-stroke-color:#B91C1C}
.thr{display:flex;gap:60px}
.thr .thk{cursor:pointer;transition:transform .15s}.thr .thk:hover{transform:scale(1.08)}.thr .thk:active{transform:scale(.94)}.thr .thk.no{animation:thshake .45s;background:#FFE1E1!important;box-shadow:0 10px 0 #e8a0a0!important}
@keyframes thshake{0%,100%{transform:none}20%{transform:translateX(-14px)}40%{transform:translateX(14px)}60%{transform:translateX(-9px)}80%{transform:translateX(9px)}}.thr div{font-size:120px;background:#fff;border-radius:50%;width:170px;height:170px;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 0 #9ec9ea}
.thcap{font:700 46px Fredoka,sans-serif;color:var(--ink);background:rgba(255,255,255,.9);border-radius:36px;padding:4px 30px;max-width:1300px;text-align:center}
.cdw{display:flex;flex-direction:column;align-items:center;gap:10px}
.cdn{font:700 420px/1 Fredoka,sans-serif;color:#fff;-webkit-text-stroke:26px #B91C1C;paint-order:stroke fill;text-shadow:0 18px 0 #7f1414;animation:pop .35s}
.cdt{font:700 70px Fredoka,sans-serif;color:var(--ink);background:rgba(255,255,255,.88);border-radius:46px;padding:4px 40px}
.cdv{width:1010px;height:568px;border-radius:36px;overflow:hidden;border:12px solid #fff;box-shadow:0 18px 0 #9ec9ea,0 30px 60px rgba(20,50,90,.3);background:#000}
.cdv video,.cdv img{width:100%;height:100%;object-fit:cover;display:block}
.cdgo{font:700 110px Fredoka,sans-serif;color:#fff;-webkit-text-stroke:16px #B91C1C;paint-order:stroke fill;animation:pop .5s}
.cdrk{font-size:200px;line-height:1;animation:bob 2.4s ease-in-out infinite}
.swcall{font:700 72px Fredoka,sans-serif;color:#fff;background:#16324F;border-radius:46px;padding:2px 44px 8px;margin:6px 0;animation:pop .4s}
.swbt{display:flex;gap:16px;margin:6px 0 10px}.swbt button{font:700 36px Fredoka,sans-serif;border:0;border-radius:40px;padding:8px 28px;cursor:pointer;background:#fff;color:#16324F;box-shadow:0 6px 0 rgba(0,0,0,.2)}.swbt button.y{background:#FFC83D}
.ltw{display:flex;flex-direction:column;align-items:center;gap:16px;animation:sxin .45s ease-out}
.ltq{font:700 64px Fredoka,sans-serif;color:var(--ink);background:rgba(255,255,255,.9);border-radius:46px;padding:4px 40px}
.ltf{position:relative;width:1010px;height:568px;border-radius:36px;overflow:hidden;border:12px solid #fff;box-shadow:0 18px 0 #9ec9ea,0 30px 60px rgba(20,50,90,.3);background:#000;cursor:pointer}
.ltf img.sc{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity 1.6s ease,filter 1.6s ease}
.ltf.night img.dy{opacity:0;filter:brightness(.2)}.ltf.day img.nt{opacity:0}
.ltf .dim{position:absolute;inset:0;background:#0b1230;opacity:0;transition:opacity 1.6s ease;pointer-events:none}.ltf.night .dim{opacity:.25}
.ltf .ans{position:absolute;left:0;right:0;top:26px;text-align:center;font:700 100px Fredoka,sans-serif;color:#fff;-webkit-text-stroke:15px #16324F;paint-order:stroke fill;animation:pop .5s}
.ltf .rt{position:absolute;right:24px;bottom:24px;width:330px;border-radius:24px;overflow:hidden;border:8px solid #fff;box-shadow:0 10px 24px rgba(0,0,0,.35);animation:pop .5s}
.ltf .rt img{width:100%;height:200px;object-fit:cover;display:block}
.ltbt{position:absolute;left:24px;bottom:22px;display:flex;gap:14px}
.ltbt button{font:700 40px Fredoka,sans-serif;border:0;border-radius:40px;padding:10px 30px;cursor:pointer;box-shadow:0 7px 0 rgba(0,0,0,.25)}
.ltbt .dn{background:#16324F;color:#fff}.ltbt .up{background:#FFC83D;color:#16324F}.ltbt .sh{background:#fff;color:#16324F}
.ltcap{font:700 46px Fredoka,sans-serif;color:var(--ink);background:rgba(255,255,255,.92);border-radius:36px;padding:4px 30px;max-width:1300px;text-align:center}
</style>`);

/* ---------- thumbs: Safe or not safe? ---------- */
const TH=()=>(cur()&&cur().thumbs)||L.thumbs;
const thIt=()=>TH().items[S.th.i];
const thQ=()=>{const it=thIt();return (it&&it.q)||TH().q||'Safe or not safe?'};/* per-picture question (review lessons mix letters) */
const thW=()=>{const it=thIt();if(it&&it.w&&typeof Tv==='function')Tv(it.w,250)};
GI.thumbs=function(){S.th={i:0,rev:0,k:(S.th?S.th.k:0)+1};T(thQ());MD('think');thW()};
const A={};
A.thn=p=>{const n=TH().items.length,j=S.th.i+p;if(j<0)return;if(j>=n){nextSt(1);return}S.th={i:j,rev:0,k:S.th.k+1,bad:0};T(thQ());MD('think');thW()};
A.threv=()=>{const it=thIt();S.th.rev=1;FX('good');MD('happy');T(it.say)};/* showing the answer is never 'wrong': no oops sound for a correct thumbs-down */
A.thpick=p=>{const it=thIt();if(!it||S.th.rev)return;const up=+p===1;if(up===!!it.ok){S.th.rev=1;S.th.pk=up?1:0;FX('good');MD('happy');T(it.say)}else{S.th.wp=up?1:0;S.th.bad=(S.th.bad||0)+1;FX('oops');MD('sad');T('Try again!')}};
A.thsay=()=>{const it=thIt();T(S.th.rev?it.say:thQ());if(!S.th.rev)thW()};
function thHTML(){const it=thIt(),O=S.th,n=TH().items.length;try{const LM=window.LOCALMEDIA=window.LOCALMEDIA||{},vk='vox:'+window.CURTOPIC,mp=LM[vk]=LM[vk]||{};TH().items.forEach(x=>{if(x.au&&x.w){const k=String(x.w).toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');if(!mp[k])mp[k]=x.au}})}catch(e){}
 const dots=`<div class="sxdots">${TH().items.map((_,j)=>`<i class="${j===O.i?'on':''}"></i>`).join('')}</div>`;
 const badge=O.rev?`<div class="thb ${it.ok?'ok':'no'}"><div class="ic">${it.ok?'\u{1F44D}':'\u{1F44E}'}</div><div class="tx">${it.ok?(TH().yes||'Safe!'):(TH().no||'Not safe!')}</div></div>`:'';
 return (TH().teams===false?'':wsBar())+`<div class="thw"><div class="thq">${esc(thQ())}</div><div class="thp" onclick="act('thsay')"><img class="bgb" src="${it.img}"><img class="fg" src="${it.img}">${badge}<div class="ltbt">${it.w?`<button class="sh" onclick="event.stopPropagation();act('thsay')">\u{1F50A} Listen</button>`:''}${O.rev?`<button class="up" onclick="event.stopPropagation();act('thn',1)">\u25B6 Next</button>`:`<button class="up" onclick="event.stopPropagation();act('threv')">\u2753 Answer</button>`}</div></div>${O.rev?`<div class="thcap">${esc(it.say)}</div>`:`<div class="thr"><div class="thk ${O.bad&&O.wp===1?'no':''}" data-k="${O.bad||0}" onclick="act('thpick',1)" title="Thumbs up">\u{1F44D}</div><div class="thk ${O.bad&&O.wp===0?'no':''}" data-k="${O.bad||0}" onclick="act('thpick',0)" title="Thumbs down">\u{1F44E}</div></div>`}${dots}</div>`}
function thCtl(B){const O=S.th,n=TH().items.length;return B('&#9664; Back','thn',-1,'g')+(O.rev?B('Say it','thsay','','o'):B('Show answer','threv','','y'))+B(O.i<n-1?'Next &#9654;':'Done','thn',1,O.rev?'y':'g')+(TH().teams===false?'':wsBtns(B))+`<span class="lab">${O.i+1} / ${n} · ${O.rev?'':(TH().hint||'Thumbs up = safe, thumbs down = not safe')}</span>`}

/* ---------- countdown: rocket ---------- */
const CD=()=>L.countdown;
let cdT=null;function cdStop(){clearInterval(cdT);cdT=null}
GI.countdown=function(){cdStop();S.cd={n:null,go:0,k:(S.cd?S.cd.k:0)+1};T(CD().intro||'Crouch down! Get ready!');MD('think')};
A.cdstart=()=>{cdStop();const from=CD().from||10;S.cd={n:from,go:0,k:S.cd.k+1};T(String(from));MD('windy');FX('tap');
 const ep=EP;cdT=setInterval(()=>{if(ep!==EP||cur().res!=='countdown'||!S.cd||S.cd.n===null){cdStop();return}
  if(S.cd.n>1){S.cd.n--;T(String(S.cd.n));FX('tap')}else{cdStop();S.cd.n=0;S.cd.go=1;S.cd.k++;FX('win');MD('happy');T(CD().say||'Blast off!');win()}push()},CD().ms||1300)};
A.cdgo=()=>{cdStop();S.cd={n:0,go:1,k:S.cd.k+1};FX('win');MD('happy');T(CD().say||'Blast off!')};
A.cdreset=()=>{GI.countdown()};
function cdHTML(){const O=S.cd;
 if(O.go)return`<div class="cdw"><div class="cdgo">Blast off!</div><div class="cdv">${CD().vid?`<video src="${CD().vid}" autoplay muted playsinline preload="auto"${CD().img?` poster="${CD().img}"`:''}></video>`:`<img src="${CD().img}">`}</div></div>`;
 if(O.n===null)return`<div class="cdw"><div class="cdrk">\u{1F680}</div><div class="cdt">${esc(CD().head||'Rocket countdown!')}</div><div class="cdt" style="font-size:46px">Crouch down. Count with me: 10 to 1!</div></div>`;
 return`<div class="cdw"><div class="cdn" data-n="${O.n}">${O.n}</div><div class="cdt">Count down!</div></div>`}
function cdCtl(B){const O=S.cd;return B(O.n===null||O.go?'Start countdown':'Counting...','cdstart','','y')+B('Blast off now','cdgo','','o')+B('Again','cdreset','','g')+`<span class="lab">Children crouch, count 10 to 1 with the screen, then jump.</span>`}

/* Week 8 lessons only: smaller card word so longer words (WEATHER, LIGHTNING) fit */
try{if(/^w8_/.test(new URLSearchParams(location.search).get('t')||''))document.head.insertAdjacentHTML('beforeend','<style>.sxc .w{font-size:150px;-webkit-text-stroke:16px #B91C1C}.sxc .tx{max-width:860px}.panel{padding:14px 44px!important;max-width:1560px}.cline{font-size:46px!important;-webkit-text-stroke:7px var(--ink)!important;line-height:1.15!important;margin:4px 0!important}.cline small{font-size:24px!important}.thp{width:800px!important;height:450px!important}.thr div{width:130px!important;height:130px!important;font-size:86px!important}.thq{font-size:56px!important}.thw{gap:10px!important}.c2l{font-size:44px!important;-webkit-text-stroke:7px var(--ink)!important;margin:1px 0!important}.c2l img{width:60px!important;height:60px!important}.c2l .bl{height:44px!important}</style>')}catch(e){}
/* ---------- team scoreboard (Team A vs Team B, carried across the week on the teacher laptop) ---------- */
document.head.insertAdjacentHTML('beforeend',`<style>
.wsb{position:absolute;top:120px;left:22px;z-index:9;display:flex;flex-direction:column;gap:10px}
.wsb span{font:700 40px Fredoka,sans-serif;background:#fff;border-radius:30px;padding:2px 22px;box-shadow:0 6px 0 rgba(0,0,0,.18)}
.wsb .a{color:#B91C1C}.wsb .b{color:#1565C0}
.swq{font:700 60px Fredoka,sans-serif;color:var(--ink);background:rgba(255,255,255,.9);border-radius:46px;padding:4px 40px;margin-bottom:14px;text-align:center;min-width:640px}
.sww{display:flex;gap:46px;align-items:flex-start}
.swp{border-radius:30px;padding:16px;display:grid;grid-template-columns:repeat(2,300px);gap:14px;position:relative}
.swp.a{background:rgba(185,28,28,.85)}.swp.b{background:rgba(21,101,192,.85)}
.swp .hd{grid-column:1/-1;font:700 46px Fredoka,sans-serif;color:#fff;text-align:center}
.swc{height:200px;border-radius:20px;overflow:hidden;background:#fff;border:7px solid #fff;cursor:pointer;transition:transform .1s}
.swc img{width:100%;height:100%;object-fit:cover;display:block}
.swc:active{transform:scale(.96)}
.swc.ok{outline:12px solid #FFC83D;transform:scale(1.05)}.swc.no{animation:wob .5s;opacity:.45}
.swp.lock{opacity:.6}
.swwin{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:700 120px Fredoka,sans-serif;color:#fff;-webkit-text-stroke:14px #16324F;paint-order:stroke fill;animation:pop .5s;pointer-events:none}
.rvw{display:flex;flex-direction:column;align-items:center;gap:16px}
.rvb{width:1010px;height:568px;border-radius:36px;overflow:hidden;border:12px solid #fff;box-shadow:0 18px 0 #9ec9ea,0 30px 60px rgba(20,50,90,.3);background:#000;position:relative}
.rvb img{width:100%;height:100%;object-fit:cover;display:block;will-change:transform}
.rvans{position:absolute;left:0;right:0;bottom:22px;text-align:center;font:700 92px Fredoka,sans-serif;color:#fff;-webkit-text-stroke:14px #16324F;paint-order:stroke fill;animation:pop .5s}
.scw{text-align:center}
.scw .t{font:700 70px Fredoka,sans-serif;color:var(--ink);background:rgba(255,255,255,.9);border-radius:46px;padding:4px 40px;display:inline-block;margin:10px}
.scr{display:flex;gap:60px;justify-content:center;margin-top:14px}
.scr div{width:460px;border-radius:36px;padding:20px;color:#fff;box-shadow:0 14px 0 rgba(0,0,0,.2)}
.scr .a{background:#B91C1C}.scr .b{background:#1565C0}
.scr .n{font:700 170px/1 Fredoka,sans-serif}.scr .l{font:700 46px Fredoka,sans-serif}.scr .w{font:700 34px Nunito,sans-serif;opacity:.9}
.scr .lead{outline:14px solid #FFC83D}
</style>`);
const WK='kgW8score';
function wsLoad(){if(S.ws)return;let w={A:0,B:0};try{const o=JSON.parse(localStorage.getItem(WK)||'{}');w={A:+o.A||0,B:+o.B||0}}catch(e){}S.ws={A:w.A,B:w.B,ta:0,tb:0}}
function wsSave(){if(VIEW!=='teacher')return;try{localStorage.setItem(WK,JSON.stringify({A:S.ws.A,B:S.ws.B}))}catch(e){}}
function wsAdd(t,n){wsLoad();n=n||1;if(t==='A'){S.ws.A=Math.max(0,S.ws.A+n);S.ws.ta=Math.max(0,S.ws.ta+n)}else{S.ws.B=Math.max(0,S.ws.B+n);S.ws.tb=Math.max(0,S.ws.tb+n)}wsSave()}
const wsBar=()=>{wsLoad();return`<div class="wsb"><span class="a">Team A ⭐ ${S.ws.ta}</span><span class="b">Team B ⭐ ${S.ws.tb}</span></div>`};
const wsBtns=B=>B('+1 Team A','wsp','A','o')+B('+1 Team B','wsp','B','o')+B('−1 A','wsm','A','g')+B('−1 B','wsm','B','g');
A.wsp=t=>{wsAdd(t,1);FX('good');T('A point for Team '+t+'!')};
A.wsm=t=>{wsAdd(t,-1)};
A.wsreset=()=>{wsLoad();S.ws={A:0,B:0,ta:0,tb:0};wsSave()};

/* ---------- swat: head-to-head race, one child per team taps their own side ---------- */
const SW=()=>L.swat;
const shf2=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
GI.swat=function(){wsLoad();S.sw={call:null,a:[],b:[],win:null,bad:{},lock:{},n:0,stay:null};T(SW().intro||'Two players! Listen and tap!');MD('think')};
A.swnext=()=>{const W=SW().words,O=S.sw;let c;do{c=W[Math.floor(Math.random()*W.length)]}while(W.length>1&&c===O.call);
 const set=shf2(W.filter(w=>w!==c)).slice(0,(SW().n||4)-1).concat([c]);
 S.sw={call:c,a:shf2(set),b:shf2(set),win:null,bad:{},lock:{},n:O.n+1,stay:O.win||O.stay};T((SW().say&&SW().say[c])||c);MD('windy');FX('whoosh')};
A.swsay=()=>{const O=S.sw;if(O.call)T((SW().say&&SW().say[O.call])||O.call)};
A.swhit=p=>{const O=S.sw;if(!O.call||O.win)return;const [side,i]=String(p).split(':');if(O.lock[side])return;const w=(side==='A'?O.a:O.b)[+i];
 if(w===O.call){O.win=side;O.hit=side+':'+i;wsAdd(side,1);FX('good');MD('happy');T('Team '+side+'! '+((SW().say&&SW().say[w])||w))}
 else{O.bad[side+':'+i]=1;O.lock[side]=1;FX('oops');const ep=EP,k=O.n;setTimeout(()=>{if(ep===EP&&S.sw&&S.sw.n===k){S.sw.lock[side]=0;push()}},1200)}};
function swPanel(side,arr){const O=S.sw;return`<div class="swp ${side==='A'?'a':'b'} ${O.lock[side]?'lock':''}"><div class="hd">Team ${side}</div>${arr.map((w,i)=>{const k=side+':'+i;return`<div class="swc ${O.hit===k?'ok':''} ${O.bad[k]?'no':''}" onpointerdown="event.preventDefault();act('swhit','${k}')" style="touch-action:none"><img src="${(L.pics&&L.pics[w])||''}"></div>`}).join('')}${O.win===side?'<div class="swwin">⭐ +1</div>':''}</div>`}
function swHTML(){const O=S.sw;
 if(!O.call)return wsBar()+`<div class="cdw"><div class="swq">${esc(SW().head||'Swat race!')}</div><div class="swq" style="font-size:44px">One player from each team. Listen, then tap your side first!</div><div class="cdrk">\u{1F3C6}</div><div class="swbt"><button class="y" onclick="event.stopPropagation();act('swnext')">\u25B6 First call</button></div></div>`;
 const q=O.win?`Team ${O.win}! ${esc((SW().say&&SW().say[O.call])||O.call)}`:(SW().q?esc(SW().q):'Listen!');
 const callT=esc((SW().say&&SW().say[O.call])||O.call);
 return wsBar()+`<div style="display:flex;flex-direction:column;align-items:center"><div class="swq">${q}</div>${O.win?'':`<div class="swcall">${callT}</div>`}<div class="swbt"><button onclick="event.stopPropagation();act('swsay')">\u{1F50A} Again</button><button class="y" onclick="event.stopPropagation();act('swnext')">\u25B6 Next call</button></div><div class="sww">${swPanel('A',O.a)}${swPanel('B',O.b)}</div></div>`}
function swCtl(B){const O=S.sw;return B(O.call?'Next call ▶':'First call','swnext','','y')+B('Say it again','swsay','','g')+wsBtns(B)+`<span class="lab">${O.win?'Winner stays on: Team '+O.win+'. ':''}Call ${O.n}${O.call&&VIEW==='teacher'?' · answer: <b>'+esc(O.call)+'</b>':''}</span>`}

/* ---------- reveal: a zoomed-in photo slowly zooms out; first team to say the sentence scores ---------- */
const RV=()=>L.reveal;
GI.reveal=function(){wsLoad();S.rv={i:-1,t0:0,pe:null,ans:0,order:shf2(RV().items.map((_,j)=>j)),ox:50,oy:50};T(RV().intro||'What is it? Look carefully!');MD('think')};
A.rvnext=()=>{const O=S.rv;const i=O.i+1;if(i>=O.order.length){nextSt(1);return}S.rv=Object.assign({},O,{i,t0:Date.now()+400,pe:null,ans:0,ox:20+Math.round(Math.random()*60),oy:25+Math.round(Math.random()*50)});T(RV().q||"What's the weather?");MD('think');const _it=RV().items[S.rv.order[i]];if(_it&&_it.snd)setTimeout(()=>{try{playSfx(_it.snd)}catch(e){}},1200)};
A.rvsnd=()=>{const O=S.rv;if(O.i<0)return;const it=RV().items[O.order[O.i]];if(it&&it.snd)playSfx(it.snd)};
A.rvstop=()=>{const O=S.rv;if(O.i<0||O.ans)return;if(O.pe===null||O.pe===undefined){O.pe=Math.max(0,Date.now()-O.t0)}else{O.t0=Date.now()-O.pe;O.pe=null}};
A.rvwin=t=>{const O=S.rv;if(O.i<0)return;const it=RV().items[O.order[O.i]];O.ans=1;O.pe=null;if(t)wsAdd(t,1);FX('good');MD('happy');T((t?'Team '+t+'! ':'')+it.say)};
const rvEl=O=>O.pe!==null&&O.pe!==undefined?O.pe:Math.max(0,Date.now()-O.t0);
function rvScale(O){if(O.ans)return 1;const d=(RV().dur||14)*1000;return Math.max(1,(RV().zoom||7)-((RV().zoom||7)-1)*Math.min(1,rvEl(O)/d))}
function rvHTML(){const O=S.rv;
 if(O.i<0)return wsBar()+`<div class="cdw"><div class="swq">${esc(RV().head||'Slow reveal!')}</div><div class="swq" style="font-size:44px">${esc(RV().intro||'Look carefully. Put your hand up and say the sentence!')}</div><div class="cdrk">\u{1F50D}</div></div>`;
 const it=RV().items[O.order[O.i]];
 return wsBar()+`<div class="rvw"><div class="swq">${esc(RV().q||"What's the weather?")}</div><div class="rvb"><img class="rvimg" src="${it.img}" style="transform-origin:${O.ox}% ${O.oy}%;transform:scale(${rvScale(O).toFixed(3)})">${O.ans?`<div class="rvans">${esc(it.say)}</div>`:''}</div><div class="sxdots">${O.order.map((_,j)=>`<i class="${j===O.i?'on':''}"></i>`).join('')}</div></div>`}
function rvCtl(B){const O=S.rv;const it=O.i>=0?RV().items[O.order[O.i]]:null;return B(O.i<0?'Start: first photo':'Next photo ▶','rvnext','','y')+(O.i>=0&&!O.ans?B(O.pe!==null&&O.pe!==undefined?'Carry on zooming':'Pause (hand up!)','rvstop','','g')+B('Team A got it','rvwin','A','o')+B('Team B got it','rvwin','B','o')+B('Show answer','rvwin','','g')+(it&&it.snd?B('Play sound','rvsnd','','g'):''):'')+`<span class="lab">${it&&VIEW==='teacher'?'Answer: <b>'+esc(it.say)+'</b>':''}</span>`}
setInterval(()=>{try{if(cur().res!=='reveal'||!S.rv||S.rv.i<0)return;const s=rvScale(S.rv);document.querySelectorAll('.rvimg').forEach(e=>e.style.transform='scale('+s.toFixed(3)+')')}catch(e){}},120);

/* ---------- score: today's points and the week total ---------- */
GI.score=function(){wsLoad();const a=S.ws.ta,b=S.ws.tb,W=S.ws;T(L.weekEnd?(W.A===W.B?"It's a draw this week! Well done, everyone!":'Team '+(W.A>W.B?'A':'B')+' wins the week! Well done, everyone!'):(a===b?"It's a draw! Well done, everyone!":'Team '+(a>b?'A':'B')+' wins today! Well done, everyone!'));FX('win');MD('happy')};
function scHTML(){wsLoad();const W=S.ws,la=W.ta>W.tb,lb=W.tb>W.ta;const wk=L.weekEnd?(W.A===W.B?"It's a draw this week!":'Team '+(W.A>W.B?'A':'B')+' wins the week! \u{1F3C6}'):'';return`<div class="scw">${wk?`<div class="t" style="background:#FFC83D">${wk}</div>`:''}<div class="t">${W.ta===W.tb?"It's a draw today!":'Team '+(la?'A':'B')+' wins today!'}</div><div class="scr"><div class="a ${la?'lead':''}"><div class="l">Team A</div><div class="n">${W.ta}</div><div class="w">This week: ${W.A}</div></div><div class="b ${lb?'lead':''}"><div class="l">Team B</div><div class="n">${W.tb}</div><div class="w">This week: ${W.B}</div></div></div></div>`}
function scCtl(B){return B('Say the winner','scsay','','y')+wsBtns(B)+B('Reset the week (new topic)','wsreset','','g')+`<span class="lab">The week total is saved on this laptop.</span>`}
A.scsay=()=>{GI.score()};

/* ---------- caller: relay with printed floor cards. Cloud calls a word, children race to jump on the card, teacher scores ---------- */
const CL=()=>L.caller;
document.head.insertAdjacentHTML('beforeend',`<style>.clw{display:flex;flex-direction:column;align-items:center;gap:16px}.clp{width:760px;height:430px;border-radius:34px;overflow:hidden;border:12px solid #fff;box-shadow:0 18px 0 #9ec9ea;background:#fff}.clp img{width:100%;height:100%;object-fit:cover}.clq{font:700 220px/1 Fredoka,sans-serif;color:#fff;-webkit-text-stroke:20px #16324F;paint-order:stroke fill}</style>`);
GI.caller=function(){wsLoad();S.cr={w:null,rev:0,n:0};T(CL().intro||'Line up in your teams!');MD('think')};
A.clnext=()=>{const W=CL().words,O=S.cr;let w;do{w=W[Math.floor(Math.random()*W.length)]}while(W.length>1&&w===O.w);S.cr={w,rev:0,n:O.n+1};T((CL().say&&CL().say[w])||w);MD('windy')};
A.clsay=()=>{const O=S.cr;if(O.w)T((CL().say&&CL().say[O.w])||O.w)};
A.clrev=()=>{const O=S.cr;if(!O.w)return;O.rev=1;FX('good');MD('happy')};
function clHTML(){const O=S.cr;
 if(!O.w)return wsBar()+`<div class="cdw"><div class="swq">${esc(CL().head||'Jump on it!')}</div><div class="swq" style="font-size:44px">${esc(CL().how||'Cards on the floor. One player from each team. Listen, then jump on the right card!')}</div><div class="cdrk">\u{1F998}</div></div>`;
 return wsBar()+`<div class="clw"><div class="swq">${O.rev?esc((CL().say&&CL().say[O.w])||O.w):'Listen... jump!'}</div>${O.rev?`<div class="clp"><img src="${(L.pics&&L.pics[O.w])||''}"></div>`:'<div class="clq">?</div>'}</div>`}
function clCtl(B){const O=S.cr;return B(O.w?'Next call ▶':'First call','clnext','','y')+B('Say it again','clsay','','g')+B('Show the picture','clrev','','o')+wsBtns(B)+`<span class="lab">Call ${O.n}${O.w&&VIEW==='teacher'?' · <b>'+esc(O.w)+'</b>':''}</span>`}

/* ---------- wiring ---------- */
/* ---------- light: lights off / lights on - Is it day or night? (no sounds: the screen goes dark or bright) ---------- */
const LT=()=>L.light;
const ltSide=()=>LT()[S.lt.d];
GI.light=function(){S.lt={d:'day',rev:0,r:0,k:(S.lt?S.lt.k:0)+1};T(LT().q||'Is it day or night?');MD('happy')};
A.ltgo=d=>{S.lt={d,rev:0,r:0,k:S.lt.k+1};T(LT().q||'Is it day or night?');MD(d==='night'?'sleep':'happy')};
A.ltrev=()=>{const sd=ltSide();if(!S.lt.rev){S.lt.rev=1;FX('good');T(sd.say);return}S.lt.r=(S.lt.r+1)%sd.rt.length;T(sd.rt[S.lt.r].say)};
A.ltsay=()=>{const sd=ltSide();T(S.lt.rev?(S.lt.r?sd.rt[S.lt.r].say:sd.say):(LT().q||'Is it day or night?'))};
A.ltnext=()=>{nextSt(1)};
function ltHTML(){const O=S.lt,sd=ltSide(),rt=sd.rt[O.r]||sd.rt[0];
 const other=O.d==='day'?'night':'day';
 const btn=`<div class="ltbt"><button class="${O.d==='day'?'dn':'up'}" onclick="event.stopPropagation();act('ltgo','${other}')">${O.d==='day'?'\u{1F319} Lights off':'☀️ Lights on'}</button><button class="sh" onclick="event.stopPropagation();act('ltrev')">${O.rev?'▶ Next photo':'❓ Answer'}</button></div>`;
 return`<div class="ltw"><div class="ltq">${esc(LT().q||'Is it day or night?')}</div><div class="ltf ${O.d}" onclick="act('ltsay')"><img class="sc dy" src="${LT().day.img}"><img class="sc nt" src="${LT().night.img}"><div class="dim"></div>${O.rev?`<div class="ans">${esc(sd.ans)}</div><div class="rt"><img src="${rt.img}"></div>`:''}${btn}</div>${O.rev?`<div class="ltcap">${esc(O.r?rt.say:sd.say)}</div>`:''}</div>`}
function ltCtl(B){const O=S.lt;return B(O.d==='day'?'Lights off (night)':'Lights on (day)','ltgo',O.d==='day'?'night':'day','o')+B(O.rev?'Next photo':'Show answer','ltrev','','y')+B('Say it','ltsay','','g')+B('Next stage &#9654;','ltnext','','g')+`<span class="lab">${O.d==='day'?'Day':'Night'} · children call out first, then press Show answer</span>`}

const R={light:ltHTML,thumbs:thHTML,countdown:cdHTML,swat:swHTML,reveal:rvHTML,score:scHTML,caller:clHTML},CT={light:ltCtl,thumbs:thCtl,countdown:cdCtl,swat:swCtl,reveal:rvCtl,score:scCtl,caller:clCtl};
GB.thumbs=[['Show answer','threv'],['Next','thn',1]];GB.countdown=[['Start','cdstart']];GB.swat=[['Next call','swnext']];GB.reveal=[['Next photo','rvnext']];GB.score=[];GB.caller=[['Next call','clnext'],['Show','clrev']];
DATA.RES_NAME.thumbs='Safe or not safe?';DATA.RES_NAME.light='Light switch: day or night';DATA.RES_NAME.countdown='Rocket countdown';DATA.RES_NAME.swat='Swat race';DATA.RES_NAME.reveal='Slow reveal';DATA.RES_NAME.score='Team scores';DATA.RES_NAME.caller='Jump on it (cards)';
const _sh=stageHTML;stageHTML=function(){const r=SR();if(R[r]){if(r==='thumbs'&&!S.th)GI.thumbs();if(r==='light'&&!S.lt)GI.light();if(r==='countdown'&&!S.cd)GI.countdown();if(r==='swat'&&!S.sw)GI.swat();if(r==='reveal'&&!S.rv)GI.reveal();if(r==='caller'&&!S.cr)GI.caller();return scene()+clouds()+prog()+`<div class="main">${R[r]()}</div>`}return _sh()};
const _ctl=ctl;ctl=function(){const r=SR();if(CT[r]){const B=(t,a,p,c)=>`<button class="b ${c||''}" onclick="act('${a}'${p!==undefined&&p!==''?','+JSON.stringify(p).replace(/"/g,"&quot;"):''})">${t}</button>`;$('ctl').innerHTML=CT[r](B);return}_ctl()};
const NEED={lt:'light',th:'thumbs',cd:'countdown',sw:'swat',rv:'reveal',cl:'caller'};
const _act=act;act=function(a,p,fromNet){if(A[a]){if(VIEW==='student'){send({type:'act',a,p});return}const need=NEED[(a.match(/^(lt|th|cd|sw|rv|cl)/)||[])[1]];if(need&&cur().res!==need)return;A[a](p);push();return}if(a==='goto'){EP++;cdStop()}return _act(a,p,fromNet)};
const _mount=mount;mount=function(root){_mount(root);try{if(R[SR()]&&MV)MV.style.display='none'}catch(e){}};
const _draw=draw;draw=function(){const r=SR(),root=VIEW==='student'?$('sv'):$('pv');
 if(r==='countdown'&&root&&S.cd&&S.cd.go){const k=S.st+'/go/'+S.cd.k;if(root.dataset.cdk===k&&root.querySelector('.cdv video')){if(VIEW==='teacher'){stHL();ctl()}return}_draw();root.dataset.cdk=k;return}
 if(root)root.dataset.cdk='';_draw()};
})();

/* Week 8 only (7 Dec review): Day or night? match and Simon says feed the Team A / B week scoreboard */
(function(){
if(typeof L==='undefined'||typeof S==='undefined')return;
let w8=false;try{w8=/^w8_/.test(new URLSearchParams(location.search).get('t')||'')}catch(e){}
if(!w8)return;
/* Gary 7 Dec: no robot (browser) voice in Week 8 - the teacher speaks. Lily recordings, sounds, clips and chants still play. */
try{window.speechSynthesis.speak=function(){}}catch(e){}
const WK='kgW8score';
const add=(t,n)=>{let o={A:0,B:0};try{const j=JSON.parse(localStorage.getItem(WK)||'{}');o={A:+j.A||0,B:+j.B||0}}catch(e){}
 o[t]=Math.max(0,o[t]+n);try{localStorage.setItem(WK,JSON.stringify(o))}catch(e){}
 if(S.ws){S.ws.A=o.A;S.ws.B=o.B;if(t==='A')S.ws.ta+=n;else S.ws.tb+=n}else S.ws={A:o.A,B:o.B,ta:t==='A'?n:0,tb:t==='B'?n:0}};
const _act=act;act=function(a,p,fromNet){
 if((a==='pmL'||a==='pmR')&&VIEW==='teacher'){const O=S.pm,b=O&&O.teams&&O.sc?O.sc.slice():null;const r=_act(a,p,fromNet);const N=S.pm;
  if(b&&N&&N.sc){if(N.sc[0]>b[0])add('A',N.sc[0]-b[0]);if(N.sc[1]>b[1])add('B',N.sc[1]-b[1])}return r}
 return _act(a,p,fromNet)};
const _ctl=ctl;ctl=function(){_ctl();try{if(SR()==='touchme'&&VIEW==='teacher'){const c=$('ctl');if(c&&!c.querySelector('[data-w8ws]'))c.insertAdjacentHTML('beforeend',
 `<button class="b o" data-w8ws onclick="act('wsp','A')">+1 Team A</button><button class="b o" data-w8ws onclick="act('wsp','B')">+1 Team B</button>`)}}catch(e){}};
GB.touchme=(GB.touchme||[]).concat([['+1 Team A','wsp','A'],['+1 Team B','wsp','B']]);
const _sh=stageHTML;stageHTML=function(){const h=_sh();try{if(SR()==='intro'){let o={A:0,B:0};try{const j=JSON.parse(localStorage.getItem(WK)||'{}');o={A:+j.A||0,B:+j.B||0}}catch(e){}
 if(o.A+o.B>0){const lead=o.A===o.B?'Who will win today?':'Team '+(o.A>o.B?'A':'B')+' is winning. Who wins today?';return h+`<div class="wsb w8wk"><span class="a">Team A ⭐ ${o.A}</span><span class="b">Team B ⭐ ${o.B}</span><span class="q">${lead}</span></div>`}}}catch(e){}return h};
document.head.insertAdjacentHTML('beforeend','<style>.wsb.w8wk{top:auto;bottom:22px;left:22px;gap:6px}.wsb.w8wk span{font-size:28px;padding:1px 18px}.wsb.w8wk .q{font-size:22px;color:#16324F}</style>');
})();

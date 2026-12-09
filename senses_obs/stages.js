/* Extra stage types for fixed lessons (first used by senses_obs, the Five Senses observation lesson).
   Loaded at the end of player.html; wraps stageHTML / ctl / act / draw / apply and adds to GI and GB.
   sx      : explore one sense (title card, then real videos/photos; mystery sounds for "Hear")
   touchme : "Touch your...!" (teacher calls, tricks by pointing elsewhere; wrong or slow = sit down)
   pmatch  : Match it! (body part -> real picture), two teams (or one child at a time with L.match.solo), two rounds, lines drawn between pairs
   chant2  : chant with real audio (Sing along / Your turn with the body-part words quiet / Slow) */
(function(){
if(typeof L==='undefined'||typeof S==='undefined')return;
const EMO=Object.assign({},{eyes:'\u{1F440}',ears:'\u{1F442}',nose:'\u{1F443}',mouth:'\u{1F444}',hands:'✋',head:'\u{1F466}',tummy:'\u{1F60B}',knees:'\u{1F9B5}',toes:'\u{1F9B6}',shoulders:'\u{1F937}'},(typeof L!=='undefined'&&L&&L.emo)||{});
const FACE={sour:'\u{1F616}',sweet:'\u{1F60B}'},FEEL={soft:'soft',cold:'cold',prickly:'prickly',tickly:'tickly'};
const cur=()=>L.stages[S.st];
const T=t=>{S.say={t,n:S.say.n+1}};
const FX=n=>{S.sfx={n:S.sfx.n+1,name:n}};
const MD=n=>{S.mood={n:S.mood.n+1,name:n}};
const push=()=>{send({type:'state',S});apply()};
const img=w=>(L.pics&&L.pics[w])||'';
const shf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let EP=0;
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;');

/* ---------- styles ---------- */
document.head.insertAdjacentHTML('beforeend',`<style>
.pic img[src*="senses_obs/img/p-"],.pic img[src*="senses_obs/img/a-"]{object-fit:cover}
.pic img[src*="/x-"],.pic img[src*="/o-"]{object-fit:contain;background:#fff}
.sxc{display:flex;align-items:center;gap:70px;animation:sxin .5s ease-out}
.sxc .ph{width:540px;height:540px;border-radius:50%;overflow:hidden;border:16px solid #fff;box-shadow:0 18px 0 #FFC83D,0 30px 60px rgba(20,50,90,.3);background:#fff}
.sxc .ph img{width:100%;height:100%;object-fit:cover}
.sxc .tx{text-align:left;max-width:930px}
.sxc .q{font:700 74px Fredoka,sans-serif;color:var(--ink)}
.sxc .w{font:700 210px/1 Fredoka,sans-serif;color:#fff;-webkit-text-stroke:20px #B91C1C;paint-order:stroke fill;text-shadow:0 14px 0 #7f1414;letter-spacing:4px}
.sxc .e{font-size:150px;line-height:1;margin-top:10px;animation:bob 2.4s ease-in-out infinite}
.sxm{position:relative;width:1010px;height:568px;border-radius:36px;overflow:hidden;border:12px solid #fff;box-shadow:0 18px 0 #9ec9ea,0 30px 60px rgba(20,50,90,.3);background:#000;cursor:pointer;animation:sxin .45s ease-out}
.sxm video,.sxm img.fg{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block;animation:kb 9s ease-out both}
.sxm img.bgb{position:absolute;inset:-30px;width:calc(100% + 60px);height:calc(100% + 60px);object-fit:cover;filter:blur(26px) brightness(.85) saturate(1.2)}
.sxm video{animation:none;background:#000}
@keyframes kb{from{transform:scale(1.07)}to{transform:scale(1)}}
.sxm .chip,.sxm .fc{z-index:2}
.sxm .sxbt{position:absolute;right:22px;bottom:20px;z-index:3;display:flex;gap:14px}
.sxm .sxbt button{font:700 38px Fredoka,sans-serif;background:#FFC83D;color:#16324F;border:0;border-radius:40px;padding:10px 30px;box-shadow:0 7px 0 #d99a00;cursor:pointer}
.sxm .sxbt button:active{transform:translateY(4px);box-shadow:0 3px 0 #d99a00}
.sxm .chip{position:absolute;left:24px;top:22px;background:rgba(22,50,79,.88);color:#fff;font:700 44px Fredoka,sans-serif;padding:6px 26px 8px;border-radius:40px}
.sxm .fc{position:absolute;right:26px;top:16px;font-size:120px;line-height:1;filter:drop-shadow(0 6px 10px rgba(0,0,0,.35));animation:pop .5s}
.sxcap{margin-top:14px;font:700 52px Fredoka,sans-serif;color:var(--ink);background:#fff;padding:10px 48px 14px;border-radius:50px;box-shadow:0 10px 0 #FFC83D}
.sxq{margin-top:26px;font:700 60px Fredoka,sans-serif;color:#fff;-webkit-text-stroke:10px var(--ink);paint-order:stroke fill}
.sxmy{width:1010px;height:568px;border-radius:36px;border:12px dashed #fff;background:linear-gradient(135deg,#5B8DEF,#8E7CF0);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;color:#fff;box-shadow:0 30px 60px rgba(20,50,90,.3);animation:sxin .45s ease-out}
.sxmy .big{font-size:200px;line-height:1;animation:wig 1.2s ease-in-out infinite}
.sxmy .t{font:700 96px Fredoka,sans-serif;-webkit-text-stroke:10px #2b2f8a;paint-order:stroke fill}
.sxmy button,.tmbig button{font:700 46px Fredoka,sans-serif;background:#FFC83D;color:#16324F;border:0;border-radius:44px;padding:14px 46px;box-shadow:0 8px 0 #d99a00;cursor:pointer;margin:6px}
.sxdots{display:flex;gap:14px;justify-content:center;margin-top:10px}
.sxdots i{width:22px;height:22px;border-radius:50%;background:rgba(255,255,255,.7);border:3px solid #16324F}
.sxdots i.on{background:#B91C1C;transform:scale(1.25)}
@keyframes sxin{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:none}}
@keyframes wig{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(8deg) scale(1.06)}}
@keyframes pop{0%{transform:scale(.2)}70%{transform:scale(1.15)}100%{transform:scale(1)}}
.tmh{font:700 104px/1 Fredoka,sans-serif;color:#fff;-webkit-text-stroke:16px #16324F;paint-order:stroke fill;text-shadow:0 10px 0 #16324F;margin-bottom:22px}
.tmgrid{display:grid;grid-template-columns:repeat(5,200px);gap:22px 26px;justify-content:center}
.tmgrid div{background:#fff;border-radius:28px;padding:8px;box-shadow:0 10px 0 #9ec9ea;text-align:center;font:700 34px Fredoka,sans-serif;color:#16324F}
.tmgrid img{width:184px;height:140px;object-fit:cover;object-position:50% 25%;border-radius:20px;display:block}
.tmbig{display:flex;align-items:center;gap:60px}
.tmcard{width:460px;height:460px;border-radius:44px;overflow:hidden;border:14px solid #fff;background:#fff;box-shadow:0 18px 0 #FFC83D,0 30px 60px rgba(20,50,90,.3);animation:pop .45s}
.tmcard img{width:100%;height:100%;object-fit:cover}
.tmq{width:460px;height:460px;border-radius:44px;border:14px dashed #fff;background:linear-gradient(135deg,#FF8A5B,#FF7AA8);display:flex;align-items:center;justify-content:center;font:700 320px/1 Fredoka,sans-serif;color:#fff;-webkit-text-stroke:16px #9c2b52;paint-order:stroke fill;box-shadow:0 30px 60px rgba(20,50,90,.3);animation:pop .45s}
.tmw{font:700 170px/1 Fredoka,sans-serif;color:#fff;-webkit-text-stroke:18px #B91C1C;paint-order:stroke fill;text-shadow:0 12px 0 #7f1414}
.tmn{font:700 40px Fredoka,sans-serif;color:#16324F;background:rgba(255,255,255,.85);border-radius:30px;padding:4px 24px;display:inline-block;margin-top:16px}
.tmtip{position:absolute;left:30px;bottom:26px;z-index:8;background:#16324F;color:#fff;font:700 34px Nunito,sans-serif;padding:12px 26px;border-radius:24px;box-shadow:0 8px 0 rgba(0,0,0,.25)}
.tmtip b{color:#FFC83D}
.tmwin{text-align:center;animation:pop .5s}
.tmwin .cup{font-size:300px;line-height:1}
.pmw{position:relative;width:1500px;height:590px}
.pmw svg{position:absolute;inset:0;pointer-events:none}
.pmc{position:absolute;width:230px;height:104px;border-radius:26px;background:#fff;box-shadow:0 9px 0 #9ec9ea,0 16px 26px rgba(20,50,90,.22);display:flex;align-items:center;gap:12px;padding:8px;cursor:pointer;transition:transform .12s;box-sizing:border-box}
.pmc img{width:88px;height:88px;object-fit:cover;border-radius:18px;flex:none}
.pmc b{font:700 34px Fredoka,sans-serif;color:#16324F}
.pmc.r{width:250px;justify-content:center;padding:5px}
.pmc.r img{width:238px;height:94px;object-fit:contain;background:#fff}
.pmc.sel{outline:9px solid #FFC83D;transform:scale(1.06)}
.pmc.no{animation:wob .5s;background:#fde4e2}
.pmc.done{opacity:.97}
.pmhd{display:flex;align-items:center;justify-content:space-between;width:1180px;margin:0 auto 8px}
.pmt{font:700 44px Fredoka,sans-serif;color:#16324F;background:rgba(255,255,255,.85);border-radius:40px;padding:6px 30px;border:5px solid transparent}
.pmt.on{border-color:#FFC83D;background:#fff;box-shadow:0 8px 0 #d99a00}
.pmt{white-space:nowrap}.pmmsg{max-width:720px;text-align:center}
.pmt.a{color:#B91C1C}.pmt.b{color:#1565C0}
.pmmsg{font:700 48px Fredoka,sans-serif;color:var(--ink);background:rgba(255,255,255,.9);padding:6px 34px;border-radius:40px}
.c2p{background:rgba(255,255,255,.8);border-radius:56px;padding:16px 50px;min-width:1240px}
.c2l{display:flex;align-items:center;gap:20px;font:700 54px Fredoka,sans-serif;color:#fff;-webkit-text-stroke:8px var(--ink);word-spacing:.28em;paint-order:stroke fill;padding:4px 26px;border-radius:30px;transition:all .2s;margin:3px 0}
.c2l img{width:74px;height:74px;border-radius:50%;object-fit:cover;border:5px solid #fff;box-shadow:0 4px 10px rgba(0,0,0,.2);-webkit-text-stroke:0}
.c2l .bl{display:inline-block;min-width:80px;border-bottom:10px solid var(--ink);height:56px;vertical-align:middle}
.c2l.hl{background:#FFC83D;transform:scale(1.05);box-shadow:0 10px 0 #d99a00}
.c2l.hl img{transform:scale(1.25)}
.c2h{display:flex;gap:16px;justify-content:center;margin-bottom:10px}
.c2h span{font:700 34px Fredoka,sans-serif;background:#16324F;color:#fff;border-radius:30px;padding:4px 22px}
.c2h span.y{background:#B91C1C}
</style>`);

/* ---------- sx: explore a sense ---------- */
function sxNow(){const st=cur();return st.seq[(S.sx&&S.sx.i)||0]}
function sxLand(){const it=sxNow();if(!it)return;
 if(it.t==='card'){T(it.say);MD('hello');FX('whoosh')}
 else if(it.mys){T('Listen! What is it?');MD('think');if(it.snd){const k=S.sx.k,ep=EP;setTimeout(()=>{if(ep===EP&&S.sx&&S.sx.k===k&&!S.sx.rev){FX(it.snd);push()}},1700)}}
 else{T(it.say);MD('happy');if(it.snd)FX(it.snd)}}
GI.sx=function(){S.sx={i:0,rev:0,k:(S.sx?S.sx.k:0)+1};sxLand()};
function sxFit(w){const t=String(w||''),lw=Math.max(...t.split(/\s+/).map(x=>x.length))+1;return Math.max(80,Math.min(210,Math.floor(880/(lw*0.78))))}
function sxHTML(){const st=cur(),it=sxNow(),n=st.seq.length,i=S.sx.i;
 const dots=`<div class="sxdots">${st.seq.map((_,j)=>`<i class="${j===i?'on':''}"></i>`).join('')}</div>`;
 if(it.t==='card')return`<div class="sxc" onclick="act('sxsay')"><div class="ph"><img src="${img(it.pic)}"></div><div class="tx">${(it.part==='q'||/\?$/.test(it.word))?`<div class="w" style="font-size:${Math.max(84,Math.min(140,Math.floor(2300/String(it.say).length)))}px">${it.say}</div>`:`<div class="q">${it.pre||'Now... our'}</div><div class="w" style="font-size:${sxFit(it.word)}px">${/[!?.]$/.test(it.word)?it.word:it.word+'!'}</div>`}<div class="e">${EMO[it.part]||''}</div></div></div>${dots}`;
 if(it.mys&&!S.sx.rev)return`<div class="sxmy"><div class="big">${EMO.ears}</div><div class="t">Listen! What is it?</div><div><button onclick="event.stopPropagation();act('sxsnd')">&#9654; Play sound</button><button onclick="event.stopPropagation();act('sxrev')">Show it!</button></div></div>${dots}`;
 const useV=it.vid&&(!it.img||S.sx.v);const ph=it.img||img(it.w);const src=useV?`<video class="sxv" src="${it.vid}" autoplay muted loop playsinline preload="auto"></video>`:`<img class="bgb" src="${ph}"><img class="fg" src="${ph}">`;
 const part=st.seq.slice(0,i+1).reverse().find(x=>x.t==='card');
 const fc=it.face?`<div class="fc">${FACE[it.face]}</div>`:'';
 const bt=(it.snd||(it.vid&&it.img))?`<div class="sxbt">${it.snd?`<button onclick="event.stopPropagation();act('sxsnd')">&#128264; Sound</button>`:''}${it.vid&&it.img?`<button onclick="event.stopPropagation();act('sxvid')">${S.sx.v?'&#128444; Photo':'&#9654; Video'}</button>`:''}</div>`:'';
 return`<div class="sxm" onclick="act('sxsay')">${src}${bt}${(()=>{const ch=it.chip!==undefined?it.chip:(L.chipItem?((EMO[it.w]||'')+' '+it.w):(part?(EMO[part.part]||'')+' '+part.part:''));return ch?`<div class="chip">${ch}</div>`:''})()}${fc}</div><div class="sxcap">${esc(it.say)}</div>${dots}`}
function sxCtl(B){const st=cur(),it=sxNow(),i=S.sx.i,n=st.seq.length;
 return B('&#9664; Back','sxn',-1,'g')+(it.mys&&!S.sx.rev?B('Play sound','sxsnd','','o')+B('Show it!','sxrev','','y'):B('Say it','sxsay','','o')+(it.snd?B('Play sound','sxsnd','','g'):'')+(it.vid&&it.img?B(S.sx.v?'Show photo':'Play video','sxvid','','g'):''))+B(i<n-1?'Next &#9654;':'Done','sxn',1,i<n-1?'y':'g')+`<span class="lab">${i+1} / ${n}</span>`}
const A={};
A.sxn=p=>{const n=cur().seq.length,j=S.sx.i+p;if(j<0||j>=n){if(j>=n)nextSt(1);return}S.sx={i:j,rev:0,v:0,k:S.sx.k+1};sxLand()};
A.sxvid=()=>{const it=sxNow();if(it&&it.vid&&it.img){S.sx.v=S.sx.v?0:1}};
A.sxsnd=()=>{const it=sxNow();if(it&&it.snd)FX(it.snd)};
A.sxrev=()=>{const it=sxNow();S.sx.rev=1;MD('happy');FX('good');T(it.say);if(it.snd){const k=S.sx.k,ep=EP;setTimeout(()=>{if(ep===EP&&S.sx&&S.sx.k===k){FX(it.snd);push()}},2600)}};
A.sxsay=()=>{const it=sxNow();if(!it)return;if(it.mys&&!S.sx.rev){FX(it.snd);return}T(it.say)};

/* ---------- touchme: Touch your...! ---------- */
const TP=()=>(L.touch&&L.touch.parts)||L.words;
const tSay=p=>(L.touch&&L.touch.say&&L.touch.say[p])||('Touch your '+p+'!');
GI.touchme=function(){S.tm={p:null,trick:null,rev:0,easy:S.tm?S.tm.easy:0,auto:0,n:0,win:0};T((L.touch&&L.touch.intro)||'Stand up!');MD('windy')};
const tmBody=()=>!(L.touch&&L.touch.say&&Object.keys(L.touch.say).some(k=>k!=='hands'));
function tmVoice(p){try{if(typeof lyUrl==='function'&&lyUrl(tSay(p)))return;const v=(L.touch&&L.touch.vox&&L.touch.vox[p])||p;if(typeof Tv==='function')Tv(v,150)}catch(e){}}
let tmT=null,tmR=null;function tmStop(){clearInterval(tmT);clearTimeout(tmR);tmT=null}
A.tmnext=()=>{const P=TP();let p;do{p=P[Math.floor(Math.random()*P.length)]}while(P.length>1&&p===S.tm.p);let tr;do{tr=P[Math.floor(Math.random()*P.length)]}while(tr===p);
 S.tm.p=p;S.tm.trick=tr;S.tm.rev=0;S.tm.win=0;S.tm.n++;T(tSay(p));MD('windy');tmVoice(p);
 if(S.tm.auto){clearTimeout(tmR);const k=S.tm.n;const ep=EP;tmR=setTimeout(()=>{if(ep===EP&&S.tm&&S.tm.n===k&&S.tm.auto){S.tm.rev=1;push()}},S.tm.auto===2?2200:3200)}};
A.tmrev=()=>{if(!S.tm.p)return;S.tm.rev=1;FX('good');T(S.tm.p+'!')};
A.tmagain=()=>{if(!S.tm.p)return;T(tSay(S.tm.p));tmVoice(S.tm.p)};
A.tmeasy=()=>{S.tm.easy=S.tm.easy?0:1};
A.tmauto=()=>{S.tm.auto=(S.tm.auto+1)%3;tmStop();if(S.tm.auto){const ms=S.tm.auto===2?4500:6500;tmT=setInterval(()=>{if(cur().res!=='touchme'||!S.tm.auto||S.tm.win){tmStop();return}act('tmnext')},ms);act('tmnext')}};
A.tmwin=()=>{tmStop();S.tm.auto=0;S.tm.win=1;win();FX('win');MD('happy');T((L.touch&&L.touch.winner)||'We have a winner!')};
A.tmreset=()=>{tmStop();GI.touchme()};
function tmHTML(){const O=S.tm;
 if(O.win)return`<div class="tmwin"><div class="cup">\u{1F3C6}</div><div class="tmw">Winner!</div><div class="tmn">Well done, everyone!</div></div>`;
 if(!O.p)return`<div class="tmh">${(L.touch&&L.touch.head)||'Touch your...!'}</div><div class="tmgrid">${TP().map(p=>`<div><img src="${img(p)}">${p}</div>`).join('')}</div><div class="tmn" style="margin-top:22px">Stand up! Listen carefully!</div>`;
 const show=O.easy||O.rev,tip=VIEW==='teacher'&&!O.rev?`<div class="tmtip">${tmBody()?`Trick: say <b>${O.p}</b>, point to your <b>${O.trick}</b>`:`Trick: say <b>${O.p}</b>, but you do the <b>${O.trick}</b> action`}</div>`:'';
 return`<div class="tmh" style="font-size:84px;margin-bottom:14px">${(L.touch&&L.touch.head)||(O.p==='hands'&&L.touch&&L.touch.say&&L.touch.say.hands?'Show me your...':tmBody()?'Touch your...':'Show me!')}</div><div class="tmbig">${show?`<div class="tmcard"><img src="${img(O.p)}"></div><div class="tmw">${O.p}!</div>`:`<div class="tmq">?</div><div class="tmbig" style="flex-direction:column;gap:20px"><div class="tmw" style="font-size:120px">Listen!</div><button onclick="event.stopPropagation();act('tmrev')">Show answer</button></div>`}</div><div class="tmn">Call ${O.n}</div>${tip}`}
function tmCtl(B){const O=S.tm;return B(O.p?'Next call &#9654;':'Start: first call','tmnext','','y')+B('Show answer','tmrev','',O.rev?'g':'o')+B(O.easy?'Easy: picture on':'Hard: picture hidden','tmeasy','','g')+B(['Auto: off','Auto: slow','Auto: fast'][O.auto],'tmauto','',O.auto?'y':'g')+B('Winner! \u{1F3C6}','tmwin','','o')+B('Restart','tmreset','','g')+B('Say it again','tmagain','','g')+(O.p&&!O.rev?`<span class="lab">${tmBody()?`Trick: point to your <b>${O.trick}</b>`:`Trick: you do the <b>${O.trick}</b> action`}</span>`:'')}

/* ---------- pmatch: Match it! ---------- */
const MX=()=>L.match;
function pmRound(r,keep){const P=MX().rounds[r];return{r,lp:shf(P.map(x=>x[0])),rp:shf(P.map(x=>x[1])),sel:null,rsel:null,d:{},bad:'',team:keep?keep.team:0,sc:keep?keep.sc:[0,0],teams:MX().solo?0:(keep?keep.teams:1),fin:0,msg:MX().q}}
GI.pmatch=function(){S.pm=pmRound(0,S.pm&&S.pm.r!==undefined?{team:0,sc:[0,0],teams:S.pm.teams}:null);T(MX().q);MD('think')};
function pmOk(part,obj){const o=MX().ok&&MX().ok[obj];if(o)return o.includes(part);return MX().rounds[S.pm.r].some(x=>x[0]===part&&x[1]===obj)}
function pmTry(li,ri){const O=S.pm,part=O.lp[li],obj=O.rp[ri];O.sel=null;O.rsel=null;
 if(pmOk(part,obj)){O.d[li]=ri;O.bad='';if(O.teams)O.sc[O.team]++;win();FX('good'+(L.sfx['an_'+obj]?'+an_'+obj:''));MD('happy');
  const alt=MX().sayAlt&&MX().sayAlt[obj+'|'+part];O.msg=alt||MX().say[obj]||('My '+part+'!');T(O.msg);
  if(Object.keys(O.d).length>=O.lp.length){O.fin=1;const ep=EP;setTimeout(()=>{if(ep===EP&&S.pm===O){FX('win');T('Great job! All matched!');O.msg='Great job! All matched!';push()}},2600)}}
 else{O.bad='R'+ri;FX('oops');MD('sad');O.msg='Try again!';T('Try again!');const ep2=EP;setTimeout(()=>{if(ep2===EP&&S.pm===O&&O.bad==='R'+ri){O.bad='';push()}},700)}
 if(O.teams)O.team=1-O.team}
A.pmL=i=>{const O=S.pm;if(O.d[i]!==undefined)return;if(O.rsel!==null){pmTry(i,O.rsel);return}O.sel=O.sel===i?null:i;FX('tap');T(O.lp[i]+'!')};
A.pmR=i=>{const O=S.pm;if(Object.values(O.d).includes(i))return;if(O.sel!==null){pmTry(O.sel,i);return}O.rsel=O.rsel===i?null:i;FX('tap')};
A.pmround=r=>{S.pm=pmRound(r,S.pm);S.pm.sc=S.pm.sc.slice();T(MX().q);MD('think')};
A.pmteams=()=>{if(MX().solo)return;S.pm.teams=S.pm.teams?0:1};
A.pmsay=()=>{T(S.pm.msg)};
function pmHTML(){const O=S.pm,n=O.lp.length,H=590,top=4,gap=(H-top*2-104)/(n-1),y=i=>top+i*gap,LX=150,RX=1500-150-250;
 const C=['#E8404A','#2F6FE0','#35B85A','#8E4FD0','#FF8A1F'];
 const lines=Object.keys(O.d).map((li,k)=>`<line x1="${LX+230}" y1="${y(+li)+52}" x2="${RX}" y2="${y(O.d[li])+52}" stroke="${C[k%5]}" stroke-width="14" stroke-linecap="round"/><circle cx="${LX+230}" cy="${y(+li)+52}" r="14" fill="${C[k%5]}"/><circle cx="${RX}" cy="${y(O.d[li])+52}" r="14" fill="${C[k%5]}"/>`).join('');
 const usedR=Object.values(O.d);
 const hd=O.teams?`<div class="pmhd"><span class="pmt a ${O.team===0&&!O.fin?'on':''}">Team A ⭐ ${O.sc[0]}</span><span class="pmmsg">${esc(O.msg)}</span><span class="pmt b ${O.team===1&&!O.fin?'on':''}">Team B ⭐ ${O.sc[1]}</span></div>`:`<div class="pmhd" style="justify-content:center"><span class="pmmsg">${esc(O.msg)}</span></div>`;
 return hd+`<div class="pmw"><svg width="1500" height="${H}">${lines}</svg>${O.lp.map((p,i)=>`<div class="pmc ${O.sel===i?'sel':''} ${O.d[i]!==undefined?'done':''}" style="left:${LX}px;top:${y(i)}px" onclick="act('pmL',${i})"><img src="${img(p)}"><b>${p}</b></div>`).join('')}${O.rp.map((w,i)=>`<div class="pmc r ${O.rsel===i?'sel':''} ${O.bad==='R'+i?'no':''} ${usedR.includes(i)?'done':''}" style="left:${RX}px;top:${y(i)}px" onclick="act('pmR',${i})"><img src="${img(w)}"></div>`).join('')}</div>`}
function pmCtl(B){const O=S.pm;return (MX().rounds.length>1?MX().rounds.map((_,i)=>B('Round '+(i+1),'pmround',i,O.r===i?'y':'g')).join(''):'')+(MX().solo?'':B(O.teams?'Teams: ON':'Teams: off','pmteams','','g'))+B('Say it','pmsay','','o')+(O.teams?`<span class="lab">Team A ${O.sc[0]} · Team B ${O.sc[1]}</span>`:'')}

/* ---------- chant2: chant with audio ---------- */
const CH=()=>L.chant2;
GI.chant2=function(){S.c2={on:0,mode:'sing',slow:S.c2?S.c2.slow:0,k:S.c2?S.c2.k:0,t0:0,rate:1};MD('happy')};
let c2a=null,c2seen=-1;function c2stop(){try{if(c2a)c2a.pause()}catch(e){}}
A.c2go=m=>{const r=S.c2.slow?.85:1;S.c2={on:1,mode:m,slow:S.c2.slow,rate:r,t0:Date.now()+250,k:S.c2.k+1};MD('happy');S.say={t:'',n:S.say.n+1}};
A.c2stop=()=>{S.c2.on=0;S.c2.k++};
A.c2slow=()=>{S.c2.slow=S.c2.slow?0:1};
function c2line(){const O=S.c2;if(!O||!O.on)return -1;const t=(Date.now()-O.t0)/1000*O.rate;const Ls=CH().lines;for(let i=0;i<Ls.length;i++)if(t>=Ls[i][0]-.25&&t<Ls[i][1]+.3)return i;return -1}
function c2HTML(){const O=S.c2,turn=O.on&&O.mode==='turn';
 const lines=L.chant.map((l,i)=>{const p=CH().parts[i];let tx=esc(l);if(turn&&p)tx=tx.replace(new RegExp('\\b'+p+'\\b','gi'),'<span class="bl"></span>');return`<div class="c2l" data-i="${i}">${p?`<img src="${img(p)}">`:'<span style="font-size:70px;-webkit-text-stroke:0">\u{1F590}️</span>'}<span>${tx}</span></div>`}).join('');
 return`<div class="c2h"><span class="${O.on?'y':''}">${O.on?(O.mode==='turn'?'Your turn!':'Sing along!'):(CH().title||'Five Senses chant')}</span>${O.slow?'<span>Slow</span>':''}</div><div class="c2p">${lines}</div>`}
function c2Ctl(B){const O=S.c2;return B('Sing along','c2go','sing',O.on&&O.mode==='sing'?'y':'o')+B('Your turn','c2go','turn',O.on&&O.mode==='turn'?'y':'o')+B('Stop','c2stop','','g')+B(O.slow?'Slow: ON':'Slow: off','c2slow','','g')+`<span class="lab">Your turn: the body-part words go quiet so the children shout them.</span>`}
function c2sync(){const O=S.c2;if(!O||cur().res!=='chant2'){c2stop();return}
 if(O.k!==c2seen){c2seen=O.k;c2stop();if(O.on&&mustSpeak()){try{c2a=new Audio(O.mode==='turn'?CH().turn:CH().sing);c2a.playbackRate=O.rate;c2a.preservesPitch=true;const d=Math.max(0,O.t0-Date.now());setTimeout(()=>{if(S.c2&&S.c2.k===O.k)c2a.play().catch(()=>{})},d);duck(40000)}catch(e){}}}}
setInterval(()=>{try{if(cur().res!=='chant2')return;const i=c2line();document.querySelectorAll('.c2l').forEach(e=>e.classList.toggle('hl',+e.dataset.i===i));const O=S.c2;if(O&&O.on&&VIEW==='teacher'&&(Date.now()-O.t0)/1000*O.rate>CH().len+.5){O.on=0;O.k++;push()}}catch(e){}},120);

/* ---------- wiring ---------- */
const R={sx:sxHTML,touchme:tmHTML,pmatch:pmHTML,chant2:c2HTML},CT={sx:sxCtl,touchme:tmCtl,pmatch:pmCtl,chant2:c2Ctl};
GB.sx=[['Next','sxn',1]];GB.touchme=[['Next call','tmnext'],['Show','tmrev']];GB.pmatch=[['Say it','pmsay']];GB.chant2=[['Sing along','c2go','sing'],['Your turn','c2go','turn']];
DATA.RES_NAME.sx='Explore a sense';DATA.RES_NAME.touchme='Touch your...!';DATA.RES_NAME.pmatch='Match it!';DATA.RES_NAME.chant2='Chant with audio';
const _sh=stageHTML;stageHTML=function(){const r=SR();if(R[r]){if(r==='sx'&&!S.sx)GI.sx();if(r==='touchme'&&!S.tm)GI.touchme();if(r==='pmatch'&&!S.pm)GI.pmatch();if(r==='chant2'&&!S.c2)GI.chant2();return scene()+clouds()+prog()+`<div class="main">${R[r]()}</div>`}return _sh()};
const _ctl=ctl;ctl=function(){const r=SR();if(CT[r]){const B=(t,a,p,c)=>`<button class="b ${c||''}" onclick="act('${a}'${p!==undefined&&p!==''?','+JSON.stringify(p).replace(/"/g,"&quot;"):''})">${t}</button>`;$('ctl').innerHTML=CT[r](B);return}_ctl()};
const NEED={sx:'sx',tm:'touchme',pm:'pmatch',c2:'chant2'};
const _act=act;act=function(a,p,fromNet){if(A[a]){if(VIEW==='student'){send({type:'act',a,p});return}const need=NEED[(a.match(/^(sx|tm|pm|c2)/)||[])[1]];if(need&&cur().res!==need)return;A[a](p);push();return}if(a==='goto'){EP++;c2stop();tmStop()}return _act(a,p,fromNet)};
const _draw=draw;draw=function(){const r=SR(),root=VIEW==='student'?$('sv'):$('pv');
 if(r==='sx'&&root&&S.sx){const k=S.st+'/'+S.sx.i+'/'+S.sx.rev+'/'+(S.sx.v||0);if(root.dataset.sxk===k&&root.querySelector('.sxv,.sxm img.fg')){if(VIEW==='teacher'){stHL();ctl()}return}_draw();root.dataset.sxk=k;return}
 if(root)root.dataset.sxk='';_draw()};
const _mount=mount;mount=function(root){_mount(root);try{const r=SR();if(MV&&['sx','pmatch','touchme','chant2'].includes(r))MV.style.display='none'}catch(e){}};
const _apply=apply;apply=function(){_apply();try{c2sync()}catch(e){}};
})();

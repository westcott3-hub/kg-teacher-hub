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
.thr{display:flex;gap:60px}.thr div{font-size:120px;background:#fff;border-radius:50%;width:170px;height:170px;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 0 #9ec9ea}
.thcap{font:700 46px Fredoka,sans-serif;color:var(--ink);background:rgba(255,255,255,.9);border-radius:36px;padding:4px 30px;max-width:1300px;text-align:center}
.cdw{display:flex;flex-direction:column;align-items:center;gap:10px}
.cdn{font:700 420px/1 Fredoka,sans-serif;color:#fff;-webkit-text-stroke:26px #B91C1C;paint-order:stroke fill;text-shadow:0 18px 0 #7f1414;animation:pop .35s}
.cdt{font:700 70px Fredoka,sans-serif;color:var(--ink);background:rgba(255,255,255,.88);border-radius:46px;padding:4px 40px}
.cdv{width:1010px;height:568px;border-radius:36px;overflow:hidden;border:12px solid #fff;box-shadow:0 18px 0 #9ec9ea,0 30px 60px rgba(20,50,90,.3);background:#000}
.cdv video,.cdv img{width:100%;height:100%;object-fit:cover;display:block}
.cdgo{font:700 110px Fredoka,sans-serif;color:#fff;-webkit-text-stroke:16px #B91C1C;paint-order:stroke fill;animation:pop .5s}
.cdrk{font-size:200px;line-height:1;animation:bob 2.4s ease-in-out infinite}
</style>`);

/* ---------- thumbs: Safe or not safe? ---------- */
const TH=()=>L.thumbs;
const thIt=()=>TH().items[S.th.i];
GI.thumbs=function(){S.th={i:0,rev:0,k:(S.th?S.th.k:0)+1};T(TH().q||'Safe or not safe?');MD('think')};
const A={};
A.thn=p=>{const n=TH().items.length,j=S.th.i+p;if(j<0)return;if(j>=n){nextSt(1);return}S.th={i:j,rev:0,k:S.th.k+1};T(TH().q||'Safe or not safe?');MD('think')};
A.threv=()=>{const it=thIt();S.th.rev=1;FX(it.ok?'good':'oops');MD(it.ok?'happy':'sad');T(it.say)};
A.thsay=()=>{const it=thIt();T(S.th.rev?it.say:(TH().q||'Safe or not safe?'))};
function thHTML(){const it=thIt(),O=S.th,n=TH().items.length;
 const dots=`<div class="sxdots">${TH().items.map((_,j)=>`<i class="${j===O.i?'on':''}"></i>`).join('')}</div>`;
 const badge=O.rev?`<div class="thb ${it.ok?'ok':'no'}"><div class="ic">${it.ok?'\u{1F44D}':'\u{1F44E}'}</div><div class="tx">${it.ok?'Safe!':'Not safe!'}</div></div>`:'';
 return`<div class="thw"><div class="thq">${esc(TH().q||'Safe or not safe?')}</div><div class="thp" onclick="act('thsay')"><img class="bgb" src="${it.img}"><img class="fg" src="${it.img}">${badge}</div>${O.rev?`<div class="thcap">${esc(it.say)}</div>`:`<div class="thr"><div>\u{1F44D}</div><div>\u{1F44E}</div></div>`}${dots}</div>`}
function thCtl(B){const O=S.th,n=TH().items.length;return B('&#9664; Back','thn',-1,'g')+(O.rev?B('Say it','thsay','','o'):B('Show answer','threv','','y'))+B(O.i<n-1?'Next &#9654;':'Done','thn',1,O.rev?'y':'g')+`<span class="lab">${O.i+1} / ${n} · ${O.rev?'':'Thumbs up = safe, thumbs down = not safe'}</span>`}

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

/* ---------- wiring ---------- */
const R={thumbs:thHTML,countdown:cdHTML},CT={thumbs:thCtl,countdown:cdCtl};
GB.thumbs=[['Show answer','threv'],['Next','thn',1]];GB.countdown=[['Start','cdstart']];
DATA.RES_NAME.thumbs='Safe or not safe?';DATA.RES_NAME.countdown='Rocket countdown';
const _sh=stageHTML;stageHTML=function(){const r=SR();if(R[r]){if(r==='thumbs'&&!S.th)GI.thumbs();if(r==='countdown'&&!S.cd)GI.countdown();return scene()+clouds()+prog()+`<div class="main">${R[r]()}</div>`}return _sh()};
const _ctl=ctl;ctl=function(){const r=SR();if(CT[r]){const B=(t,a,p,c)=>`<button class="b ${c||''}" onclick="act('${a}'${p!==undefined&&p!==''?','+JSON.stringify(p).replace(/"/g,"&quot;"):''})">${t}</button>`;$('ctl').innerHTML=CT[r](B);return}_ctl()};
const NEED={th:'thumbs',cd:'countdown'};
const _act=act;act=function(a,p,fromNet){if(A[a]){if(VIEW==='student'){send({type:'act',a,p});return}const need=NEED[(a.match(/^(th|cd)/)||[])[1]];if(need&&cur().res!==need)return;A[a](p);push();return}if(a==='goto'){EP++;cdStop()}return _act(a,p,fromNet)};
const _draw=draw;draw=function(){const r=SR(),root=VIEW==='student'?$('sv'):$('pv');
 if(r==='countdown'&&root&&S.cd&&S.cd.go){const k=S.st+'/go/'+S.cd.k;if(root.dataset.cdk===k&&root.querySelector('.cdv video')){if(VIEW==='teacher'){stHL();ctl()}return}_draw();root.dataset.cdk=k;return}
 if(root)root.dataset.cdk='';_draw()};
})();

/* K2 phonics stage types (Oxford Phonics World 2). Loaded at the end of player.html, after senses_obs/stages.js.
   blend : Blend it!  Sound tiles appear one at a time (c . a . t), the teacher (and class) says each sound,
           then Blend! shows the word and picture and plays the Oxford word recording.
           stage.blend = {q?, items:[{p:['c','a','t'], w:'cat', img:'...', au:'...'}]}
           Tiles: a vowel or a word family (a, am, an, ...) is pink like the book; consonants are blue.
   Tile '+e' = magic e (pink, dotted, silent); '*y' = y as a vowel (pink). Added for K3 (OPW3).
   Built 8 Dec 2026. */
(function(){
if(typeof L==='undefined'||typeof S==='undefined')return;
const cur=()=>L.stages[S.st];
const BL=()=>cur().blend||{items:[]};
const T=t=>{S.say={t,n:S.say.n+1}};
const FX=n=>{S.sfx={n:S.sfx.n+1,name:n}};
const MD=n=>{S.mood={n:S.mood.n+1,name:n}};
const push=()=>{send({type:'state',S});apply()};
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const vk=w=>String(w).toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const isV=t=>/[aeiou]/.test(t)||/^[*+]/.test(t);
const lab=t=>String(t).replace(/^[*+]/,'');
const snd=x=>x[0]==='+'?'(magic e)':'/'+lab(x)+'/';

document.head.insertAdjacentHTML('beforeend',`<style>
.blq{font:700 70px Fredoka,sans-serif;color:#fff;-webkit-text-stroke:10px var(--ink);paint-order:stroke fill;margin-bottom:26px}
.blwrap{display:flex;align-items:center;gap:60px}
.blrow{display:flex;align-items:center;gap:22px}
.blt{min-width:190px;height:220px;padding:0 26px;border-radius:34px;background:#fff;border:10px solid #2E7CC4;box-shadow:0 14px 0 #1b5a94;display:flex;align-items:center;justify-content:center;font:700 160px/1 Fredoka,sans-serif;color:#2E7CC4;cursor:pointer;box-sizing:border-box;transition:transform .2s}
.blt.se{min-width:120px;font-size:120px;opacity:.75;border-style:dotted}
.blt.v{border-color:#E0457B;color:#E0457B;box-shadow:0 14px 0 #a82c5a}
.blt.off{background:rgba(255,255,255,.55);color:transparent;border-style:dashed;box-shadow:none}
.blt.on{animation:blpop .35s ease-out}
.blt.now{transform:translateY(-14px) scale(1.06)}
.bleq{font:700 140px Fredoka,sans-serif;color:#fff;-webkit-text-stroke:10px var(--ink);paint-order:stroke fill}
.blw{min-width:300px;height:220px;padding:0 34px;border-radius:34px;background:#FFD23F;border:10px solid #fff;box-shadow:0 14px 0 #d99a00;display:flex;align-items:center;justify-content:center;font:700 150px/1 Fredoka,sans-serif;color:#16324F;box-sizing:border-box}
.blw.off{background:rgba(255,255,255,.4);color:#16324F;border-style:dashed;box-shadow:none;font-size:120px}
.blw.on{animation:blpop .45s ease-out}
.blpic{width:330px;height:330px;border-radius:40px;background:#fff;border:12px solid #fff;box-shadow:0 18px 0 #FFC83D,0 30px 60px rgba(20,50,90,.3);display:flex;align-items:center;justify-content:center;overflow:hidden}
.blpic img{max-width:100%;max-height:100%;object-fit:contain}
.blpic.off{background:rgba(255,255,255,.35);box-shadow:none;border-style:dashed;font:700 150px Fredoka,sans-serif;color:#fff}
.blpic.on{animation:blpop .5s ease-out}
.bldots{display:flex;gap:14px;justify-content:center;margin-top:34px}
.bldots i{width:22px;height:22px;border-radius:50%;background:rgba(255,255,255,.7);border:3px solid #16324F}
.bldots i.on{background:#B91C1C;transform:scale(1.25)}
.blbt{display:flex;gap:16px;justify-content:center;margin-top:26px}
.blbt button{font:700 40px Fredoka,sans-serif;background:#FFC83D;color:#16324F;border:0;border-radius:44px;padding:12px 38px;box-shadow:0 8px 0 #d99a00;cursor:pointer}
.blbt button.g{background:#fff;box-shadow:0 8px 0 #9ec9ea}
.blbt button:active{transform:translateY(4px)}
.blwrap.n4{gap:34px}.n4 .blrow{gap:14px}.n4 .blt{min-width:140px;height:180px;padding:0 16px;font-size:124px;border-width:8px}.n4 .blt.se{min-width:100px;font-size:100px}.n4 .bleq{font-size:110px}.n4 .blw{min-width:240px;height:180px;font-size:112px;padding:0 24px}.n4 .blw.off{font-size:96px}.n4 .blpic{width:250px;height:250px}
.blwrap.n5{gap:26px}.n5 .blrow{gap:10px}.n5 .blt{min-width:112px;height:160px;padding:0 12px;font-size:104px;border-width:7px}.n5 .blt.se{min-width:86px;font-size:86px}.n5 .bleq{font-size:96px}.n5 .blw{min-width:220px;height:160px;font-size:96px;padding:0 20px}.n5 .blw.off{font-size:84px}.n5 .blpic{width:220px;height:220px}
@keyframes blpop{0%{transform:scale(.6);opacity:0}70%{transform:scale(1.08);opacity:1}100%{transform:none}}
</style>`);

GI.blend=function(){S.bl={i:0,k:0};regVox();MD('think');const it=BL().items[0];if(it)T(BL().q||'Blend it! Say the sounds.')};
function regVox(){try{const LM=window.LOCALMEDIA=window.LOCALMEDIA||{},k='vox:'+window.CURTOPIC,mp=LM[k]=LM[k]||{};BL().items.forEach(x=>{if(x.au&&x.w&&!mp[vk(x.w)])mp[vk(x.w)]=x.au})}catch(e){}}
const it=()=>BL().items[S.bl.i];
const A={};
A.blt=p=>{const n=it().p.length;S.bl.k=Math.min(n,Math.max(S.bl.k,+p+1));FX('tap');MD('think');T(it().p.slice(0,S.bl.k).map(snd).join(' '))};
A.blk=()=>{const n=it().p.length;if(S.bl.k<n){S.bl.k++;FX('tap');T(it().p.slice(0,S.bl.k).map(snd).join(' '))}else A.blb()};
A.blb=()=>{const x=it();S.bl.k=x.p.length+1;FX('good');MD('happy');T(x.p.map(lab).join(' + ')+' = '+x.w+'!');Tv(x.w,350)};
A.bll=()=>{const x=it();if(S.bl.k>x.p.length)Tv(x.w,0)};
A.bln=d=>{const n=BL().items.length;S.bl.i=(S.bl.i+(+d||1)+n)%n;S.bl.k=0;MD('think');T(BL().q||'Blend it! Say the sounds.')};
A.blr=()=>{S.bl.k=0;MD('think')};

function blHTML(){const x=it();if(!x)return'<div class="blq">No words</div>';const n=x.p.length,k=S.bl.k,done=k>n;
 const tiles=x.p.map((t,i)=>`<div class="blt ${isV(t)?'v':''} ${t[0]==='+'?'se':''} ${i<k?'on':'off'} ${i===k-1&&!done?'now':''}" onclick="act('blt',${i})">${i<k?esc(lab(t)):'?'}</div>`).join('');
 return`<div class="blq">${esc(BL().q||'Blend it!')}</div><div class="blwrap ${n>=5?'n5':n>=4?'n4':''}"><div class="blrow">${tiles}<div class="bleq">=</div><div class="blw ${done?'on':'off'}">${done?esc(x.w):'?'}</div></div><div class="blpic ${done?'on':'off'}">${done?`<img src="${esc(x.img)}">`:'?'}</div></div>
 <div class="blbt">${done?`<button onclick="act('bll')">&#128264; Listen</button><button onclick="act('bln',1)">Next word &#9654;</button>`:`<button class="g" onclick="act('blk')">${k<n?'Next sound':'Blend!'}</button>${k>=1?`<button onclick="act('blb')">Blend!</button>`:''}`}</div>
 <div class="bldots">${BL().items.map((_,i)=>`<i class="${i===S.bl.i?'on':''}"></i>`).join('')}</div>`}
function blCtl(B){const x=it(),n=x?x.p.length:0;return B('◀ Word','bln',-1,'g')+B('Next sound','blk','','o')+B('Blend!','blb','','y')+B('Listen','bll','','o')+B('Again','blr','','g')+B('Word ▶','bln',1,'g')+`<span class="lab">Tap a tile (or Next sound). Everyone says the sound, then Blend!</span>`}

GB.blend=[['Blend!','blb'],['Next word','bln',1]];
DATA.RES_NAME.blend='Blend it!';
const _sh=stageHTML;stageHTML=function(){if(SR()==='blend'){if(!S.bl)GI.blend();return scene()+clouds()+prog()+`<div class="main">${blHTML()}</div>`}return _sh()};
const _ctl=ctl;ctl=function(){if(SR()==='blend'){const B=(t,a,p,c)=>`<button class="b ${c||''}" onclick="act('${a}'${p!==undefined&&p!==''?','+JSON.stringify(p).replace(/"/g,"&quot;"):''})">${t}</button>`;$('ctl').innerHTML=blCtl(B);return}_ctl()};
const _act=act;act=function(a,p,fromNet){if(A[a]){if(VIEW==='student'){send({type:'act',a,p});return}if(cur().res!=='blend')return;if(!S.bl)GI.blend();A[a](p);push();return}if(a==='goto')S.bl=null;return _act(a,p,fromNet)};
})();
/* Match it! with written words (K2): a word key uses a blank picture, so show the word big instead */
document.head.insertAdjacentHTML('beforeend','<style>.pmc img[src$="opw2/blank.png"]{display:none}.pmc img[src$="opw2/blank.png"]+b{font:700 66px Fredoka,sans-serif;color:#16324F;margin:0 auto;letter-spacing:2px}</style>');

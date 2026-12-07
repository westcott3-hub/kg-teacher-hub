/* Topic-specific stages added after a generated lesson is built (Gary, 7 Dec 2026: no one-size-fits-all games).
   Loaded before the main script in player.html, plan.html and index.html; buildStages() ends with lessonExtras(L,out).
   Phonics letters: one picture game (mime first: it fails for words like envelope and ink) becomes
   "Yes or no? Does it start with Ss?" - the real Oxford voice says a word, children show thumbs up or down. */
(function(){
const SKIP=['scene','wbk','draw','letter','words','intro','hello','bye','yt','clips','opw','sbk','chant','songs'];
const PREF=['mime','tap','memory','scratch','missing','odd','wheel','count','doors','find','shadow','zoom','show'];
const ORDER='abcdefghijklmnopqrstuvwxyz';
const key=w=>String(w).toLowerCase().trim().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const cap=w=>w.charAt(0).toUpperCase()+w.slice(1);
function phonicsThumbs(L,out){
 const m=String(L.title||'').match(/^Letter ([A-Z])$/);if(!m||!L.words||!L.pics)return out;
 const U=m[1],l=U.toLowerCase(),end=l==='x';/* x words end with the sound: fox, box, six, wax */
 if(out.some(s=>s.res==='thumbs'))return out;
 let k=-1;for(const r of PREF){k=out.findIndex(s=>s.res===r&&(s.phase==='Production'||s.phase==='Practice'));if(k>=0)break}
 if(k<0)return out;
 const LS=window.LESSONS||(typeof LESSONS!=='undefined'?LESSONS:{}),LM=window.LOCALMEDIA||{};
 const au=(t,w)=>((LM['vox:'+t]||{})[key(w)])||'';
 const yes=L.words.slice(0,4).map(w=>({w,img:L.pics[w],au:au('phonics_'+l,w),ok:true}));
 /* distractors: one word from each of four other letters, the ones taught just before this one where possible */
 const no=[];const i0=ORDER.indexOf(l);
 for(let d=1;no.length<4&&d<26;d+=2){const c=ORDER[(i0-d+26)%26];if(c==='x')continue;const T=LS['phonics_'+c];if(!T||!T.words||!T.pics)continue;
  const w=T.words[(i0+d)%T.words.length];if(!w||!T.pics[w])continue;if(end?/x$/i.test(w):w.charAt(0).toLowerCase()===l)continue;
  no.push({w,img:T.pics[w],au:au('phonics_'+c,w),ok:false})}
 if(no.length<2)return out;
 const items=[yes[0],no[0],yes[1],no[1],no[2],yes[2],yes[3],no[3]].filter(Boolean).map(it=>Object.assign(it,{
  say:end?(it.ok?`Yes! ${cap(it.w)} ends with ${l}.`:`No! ${cap(it.w)} doesn't end with ${l}.`)
         :(it.ok?`Yes! ${cap(it.w)} starts with ${U}${l}.`:`No! ${cap(it.w)} starts with ${it.w.charAt(0).toUpperCase()}${it.w.charAt(0)}.`)}));
 const q=end?`Does it end with ${l}?`:`Does it start with ${U}${l}?`;
 const o=out[k];
 out[k]={name:`Game: Yes or no? ${q}`,phase:o.phase,mood:'think',min:Math.max(3,o.min||3),res:'thumbs',kind:'thumbs',pur:o.pur||'recog',frame:o.frame,
  thumbs:{q,items,yes:'Yes!',no:'No!',teams:false,hint:'Thumbs up = yes, thumbs down = no'},
  steps:[{do:'A picture appears and the real Oxford voice says the word (press Listen to hear it again).',say:q},
   {do:`Everyone shows thumbs up (yes, it ${end?'ends':'starts'} with ${l}) or thumbs down (no). Wait until every thumb is up or down.`},
   {do:'Press Answer. Say the word slowly and stretch the first sound; children copy. Then Next.',say:end?'Fox! F-o-x!':`${cap(yes[0].w)}! ${l}-${l}-${yes[0].w}!`}],
  watch:'Look for children copying a friend. Ask one child to say the word alone.',short:'Do the first four pictures.'};
 return out}
window.lessonExtras=function(L,out){try{out=phonicsThumbs(L,out)}catch(e){}return out};
})();

// ══════════════════════════════════════════════════════════════════════════════
// KG TEACHER HUB — REDESIGN LAYER (Oct 2026)
// Personal Today / Week / Duty views, teacher picker, EN/TH switch,
// desktop top nav + mobile bottom tab bar. Loaded AFTER render.js and
// replaces render(); the legacy Classes/Teachers and Resources views are
// reused unchanged under "All classes" and "Resources".
// ══════════════════════════════════════════════════════════════════════════════

// ── I18N ──────────────────────────────────────────────────────────────────────
const HUB_I18N={
  en:{
    today:"Today",week:"My week",weekShort:"Week",duty:"Duty & Assembly",dutyShort:"Duty",
    classes:"All classes",classesShort:"Classes",resources:"Resources",lessons:"Lessons",lessonsTitle:"Lesson builder",lessonsHelp:"Build a ready-to-teach lesson: pick a level and topic, then open the lesson player for your TV and the lesson plan.",lessonsOpen:"Open the lesson builder",lessonsLevel:"Go straight to {l}",lessonsTip:"Opens in a new tab. On the laptop press Open lesson player, then Open student view and drag it onto the TV.",lessonsWeek:"My lessons this week",lessonsWeekHelp:"Lessons with a ready-made lesson in the builder. Press Open lesson to start.",lessonsNone:"No ready-made lessons on your timetable this week yet. Open the builder to choose a topic.",lessonsHow:"How it works",lessonsStep1:"Pick a topic, time and teaching method",lessonsStep2:"Open the lesson player on the laptop and send the class screen to the TV",lessonsStep3:"Download the lesson plan in the school template",lessonsTopics:"Topics ready for K1",lessonsPhon:"Phonics lessons · Oxford Phonics World",lessonsPhonN:"{n} lessons",openLessonBig:"Open lesson",obsLesson:"Observation lesson",lessonsPlan:"Lesson plan",
    goodMorning:"Good morning",goodAfternoon:"Good afternoon",goodEvening:"Good evening",
    semester:"Semester",wk:"Week",integration:"Integration",integTopic:"Integration topic this week",
    nextLesson:"Next lesson",nowTeaching:"Teaching now",inMin:"in {n} min",endsIn:"{n} min left",period:"Period",
    openResources:"Open resources",lessonBtn:"Lesson",seeWeek:"See my week",details:"Lesson details",
    myLessonsToday:"My lessons today",myLessonsOn:"My lessons · {d}",
    noLessonsDay:"No lessons on your timetable for this day.",noMoreLessons:"That's all your lessons for today.",
    noSchool:"No school today",weekend:"It's the weekend",nextSchoolDay:"Next school day",
    morningDuty:"Morning duty",onDutyThisWeek:"On duty this week",offThisWeek:"Off this week",next:"Next",
    morningTalk:"Morning talk",yourNextTalk:"Your next talk",todaySpeaker:"Today",notOnTalk:"Not on the talk rota",
    comingUp:"Coming up",announcements:"Announcements",manage:"Manage",addAnn:"+ Add announcement",noAnnouncements:"No announcements right now.",
    schoolNotices:"School notices",seeAll:"See all",noNotices:"No school notices right now.",dressCode:"Dress code",weeklyDress:"Weekly dress code",nAll:"All",nAction:"Action needed",nRule:"Rules",nEvent:"Events",nInfo:"Info",nRef:"Reference",until:"until {d}",posted:"Posted {d}",nSource:"From the MLP Kindergarten and ACS Foreign Teachers LINE groups · updated {d}",openLink:"Open link",back:"Back",
    gateDutyToday:"Gate duty today",gateDutyYou:"You're on gate duty today",
    myDuties:"My duties",dutyThisWeek:"Morning duty this week",rota:"Rota",
    talkThisWeek:"Morning talk this week",talkNextWeek:"Morning talk next week",
    rotaSchedule:"Rota schedule",weeks:"Weeks",you:"you",now:"now",gateDuty:"Gate duty (07:55–08:25)",
    freeHidden:"Free periods are hidden · tap a lesson for details",lessonsN:"{n} lessons",lessonN:"1 lesson",
    prevWeek:"Previous week",nextWeekBtn:"Next week",backToday:"This week",
    welcome:"Welcome to KG Teacher Hub",
    welcomeSub:"Choose your name once. The hub will then open on your own timetable, duty and morning talks every time.",
    findName:"Find your name",typeName:"Type a name…",foreign:"Foreign teachers",thai:"Thai teachers",
    justBrowsing:"Just browsing — show all classes",switchHint:"You can switch teacher any time from the top-right.",
    switchTeacher:"Switch teacher",everyone:"All staff",noClass:"No class",
    notOnRota:"You're not on the morning duty rota.",help:"Support",
    homeroom:"Homeroom",onDuty:"On duty",dutyNow:"This week",
    ofSchoolYear:"",noWeek:"Outside the school term",
    posAt:"at",weekOf:"Week {w}",
    lessonsLeft:"{n} left today",allDone:"Done for today",nextTag:"NEXT",
    obsTitle:"Observation lesson",obsToday:"Today",obsTomorrow:"Tomorrow",obsIn:"in {n} days",obsObservers:"Observers",
    obsBannerToday:"Observation lesson today",obsBannerTmr:"Observation lesson tomorrow",obsTag:"OBS",
    obsRoleHead:"Head of Dept",obsRoleAcad:"Academic",obsRoleLevel:"Level rep",obsRolePeer:"Peer"
  },
  th:{
    today:"วันนี้",week:"ตารางสัปดาห์",weekShort:"สัปดาห์",duty:"เวรและหน้าเสาธง",dutyShort:"เวร",
    classes:"ทุกห้องเรียน",classesShort:"ห้องเรียน",resources:"สื่อการสอน",lessons:"บทเรียน",lessonsTitle:"ตัวสร้างบทเรียน",lessonsHelp:"สร้างบทเรียนพร้อมสอน เลือกระดับและหัวข้อ แล้วเปิดตัวเล่นบทเรียนสำหรับทีวีและแผนการสอน",lessonsOpen:"เปิดตัวสร้างบทเรียน",lessonsLevel:"ไปที่ {l} โดยตรง",lessonsTip:"เปิดในแท็บใหม่ บนแล็ปท็อปกด Open lesson player แล้วกด Open student view และลากไปที่ทีวี",lessonsWeek:"บทเรียนของฉันสัปดาห์นี้",lessonsWeekHelp:"คาบที่มีบทเรียนสำเร็จรูปในตัวสร้างบทเรียน กดเปิดบทเรียนเพื่อเริ่มสอน",lessonsNone:"สัปดาห์นี้ยังไม่มีบทเรียนสำเร็จรูปในตารางสอนของคุณ เปิดตัวสร้างบทเรียนเพื่อเลือกหัวข้อ",lessonsHow:"วิธีใช้งาน",lessonsStep1:"เลือกหัวข้อ เวลา และวิธีการสอน",lessonsStep2:"เปิดตัวเล่นบทเรียนบนแล็ปท็อป แล้วส่งหน้าจอนักเรียนไปที่ทีวี",lessonsStep3:"ดาวน์โหลดแผนการสอนตามแบบฟอร์มของโรงเรียน",lessonsTopics:"หัวข้อที่พร้อมสำหรับ K1",lessonsPhon:"บทเรียนโฟนิกส์ · Oxford Phonics World",lessonsPhonN:"{n} บทเรียน",openLessonBig:"เปิดบทเรียน",obsLesson:"คาบสังเกตการสอน",lessonsPlan:"แผนการสอน",
    goodMorning:"สวัสดีตอนเช้า",goodAfternoon:"สวัสดีตอนบ่าย",goodEvening:"สวัสดีตอนเย็น",
    semester:"ภาคเรียนที่",wk:"สัปดาห์ที่",integration:"บูรณาการ",integTopic:"หน่วยบูรณาการสัปดาห์นี้",
    nextLesson:"คาบต่อไป",nowTeaching:"กำลังสอน",inMin:"อีก {n} นาที",endsIn:"เหลือ {n} นาที",period:"คาบ",
    openResources:"เปิดสื่อการสอน",lessonBtn:"บทเรียน",seeWeek:"ดูตารางสัปดาห์",details:"รายละเอียดคาบ",
    myLessonsToday:"คาบสอนวันนี้",myLessonsOn:"คาบสอน · {d}",
    noLessonsDay:"ไม่มีคาบสอนในตารางของวันนี้",noMoreLessons:"หมดคาบสอนของวันนี้แล้ว",
    noSchool:"วันนี้ไม่มีการเรียนการสอน",weekend:"วันหยุดสุดสัปดาห์",nextSchoolDay:"วันเรียนถัดไป",
    morningDuty:"เวรเช้า",onDutyThisWeek:"อยู่เวรสัปดาห์นี้",offThisWeek:"ไม่มีเวรสัปดาห์นี้",next:"ครั้งถัดไป",
    morningTalk:"พูดหน้าเสาธง",yourNextTalk:"คิวพูดครั้งถัดไป",todaySpeaker:"วันนี้",notOnTalk:"ไม่มีชื่อในตารางพูด",
    comingUp:"กิจกรรมที่จะมาถึง",announcements:"ประกาศ",manage:"จัดการ",addAnn:"+ เพิ่มประกาศ",noAnnouncements:"ยังไม่มีประกาศ",
    schoolNotices:"ประกาศจากโรงเรียน",seeAll:"ดูทั้งหมด",noNotices:"ยังไม่มีประกาศจากโรงเรียน",dressCode:"การแต่งกาย",weeklyDress:"การแต่งกายประจำสัปดาห์",nAll:"ทั้งหมด",nAction:"ต้องดำเนินการ",nRule:"ระเบียบ",nEvent:"กิจกรรม",nInfo:"ข้อมูล",nRef:"อ้างอิง",until:"ถึง {d}",posted:"ประกาศเมื่อ {d}",nSource:"จากกลุ่ม LINE MLP Kindergarten และ ACS Foreign Teachers · อัปเดต {d}",openLink:"เปิดลิงก์",back:"กลับ",
    gateDutyToday:"เวรสายวันนี้",gateDutyYou:"วันนี้คุณอยู่เวรสาย",
    myDuties:"เวรของฉัน",dutyThisWeek:"เวรเช้าสัปดาห์นี้",rota:"ชุดเวร",
    talkThisWeek:"พูดหน้าเสาธงสัปดาห์นี้",talkNextWeek:"พูดหน้าเสาธงสัปดาห์หน้า",
    rotaSchedule:"ตารางชุดเวร",weeks:"สัปดาห์ที่",you:"คุณ",now:"ปัจจุบัน",gateDuty:"เวรสาย (07:55–08:25)",
    freeHidden:"ไม่แสดงคาบว่าง · แตะคาบเพื่อดูรายละเอียด",lessonsN:"{n} คาบ",lessonN:"1 คาบ",
    prevWeek:"สัปดาห์ก่อน",nextWeekBtn:"สัปดาห์ถัดไป",backToday:"สัปดาห์นี้",
    welcome:"ยินดีต้อนรับสู่ KG Teacher Hub",
    welcomeSub:"เลือกชื่อของคุณเพียงครั้งเดียว แล้วระบบจะแสดงตารางสอน เวร และคิวพูดหน้าเสาธงของคุณทุกครั้งที่เปิด",
    findName:"ค้นหาชื่อของคุณ",typeName:"พิมพ์ชื่อ…",foreign:"ครูต่างชาติ",thai:"ครูไทย",
    justBrowsing:"ดูทุกห้องเรียนโดยไม่เลือกชื่อ",switchHint:"เปลี่ยนชื่อได้ตลอดเวลาที่มุมขวาบน",
    switchTeacher:"เปลี่ยนครู",everyone:"บุคลากรทั้งหมด",noClass:"ไม่มีการเรียนการสอน",
    notOnRota:"คุณไม่มีชื่อในตารางเวรเช้า",help:"ช่วยสอน",
    homeroom:"ประจำชั้น",onDuty:"อยู่เวร",dutyNow:"สัปดาห์นี้",
    ofSchoolYear:"",noWeek:"นอกภาคเรียน",
    posAt:"ที่",weekOf:"สัปดาห์ที่ {w}",
    lessonsLeft:"เหลืออีก {n} คาบวันนี้",allDone:"สอนครบแล้ววันนี้",nextTag:"ถัดไป",
    obsTitle:"นิเทศการสอน",obsToday:"วันนี้",obsTomorrow:"พรุ่งนี้",obsIn:"อีก {n} วัน",obsObservers:"ผู้นิเทศ",
    obsBannerToday:"วันนี้มีนิเทศการสอน",obsBannerTmr:"พรุ่งนี้มีนิเทศการสอน",obsTag:"นิเทศ",
    obsRoleHead:"หัวหน้าแผนก",obsRoleAcad:"ฝ่ายวิชาการ",obsRoleLevel:"ตัวแทนสายชั้น",obsRolePeer:"เพื่อนครู"
  }
};
const HUB_SUBJ_TH={"Integration":"บูรณาการ","English":"ภาษาอังกฤษ","Math":"คณิตศาสตร์","Science":"วิทยาศาสตร์",
  "Chinese":"ภาษาจีน","Phonics":"โฟนิกส์","Swimming":"ว่ายน้ำ","Outdoor":"กิจกรรมกลางแจ้ง","Music":"ดนตรี",
  "Love Reading":"รักการอ่าน","Skill Building":"เสริมทักษะ","Movement":"เคลื่อนไหวและจังหวะ",
  "Play & Learn":"เล่นและเรียนรู้","Play":"เล่นและเรียนรู้","STREAMSS":"STREAMSS"};
const HUB_POS_TH={"Front Gate (St. John Bldg)":"ประตูหน้าตึกยอห์น","Stairs":"บันได","Under the Banyan Tree":"ใต้ต้นไทร",
  "Walkway":"วอกเวย์","Screening – Field Gate":"คัดกรองประตูสนาม","Drop-off & Pick-up – Field Gate":"รับส่งเด็กประตูสนาม"};
const HUB_DAYS=["Monday","Tuesday","Wednesday","Thursday","Friday"];

function hubLang(){return S.hubLang==="th"?"th":"en";}
function T(k,vars){
  let s=(HUB_I18N[hubLang()]||HUB_I18N.en)[k];
  if(s===undefined)s=HUB_I18N.en[k]||k;
  if(vars)Object.keys(vars).forEach(v=>{s=s.replace("{"+v+"}",vars[v]);});
  return s;
}
function hubSub(s){return hubLang()==="th"&&HUB_SUBJ_TH[s]?HUB_SUBJ_TH[s]:s;}
function hubPos(p){return hubLang()==="th"&&HUB_POS_TH[p]?HUB_POS_TH[p]:p;}
function hubE(s){return escHtml(s==null?"":String(s));}
function hubLoc(){return hubLang()==="th"?"th-TH":"en-GB";}
function hubFmt(d,opts){try{return d.toLocaleDateString(hubLoc(),opts);}catch(e){return d.toDateString();}}
function hubDayName(d,short){return hubFmt(d,{weekday:short?"short":"long"});}

// ── DATE HELPERS (local time — avoids the UTC date bug before 07:00) ───────
function hubKey(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function hubParse(k){const[y,m,d]=k.split("-").map(Number);return new Date(y,m-1,d);}
function hubAddDays(d,n){const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()+n);return x;}
function hubEnDay(d){return["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][d.getDay()];}
function hubNowMins(){const n=new Date();return n.getHours()*60+n.getMinutes();}
function hubWeekOf(k){return SCHOOL_WEEKS.find(w=>k>=w.start&&k<=w.end)||null;}
function hubHolidayLabel(k){
  const e=getCalendarDay(k).find(x=>x.type==="holiday"||x.type==="break");
  return e?e.label:null;
}
function hubIsSchoolDay(d){
  const k=hubKey(d);const dow=d.getDay();
  if(dow===0||dow===6)return false;
  if(!hubWeekOf(k))return false;
  return !hubHolidayLabel(k);
}
function hubNextSchoolDay(from,includeFrom){
  for(let i=includeFrom?0:1;i<120;i++){const d=hubAddDays(from,i);if(hubIsSchoolDay(d))return d;}
  return null;
}
// Current school week, or the next one if we're between weeks
function hubCurWeek(){
  const k=hubKey(new Date());
  return hubWeekOf(k)||SCHOOL_WEEKS.find(w=>w.start>k)||SCHOOL_WEEKS[SCHOOL_WEEKS.length-1];
}
function hubWeekByOffset(off){
  const cur=hubCurWeek();const i=SCHOOL_WEEKS.indexOf(cur);
  return SCHOOL_WEEKS[Math.max(0,Math.min(SCHOOL_WEEKS.length-1,i+off))];
}
function hubSemLabel(w){return w?(w.sem.split("/")[0]==="S2"?"2":"1"):"";}

// ── PEOPLE ────────────────────────────────────────────────────────────────────
function hubNorm(n){return String(n||"").replace(/\*+/g,"").replace(/^(T\.|Miss|Mr\.|Ms\.|Mrs\.)\s*/i,"").trim().toLowerCase();}
function hubAllClasses(){return Object.keys(TIMETABLE).concat(Object.keys(TIMETABLE_NURSERY));}
let HUB_PEOPLE=null;
function hubPeople(){
  if(HUB_PEOPLE)return HUB_PEOPLE;
  const map={};
  const add=(name,cls)=>{
    if(!name)return;
    const clean=String(name).replace(/\*+/g,"").trim();
    const k=hubNorm(clean);if(!k)return;
    if(!map[k])map[k]={name:clean,key:k,classes:new Set()};
    if(cls)map[k].classes.add(cls);
  };
  hubAllClasses().forEach(cls=>{
    const tt=getTimetableForCls(cls)[cls]||{};
    Object.values(tt).forEach(ps=>(ps||[]).forEach(p=>{if(p&&p.teacher)add(p.teacher,cls);}));
  });
  Object.keys(TIMETABLE_HELP||{}).forEach(n=>add(n));
  MORNING_DUTY_ROTA.forEach(r=>{r.positions.forEach(p=>p.staff.forEach(s=>add(s)));r.lateduty.staff.forEach(s=>add(s));});
  MORNING_TALK_ROTA.forEach(r=>HUB_DAYS.forEach(d=>add(r[d])));
  HUB_PEOPLE=Object.values(map).map(p=>{
    const cl=[...p.classes];
    const thai=/^(Miss|Mr\.|Mrs\.)\s/.test(p.name);
    const role=cl.length===0?"":cl.length<=3?cl.join(", "):cl.slice(0,3).join(", ")+" +"+(cl.length-3);
    return {name:p.name,key:p.key,thai,role};
  }).sort((a,b)=>hubNorm(a.name).localeCompare(hubNorm(b.name)));
  return HUB_PEOPLE;
}
function hubMe(){
  if(!S.hubMe||S.hubMe==="__all")return null;
  return hubPeople().find(p=>p.key===hubNorm(S.hubMe))||null;
}
function hubIsMe(name){const m=hubMe();return !!m&&hubNorm(name)===m.key;}
function hubInitials(n){const w=String(n).replace(/[^A-Za-z\s]/g," ").trim().split(/\s+/).filter(Boolean);return ((w[0]||"")[0]+((w[1]||w[0]||"")[0]||"")).toUpperCase();}

// ── LESSONS ───────────────────────────────────────────────────────────────────
const HUB_INK={"#f59e0b":"#B45309","#06b6d4":"#0E7490","#14b8a6":"#0F766E","#16a34a":"#15803D",
  "#ec4899":"#BE185D","#f97316":"#C2410C","#0891b2":"#0E7490","#64748b":"#475569","#b45309":"#92400E"};
function hubInk(sub){const c=subColor(sub);return HUB_INK[c]||c;}
function hubTopic(sub,weekNum,cls){
  try{const t=getWeekTopic(sub,weekNum,cls);if(!t)return"";if(typeof t==="string")return t;if(/Integration/.test(sub)&&t.parts&&t.parts.length)return t.parts.join(" | ");return getTopicLabel(t,/Integration/.test(sub))||"";}
  catch(e){return"";}
}

// ── LESSON BUILDER LINKS (K1 all subjects; K2A/B and K3A/B Phonics) ───────────
// K2/K3 Phonics (K2_TOPICS / K3_TOPICS "Phonics"): Oxford Phonics World 2/3 lessons, matched by the words in the topic (2+ shared), "Unit N ... story/practice" -> that unit's story lesson, "Review N" -> Part 1, "Review N ... game/write/match" -> Part 2.
const HUB_OPW_VOC={"opw2_u1a":"cat ant yak ax","opw2_u1b":"ram jam yam dam","opw2_u1c":"fan man pan can","opw2_u2a":"dad pad bag rag","opw2_u2b":"cap map nap tap","opw2_u2c":"bat rat hat mat","opw2_u3a":"web egg vet ten","opw2_u3b":"jet net wet pet","opw2_u3c":"hen pen red bed","opw2_u4a":"hip ink zip in","opw2_u4b":"lip tip sip rip","opw2_u4c":"bib rib kid lid","opw2_u5a":"pin fin bin win","opw2_u5b":"fig wig big dig","opw2_u5c":"pit hit six mix","opw2_u6a":"fox log ox rod","opw2_u6b":"pot hot cot dot","opw2_u6c":"top mop hop pop","opw2_u7a":"sun up jug hug","opw2_u7b":"bug rug mug","opw2_u7c":"bud mud pup cup","opw2_u8a":"nut hut cut","opw2_u8b":"cub tub gum hum","opw2_u8c":"bun run fun","opw3_u1a":"tape cape cane mane","opw3_u1b":"game cake name lake","opw3_u1c":"gate wave skate cave","opw3_u2a":"kite pine ripe fine","opw3_u2b":"lime bike time hike","opw3_u2c":"five nine dive line","opw3_u3a":"home bone cone rope","opw3_u3b":"cube mute cute mule","opw3_u3c":"tube june tune rule","opw3_u4a":"rain nail tail wait","opw3_u4b":"bay day say pay","opw3_u4c":"sail mail hay may","opw3_u5a":"bee feet seed jeep","opw3_u5b":"leaf eat sea meat","opw3_u5c":"candy key happy money","opw3_u6a":"light night high right","opw3_u6b":"pie tie lie die","opw3_u6c":"spy sky cry my","opw3_u7a":"boat coat soap road","opw3_u7b":"bow row yellow pillow","opw3_u7c":"goat toad elbow window","opw3_u8a":"blue glue clue tuesday","opw3_u8b":"fruit suit new dew","opw3_u8c":"moon zoo food boot"};
function hubOpwId(lv,text){
  const t=String(text||"").toLowerCase(),b="opw"+lv;
  const u=t.match(/unit\s*(\d)\b[^|]*?(story|practice)/);if(u&&+u[1]>=1&&+u[1]<=8)return b+"_u"+u[1]+"d";
  const r=t.match(/review\s*(\d)/);if(r&&+r[1]>=1&&+r[1]<=4)return b+"_r"+r[1]+(/match|game|write/.test(t)?"b":"a");
  const ws=new Set(t.split(/[^a-z]+/).filter(Boolean));let best=null,bs=1;
  for(const k in HUB_OPW_VOC){if(k.indexOf(b+"_")!==0)continue;const n=HUB_OPW_VOC[k].split(" ").filter(w=>ws.has(w)).length;if(n>bs){bs=n;best=k;}}
  if(best&&/story/.test(t))best=best.slice(0,-1)+"d";
  return best;
}
const HUB_PP_LESSONS=[[/Unit 7\b.*Clothes/i,"pp1_u7a"],[/Unit 8\b.*pp\. 94-96/i,"pp1_u8a"],[/Unit 8\b.*pp\. 97-99/i,"pp1_u8b"],[/Unit 8\b.*pp\. 100-102/i,"pp1_u8c"],[/Unit 8\b.*pp\. 103-105/i,"pp1_u8d"],[/Unit 9\b.*pp\. 106-108/i,"pp1_u9a"],[/Unit 9\b.*pp\. 109-111/i,"pp1_u9b"],[/Unit 9\b.*pp\. 112-113/i,"pp1_u9c"],[/Unit 9\b.*pp\. 114-115/i,"pp1_u9d"]];
function hubLessonId(cls,sub,topic){
  const c=String(cls||"").trim(),sb=String(sub||""),tp=String(topic||"");
  if(/^K[1-3][AB]$/.test(c)&&/Integration/.test(sb)){ // Integration batch 1: Christmas (one lesson per level), Tools and Appliances (three per level)
    if(/Christmas and New Year/i.test(tp))return "xmas_k"+c[1];
    const ti=tp.match(/^Tools and Appliances ([1-3])\b/);if(ti)return "tools_k"+c[1]+"abc"[ti[1]-1];
  }
  if(/^K[23][AB]$/.test(c)){
    if(/Phonics/.test(sb))return tp?hubOpwId(c[1],tp):null;
    if(/English/.test(sb)){const m=tp.match(/\bU([1-9]) L([1-5])\b/);return m?"pp"+c[1]+"_u"+m[1]+"abcde"[m[2]-1]:null;} // "U7 L3 — title" = Pippa and Pop 2/3 unit 7 lesson 3
    return null; // other MLP K2/K3 subjects: not linked yet
  }
  if(!/^K1[AB]$/.test(c))return null; // IEP classes use other books
  if(!/English|Phonics|Integration|Science|Play|Math/.test(sb))return null;
  if(/Phonics/.test(sb)){const m=tp.match(/^Letter ([A-Z])\b/);if(m)return "phonics_"+m[1].toLowerCase();
    const r=tp.match(/^Review ([1-4])\b/);if(r)return "opw1_r"+r[1]+(/match/i.test(tp)?"b":"a");
    const us=tp.match(/^Unit ([1-8]) review \+ story/i);if(us)return "opw1_s"+us[1];
    const ls=tp.match(/^(ABC|DEF|GHI|JKL|MNO|PQR|STUV|WXYZ) Story/);if(ls)return "opw1_s"+(["ABC","DEF","GHI","JKL","MNO","PQR","STUV","WXYZ"].indexOf(ls[1])+1);
    return null;}
  if(/English/.test(sb)&&/Unit [0-9]/.test(tp)){const hit=HUB_PP_LESSONS.find(x=>x[0].test(tp));return hit?hit[1]:null;}
  if(/^The Weather\b/.test(tp))return "w8_weather";
  if(/^Sky and Space\b/.test(tp))return "w8_daynight";
  if(/^Stay Safe\b/.test(tp))return "w8_storm";
  if(/zoo/i.test(tp))return "zoo";
  if(/farm|animals/i.test(tp))return "farm";
  if(/weather|rainy|sunny|windy|cloudy|outdoors/i.test(tp))return "weather";
  if(/shape|circle|square|triangle/i.test(tp))return "shapes";
  if(/sense/i.test(tp))return "senses_obs";
  if(/seasons and natural disasters|\bsky\b|day and night/i.test(tp))return "sky";
  if(/classroom|things around|pencil|crayon|chair|table|bag|clock/i.test(tp))return "things";
  return null;
}
// A week topic can hold one part per lesson, split by " | ": "Tue: ..." parts go by weekday, plain parts go by the order of that class's lessons in the week.
function hubSeg(t,cls,sub,day,idx){t=String(t||"");if(t.indexOf(" | ")<0)return t;const parts=t.split(" | ").map(x=>x.trim());
  const dp=parts.find(p=>p.slice(0,4)===String(day).slice(0,3)+":");if(dp)return dp.slice(4).trim();
  if(parts.some(p=>/^(Mon|Tue|Wed|Thu|Fri):/.test(p)))return t;
  const tt=getTimetableForCls(cls)[cls]||{};let n=0;
  for(const d of HUB_DAYS){const arr=tt[d]||[];for(let i=0;i<arr.length;i++){const p=arr[i];if(!p||p.sub!==sub)continue;if(d===day&&i===idx)return parts[Math.min(n,parts.length-1)];n++;}}
  return t;}
// Builder page for a lesson (Lessons tab)
function hubLessonUrl(cls,sub,topic){const id=hubLessonId(cls,sub,topic);return id?LESSON_BUILDER_URL+"?t="+id:null;}
// Straight into the lesson player (Today, My week): 40-minute lesson, standard mix
function hubLessonPlay(cls,sub,topic){const id=hubLessonId(cls,sub,topic);return id?LESSON_BUILDER_URL+"player.html?m=ipdpc&min=40&s=1&t="+id:null;}
function hubOpenBuilder(ev,url){if(ev)ev.stopPropagation();window.open(url,"_blank","noopener");}
function hubLessons(name,dayName,weekNum){
  const key=hubNorm(name);const out=[];
  hubAllClasses().forEach(cls=>{
    const tt=getTimetableForCls(cls)[cls]||{};const periods=getPeriodsForCls(cls);
    (tt[dayName]||[]).forEach((p,i)=>{
      if(p&&periods[i]&&hubNorm(p.teacher)===key)
        out.push({cls,sub:p.sub,p:periods[i],idx:i,day:dayName,topic:hubSeg(hubTopic(p.sub,weekNum,cls),cls,p.sub,dayName,i)});
    });
  });
  Object.keys(TIMETABLE_HELP||{}).forEach(tn=>{
    if(hubNorm(tn)!==key)return;
    ((TIMETABLE_HELP[tn]||{})[dayName]||[]).forEach(slot=>{
      const periods=getPeriodsForCls(slot.cls);const i=periods.findIndex(pp=>pp.label===slot.period);
      if(i>-1)out.push({cls:slot.cls,sub:slot.sub,p:periods[i],idx:i,day:dayName,help:true,topic:""});
    });
  });
  out.sort((a,b)=>timeToMins(a.p.start)-timeToMins(b.p.start));
  // merge combined classes taught at the same time
  const merged=[];
  out.forEach(l=>{
    const prev=merged[merged.length-1];
    if(prev&&prev.p.start===l.p.start&&prev.sub===l.sub){prev.cls+=", "+l.cls;}
    else merged.push({...l});
  });
  return merged;
}

// ── DUTY & TALKS ──────────────────────────────────────────────────────────────
function hubMyDuty(){
  const m=hubMe();if(!m)return[];
  const out=[];
  MORNING_DUTY_ROTA.forEach(r=>r.positions.forEach(p=>{if(p.staff.some(s=>hubNorm(s)===m.key))out.push({r,pos:p.pos});}));
  return out;
}
function hubMyGateDays(){
  const m=hubMe();if(!m)return[];
  return HUB_DAYS.filter(d=>(LATE_DUTY_BY_DAY[d]||[]).some(s=>hubNorm(s)===m.key));
}
function hubDutyStatus(){
  const sw=hubCurWeek();const mine=hubMyDuty();
  if(!mine.length||!sw)return{none:true};
  const cur=mine.find(m=>m.r.weeks.includes(sw.week));
  let next=null;
  mine.forEach(m=>m.r.weeks.forEach(w=>{if(w>sw.week&&(!next||w<next.w))next={w,pos:m.pos};}));
  const nextWeek=next?SCHOOL_WEEKS.find(x=>x.week===next.w):null;
  return{cur,next,nextWeek};
}
function hubTalkOn(d){const r=getMorningTalkWeek(d);return r?r[hubEnDay(d)]:null;}
function hubMyNextTalk(){
  const m=hubMe();if(!m)return null;
  const start=new Date();const after=hubNowMins()>=8*60+30;
  for(let i=after?1:0;i<70;i++){
    const d=hubAddDays(start,i);
    if(!hubIsSchoolDay(d))continue;
    const n=hubTalkOn(d);
    if(n&&hubNorm(n)===m.key)return d;
  }
  return null;
}

// ── EVENTS ────────────────────────────────────────────────────────────────────
// ── SCHOOL NOTICES (data in js/notices.js, filled from the LINE groups) ───────
const HUB_NCAT={action:{k:"nAction",r:0},event:{k:"nEvent",r:1},rule:{k:"nRule",r:2},info:{k:"nInfo",r:3},ref:{k:"nRef",r:4}};
function hubNotices(){
  if(typeof NOTICES==="undefined")return [];
  const k=hubKey(new Date());
  return NOTICES.filter(n=>!n.until||n.until>=k).slice().sort((a,b)=>
    ((b.pin?1:0)-(a.pin?1:0))||((HUB_NCAT[a.cat]||{r:9}).r-(HUB_NCAT[b.cat]||{r:9}).r)||(a.posted<b.posted?1:a.posted>b.posted?-1:0));
}
function hubNoticesTop(n){
  const k=hubKey(new Date());
  const list=hubNotices().filter(x=>x.cat==="action"||x.cat==="event"||(x.posted&&(hubParse(k)-hubParse(x.posted))/86400000<=14));
  list.sort((a,b)=>{const ra=(HUB_NCAT[a.cat]||{r:9}).r,rb=(HUB_NCAT[b.cat]||{r:9}).r;if(ra!==rb)return ra-rb;
    const ua=a.until||"9999",ub=b.until||"9999";return ua<ub?-1:ua>ub?1:0;});
  return list.slice(0,n);
}
function hubNChip(cat){const c=HUB_NCAT[cat];return c?'<span class="hub-nchip '+cat+'">'+T(c.k)+'</span>':'';}
function hubNDate(k){return hubFmt(hubParse(k),{day:"numeric",month:"short"});}
function hubNBody(t){return hubE(t).split("\n").join("<br>");}
function hubDressFor(d){return (typeof DRESS_CODE!=="undefined"&&d)?(DRESS_CODE[hubEnDay(d)]||null):null;}
function hubDressTable(){
  if(typeof DRESS_CODE==="undefined")return "";
  const today=hubEnDay(new Date());
  const h=['<div class="hub-dress">'];
  Object.keys(DRESS_CODE).forEach(d=>{const x=DRESS_CODE[d];
    h.push('<div class="hub-drow'+(d===today?" today":"")+'"><span class="d">'+hubE(hubLang()==="th"?hubFmt(hubAddDays(new Date(2026,10,23),["Monday","Tuesday","Wednesday","Thursday","Friday"].indexOf(d)),{weekday:"short"}):d.slice(0,3))+'</span><span class="w"><b>'+hubE(x.wear)+'</b>'+(x.note?'<i>'+hubE(x.note)+'</i>':'')+'</span></div>');});
  if(typeof DRESS_CODE_FALLBACK!=="undefined")h.push('<div class="hub-dnote">'+hubE(DRESS_CODE_FALLBACK)+'</div>');
  h.push('</div>');
  return h.join("");
}
function hubNSetCat(c){S.hubNcat=c;render();}
// Lesson builder: a separate site (GitHub Pages) so new K1-K3 topics never need a dashboard deploy.
const LESSON_BUILDER_URL="https://westcott3-hub.github.io/kg-teacher-hub/";
function hubLessonsView(){
  const u=LESSON_BUILDER_URL,h=[];
  h.push('<section class="hub-greet"><h1>'+T("lessonsTitle")+'</h1><div class="sub">'+hubE(T("lessonsHelp"))+'</div></section>');
  h.push('<div class="hub-cols hub-lpage"><div class="hub-colA">');
  // My lessons this week that have a ready-made lesson
  const me=hubMe(),sw=hubCurWeek();
  if(me&&sw){
    const mon=hubParse(sw.start),todayK=hubKey(new Date()),rows=[];
    HUB_DAYS.forEach((d,i)=>{const dt=hubAddDays(mon,i),k=hubKey(dt);if(hubHolidayLabel(k))return;
      hubLessons(me.name,d,sw.week).forEach(l=>{if(l.help)return;const lu=hubLessonUrl(l.cls,l.sub,l.topic);if(lu&&/[?&]t=/.test(lu))rows.push({l,lu,dt,k,obs:hubObsMatch(l,k)});});});
    h.push('<section class="hub-card"><div class="hub-cardhd"><h2 class="hub-h2">'+T("lessonsWeek")+'</h2><span class="cnt">'+hubE(T("wk")+" "+dispWk(sw.week))+'</span></div>');
    if(!rows.length)h.push('<div class="hub-empty">'+T("lessonsNone")+'</div>');
    else{h.push('<div class="hub-ltip" style="margin:2px 0 6px">'+hubE(T("lessonsWeekHelp"))+'</div>');
      rows.forEach(r=>{const past=r.k<todayK;h.push('<div class="hub-lwk'+(r.obs?' obs':'')+(past?' past':'')+(r.k===todayK?' today':'')+'">'
        +'<span class="dd"><b>'+hubE(hubFmt(r.dt,{weekday:"short"}))+'</b><i>'+r.dt.getDate()+'</i></span>'
        +'<span class="bar" style="background:'+subColor(r.l.sub)+'"></span>'
        +'<span class="bd"><span class="sb" style="color:'+hubInk(r.l.sub)+'">'+hubE(hubSub(r.l.sub))+(r.obs?' <span class="hub-obstag">&#128065; '+T("obsLesson")+'</span>':'')+'</span>'
        +'<span class="mt">'+hubE(r.l.cls)+' · '+r.l.p.label+' · '+r.l.p.start+(r.l.topic?' · <span class="tp">'+hubE(r.l.topic)+'</span>':'')+'</span></span>'
        +'<span class="go"><a class="hub-btn" href="'+hubE(r.lu.replace(LESSON_BUILDER_URL,LESSON_BUILDER_URL+"player.html").replace("player.html?t=","player.html?m=ipdpc&min=40&s=1&t="))+'" target="_blank" rel="noopener">&#9654; '+T("openLessonBig")+'</a>'
        +'<a class="hub-btn sec" href="'+hubE(r.lu.replace(LESSON_BUILDER_URL,LESSON_BUILDER_URL+"plan.html").replace("plan.html?t=","plan.html?m=ipdpc&min=40&s=1&t="))+'" target="_blank" rel="noopener">'+T("lessonsPlan")+'</a></span></div>');});}
    h.push('</section>');
  }
  // Topics ready for K1
  const TOP=[["senses_obs","&#128065;&#65039;","Five Senses","My Five Senses"],["zoo","&#129409;","At the zoo","Zoo"],["farm","&#128004;","Farm animals","Farm"],["weather","&#9925;","Weather","Weather"],["things","&#9999;&#65039;","Things around us","Things"],["shapes","&#128311;","Shapes: flat and 3D","Shapes"],["pp1_u7a","&#128085;","Clothes (Pippa and Pop 1, Unit 7)","Clothes"],["pp1_u8a","&#128652;","Transport (Pippa and Pop 1, Unit 8)","Transport"],["sky","&#127769;","In the sky: sun, moon, stars, storms","Sky"],["phonics_a","&#128292;","Phonics: letters A–Z","Phonics"]];
  const PH=[["phonics_a","K1","OPW1 · A–Z, stories + reviews",42],["opw2_u1a","K2","OPW2 · short vowels",40],["opw3_u1a","K3","OPW3 · long vowels",40]];
  h.push('<section class="hub-card"><h2 class="hub-h2">'+T("lessonsPhon")+'</h2><div class="hub-ltop">'+PH.map(t=>'<a href="'+hubE(u)+'?t='+t[0]+'" target="_blank" rel="noopener"><span class="i">'+t[1]+'</span><span class="n">'+hubE(t[2])+' · '+hubE(T("lessonsPhonN",{n:t[3]}))+'</span></a>').join("")+'</div></section>');
  h.push('<section class="hub-card"><h2 class="hub-h2">'+T("lessonsTopics")+'</h2><div class="hub-ltop">'+TOP.map(t=>'<a href="'+hubE(u)+'?t='+t[0]+'" target="_blank" rel="noopener"><span class="i">'+t[1]+'</span><span class="n">'+hubE(t[2])+'</span></a>').join("")+'</div></section>');
  h.push('</div><div class="hub-colB">');
  h.push('<section class="hub-card hub-lessons"><a class="hub-btn hub-lbig" href="'+hubE(u)+'" target="_blank" rel="noopener">'+hubIcon("lessons",20)+' '+T("lessonsOpen")+'</a>');
  h.push('<div class="hub-lklv">'+["K1","K2","K3"].map(l=>'<a class="hub-lgo" href="'+hubE(u)+'?l='+l+'" target="_blank" rel="noopener">'+hubE(T("lessonsLevel",{l:l}))+'</a>').join("")+'</div>');
  h.push('<div class="hub-ltip">'+hubE(T("lessonsTip"))+'</div></section>');
  h.push('<section class="hub-card"><h2 class="hub-h2">'+T("lessonsHow")+'</h2><ol class="hub-lhow">'+[1,2,3].map(i=>'<li><b>'+i+'</b><span>'+hubE(T("lessonsStep"+i))+'</span></li>').join("")+'</ol></section>');
  h.push('</div></div>');
  return h.join("");
}
function hubNoticesView(){
  const all=hubNotices();
  const cat=S.hubNcat&&S.hubNcat!=="all"?S.hubNcat:"all";
  const list=cat==="all"?all:all.filter(n=>n.cat===cat);
  const h=[];
  h.push('<div class="hub-cols"><div class="hub-colA">');
  h.push('<section class="hub-greet"><h1>'+T("schoolNotices")+'</h1><div class="sub">'+hubE(T("nSource",{d:typeof NOTICES_UPDATED!=="undefined"?hubFmt(hubParse(NOTICES_UPDATED),{day:"numeric",month:"long",year:"numeric"}):"—"}))+'</div></section>');
  h.push('<div class="hub-nfilter" role="group">');
  [["all","nAll"]].concat(Object.keys(HUB_NCAT).map(c=>[c,HUB_NCAT[c].k])).forEach(([c,lab])=>{
    const n=c==="all"?all.length:all.filter(x=>x.cat===c).length;
    if(c!=="all"&&!n)return;
    h.push('<button class="'+(cat===c?"on":"")+'" onclick="hubNSetCat(\''+c+'\')">'+T(lab)+' <span>'+n+'</span></button>');
  });
  h.push('</div>');
  if(!list.length)h.push('<section class="hub-card"><div class="hub-empty">'+T("noNotices")+'</div></section>');
  list.forEach(n=>{
    h.push('<article class="hub-card hub-notice '+hubE(n.cat)+'">');
    h.push('<div class="hub-nhd">'+hubNChip(n.cat)+'<span class="meta">'+hubE(n.src||"")+(n.posted?' · '+hubE(T("posted",{d:hubNDate(n.posted)})):'')+'</span></div>');
    h.push('<h3 class="hub-ntitle">'+hubE(n.title)+'</h3>');
    h.push('<p class="hub-nbody">'+hubNBody(n.body||"")+'</p>');
    if(n.id===5)h.push(hubDressTable());
    if(n.until||n.link){h.push('<div class="hub-nfoot">'+(n.until?'<span class="u">'+hubE(T("until",{d:hubNDate(n.until)}))+'</span>':'<span></span>')
      +(n.link&&/^https:\/\//.test(n.link)?'<a class="hub-link" href="'+hubE(n.link)+'" target="_blank" rel="noopener">'+T("openLink")+' &rarr;</a>':'')+'</div>');}
    h.push('</article>');
  });
  h.push('</div><div class="hub-colB">');
  h.push('<section class="hub-card"><h2 class="hub-h2">'+T("weeklyDress")+'</h2>'+hubDressTable()+'</section>');
  h.push('</div></div>');
  return h.join("");
}

function hubUpcoming(n){
  const today=hubKey(new Date());const all=[];
  Object.values(SCHOOL_CALENDAR).forEach(m=>[...(m.holidays||[]),...(m.events||[])].forEach(e=>{if(e.date>=today)all.push(e);}));
  all.sort((a,b)=>a.date<b.date?-1:a.date>b.date?1:0);
  const groups=[];
  all.forEach(e=>{
    const g=groups[groups.length-1];
    if(g&&g.label===e.label&&(hubParse(e.date)-hubParse(g.end))/86400000<=3){g.end=e.date;}
    else groups.push({label:e.label,start:e.date,end:e.date,type:e.type});
  });
  return groups.filter(g=>!/working day|Classes Resume/i.test(g.label)||/Grade Release|Home Coming|Parents/i.test(g.label)).slice(0,n);
}
function hubRange(g){
  const a=hubParse(g.start),b=hubParse(g.end);
  if(g.start===g.end)return hubFmt(a,{day:"numeric",month:"short"});
  if(a.getMonth()===b.getMonth())return a.getDate()+"–"+hubFmt(b,{day:"numeric",month:"short"});
  return hubFmt(a,{day:"numeric",month:"short"})+" – "+hubFmt(b,{day:"numeric",month:"short"});
}

// ── ICONS ─────────────────────────────────────────────────────────────────────
const HUB_IC={
  today:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  week:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  duty:'<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
  classes:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  resources:'<path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
  lessons:'<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8M12 17v4M10 8.5l5 2.5-5 2.5z"/>',
  leaf:'<path d="M12 22V12"/><path d="M12 12C12 8 9 5 4 5c0 5 3 7 8 7z"/><path d="M12 12c0-3 2.5-6 7-6 0 4.5-2.5 6-7 6z"/>',
  check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  bell:'<path d="M3 11l18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  left:'<path d="M15 18l-6-6 6-6"/>',right:'<path d="M9 18l6-6-6-6"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>'
};
function hubIcon(n,size,color,sw){
  return '<svg width="'+(size||20)+'" height="'+(size||20)+'" viewBox="0 0 24 24" fill="none" stroke="'+(color||"currentColor")+'" stroke-width="'+(sw||2)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+HUB_IC[n]+'</svg>';
}

// ── ACTIONS ───────────────────────────────────────────────────────────────────
function hubSave(){
  try{localStorage.setItem("hubState",JSON.stringify({me:S.hubMe||null,lang:S.hubLang||"en",tab:S.hubTab||"today"}));}catch(e){}
}
function hubGo(tab){
  S.hubTab=tab;S.popup=null;
  if(tab==="classes"){S.tab="timetable";}
  if(tab==="resources"){S.tab="resources";}
  if(tab==="week"){S.hubWkOff=0;S.hubDay=null;}
  hubSave();render();
  try{window.scrollTo(0,0);}catch(e){}
}
function hubSetLang(l){S.hubLang=l;hubSave();render();}
function hubPick(i){
  const p=hubPeople()[i];if(!p)return;
  S.hubMe=p.name;S.hubPicking=false;S.hubTab="today";
  // keep legacy teacher view in step when this person is in TEACHERS
  const t=(typeof TEACHERS!=="undefined")&&TEACHERS.find(x=>hubNorm(x.full)===p.key);
  if(t)S.tmTeacher=t.id;
  hubSave();render();try{window.scrollTo(0,0);}catch(e){}
}
function hubBrowseAll(){S.hubMe="__all";S.hubPicking=false;S.hubTab="classes";S.tab="timetable";hubSave();render();}
function hubOpenPicker(){S.hubPicking=true;render();try{window.scrollTo(0,0);}catch(e){}}
function hubClosePicker(){S.hubPicking=false;render();}
function hubFilter(v){
  const q=String(v||"").trim().toLowerCase();
  document.querySelectorAll("[data-hubname]").forEach(el=>{
    el.style.display=!q||el.getAttribute("data-hubname").indexOf(q)>-1?"":"none";
  });
  document.querySelectorAll("[data-hubgroup]").forEach(g=>{
    const any=[...g.querySelectorAll("[data-hubname]")].some(el=>el.style.display!=="none");
    g.style.display=any?"":"none";
  });
}
function hubOpenLesson(cls,idx,day){
  const period=((getTimetableForCls(cls)[cls]||{})[day]||[])[idx];
  const p=getPeriodsForCls(cls)[idx];
  if(!period||!p)return;
  S.cls=cls;
  S.popup={type:"period",cls,periodIdx:idx,day,period,p};
  render();
}
function hubOpenRes(sub,cls){
  const c=String(cls||"").split(",")[0].trim();
  const m=c.match(/^K(\d)/);
  if(m){S.resLevel="K"+m[1];S.resProg=c.indexOf("/")>-1?"IEP":"MLP";}
  const has=(DB.resources||[]).some(r=>(r.prog||"MLP")===S.resProg&&(r.level||"K1")===S.resLevel&&r.subject===sub);
  S.resSub=has?sub:"All";
  hubGo("resources");
}
function hubWk(delta){S.hubWkOff=delta===0?0:(S.hubWkOff||0)+delta;S.hubDay=null;render();}
function hubSelDay(d){S.hubDay=d;render();}

// ── HEADER & NAV ──────────────────────────────────────────────────────────────
function hubLogo(size){
  const s=size||40;
  return '<span class="hub-logo" style="width:'+s+'px;height:'+s+'px">'
    +'<img src="'+SCHOOL_LOGO+'" alt="" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\'">'
    +'<span class="hub-logo-fb" style="display:none">ACS</span></span>';
}
function hubHeader(){
  const now=new Date();const k=hubKey(now);
  // weekends belong to the week just finished; a break shows its label
  const w=hubWeekOf(k)||hubWeekOf(hubKey(hubAddDays(now,-((now.getDay()+6)%7))));
  const brk=!w?hubHolidayLabel(k):null;
  const th=w?getIntegrationTheme(w.week):null;
  const me=hubMe();
  const syncCls=S.syncStatus==="ok"?"sync-ok":S.syncStatus==="ing"?"sync-ing":"sync-err";
  const h=[];
  h.push('<header class="hub-hdr"><div class="hub-hdr-in">');
  h.push('<div class="hub-brand">'+hubLogo(40)+'<div><div class="t1">KG Teacher Hub</div><div class="t2">Assumption College Sriracha</div></div></div>');
  h.push('<div class="hub-ctx">');
  h.push('<span class="hub-date">'+hubE(hubFmt(now,{weekday:"long",day:"numeric",month:"long"}))+'</span>');
  if(w)h.push('<span class="hub-chip">'+(hubLang()==="th"?"ภาคเรียนที่ "+hubSemLabel(w)+" · สัปดาห์ที่ "+dispWk(w.week):"S"+hubSemLabel(w)+" · "+T("wk")+" "+dispWk(w.week))+'</span>');
  else h.push('<span class="hub-chip">'+hubE(brk||T("noWeek"))+'</span>');
  if(th)h.push('<span class="hub-chip hub-chip-int"><span class="lbl">'+T("integration")+'</span> '+hubE(th)+'</span>');
  h.push('</div>');
  h.push('<div class="hub-act">');
  h.push('<div class="hub-lang" role="group" aria-label="Language"><button class="'+(hubLang()==="en"?"on":"")+'" onclick="hubSetLang(\'en\')">EN</button><button class="'+(hubLang()==="th"?"on":"")+'" onclick="hubSetLang(\'th\')">ไทย</button></div>');
  h.push('<button class="hub-me" onclick="hubOpenPicker()" aria-label="'+T("switchTeacher")+'" title="'+T("switchTeacher")+'"><span class="hub-av">'+(me?hubE(hubInitials(me.name)):hubIcon("classes",16))+'</span><span class="nm">'+(me?hubE(me.name):T("everyone"))+'</span></button>');
  h.push('<div class="hub-clock-wrap"><div id="header-clock" class="hub-clock">'+nowTimeStr()+'</div><div class="hub-sync"><span class="sync-dot '+syncCls+'"></span>'+(S.syncStatus==="ok"?"LIVE":S.syncStatus==="ing"?"SYNC":"ERR")+'</div></div>');
  h.push('</div></div>');
  h.push(hubTopNav());
  h.push('</header>');
  return h.join("");
}
function hubTabs(){
  const me=hubMe();
  const tabs=[["today",T("today"),T("today")],["week",T("week"),T("weekShort")],["duty",T("duty"),T("dutyShort")],["classes",T("classes"),T("classesShort")],["resources",T("resources"),T("resources")],["lessons",T("lessons"),T("lessons")]];
  return me?tabs:tabs.filter(t=>t[0]!=="week");
}
function hubTopNav(){
  return '<nav class="hub-tnav" aria-label="Main">'+hubTabs().map(t=>'<button class="'+(S.hubTab===t[0]?"on":"")+'" '+(S.hubTab===t[0]?'aria-current="page" ':'')+'onclick="hubGo(\''+t[0]+'\')">'+t[1]+'</button>').join("")+'</nav>';
}
function hubBottomNav(){
  const tabs=hubTabs();
  return '<nav class="hub-bnav" style="grid-template-columns:repeat('+tabs.length+',minmax(0,1fr))" aria-label="Main">'+tabs.map(t=>'<button class="'+(S.hubTab===t[0]?"on":"")+'" '+(S.hubTab===t[0]?'aria-current="page" ':'')+'onclick="hubGo(\''+t[0]+'\')">'+hubIcon(t[0],22,null,S.hubTab===t[0]?2.3:2)+'<span>'+t[2]+'</span></button>').join("")+'</nav>';
}

// ── WELCOME / PICKER ──────────────────────────────────────────────────────────
function hubMotto(){
  return '<footer class="hub-motto" aria-label="School motto"><span class="m1">Labor omnia vincit</span><span class="m2">Work conquers all</span><span class="m3">Empowering Learning Through AI &amp; Innovation, for Student Well-Being</span></footer>';
}
function hubWelcome(){
  const ppl=hubPeople();const cur=hubMe();
  const h=[];
  h.push('<div class="hub-welcome"><div class="hub-welcome-in">');
  h.push('<div class="hub-wtop">'+hubLogo(52));
  h.push('<div class="hub-lang" role="group" aria-label="Language"><button class="'+(hubLang()==="en"?"on":"")+'" onclick="hubSetLang(\'en\')">English</button><button class="'+(hubLang()==="th"?"on":"")+'" onclick="hubSetLang(\'th\')">ภาษาไทย</button></div></div>');
  h.push('<h1 class="hub-wh1">'+T("welcome")+'</h1><p class="hub-wp">'+T("welcomeSub")+'</p>');
  h.push('<label class="hub-lbl" for="hub-search">'+T("findName")+'</label>');
  h.push('<div class="hub-search">'+hubIcon("search",18,"#5F6368")+'<input id="hub-search" type="search" autocomplete="off" placeholder="'+T("typeName")+'" oninput="hubFilter(this.value)"></div>');
  [[false,T("foreign")],[true,T("thai")]].forEach(([isThai,label])=>{
    const grp=ppl.map((p,i)=>({p,i})).filter(x=>x.p.thai===isThai);
    if(!grp.length)return;
    h.push('<div data-hubgroup="1"><div class="hub-grp">'+label+'</div><div class="hub-plist">');
    grp.forEach(({p,i})=>{
      const sel=cur&&cur.key===p.key;
      h.push('<button class="hub-person'+(sel?" sel":"")+'" data-hubname="'+hubE(p.name.toLowerCase())+'" onclick="hubPick('+i+')">'
        +'<span class="hub-av lg">'+hubE(hubInitials(p.name))+'</span>'
        +'<span class="who"><span class="n">'+hubE(p.name)+'</span>'+(p.role?'<span class="r">'+hubE(p.role)+'</span>':'')+'</span>'
        +(sel?hubIcon("check",20,"var(--red)",2.6):'')+'</button>');
    });
    h.push('</div></div>');
  });
  h.push('<div class="hub-wfoot"><button class="hub-link" onclick="hubBrowseAll()">'+T("justBrowsing")+'</button>');
  if(S.hubMe)h.push('<button class="hub-btn sec" onclick="hubClosePicker()">✕</button>');
  h.push('</div><p class="hub-hint">'+T("switchHint")+'</p>');
  h.push('</div></div>');
  return h.join("");
}

// ── TODAY ─────────────────────────────────────────────────────────────────────
// ── OBSERVATIONS (private: only the selected teacher sees theirs) ──────────────
function hubMyObs(){
  const me=hubMe();if(!me||typeof OBSERVATIONS==="undefined")return [];
  const t=TEACHERS.find(x=>hubNorm(x.full)===me.key);if(!t)return [];
  return OBSERVATIONS.filter(o=>o.teacherId===t.id&&o.observers).sort((a,b)=>a.date<b.date?-1:1);
}
function hubObsMatch(l,k){
  const o=hubMyObs().find(x=>x.date===k);if(!o)return null;
  const pn=parseInt(String(l.p.label).replace("P",""),10);
  const clsOk=o.cls==="*"||String(l.cls).split(",").map(s=>s.trim()).includes(o.cls);
  return clsOk&&o.periods.includes(pn)?o:null;
}
function hubObsWhen(o){
  const n=Math.round((hubParse(o.date)-hubParse(hubKey(new Date())))/864e5);
  return {n,txt:n===0?T("obsToday"):n===1?T("obsTomorrow"):T("obsIn",{n})};
}
function hubObsSlot(o){
  const pc=getPeriodsForCls(o.cls==="*"?"N1":o.cls);
  const ps=o.periods.map(p=>pc[p-1]).filter(Boolean);
  return {per:o.periods.map(p=>"P"+p).join(" & "),time:ps.length?ps[0].start+"–"+ps[ps.length-1].end:"",cls:o.clsLabel||o.cls};
}
function hubObsPeople(o){
  const roles=[T("obsRoleHead"),T("obsRoleAcad"),T("obsRoleLevel"),T("obsRolePeer")];
  const en=typeof OBS_NAMES_EN!=="undefined"?OBS_NAMES_EN:{};
  return '<span class="hub-obsppl">'+o.observers.map((n,i)=>'<span class="r">'+hubE(roles[i]||"")+'</span><span class="n">'+(hubLang()==="th"||!en[n]?hubE(n):hubE(en[n])+'<i>'+hubE(n)+'</i>')+'</span>').join("")+'</span>';
}
function hubObsToggle(){S.hubObsOpen=!S.hubObsOpen;render();}
function hubLessonRow(l,state,showDay,obs){
  const ink=hubInk(l.sub);
  const tag=state==="now"?'<span class="hub-tag now">'+T("now").toUpperCase()+'</span>':state==="next"?'<span class="hub-tag next">'+T("nextTag")+'</span>':'';
  const meta=[hubE(l.cls),l.p.label,l.help?T("help"):""].filter(Boolean).join(" · ");
  const click=l.help?'':' onclick="hubOpenLesson(\''+l.cls.split(",")[0].trim()+'\','+l.idx+',\''+l.day+'\')"';
  return '<button class="hub-lrow'+(obs?" isobs":"")+(state==="done"?" done":"")+(state==="now"?" isnow":"")+'"'+click+'>'
    +'<span class="tm"><b>'+l.p.start+'</b><i>'+l.p.end+'</i></span>'
    +'<span class="bar" style="background:'+subColor(l.sub)+'"></span>'
    +'<span class="bd"><span class="sb" style="color:'+ink+'">'+hubE(hubSub(l.sub))+'</span>'
    +'<span class="mt">'+meta+(l.topic?' · <span class="tp">'+hubE(l.topic)+'</span>':'')+'</span></span>'
    +(obs?'<span class="hub-tag obs">&#128065; '+T("obsTag")+'</span>':'')+tag
    +(function(){const u=l.help?null:hubLessonPlay(l.cls,l.sub,l.topic);return u?'<span class="hub-lbtn" role="link" tabindex="0" onclick="hubOpenBuilder(event,\''+u+'\')">&#9654; '+T("lessonBtn")+'</span>':'';})()+'</button>';
}
function hubToday(){
  const me=hubMe();const now=new Date();const nowM=hubNowMins();
  const k=hubKey(now);const sw=hubCurWeek();
  const isSchool=hubIsSchoolDay(now);
  const hol=hubHolidayLabel(k);
  const dow=now.getDay();
  const hr=now.getHours();
  const greet=hr<12?T("goodMorning"):hr<17?T("goodAfternoon"):T("goodEvening");
  const h=[];
  h.push('<div class="hub-cols"><div class="hub-colA">');
  // Greeting
  h.push('<section class="hub-greet"><h1>'+greet+(me?', '+hubE(me.name):'')+'</h1><div class="sub">'
    +hubE(hubFmt(now,{weekday:"long",day:"numeric",month:"long"}))
    +(sw&&hubWeekOf(k)?' · '+(hubLang()==="th"?"ภาคเรียนที่ "+hubSemLabel(sw)+" · สัปดาห์ที่ "+dispWk(sw.week):T("semester")+" "+hubSemLabel(sw)+" · "+T("wk")+" "+dispWk(sw.week)):'')+'</div></section>');
  // Integration
  const th=sw?getIntegrationTheme(sw.week):null;
  if(th){
    h.push('<section class="hub-int">'+hubIcon("leaf",22,"#1D4ED8")+'<div class="b"><div class="hub-eyebrow" style="color:#1D4ED8">'+T("integTopic")+'</div><div class="v">'+hubE(th)+'</div></div><div class="w">'+(hubWeekOf(k)?'':hubE(T("weekOf",{w:dispWk(sw.week)})))+'</div></section>');
  }
  // No-school banner
  let showDate=now;let showingNext=false;
  if(!isSchool){
    const nd=hubNextSchoolDay(now,false);
    const why=hol||(dow===0||dow===6?T("weekend"):T("noSchool"));
    h.push('<section class="hub-banner">'+hubIcon("sun",20,"#8A5A00")+'<div><b>'+(hol?T("noSchool"):hubE(why))+'</b>'+(hol?'<div>'+hubE(hol)+'</div>':'')
      +(nd?'<div>'+T("nextSchoolDay")+': '+hubE(hubFmt(nd,{weekday:"long",day:"numeric",month:"short"}))+'</div>':'')+'</div></section>');
    if(nd){showDate=nd;showingNext=true;}
  }
  if(me){
    const showWeek=hubWeekOf(hubKey(showDate));
    const lessons=hubLessons(me.name,hubEnDay(showDate),showWeek?showWeek.week:null);
    // Observation banner (today / tomorrow)
    {const _o=hubMyObs().find(x=>{const n=hubObsWhen(x).n;return n===0||n===1;});
     if(_o){const w=hubObsWhen(_o),sl=hubObsSlot(_o);
       h.push('<section class="hub-banner hub-obsban"><span style="font-size:20px;line-height:1">&#128065;</span><div><b>'+(w.n===0?T("obsBannerToday"):T("obsBannerTmr"))+'</b><div>'+sl.per+(sl.time?' · '+sl.time:'')+' · '+hubE(sl.cls)+'</div></div></section>');}}
    // Hero
    if(!showingNext&&isSchool){
      const cur=lessons.find(l=>timeToMins(l.p.start)<=nowM&&nowM<timeToMins(l.p.end));
      const nxt=lessons.find(l=>timeToMins(l.p.start)>nowM);
      const hero=cur||nxt;
      if(hero){
        const isNow=hero===cur;
        const mins=isNow?timeToMins(hero.p.end)-nowM:timeToMins(hero.p.start)-nowM;
        h.push('<section class="hub-card hub-hero">');
        h.push('<div class="top"><span class="hub-eyebrow" style="color:var(--red)">'+(isNow?T("nowTeaching")+' · '+T("endsIn",{n:mins}):T("nextLesson")+' · '+T("inMin",{n:mins}))+'</span><span class="tm">'+hero.p.start+' – '+hero.p.end+'</span></div>');
        h.push('<div class="main"><span class="bar" style="background:'+subColor(hero.sub)+'"></span><div><div class="sb" style="color:'+hubInk(hero.sub)+'">'+hubE(hubSub(hero.sub))+'</div><div class="mt">'+hubE(hero.cls)+' · '+T("period")+' '+hero.p.label.replace("P","")+(hero.topic?' · '+hubE(hero.topic):'')+'</div></div></div>');
        const _hu=hero.help?null:hubLessonPlay(hero.cls,hero.sub,hero.topic);
        h.push('<div class="acts">'+(_hu?'<button class="hub-btn" onclick="hubOpenBuilder(event,\''+_hu+'\')">&#9654; '+T("openLessonBig")+'</button>':'')+'<button class="hub-btn'+(_hu?' sec':'')+'" onclick="hubOpenRes(\''+hero.sub.replace(/'/g,"")+'\',\''+hero.cls+'\')">'+T("openResources")+'</button>'
          +(hero.help?'':'<button class="hub-btn sec" onclick="hubOpenLesson(\''+hero.cls.split(",")[0].trim()+'\','+hero.idx+',\''+hero.day+'\')">'+T("details")+'</button>')+'</div>');
        h.push('</section>');
      } else if(lessons.length){
        h.push('<section class="hub-card hub-done">'+hubIcon("check",22,"#1E7A46",2.4)+'<b>'+T("noMoreLessons")+'</b></section>');
      }
    }
    // Lesson list
    const title=showingNext?T("myLessonsOn",{d:hubFmt(showDate,{weekday:"long",day:"numeric",month:"short"})}):T("myLessonsToday");
    h.push('<section class="hub-card"><div class="hub-cardhd"><h2 class="hub-h2">'+hubE(title)+'</h2><span class="cnt">'+(lessons.length===1?T("lessonN"):T("lessonsN",{n:lessons.length}))+'</span></div>');
    if(!lessons.length)h.push('<div class="hub-empty">'+T("noLessonsDay")+'</div>');
    else{
      let marked=false;
      lessons.forEach(l=>{
        let st="";
        if(!showingNext&&isSchool){
          const s=timeToMins(l.p.start),e=timeToMins(l.p.end);
          if(e<=nowM)st="done";else if(s<=nowM)st="now";else if(!marked){st="next";}
          if(st==="now"||st==="next")marked=true;
        }
        h.push(hubLessonRow(l,st,false,hubObsMatch(l,hubKey(showDate))));
      });
    }
    h.push('<button class="hub-more" onclick="hubGo(\'week\')">'+T("seeWeek")+' '+hubIcon("right",16)+'</button>');
    h.push('</section>');
  }
  h.push('</div><div class="hub-colB">');
  // Duty + talk tiles
  h.push(hubDutyTiles());
  // Gate duty today
  if(isSchool){
    const gate=LATE_DUTY_BY_DAY[hubEnDay(now)]||[];
    if(gate.length){
      const mine=gate.some(s=>hubIsMe(s));
      h.push('<section class="hub-card hub-gate'+(mine?" mine":"")+'"><div class="hub-eyebrow">'+(mine?T("gateDutyYou"):T("gateDutyToday"))+' · 07:55–08:25</div><div class="v">'+gate.map(s=>hubIsMe(s)?'<b>'+hubE(s)+'</b>':hubE(s)).join(", ")+'</div></section>');
    }
  }
  // School notices (from LINE)
  if(typeof NOTICES!=="undefined"){
    const top=hubNoticesTop(3);
    h.push('<section class="hub-card hub-ncard"><div class="hub-cardhd"><h2 class="hub-h2">'+T("schoolNotices")+'</h2><button class="hub-link" onclick="hubGo(\'notices\')">'+T("seeAll")+' ('+hubNotices().length+')</button></div>');
    if(!top.length)h.push('<div class="hub-empty">'+T("noNotices")+'</div>');
    top.forEach(n=>h.push('<button class="hub-nrow" onclick="hubGo(\'notices\')">'+hubNChip(n.cat)+'<span class="t">'+hubE(n.title)+(n.until?'<span class="u">'+hubE(T("until",{d:hubNDate(n.until)}))+'</span>':'')+'</span></button>'));
    h.push('</section>');
  }
  // Coming up
  const ev=hubUpcoming(5);
  if(ev.length){
    h.push('<section class="hub-card"><h2 class="hub-h2">'+T("comingUp")+'</h2>');
    ev.forEach(g=>{
      const d=hubParse(g.start);
      const off=g.type==="holiday"||g.type==="break";
      h.push('<div class="hub-ev"><span class="dt'+(off?" off":"")+'"><i>'+hubE(hubFmt(d,{month:"short"}).toUpperCase())+'</i><b>'+d.getDate()+'</b></span><span class="lb">'+hubE(g.label)+(g.start!==g.end?'<span class="rg">'+hubE(hubRange(g))+'</span>':'')+'</span></div>');
    });
    h.push('</section>');
  }
  // Announcements
  const anns=DB.announcements||[];
  h.push('<section class="hub-card hub-ann"><div class="hub-cardhd"><h2 class="hub-h2" style="color:#5C3D00">'+T("announcements")+'</h2><button class="hub-link" onclick="S.popup={type:\'assembly\'};render()">'+(anns.length?T("manage"):T("addAnn"))+'</button></div>');
  if(!anns.length)h.push('<div class="hub-empty" style="color:#7A5A1A">'+T("noAnnouncements")+'</div>');
  else anns.slice(-4).reverse().forEach(a=>h.push('<div class="hub-annrow">'+hubIcon("bell",16,"#8A5A00")+'<span>'+hubE(a.text)+'</span></div>'));
  h.push('</section>');
  h.push('</div></div>');
  return h.join("");
}
function hubDutyTiles(){
  const me=hubMe();const now=new Date();
  const sw=hubCurWeek();
  const h=['<section class="hub-tiles">'];
  // Duty tile
  if(me){
    const st=hubDutyStatus();
    let v,s,cls="";
    if(st.none){v=T("morningDuty");s=T("notOnRota");cls="muted";}
    else if(st.cur){v=T("onDutyThisWeek");s=hubE(hubPos(st.cur.pos));cls="on";}
    else{v=T("offThisWeek");s=st.nextWeek?T("next")+': '+T("wk")+' '+dispWk(st.nextWeek.week)+' · '+hubE(hubFmt(hubParse(st.nextWeek.start),{day:"numeric",month:"short"})):'';cls="off";}
    h.push('<button class="hub-tile '+cls+'" onclick="hubGo(\'duty\')"><span class="hub-eyebrow">'+T("morningDuty")+'</span><span class="v">'+v+'</span><span class="s">'+s+'</span></button>');
  } else {
    const r=sw?getDutyRota(sw.week):null;
    h.push('<button class="hub-tile" onclick="hubGo(\'duty\')"><span class="hub-eyebrow">'+T("morningDuty")+'</span><span class="v">'+(r?T("rota")+' '+r.rota:'—')+'</span><span class="s">'+(sw?T("wk")+' '+dispWk(sw.week):'')+'</span></button>');
  }
  // Talk tile
  const talkDay=hubIsSchoolDay(now)?now:hubNextSchoolDay(now,false);
  const todayTalk=talkDay?hubTalkOn(talkDay):null;
  if(me){
    const nt=hubMyNextTalk();
    const isToday=nt&&hubKey(nt)===hubKey(now);
    h.push('<button class="hub-tile'+(isToday?" on":"")+'" onclick="hubGo(\'duty\')"><span class="hub-eyebrow">'+T("morningTalk")+'</span><span class="v">'+(nt?(isToday?T("today"):hubE(hubFmt(nt,{weekday:"short",day:"numeric",month:"short"}))):T("notOnTalk"))+'</span><span class="s">'+(todayTalk&&talkDay?(hubKey(talkDay)===hubKey(now)?T("todaySpeaker"):hubE(hubDayName(talkDay,true)))+': '+hubE(todayTalk):'')+'</span></button>');
  } else {
    h.push('<button class="hub-tile" onclick="hubGo(\'duty\')"><span class="hub-eyebrow">'+T("morningTalk")+'</span><span class="v">'+hubE(todayTalk||"—")+'</span><span class="s">'+(talkDay?hubE(hubFmt(talkDay,{weekday:"long"})):"")+'</span></button>');
  }
  // Observation tile (shows up to 28 days before, hidden after the day)
  if(me){
    const _o=hubMyObs().find(x=>{const n=hubObsWhen(x).n;return n>=0&&n<=28;});
    if(_o){const w=hubObsWhen(_o),sl=hubObsSlot(_o);
      h.push('<button class="hub-tile hub-obstile'+(w.n<=1?" soon":"")+'" onclick="hubObsToggle()"><span class="hub-eyebrow">&#128065; '+T("obsTitle")+' · '+hubE(w.txt)+'</span><span class="v">'+hubE(hubFmt(hubParse(_o.date),{weekday:"short",day:"numeric",month:"short"}))+'</span><span class="s">'+sl.per+(sl.time?' · '+sl.time:'')+' · '+hubE(sl.cls)+'</span>'+(S.hubObsOpen?'<span class="hub-obsdet"><span class="hub-eyebrow">'+T("obsObservers")+'</span>'+hubObsPeople(_o)+'</span>':'<span class="more">'+T("obsObservers")+' &#9662;</span>')+'</button>');}
  }
  // Dress code tile (today, or next school day)
  {const dd=hubIsSchoolDay(now)?now:hubNextSchoolDay(now,false);const dc=hubDressFor(dd);
   if(dc){const isT=hubKey(dd)===hubKey(now);
     h.push('<button class="hub-tile hub-dresstile" onclick="hubGo(\'notices\')"><span class="hub-eyebrow">'+T("dressCode")+' · '+(isT?T("today"):hubE(hubFmt(dd,{weekday:"short"})))+'</span><span class="v">'+hubE(dc.wear)+'</span><span class="s">'+hubE(dc.note||"")+'</span></button>');}}
  h.push('</section>');
  return h.join("");
}

// ── WEEK ──────────────────────────────────────────────────────────────────────
function hubWeekView(){
  const me=hubMe();
  if(!me){S.hubTab="classes";return "";}
  const off=S.hubWkOff||0;
  const sw=hubWeekByOffset(off);
  const mon=hubParse(sw.start);
  const todayK=hubKey(new Date());
  const days=HUB_DAYS.map((d,i)=>{const dt=hubAddDays(mon,i);return{en:d,dt,k:hubKey(dt)};});
  let sel=S.hubDay;
  if(!sel||!days.find(x=>x.en===sel)){const t=days.find(x=>x.k===todayK);sel=t?t.en:"Monday";}
  const th=getIntegrationTheme(sw.week);
  const h=[];
  h.push('<section class="hub-weekhd">');
  h.push('<button class="hub-ib" aria-label="'+T("prevWeek")+'" onclick="hubWk(-1)">'+hubIcon("left",18,null,2.4)+'</button>');
  h.push('<div class="mid"><div class="t">'+(hubLang()==="th"?"สัปดาห์ที่ "+dispWk(sw.week)+" · ภาคเรียนที่ "+hubSemLabel(sw):T("wk")+" "+dispWk(sw.week)+" · "+T("semester")+" "+hubSemLabel(sw))+'</div>'
    +'<div class="s">'+hubE(hubFmt(mon,{day:"numeric",month:"short"}))+' – '+hubE(hubFmt(hubAddDays(mon,4),{day:"numeric",month:"short",year:"numeric"}))+'</div>'
    +(th?'<div class="int"><span class="lbl">'+T("integration")+'</span> '+hubE(th)+'</div>':'')+'</div>');
  h.push('<button class="hub-ib" aria-label="'+T("nextWeekBtn")+'" onclick="hubWk(1)">'+hubIcon("right",18,null,2.4)+'</button>');
  h.push('</section>');
  if(off!==0)h.push('<div style="text-align:center;margin:-4px 0 10px"><button class="hub-link" onclick="hubWk(0)">'+T("backToday")+'</button></div>');
  // Day selector (phone)
  h.push('<div class="hub-days hub-mob-only">');
  days.forEach(d=>{
    const on=d.en===sel,isT=d.k===todayK;
    h.push('<button class="'+(on?"on":"")+(isT?" today":"")+'" aria-pressed="'+on+'" onclick="hubSelDay(\''+d.en+'\')"><span>'+hubE(hubDayName(d.dt,true))+'</span><b>'+d.dt.getDate()+'</b></button>');
  });
  h.push('</div>');
  // Columns: on phone only the selected day is shown, on desktop all five
  h.push('<div class="hub-wgrid">');
  days.forEach(d=>{
    const hol=hubHolidayLabel(d.k);
    const lessons=hol?[]:hubLessons(me.name,d.en,sw.week);
    const isT=d.k===todayK;
    h.push('<section class="hub-wday'+(d.en===sel?" sel":"")+(isT?" today":"")+'">');
    h.push('<div class="hd"><span>'+hubE(hubFmt(d.dt,{weekday:"long",day:"numeric",month:"short"}))+(isT?' · '+T("today"):'')+'</span><span class="cnt">'+(hol?'':(lessons.length===1?T("lessonN"):T("lessonsN",{n:lessons.length})))+'</span></div>');
    if(hol)h.push('<div class="hub-holi">'+hubIcon("sun",18,"#8A5A00")+'<span><b>'+T("noClass")+'</b><br>'+hubE(hol)+'</span></div>');
    else if(!lessons.length)h.push('<div class="hub-empty">'+T("noLessonsDay")+'</div>');
    else lessons.forEach(l=>{const _ob=hubObsMatch(l,d.k);h.push(hubLessonRow(l,"",false,_ob));if(_ob)h.push('<div class="hub-wobs"><b>&#128065; '+T("obsTitle")+'</b>'+hubObsPeople(_ob)+'</div>');});
    const ev=getCalendarDay(d.k).filter(e=>e.type==="event"||e.type==="exam");
    ev.forEach(e=>h.push('<div class="hub-wev">'+hubIcon("bell",14,"#8A5A00")+hubE(e.label)+'</div>'));
    h.push('</section>');
  });
  h.push('</div>');
  h.push('<p class="hub-hint">'+T("freeHidden")+'</p>');
  return h.join("");
}

// ── DUTY & ASSEMBLY ───────────────────────────────────────────────────────────
function hubDutyView(){
  const me=hubMe();const now=new Date();const sw=hubCurWeek();
  const todayEn=hubEnDay(now);
  const h=[];
  h.push('<div class="hub-cols"><div class="hub-colA">');
  h.push('<section class="hub-greet"><h1>'+T("duty")+'</h1><div class="sub">'+(sw?(hubLang()==="th"?"ภาคเรียนที่ "+hubSemLabel(sw)+" · สัปดาห์ที่ "+dispWk(sw.week):T("semester")+" "+hubSemLabel(sw)+" · "+T("wk")+" "+dispWk(sw.week))+' · '+hubE(hubFmt(hubParse(sw.start),{day:"numeric",month:"short"}))+' – '+hubE(hubFmt(hubParse(sw.end),{day:"numeric",month:"short"})):'')+'</div></section>');
  // My duties
  if(me){
    const st=hubDutyStatus();const nt=hubMyNextTalk();const gd=hubMyGateDays();
    h.push('<section class="hub-card"><div class="hub-eyebrow" style="color:var(--red);margin-bottom:6px">'+T("myDuties")+' · '+hubE(me.name)+'</div>');
    let dv,ds,ok;
    if(st.none){dv=T("notOnRota");ds="";ok=true;}
    else if(st.cur){dv=T("onDutyThisWeek");ds=hubE(hubPos(st.cur.pos))+' · 07:00–07:55';ok=false;}
    else{dv=T("offThisWeek");ds=st.nextWeek?T("next")+': '+T("wk")+' '+dispWk(st.nextWeek.week)+' · '+hubE(hubFmt(hubParse(st.nextWeek.start),{day:"numeric",month:"short"}))+'–'+hubE(hubFmt(hubParse(st.nextWeek.end),{day:"numeric",month:"short"}))+' · '+hubE(hubPos(st.next.pos)):'';ok=true;}
    h.push('<div class="hub-mine"><span class="ic '+(ok?"ok":"on")+'">'+hubIcon(ok?"check":"duty",22,ok?"#1E7A46":"#B91C1C",2.3)+'</span><div><b>'+dv+'</b><span>'+ds+'</span></div></div>');
    h.push('<div class="hub-mine"><span class="ic talk">'+hubIcon("mic",22,"#B91C1C")+'</span><div><b>'+T("morningTalk")+' · '+(nt?hubE(hubFmt(nt,{weekday:"long",day:"numeric",month:"short"})):T("notOnTalk"))+'</b><span></span></div></div>');
    if(gd.length)h.push('<div class="hub-mine"><span class="ic gate">'+hubIcon("duty",22,"#8A5A00")+'</span><div><b>'+T("gateDuty")+'</b><span>'+gd.map(d=>hubE(hubDayName(hubAddDays(hubParse(sw.start),HUB_DAYS.indexOf(d)),false))).join(", ")+'</span></div></div>');
    h.push('</section>');
  }
  // Morning talk this week + next week
  [[0,T("talkThisWeek")],[7,T("talkNextWeek")]].forEach(([addD,title])=>{
    const base=hubAddDays(now,addD);
    const r=getMorningTalkWeek(base);if(!r)return;
    const monday=mondayOf(base);
    h.push('<section class="hub-card hub-tbl"><div class="hub-cardhd"><h2 class="hub-h2">'+title+'</h2><span class="cnt">'+hubE(r.label)+'</span></div>');
    HUB_DAYS.forEach((d,i)=>{
      const dt=hubAddDays(monday,i);const isT=addD===0&&d===todayEn;const mine=hubIsMe(r[d]);
      const hol=hubHolidayLabel(hubKey(dt));
      h.push('<div class="hub-trow'+(isT?" today":"")+(mine?" mine":"")+'"><span class="d">'+hubE(hubFmt(dt,{weekday:"short",day:"numeric"}))+'</span><span class="n">'+(hol?'<i>'+T("noClass")+'</i>':hubE(r[d])+(mine?' <span class="hub-you">'+T("you")+'</span>':''))+'</span></div>');
    });
    h.push('</section>');
  });
  h.push('</div><div class="hub-colB">');
  // This week's rota
  const rota=sw?getDutyRota(sw.week):null;
  if(rota){
    h.push('<section class="hub-card hub-tbl"><div class="hub-cardhd"><h2 class="hub-h2">'+T("dutyThisWeek")+'</h2><span class="cnt">'+T("rota")+' '+rota.rota+' · 07:00–07:55</span></div>');
    rota.positions.forEach(p=>{
      const mine=p.staff.some(s=>hubIsMe(s));
      h.push('<div class="hub-post'+(mine?" mine":"")+'"><span class="p">'+hubE(hubPos(p.pos))+'</span><span class="s">'+p.staff.map(s=>{const c=s.replace(/\*+/g,"");return hubIsMe(s)?'<b>'+hubE(c)+'</b>':hubE(c);}).join(", ")+'</span></div>');
    });
    h.push('</section>');
  }
  // Gate duty by day
  h.push('<section class="hub-card hub-tbl"><div class="hub-cardhd"><h2 class="hub-h2">'+T("gateDuty")+'</h2></div>');
  HUB_DAYS.forEach(d=>{
    const st=LATE_DUTY_BY_DAY[d]||[];const isT=d===todayEn;const mine=st.some(s=>hubIsMe(s));
    const dt=hubAddDays(hubParse((sw||{start:hubKey(now)}).start),HUB_DAYS.indexOf(d));
    h.push('<div class="hub-trow'+(isT?" today":"")+(mine?" mine":"")+'"><span class="d">'+hubE(hubFmt(dt,{weekday:"short"}))+'</span><span class="n">'+st.map(s=>hubIsMe(s)?'<b>'+hubE(s)+'</b>':hubE(s)).join(", ")+'</span></div>');
  });
  h.push('</section>');
  // Rota schedule
  h.push('<section class="hub-card"><h2 class="hub-h2">'+T("rotaSchedule")+'</h2><div class="hub-rotas">');
  const myR=new Set(hubMyDuty().map(m=>m.r.rota));
  MORNING_DUTY_ROTA.forEach(r=>{
    const isNow=sw&&r.weeks.includes(sw.week);const mine=myR.has(r.rota);
    h.push('<div class="hub-rchip'+(isNow?" now":"")+(mine?" mine":"")+'"><b>'+T("rota")+' '+r.rota+(mine?' · '+T("you"):'')+(isNow?' · '+T("now"):'')+'</b><span>'+T("weeks")+' '+r.weeks.map(dispWk).join(", ")+'</span></div>');
  });
  h.push('</div></section>');
  h.push('</div></div>');
  return h.join("");
}

// ── RENDER (replaces legacy render) ───────────────────────────────────────────
const _hubLegacyRender=render;
function hubRender(){
  try{localStorage.setItem("navState",JSON.stringify({
    tab:S.tab,tmView:S.tmView,tmTeacher:S.tmTeacher,
    tmProg:S.tmProg,cls:S.cls,resProg:S.resProg,resLevel:S.resLevel,resSub:S.resSub
  }));}catch(e){}
  if(S.tmTeacher&&!TEACHERS.find(t=>t.id===S.tmTeacher))S.tmTeacher=TEACHERS[0].id;
  if(S.cls&&!getTimetableForCls(S.cls)[S.cls])S.cls="K1A";
  const root=document.getElementById("root");
  if(!root)return;
  document.documentElement.lang=hubLang()==="th"?"th":"en";
  try{
    S.clockStr=nowTimeStr();
    if(!S.hubMe||S.hubPicking){
      root.className="hub-root";
      root.innerHTML=hubWelcome()+hubMotto()+(S.popup?renderPopup():"");
      return;
    }
    if(!hubMe()&&S.hubTab==="week")S.hubTab="today";
    let body="";
    if(S.hubTab==="classes"){
      S.tab="timetable";
      body=renderTimetableNav()+'<div id="tab-body" style="flex:1;overflow:visible;position:relative;width:100%">'+renderTimetable()+'</div>';
    } else if(S.hubTab==="resources"){
      S.tab="resources";
      body='<div id="tab-body" style="flex:1;overflow:visible;position:relative;width:100%">'+renderResources()+'</div>';
    } else {
      const v=S.hubTab==="week"?hubWeekView():S.hubTab==="duty"?hubDutyView():S.hubTab==="notices"?hubNoticesView():S.hubTab==="lessons"?hubLessonsView():hubToday();
      body='<main class="hub-main">'+v+'</main>';
    }
    root.className="hub-root hub-on"+(["today","week","duty","notices","lessons"].includes(S.hubTab)?" hub-own":"");
    root.innerHTML=hubHeader()+body+hubMotto()+hubBottomNav()+(S.popup?renderPopup():"");
  }catch(err){
    console.error("hubRender error:",err);
    try{root.className="";_hubLegacyRender();}catch(e2){
      root.innerHTML='<div style="padding:2rem;text-align:center;color:#B91C1C;font-weight:700">Dashboard error — please refresh the page.<br><small style="color:#9CA3AF">'+escHtml(e2.message)+'</small></div>';
    }
  }
  if(S.hubTab==="classes")setTimeout(()=>{try{updatePeriodProgress();}catch(e){}},50);
}
render=hubRender;

// ── BOOT ──────────────────────────────────────────────────────────────────────
(function(){
  let st={};
  try{st=JSON.parse(localStorage.getItem("hubState")||"{}")||{};}catch(e){st={};}
  S.hubLang=st.lang==="th"?"th":"en";
  S.hubMe=null;
  if(st.me==="__all")S.hubMe="__all";
  else if(st.me&&hubPeople().some(p=>p.key===hubNorm(st.me)))S.hubMe=st.me;
  const tabs=["today","week","duty","notices","classes","resources","lessons"];
  S.hubTab=tabs.includes(st.tab)?st.tab:(S.hubMe==="__all"?"classes":"today");
  S.hubWkOff=0;S.hubDay=null;S.hubPicking=false;
  render();
})();

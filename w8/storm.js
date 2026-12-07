/* K1 Integration · Seasons and Natural Disasters (Week 8) · Lesson 3 "Storms and Staying Safe" · fixed 40-minute lesson.
   Thailand's three seasons, storms (rain, thunder, lightning, flood), a rainstorm sound story, feelings, and "Safe or not safe?".
   Kept calm and reassuring for 3-year-olds. Stage types: sx / touchme / pmatch (senses_obs/stages.js), thumbs (w8/stages.js). */
window.EXTRA_LESSONS=window.EXTRA_LESSONS||{};
(function(){
const SR_='sky/media/real/real-',SM='sky/media/',SK='sky/sound/',SI='sky/media/img/',WI='weather/media/img/',WV='weather/media/video/',R='w8/real/real-',SN='w8/sound/';
const Y=(id,t,b)=>({id,t,b});
const RAIN=[Y("LFrKYjrIDs8","Rain Rain Go Away (Super Simple Songs)","Rain, Rain, Go Away"),Y("rD6FRDd9Hew","How's The Weather? (Super Simple Songs)","How's the Weather?")];
const DANCE=[Y("xoyEDrMDirA","Red Light, Green Light freeze dance (Super Simple Songs)","Freeze dance")];
const S=(d,y)=>y?{do:d,say:y}:{do:d};
const card=(part,word,say,pic,pre)=>({t:'card',part,word,say,pic,pre:pre||'Look... a'});
const item=(w,o)=>Object.assign({t:'item',w},o);
window.EXTRA_LESSONS.w8_storm={
 title:"Stay Safe!",level:"K1 · age 3",ribSub:"Integration",plain:true,
 sub:"K1 Integration · Seasons and Natural Disasters (Week 8) · Lesson 3 · Seasons, Storms and Staying Safe · 40 minutes",teacher:"",
 week:"8",unit:"8",unitName:"Seasons and Natural Disasters",date:"Friday 11 December 2026",cls:"K1A",
 objective:"Children know Thailand's hot, rainy and cool seasons, can name a storm, rain, lightning and a flood, and can say how to stay safe: Stay inside. I am safe.",
 objectives:["Know Thailand's three seasons: hot season, rainy season and cool season.","Name a storm, rain, lightning and a flood; know the sound of thunder.","Say how to stay safe in a storm: Stay inside. I am safe.","Show safe or not safe with thumbs up or thumbs down."],
 vocab:["hot season","rainy season","cool season","storm","rain","thunder","lightning","flood","safe"],
 structures:["It's the (cool) season.","Thunder is loud!","Stay inside.","I am safe.","Safe or not safe?"],
 prep:["Open the Lesson Builder, choose 'Storms and Staying Safe' and press Open lesson player","Press 'Open student screen' and drag that window onto the TV; press Full screen","Test the sound: the thunder is loud, so set the volume before class","Stickers ready for the exit check"],
 materials:["Laptop and TV with the Lesson Builder (Storms and Staying Safe)","Speakers","Real storm sounds (in the lesson)","Stickers"],
 words:["storm","rain","lightning","flood"],
 emo:{storm:'⛈️',rain:'\u{1F327}️',lightning:'⚡',flood:'\u{1F30A}',thunder:'\u{1F4A5}',hot:'☀️',rainy:'\u{1F327}️',cool:'\u{1F343}',safe:'\u{1F3E0}'},
 wordLine:{storm:"A storm! Go inside!",rain:"Rain! Drip, drop!",lightning:"Lightning! Flash!",flood:"A flood! Lots of water!"},
 pics:{storm:SR_+'storm.jpg',rain:SR_+'rain.jpg',lightning:R+'lightning.jpg',flood:R+'flood.jpg',
  hot:R+'hotseason.jpg',rainy:R+'rainyseason.jpg',cool:R+'coolseason.jpg',
  'hot season':R+'hotseason.jpg','rainy season':R+'rainyseason.jpg','cool season':R+'coolseason.jpg',
  sun:SR_+'sun.jpg',moon:SR_+'moon.jpg',stars:SR_+'stars.jpg',
  'storm shadow':SI+'sil-storm.png','sun shadow':SI+'sil-sun.png','moon shadow':SI+'sil-moon.png','stars shadow':SI+'sil-stars.png',
  safe:R+'safe_window.jpg'},
 sfx:{good:SM+'sound/good.mp3',oops:SM+'sound/oops.mp3',win:SM+'sound/win.mp3',tap:SM+'sound/tap.mp3',
  an_storm:SK+'thunder.mp3',an_rain:SK+'rain.mp3',an_heavy:SN+'heavyrain.mp3',an_birds:SN+'birds.mp3',an_lightning:SK+'thunder.mp3',
  'an_storm shadow':SK+'thunder.mp3','an_sun shadow':SK+'rooster.mp3','an_moon shadow':SK+'owl.mp3','an_stars shadow':SK+'crickets.mp3'},
 mascot:{idle:SM+"mascot/cloud_idle.webm",hello:SM+"mascot/cloud_hello.webm",think:SM+"mascot/cloud_think.webm",bye:SM+"mascot/cloud_bye.webm",sleep:SM+"mascot/cloud_sleep.webm",windy:SM+"mascot/cloud_windy.webm",happy:SM+"mascot/cloud_happy.webm",sad:SM+"mascot/cloud_sad.webm",angry:SM+"mascot/cloud_angry.webm"},
 hello:{q:"How's the weather today?",pic:"rain",t:"Rain, rain, go away!"},
 bye:{q:"Goodbye! Stay safe!",pic:"safe"},
 poster:null,
 theme:{bg:SM+"img/bg.jpg",scene:"meadow",deco:"none",sky:["#5E7FA8","#A9C4E0","#EAF2FA"],hills:["#B5E48C","#8BD17C","#62BC6A"]},
 yt:RAIN,dance:DANCE,
 chant:["Hot season: sunny and hot!","Rainy season: drip, drip, drop!","Cool season: brrr, brrr, brrr!","Thunder! Boom! Lightning! Flash!","Storm! Storm! Stay inside!","I am safe! Hooray!"],
 chantActions:["Fan your face.","Wiggle your fingers down like rain.","Shiver and hug yourself.","Stamp your feet, then flash your hands open.","Make a roof over your head with your arms.","Hands up high."],
 touch:{parts:["storm","rain","lightning","flood"],head:"Show me...",
  say:{storm:"A storm! Make a roof! Stay inside!",rain:"Rain! Drip, drop!",lightning:"Lightning! Flash!",flood:"A flood! Stay away! Not safe!"},intro:"Stand up! Show me the storm!",winner:"We have a winner!"},
 match:{q:"Match it!",rounds:[
   [["hot","hot season"],["rainy","rainy season"],["cool","cool season"]],
   [["storm","storm shadow"],["sun","sun shadow"],["moon","moon shadow"],["stars","stars shadow"]]],
  say:{"hot season":"The hot season! Sunny and hot!","rainy season":"The rainy season! Lots of rain!","cool season":"The cool season! A little cold. Brrr!",
   "storm shadow":"A storm! Go inside!","sun shadow":"The sun! It's day!","moon shadow":"The moon! It's night!","stars shadow":"The stars! Twinkle, twinkle!"}},
 thumbs:{q:"Safe or not safe?",items:[
   {img:R+'safe_window.jpg',ok:true,say:"Safe! Stay inside and watch the rain. I am safe."},
   {img:R+'bad_flood.jpg',ok:false,say:"Not safe! Don't play in flood water. Stay away!"},
   {img:R+'safe_hand.jpg',ok:true,say:"Safe! Hold a grown-up's hand in the rain."},
   {img:R+'bad_tree.jpg',ok:false,say:"Not safe! Don't stand under a tree in a storm. Go inside!"},
   {img:R+'umbrella.jpg',ok:true,say:"Safe! A raincoat and an umbrella in the rain."}]},
 fixed:[
  {name:"Welcome",phase:"Intro",kind:"intro",pur:"intro",mood:"hello",min:1,res:"intro",
   steps:[S("Greet each child at the door. Children sit on the carpet. Show the title page."),S("Point to the pictures. Children copy.","Storm, rain, lightning, flood!"),S("Press Let's go!")],watch:"Keep it to one minute.",short:"Skip to the song."},
  {name:"Rain, Rain, Go Away",phase:"Intro",kind:"greet",pur:"greet",mood:"hello",min:3,res:"yt",
   steps:[S("Play Rain, Rain, Go Away. Wiggle your fingers like rain and wave the rain away."),S("Look out of the window.","How's the weather today?")],watch:"Sing and move with them.",short:"One verse."},
  {name:"Thailand's three seasons",phase:"Presentation",kind:"sx",pur:"act",mood:"happy",min:4,res:"sx",
   seq:[card("hot","HOT SEASON","The hot season! Sunny and hot!","hot","It's the..."),item("hot season",{img:R+'hotseason.jpg',vid:R+'hot.mp4',say:"Phew! In the hot season, it's sunny and hot. Drink water!"}),
    card("rainy","RAINY SEASON","The rainy season! Lots of rain!","rainy","It's the..."),item("rainy season",{img:R+'rainyseason.jpg',snd:'an_heavy',say:"Drip, drop! In the rainy season, it rains a lot."}),
    card("cool","COOL SEASON","The cool season! Brrr!","cool","It's the..."),item("cool season",{img:R+'coolseason.jpg',say:"Now it's the cool season. A little cold in the morning. Brrr!"})],
   steps:[S("Hot season: fan your face.","The hot season! Phew!"),S("Rainy season: fingers like rain.","The rainy season! Drip, drop!"),S("Cool season: shiver. Tell them it is the cool season now.","Now it's the cool season!")],watch:"Use the actions; the season names are new and long.",short:"Cards only."},
  {name:"Meet the words",phase:"Presentation",kind:"words",pur:"words",mood:"idle",min:3,res:"words",
   steps:[S("Tap each picture. Say the word, children repeat.","Lightning! Flash!"),S("Actions: storm = make a roof over your head, rain = fingers fall, lightning = zigzag your arm, flood = arms wide like lots of water.")],watch:"Four words only.",short:"Say each word once."},
  {name:"A storm!",phase:"Presentation",kind:"sx",pur:"act",mood:"windy",min:4,res:"sx",
   seq:[card("storm","STORM","Oh! A storm! Boom, boom!","storm"),item("storm",{img:SR_+'storm.jpg',vid:SR_+'storm.mp4',snd:'an_storm',say:"Boom! Thunder is loud! A storm!"}),
    item("lightning",{img:R+'lightning.jpg',vid:R+'lightning.mp4',say:"Flash! Lightning in the sky!"}),
    item("rain",{img:SR_+'rain.jpg',vid:SR_+'rain.mp4',snd:'an_heavy',say:"Lots and lots of rain!"}),
    item("flood",{img:R+'flood.jpg',vid:R+'flood.mp4',say:"Lots of water in the street. A flood! Stay away!"})],
   steps:[S("Storm card: stamp your feet like thunder.","A storm! Boom, boom!"),S("Lightning: zigzag your arm. Rain: fingers fall."),S("Flood: arms wide. Shake your head.","A flood! Stay away!")],watch:"Keep it calm, not scary. Smile and reassure.",short:"Storm, lightning and flood."},
  {name:"Rainstorm sound story",phase:"Development",kind:"sx",pur:"act",mood:"windy",min:4,res:"sx",
   seq:[item("windy",{img:WI+'real-windy.jpg',vid:WV+'real-windy.mp4',say:"The wind blows. Rub your hands together. Shhh, shhh."}),
    item("rain",{img:SR_+'rain.jpg',vid:SR_+'rain.mp4',snd:'an_rain',say:"Rain starts. Click your fingers. Drip, drop."}),
    item("heavy rain",{img:R+'rainyseason.jpg',snd:'an_heavy',say:"Lots of rain! Pat your legs fast!"}),
    item("storm",{img:SR_+'storm.jpg',vid:SR_+'storm.mp4',snd:'an_storm',say:"Thunder! Stomp your feet! Boom, boom!"}),
    item("rain",{img:SR_+'rain.jpg',snd:'an_rain',say:"The rain gets quiet. Pat your legs slowly."}),
    item("sun",{img:SR_+'sun.jpg',vid:SR_+'sun.mp4',snd:'an_birds',say:"The storm is over. The sun is back! Hooray!"})],
   steps:[S("Everyone sits. Follow the screen: rub hands (wind), click fingers (rain), pat legs (lots of rain), stomp (thunder)."),S("Then back down: pat slowly, then quiet.","The storm is over!"),S("Last card: hands up high.","The sun is back! Hooray!")],watch:"Get louder, then quieter. Finish calm.",short:"Wind, rain, thunder, sun."},
  {name:"Thunder is loud",phase:"Development",kind:"sx",pur:"act",mood:"happy",min:2,res:"sx",
   seq:[item("storm",{img:SR_+'storm.jpg',snd:'an_storm',say:"Thunder is loud! Are you scared? That's OK."}),
    item("safe",{img:R+'safe_window.jpg',say:"I stay inside. I am safe."}),
    item("safe",{img:R+'safe_hand.jpg',say:"I hold a grown-up's hand. I am safe."})],
   steps:[S("Ask with a kind face.","Thunder is loud! Are you scared? That's OK."),S("Children repeat with a hand on their heart.","I stay inside. I am safe.")],watch:"Some children may really be scared of thunder: reassure.",short:"First and second card."},
  {name:"Brain break: freeze dance",phase:"Development",kind:"yt",pur:"act",mood:"windy",min:2,res:"yt",ytBank:"dance",
   steps:[S("Everyone stands up and dances. Freeze when the music stops.")],watch:"Join in.",short:"One minute."},
  {name:"Game: Safe or not safe?",phase:"Production",kind:"thumbs",pur:"recog",mood:"think",min:6,res:"thumbs",
   steps:[S("Show a photo. Everyone shows thumbs up (safe) or thumbs down (not safe).","Safe or not safe?"),S("Press Show answer.","Not safe! Stay away!"),S("The class says it together.","Stay inside. I am safe.")],watch:"Every child shows a thumb. Praise good thinking.",short:"Do three photos."},
  {name:"Game: Show me...!",phase:"Production",kind:"touchme",pur:"act",mood:"windy",min:3,res:"touchme",
   steps:[S("Everyone stands up. Press Next call.","Lightning! Flash!"),S("Children do the action. Trick them by doing a different action."),S("Wrong or too slow: sit down. Last one or two standing: press Winner!")],watch:"First three calls slowly, with no tricks.",short:"Play one round."},
  {name:"Game: Match it! (week review)",phase:"Production",kind:"pmatch",pur:"recog",mood:"think",min:4,res:"pmatch",
   steps:[S("Two teams. Round 1: match each season to its photo.","The rainy season!"),S("Round 2 (button): match the sky pictures to their shadows.","A storm! Go inside!")],watch:"Every child gets a turn.",short:"Play round 2 only."},
  {name:"Week review chant",phase:"Conclusion",kind:"chant",pur:"chant",mood:"happy",min:2,res:"chant",
   steps:[S("Say the chant line by line with the actions. Children copy.","Storm! Storm! Stay inside!"),S("Second time: children finish each line.")],watch:"Tick who can say a weather or sky word.",short:"Say it once."},
  {name:"Goodbye",phase:"Conclusion",kind:"bye",pur:"bye",mood:"bye",min:1,res:"bye",
   steps:[S("Exit check: each child says one weather or sky word to the teacher and gets a sticker.","It's sunny! / I see the moon!"),S("Remind them.","In a storm: stay inside. I am safe!")],watch:"Praise effort.",short:"Wave and go."},
  {name:"Goodbye song",phase:"Conclusion",kind:"timetogo",pur:"bye1",mood:"bye",min:1,res:"yt",ytBank:"bye",
   steps:[S("Play the goodbye song. Wave goodbye.","Goodbye! Stay safe!")],watch:"End on a happy note.",short:"Wave and say goodbye."}
 ],
 stages:[],prefer:[],songsName:"Songs and videos",homework:"Talk with your family: what do we do in a storm? Stay inside!"
};
})();

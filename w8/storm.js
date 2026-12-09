/* K1 Integration · Seasons and Natural Disasters (Week 8) · Lesson 3 "Stay Safe!" (Fri 11 Dec 2026) · fixed 40-minute lesson.
   Question-led design (agreed 7 Dec): What can you hear? / Is it safe?
   Known answers: rain, thunder, lightning (Tue), sun, moon (Wed). New words: storm, flood, "Stay inside!", safe.
   Thai seasons shown as photos to talk about (receptive only). Opens with a recap Swat race on Tue + Wed words.
   Ends the Team A vs Team B week: the score screen names the week winner (L.weekEnd). */
window.EXTRA_LESSONS=window.EXTRA_LESSONS||{};
(function(){
const SR_='sky/media/real/real-',SM='sky/media/',SK='sky/sound/',SI='sky/media/img/',WI='weather/media/img/',WV='weather/media/video/',R='w8/real/real-',SN='w8/sound/';
const Y=(id,t,b)=>({id,t,b});
const RAIN=[Y("LFrKYjrIDs8","Rain Rain Go Away (Super Simple Songs)","Rain, Rain, Go Away"),Y("rD6FRDd9Hew","How's The Weather? (Super Simple Songs)","How's the Weather?")];
const S=(d,y)=>y?{do:d,say:y}:{do:d};
const card=(part,word,say,pic,pre)=>({t:'card',part,word,say,pic,pre:pre||'Look... a'});
const item=(w,o)=>Object.assign({t:'item',w},o);
window.EXTRA_LESSONS.w8_storm={
 title:"Stay Safe!",level:"K1",ribSub:"Integration",plain:true,weekEnd:true,chipItem:true,
 sub:"K1 Integration · Seasons and Natural Disasters (Week 8) · Lesson 3 · Storms and Staying Safe · 40 minutes",teacher:"",
 week:"8",unit:"8",unitName:"Seasons and Natural Disasters",date:"Friday 11 December 2026",cls:"K1A",
 objective:"Children answer What can you hear? and Is it safe? using weather words from the week, learn storm, flood, Stay inside! and safe, and know the safety rule for a storm.",
 objectives:["Recall the week's language: How's the weather? / What's in the sky? in full sentences.","Answer What can you hear? with I can hear (rain / thunder / birds).","Learn four new words and phrases: storm, flood, Stay inside!, safe.","Answer Is it safe? with Yes, it's safe / No, it's not safe, and know: in a storm, stay inside.","Compete fairly in teams and accept winning and losing."],
 vocab:["rain","thunder","lightning","sun","moon","storm (new)","flood (new)","Stay inside! (new)","safe (new)","hot / rainy / cool season (look and talk)"],
 structures:["What can you hear? I can hear thunder!","Is it safe? Yes, it's safe. / No, it's not safe!","Storm! Stay inside!","I am safe."],
 prep:["Open the Lesson Builder, choose 'Stay Safe!' and press Open lesson player","Press 'Open student screen' and drag that window onto the TV; press Full screen","Same Team A / Team B: today decides the week winner","Test the sound: the thunder is loud","Lay the printed photo cards on the floor for Jump on it: storm, flood, lightning, rain, sun, moon"],
 materials:["Laptop and touchscreen TV with the Lesson Builder (Stay Safe!)","Speakers","Printed photo cards (W8_photo_cards.pdf): storm, flood, lightning, rain, sun, moon","Week 8 checklist (W8_checklist.pdf)","Stickers"],
 words:["storm","flood","rain","lightning"],
 emo:{storm:'⛈️',rain:'\u{1F327}️',lightning:'⚡',flood:'\u{1F30A}',thunder:'\u{1F4A5}',hot:'☀️',rainy:'\u{1F327}️',cool:'\u{1F343}',safe:'\u{1F3E0}',hear:'\u{1F442}'},
 wordLine:{storm:"A storm! Stay inside!",rain:"I can hear rain!",lightning:"Lightning! Flash!",flood:"A flood! It's not safe!"},
 pics:{storm:SR_+'storm.jpg',rain:SR_+'rain.jpg',lightning:R+'lightning.jpg',flood:R+'flood.jpg',thunder:R+'thunder.jpg',
  hot:R+'hotseason.jpg',rainy:R+'rainyseason.jpg',cool:R+'coolseason.jpg',sun:R+'sun.jpg',moon:SR_+'moon.jpg',stars:SR_+'stars.jpg',
  rainbow:R+'rainbow.jpg',rocket:R+'rocket.jpg',astronaut:R+'astronaut.jpg',sunny:R+'sunny.jpg',windy:WI+'real-windy.jpg',cold:R+'cold.jpg',
  safe:R+'safe_window.jpg',hear:SR_+'rain.jpg'},
 sfx:{good:SM+'sound/good.mp3',oops:SM+'sound/oops.mp3',win:SM+'sound/win.mp3',tap:SM+'sound/tap.mp3',
  an_storm:SK+'thunder.mp3',an_thunder:SK+'thunder.mp3',an_rain:SK+'rain.mp3',an_heavy:SN+'heavyrain.mp3',an_birds:SN+'birds.mp3'},
 mascot:{idle:SM+"mascot/cloud_idle.webm",hello:SM+"mascot/cloud_hello.webm",think:SM+"mascot/cloud_think.webm",bye:SM+"mascot/cloud_bye.webm",sleep:SM+"mascot/cloud_sleep.webm",windy:SM+"mascot/cloud_windy.webm",happy:SM+"mascot/cloud_happy.webm",sad:SM+"mascot/cloud_sad.webm",angry:SM+"mascot/cloud_angry.webm"},
 hello:{q:"How's the weather today?",pic:"rain",t:"Rain, rain, go away!"},
 bye:{q:"Goodbye! Stay safe!",pic:"safe"},
 poster:null,
 theme:{bg:SM+"img/bg.jpg",scene:"meadow",deco:"none",sky:["#5E7FA8","#A9C4E0","#EAF2FA"],hills:["#B5E48C","#8BD17C","#62BC6A"]},
 yt:RAIN,
 chant:["Drip, drop, rain! Drip, drop, rain!","Boom, boom, thunder! Boom, boom, thunder!","Flash, flash, lightning! Flash, flash, lightning!","Storm! Storm! Stay inside!","I am safe. I am safe. I am safe.","The sun is back! Hooray!"],
 chant2:{title:"Stay safe chant",sing:'w8/audio/chant-storm-sing.mp3',turn:'w8/audio/chant-storm-turn.mp3',parts:["rain", "thunder", "lightning", "storm", "safe", "sun"],lines:[[5.36, 8.66], [8.66, 12.1], [14.34, 20.56], [20.56, 24.26], [25.26, 31.88], [31.88, 36.42]],len:41.3,credit:'Made with Gemini for this lesson'},
 chantActions:["Fingers fall like rain.","Stamp your feet.","Zigzag your arm down.","Make a roof over your head.","Hand on your heart, calm voice.","Hands up high."],
 swat:{head:"Swat race!",q:"Listen and tap!",intro:"Remember Tuesday and Wednesday? One player from each team! Cloud asks the question.",n:4,
  words:["sunny","windy","cold","lightning","moon","stars","rainbow","rocket","astronaut"],
  say:{sunny:"How's the weather? It's sunny!",windy:"How's the weather? It's windy!",cold:"How's the weather? It's cold!",lightning:"How's the weather? Lightning!",moon:"What's in the sky? I see the moon!",stars:"What's in the sky? I see the stars!",rainbow:"What's in the sky? I see a rainbow!",rocket:"What's in the sky? A rocket!",astronaut:"Who's in the rocket? An astronaut!"}},
 thumbs:{q:"Is it safe?",items:[
   {img:R+'safe_window.jpg',ok:true,say:"Yes, it's safe! Stay inside and watch the rain."},
   {img:R+'bad_flood.jpg',ok:false,say:"No, it's not safe! Don't play in a flood. Stay away!"},
   {img:R+'safe_family.jpg',ok:true,say:"Yes, it's safe! Inside with my family. I am safe."},
   {img:R+'bad_tree.jpg',ok:false,say:"No, it's not safe! Lightning! Don't stand under a tree. Go inside!"},
   {img:R+'umbrella.jpg',ok:true,say:"Yes, it's safe! Just rain, no storm. A raincoat and an umbrella."},
   {img:R+'flood.jpg',ok:false,say:"No, it's not safe! A flood in the street. Stay inside!"}]},
 caller:{head:"Jump on it!",how:"Cards on the floor. One player from each team. Listen, then jump on the right card!",intro:"Last game of the week! Line up in your teams!",words:["storm","flood","lightning","rain","sun","moon"],
  say:{storm:"Jump on the storm!",flood:"Jump on the flood!",lightning:"Jump on the lightning!",rain:"Jump on the rain!",sun:"Jump on the sun!",moon:"Jump on the moon!"}},
 fixed:[
  {name:"Welcome",phase:"Intro",kind:"intro",pur:"intro",mood:"hello",min:1,res:"intro",
   steps:[S("Children sit in their teams. Show the title page. Tell them: today we find the winners of the week!")],watch:"Keep it to one minute.",short:"Skip to the song."},
  {name:"Rain, Rain, Go Away",phase:"Intro",kind:"greet",pur:"greet",mood:"hello",min:2,res:"yt",
   steps:[S("Play Rain, Rain, Go Away. Fingers like rain, then wave the rain away."),S("Look out of the window.","How's the weather today?")],watch:"Sing and move with them.",short:"One verse."},
  {name:"Recap quiz: Swat race",phase:"Intro",kind:"swat",pur:"recog",mood:"windy",min:4,res:"swat",
   steps:[S("Tuesday and Wednesday words. One player per team at the TV, each on their own half. Press First call.","I see the moon!"),S("First correct tap scores. Winner stays on."),S("Cloud asks the question and gives the answer. After each point, the seated children say the full sentence together.")],watch:"Fast and fun. The scoreboard carries the week total.",short:"Five calls."},
  {name:"What can you hear?",phase:"Presentation",kind:"sx",pur:"recog",mood:"think",min:3,res:"sx",
   seq:[item("rain",{img:SR_+'rain.jpg',snd:'an_rain',mys:1,say:"What can you hear? I can hear rain! Drip, drop!"}),item("thunder",{img:R+'thunder.jpg',snd:'an_thunder',mys:1,say:"What can you hear? I can hear thunder! Boom!"}),
    item("heavy rain",{chip:'\u{1F327}️ lots of rain',img:R+'rainyseason.jpg',snd:'an_heavy',mys:1,say:"What can you hear? I can hear lots of rain!"}),item("sunny",{img:R+'sunny.jpg',snd:'an_birds',mys:1,say:"What can you hear? I can hear birds! It's sunny!"})],
   steps:[S("New question. Finger on lips, hand behind your ear. Press Play sound.","What can you hear?"),S("Named child answers, then Show it!","I can hear thunder!"),S("Whole class repeats question and answer.")],watch:"Push 'I can hear...', not just the word.",short:"Three sounds."},
  {name:"New words: storm, flood, Stay inside!",phase:"Presentation",kind:"sx",pur:"act",mood:"windy",min:4,res:"sx",
   seq:[card("storm","STORM","A storm! Rain, thunder and lightning!","storm"),item("storm",{img:SR_+'storm.jpg',vid:SR_+'storm.mp4',snd:'an_storm',say:"A storm! Rain, thunder and lightning!"}),
    card("flood","FLOOD","A flood! Lots of water!","flood"),item("flood",{img:R+'flood.jpg',vid:R+'flood.mp4',say:"A flood! Lots of water in the street!"}),
    card("safe","STAY INSIDE","Storm! Stay inside!","safe","Storm!"),item("safe",{chip:'\u{1F3E0} stay inside',img:R+'safe_window.jpg',say:"Storm! Stay inside! I am safe."})],
   steps:[S("Storm: stamp and zigzag together.","A storm!"),S("Flood: arms wide like lots of water.","A flood!"),S("Stay inside: make a roof over your head with your arms. Then hand on heart.","Storm! Stay inside! I am safe.")],watch:"Calm and reassuring, not scary.",short:"Storm and Stay inside."},
  {name:"Thailand's seasons (look and talk)",phase:"Presentation",kind:"sx",pur:"act",mood:"happy",min:3,res:"sx",
   seq:[item("hot",{chip:'☀️ hot season',img:R+'hotseason.jpg',vid:R+'hot.mp4',say:"The hot season. It's hot and sunny! Drink water."}),
    item("rainy",{chip:'\u{1F327}️ rainy season',img:R+'rainyseason.jpg',snd:'an_heavy',say:"The rainy season. It's rainy! Lots of storms."}),
    item("cool",{chip:'\u{1F343} cool season',img:R+'coolseason.jpg',say:"Now it's the cool season. It's a little cold in the morning!"})],
   steps:[S("Ask the weather question for each photo. Children answer with words they know.","How's the weather? / It's hot!"),S("You say the season name; they don't need to say it.","The rainy season. Lots of storms!")],watch:"Receptive only: no pressure to say the season names.",short:"Rainy season only."},
  {name:"Rainstorm sound story",phase:"Development",kind:"sx",pur:"act",mood:"windy",min:3,res:"sx",
   seq:[item("windy",{img:WI+'real-windy.jpg',vid:WV+'real-windy.mp4',say:"The wind blows. Rub your hands. Shhh, shhh."}),
    item("rain",{img:SR_+'rain.jpg',snd:'an_rain',say:"Rain starts. Click your fingers. Drip, drop."}),
    item("heavy rain",{chip:'\u{1F327}️ lots of rain',img:R+'rainyseason.jpg',snd:'an_heavy',say:"Lots of rain! Pat your legs fast!"}),
    item("storm",{img:SR_+'storm.jpg',vid:SR_+'storm.mp4',snd:'an_storm',say:"Thunder! Stomp your feet! A storm! Stay inside!"}),
    item("rain",{img:SR_+'rain.jpg',snd:'an_rain',say:"The rain gets quiet. Pat your legs slowly."}),
    item("sunny",{img:R+'sunny.jpg',snd:'an_birds',say:"The storm is over. The sun is back! Hooray!"})],
   steps:[S("Everyone follows the screen: rub hands, click, pat fast, stomp, pat slowly, quiet."),S("At the storm: everyone makes a roof.","Storm! Stay inside!"),S("End with hands up.","The sun is back! Hooray!")],watch:"Louder, then quieter. Finish calm.",short:"Wind, rain, thunder, sun."},
  {name:"Storm chant",phase:"Development",kind:"chant2",pur:"chant",mood:"happy",min:3,res:"chant2",
   steps:[S("Press Sing along: everyone sings with the actions.","Drip, drop, rain!"),S("Then press Your turn: the answer words go quiet, so the children shout them. Teams can take alternate lines for a point."),S("Slow makes it easier the first time.")],watch:"Listen for the answer words in Your turn.",short:"Sing along once."},
  {name:"Game: Is it safe? (teams)",phase:"Production",kind:"thumbs",pur:"recog",mood:"think",min:6,res:"thumbs",
   steps:[S("Show a photo. Everyone shows thumbs up (safe) or thumbs down (not safe).","Is it safe?"),S("Ask a child from one team: point for a full answer.","No, it's not safe!"),S("Show answer, then the class says it together. Teams alternate.")],watch:"Use the +1 buttons. Praise good thinking, not just the answer.",short:"Four photos."},
  {name:"Game: Balloon pop",phase:"Production",kind:"balloons",pur:"recog",mood:"happy",min:6,res:"balloons",gw:["storm","flood","lightning","rain","sun","moon"],
   steps:[S("One child at the TV. Press Start. The word to pop is at the top.","Pop the storm!"),S("Everyone else says the word out loud each time it changes. Team A and Team B take turns: a point for each round."),S("Last game of the week!")],watch:"Thirty seconds a turn: five or six children play.",short:"Two rounds."},
  {name:"Team scores: winners of the week",phase:"Conclusion",kind:"score",pur:"bye",mood:"happy",min:2,res:"score",
   steps:[S("Show today's score and the week total. Announce the winners of the week.","Team A wins the week!"),S("The other team claps the winners; the winners say 'Thank you'. Then press Reset the week, ready for the next topic.")],watch:"Model good winning and good losing.",short:"Announce the winner."},
  {name:"Goodbye check",phase:"Conclusion",kind:"bye",pur:"bye",mood:"bye",min:2,res:"bye",
   steps:[S("Ask the 6-8 children not yet checked this week. Sticker for each answer.","Is it safe? / What can you hear?"),S("Remind everyone of the rule.","In a storm: stay inside! I am safe.")],watch:"Finish the Week 8 checklist: every child has a tick by today.",short:"Four children."},
  {name:"Goodbye song",phase:"Conclusion",kind:"timetogo",pur:"bye1",mood:"bye",min:1,res:"yt",ytBank:"bye",
   steps:[S("Play the goodbye song. Wave goodbye.","Goodbye! Stay safe!")],watch:"End on a happy note.",short:"Wave and say goodbye."}
 ],
 stages:[],prefer:[],songsName:"Songs and videos",homework:"Ask your family: What do we do in a storm? Stay inside!"
};
})();

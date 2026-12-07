/* K1 Integration · Seasons and Natural Disasters (Week 8) · Lesson 1 "How's the Weather?" (Tue 8 Dec 2026) · fixed 40-minute lesson.
   Design (agreed with Gary 7 Dec): teach the QUESTIONS, children answer with words they already know (easy layer)
   or the new words (stretch). New words: thunder, lightning. Photos teach the words; Cloud/cartoons carry the fun.
   Short real clips, paused while the teacher asks named children. Team A vs Team B all week (w8/stages.js scoreboard).
   No recap (first lesson of the topic): opens with a mystery-sound hook. Credits: w8/MEDIA_CREDITS.md */
window.EXTRA_LESSONS=window.EXTRA_LESSONS||{};
(function(){
const WI='weather/media/img/',WV='weather/media/video/',R='w8/real/real-',SN='w8/sound/',SK='sky/sound/',SM='sky/media/',SR_='sky/media/real/real-';
const Y=(id,t,b)=>({id,t,b});
const SONGS=[Y("rD6FRDd9Hew","How's The Weather? (Super Simple Songs)","How's the Weather?"),Y("KBL5aXSJTlE","How's The Weather? with puppets (Super Simple Songs)","How's the Weather? (puppets)"),
 Y("KUSbazn3STo","What's The Weather Like Today (The Kiboomers)","What's the weather like?"),Y("D1qV5PsDoQw","How's The Weather? (Noodle & Pals)","How's the weather? (Noodle & Pals)"),Y("CEFL-4weVsI","Sunny Day (Super Simple Songs)","Sunny Day")];
const S=(d,y)=>y?{do:d,say:y}:{do:d};
const card=(part,word,say,pic,pre)=>({t:'card',part,word,say,pic,pre:pre||"It's..."});
const item=(w,o)=>Object.assign({t:'item',w},o);
const SAY={sunny:"It's sunny!",rainy:"It's rainy!",cloudy:"It's cloudy!",windy:"It's windy!",hot:"It's hot!",cold:"It's cold!",thunder:"Thunder! Boom!",lightning:"Lightning! Flash!"};
window.EXTRA_LESSONS.w8_weather={
 title:"The Weather",level:"K1",ribSub:"Integration",plain:true,
 sub:"K1 Integration · Seasons and Natural Disasters (Week 8) · Lesson 1 · How's the Weather? · 40 minutes",teacher:"",
 week:"8",unit:"8",unitName:"Seasons and Natural Disasters",date:"Tuesday 8 December 2026",cls:"K1A",
 objective:"Children answer How's the weather? and What do you need? in full sentences using weather words they know, and learn two new words: thunder and lightning.",
 objectives:["Answer How's the weather? with It's (sunny / rainy / cloudy / windy / hot / cold).","Answer What do you need? with I need my (umbrella / hat / coat / kite).","Recognise and say two new words: thunder and lightning.","Take turns, compete fairly in teams and follow game rules."],
 vocab:["sunny","rainy","cloudy","windy","hot","cold","umbrella","hat","coat","kite","thunder (new)","lightning (new)"],
 structures:["How's the weather? It's (sunny).","What do you need? I need my (umbrella).","Thunder! Boom! / Lightning! Flash!"],
 prep:["Open the Lesson Builder, choose 'The Weather' and press Open lesson player","Press 'Open student screen' and drag that window onto the TV; press Full screen","Split the class into Team A and Team B for the whole week (the score is saved on this laptop)","Test the sound: the thunder is loud","Open the curtains so the class can see out of the window"],
 materials:["Laptop and touchscreen TV with the Lesson Builder (The Weather)","Speakers","The classroom window","Team A / Team B (same teams all week)","Week 8 checklist (W8_checklist.pdf)","Stickers"],
 words:["sunny","rainy","cloudy","windy","hot","cold"],
 emo:{sunny:'☀️',rainy:'\u{1F327}️',cloudy:'☁️',windy:'\u{1F4A8}',hot:'\u{1F975}',cold:'\u{1F976}',thunder:'\u{1F4A5}',lightning:'⚡',need:'\u{1F392}',q:'❓'},
 wordLine:SAY,
 pics:{sunny:WI+'real-sunny.jpg',rainy:WI+'real-rainy.jpg',cloudy:WI+'real-cloudy.jpg',windy:WI+'real-windy.jpg',hot:R+'hot.jpg',cold:R+'cold.jpg',
  thunder:R+'thunder.jpg',lightning:R+'lightning.jpg',umbrella:R+'umbrella.jpg',hat:R+'hat.jpg',coat:R+'coat.jpg',kite:R+'kite.jpg',need:R+'umbrella.jpg',q:WI+'real-cloudy.jpg'},
 sfx:{good:SM+'sound/good.mp3',oops:SM+'sound/oops.mp3',win:SM+'sound/win.mp3',tap:SM+'sound/tap.mp3',
  an_sunny:SN+'birds.mp3',an_rainy:SK+'rain.mp3',an_heavy:SN+'heavyrain.mp3',an_thunder:SK+'thunder.mp3'},
 mascot:{idle:"weather/media/mascot/cloud_idle.webm",hello:"weather/media/mascot/cloud_hello.webm",think:"weather/media/mascot/cloud_think.webm",bye:"weather/media/mascot/cloud_bye.webm",sleep:"weather/media/mascot/cloud_sleep.webm",windy:"weather/media/mascot/cloud_windy.webm",happy:"weather/media/mascot/cloud_happy.webm",sad:"weather/media/mascot/cloud_sad.webm",angry:"weather/media/mascot/cloud_angry.webm"},
 hello:{q:"How's the weather?",pic:"sunny",t:"It's sunny!"},
 bye:{q:"Goodbye! See you tomorrow!",pic:"sunny"},
 poster:null,
 theme:{bg:WI+"bg.jpg",scene:"meadow",deco:"none",sky:["#4C9BE8","#A9D8FF","#EAF6FF"],hills:["#B5E48C","#8BD17C","#62BC6A"]},
 yt:SONGS,
 /* call-and-response chant: you ask, the class answers (agreed lyrics, 7 Dec) */
 chant:["How's the weather? It's sunny! Shine, shine, shine!","How's the weather? It's rainy! Drip, drip, drop!","How's the weather? It's cloudy! Puff, puff, puff!","How's the weather? It's windy! Whoosh, whoosh, whoosh!","How's the weather? It's hot! Phew, phew, phew!","How's the weather? It's cold! Brrr, brrr, brrr!","Look outside! How's the weather today?"],
 chant2:{title:"Weather chant",sing:'w8/audio/chant-weather-sing.mp3',turn:'w8/audio/chant-weather-turn.mp3',parts:["sunny", "rainy", "cloudy", "windy", "hot", "cold", null],lines:[[7.88, 14.92], [16.18, 22.86], [25.82, 33.0], [34.32, 41.22], [44.0, 51.5], [52.04, 58.92], [60.5, 62.7]],len:65.7,credit:'Made with Gemini for this lesson'},
 chantActions:["Big sun with your arms.","Fingers fall like rain.","Puffy cloud with your arms.","Sway like a tree.","Fan your face.","Shiver and hug yourself.","Point to the window."],
 touch:{parts:["sunny","rainy","cloudy","windy","hot","cold","thunder","lightning"],head:"Simon says...",
  say:{sunny:"Simon says: it's sunny!",rainy:"Simon says: it's rainy!",cloudy:"Simon says: it's cloudy!",windy:"Simon says: it's windy!",hot:"Simon says: it's hot!",cold:"Simon says: it's cold!",thunder:"Simon says: thunder!",lightning:"Simon says: lightning!"},
  intro:"Stand up! Simon says... show me the weather!",winner:"We have a winner!"},
 swat:{head:"Swat race!",q:"How's the weather?",intro:"One player from each team. Listen and tap!",n:4,words:["sunny","rainy","cloudy","windy","hot","cold","thunder","lightning"],say:SAY},
 reveal:{head:"Slow reveal!",q:"How's the weather?",intro:"Look carefully! Hands up when you know!",dur:14,zoom:7,items:[
   {img:WI+'real-sunny.jpg',say:"It's sunny!"},{img:R+'rainyseason.jpg',say:"It's rainy!"},{img:WI+'real-cloudy.jpg',say:"It's cloudy!"},{img:R+'kite.jpg',say:"It's windy!"},
   {img:R+'hot.jpg',say:"It's hot!"},{img:R+'cold.jpg',say:"It's cold!"},{img:R+'lightning.jpg',say:"Lightning!"},{img:R+'umbrella.jpg',say:"It's rainy! I need my umbrella!"}]},
 fixed:[
  {name:"Welcome",phase:"Intro",kind:"intro",pur:"intro",mood:"hello",min:1,res:"intro",
   steps:[S("Children sit on the carpet in their two teams. Show the title page."),S("Tell them: Team A and Team B play all week. The winners are on Friday!")],watch:"Keep it to one minute.",short:"Skip to the hello song."},
  {name:"Hello song",phase:"Intro",kind:"greet",pur:"greet",mood:"hello",min:2,res:"yt",ytBank:"greet",
   steps:[S("Play the hello song and sing with the actions.","Good morning, everyone!")],watch:"Sing and move with them.",short:"One verse."},
  {name:"Hook: mystery weather sounds",phase:"Intro",kind:"sx",pur:"recog",mood:"think",min:3,res:"sx",
   seq:[item("sunny",{img:WI+'real-sunny.jpg',snd:'an_sunny',mys:1,say:"Birds singing! How's the weather? It's sunny!"}),item("rainy",{img:WI+'real-rainy.jpg',snd:'an_rainy',mys:1,say:"Drip, drop! How's the weather? It's rainy!"}),
    item("thunder",{img:R+'thunder.jpg',snd:'an_thunder',mys:1,say:"Boom! What's that? It's thunder!"})],
   steps:[S("Finger on lips. Press Play sound. The picture is hidden.","Listen! How's the weather?"),S("Let the children guess (Thai is fine here: it's the hook), then press Show it! and model the full answer.","It's rainy!"),S("Last sound is thunder, a new word. Just show it and say it: the teaching comes later.","Boom! It's thunder!")],watch:"Build suspense. Don't teach yet.",short:"Two sounds."},
  {name:"How's the weather?",phase:"Presentation",kind:"sx",pur:"act",mood:"happy",min:4,res:"sx",
   seq:[card("q","WEATHER","How's the weather?","q","How's the..."),
    item("sunny",{img:WI+'real-sunny.jpg',vid:WV+'real-sunny.mp4',say:"How's the weather? It's sunny!"}),item("rainy",{img:WI+'real-rainy.jpg',vid:WV+'real-rainy.mp4',say:"How's the weather? It's rainy!"}),
    item("cloudy",{img:WI+'real-cloudy.jpg',vid:WV+'real-cloudy.mp4',say:"How's the weather? It's cloudy!"}),item("windy",{img:WI+'real-windy.jpg',vid:WV+'real-windy.mp4',say:"How's the weather? It's windy!"}),
    item("hot",{img:R+'hot.jpg',vid:R+'hot.mp4',say:"How's the weather? It's hot!"}),item("cold",{img:R+'cold.jpg',say:"How's the weather? It's cold!"})],
   steps:[S("The focus is the QUESTION. Ask it every time, slowly, with a questioning face and open hands.","How's the weather?"),S("Ask a named child. Strong children answer in a full sentence; children who are not ready show the action or point.","Somchai, how's the weather? / It's windy!"),S("Whole class repeats question AND answer, with the action. Pause each clip while you talk.")],watch:"Every photo: one named child, then the whole class. Praise full sentences.",short:"Four photos."},
  {name:"New words: thunder and lightning",phase:"Presentation",kind:"sx",pur:"act",mood:"windy",min:3,res:"sx",
   seq:[card("thunder","THUNDER","Boom! Thunder!","thunder","Listen..."),item("thunder",{img:R+'thunder.jpg',snd:'an_thunder',say:"Dark clouds... Boom! Thunder!"}),
    card("lightning","LIGHTNING","Flash! Lightning!","lightning","Look..."),item("lightning",{img:R+'lightning.jpg',vid:R+'lightning.mp4',say:"Flash! Lightning!"})],
   steps:[S("Everyone stands up. Thunder is a SOUND: press Play sound, then stamp your feet twice. Children copy and say it.","Boom! Thunder!"),S("Lightning: zigzag your arm down fast.","Flash! Lightning!"),S("Mix them up: you do the action, they say the word. Then you say the word, they do the action.")],watch:"Keep it fun, not scary. Say it three times each. Thunder = the sound (dark clouds); lightning = the flash. Friday's 'storm' is both together.",short:"One clip each."},
  {name:"What do you need?",phase:"Presentation",kind:"sx",pur:"act",mood:"happy",min:4,res:"sx",
   seq:[card("need","NEED","What do you need?","need","What do you..."),
    item("umbrella",{img:R+'umbrella.jpg',snd:'an_rainy',say:"It's rainy! What do you need? I need my umbrella!"}),item("hat",{img:R+'hat.jpg',snd:'an_sunny',say:"It's sunny! What do you need? I need my hat!"}),
    item("coat",{img:R+'coat.jpg',say:"It's cold! What do you need? I need my coat!"}),item("kite",{img:R+'kite.jpg',vid:R+'kite.mp4',say:"It's windy! What do you need? I need my kite!"})],
   steps:[S("New question. Say the weather first, then ask.","It's rainy! What do you need?"),S("Children know umbrella, hat and coat from Clothes. Model the full answer and mime it (open the umbrella, put on the hat, zip the coat).","I need my umbrella!"),S("Named children answer: full sentence, or just the word for children who are not ready.")],watch:"Push for 'I need my...', not just the word.",short:"Umbrella and coat."},
  {name:"How's the Weather? song",phase:"Development",kind:"yt",pur:"song",mood:"happy",min:3,res:"yt",
   steps:[S("Play How's the Weather? (Super Simple Songs). Do the weather actions."),S("Stop the song after a question line. Point to a team: they sing the answer.")],watch:"Use the pause trick to keep them listening.",short:"One verse."},
  {name:"Weather chant",phase:"Development",kind:"chant2",pur:"chant",mood:"happy",min:2,res:"chant2",
   steps:[S("Press Sing along: everyone sings with the actions.","How's the weather? It's sunny!"),S("Then press Your turn: the answer words go quiet, so the children shout them. Teams can take alternate lines for a point."),S("Slow makes it easier the first time.")],watch:"Listen for the answer words in Your turn.",short:"Sing along once."},
  {name:"Game: Swat race",phase:"Production",kind:"swat",pur:"recog",mood:"windy",min:6,res:"swat",
   steps:[S("One child from each team stands at the TV: Team A on the left half, Team B on the right. Press First call.","How's the weather? It's windy!"),S("First to tap the right photo on their own side wins a point. A wrong tap locks that side for a second."),S("Winner stays on; the other team sends a new player. Before each call, the class asks together: How's the weather?")],watch:"Keep it fast. Seated children ask the question each round.",short:"Six calls."},
  {name:"Game: Slow reveal",phase:"Production",kind:"reveal",pur:"recog",mood:"think",min:5,res:"reveal",
   steps:[S("A photo starts zoomed in and slowly zooms out. Children put their hand up when they know.","How's the weather?"),S("Press Pause, ask the child. A point only for a full sentence.","It's cloudy!"),S("Press Team A / Team B got it to score and show the answer, then Next photo.")],watch:"Full sentence = point. One word = try again.",short:"Four photos."},
  {name:"Game: Simon says",phase:"Production",kind:"touchme",pur:"act",mood:"windy",min:3,res:"touchme",
   steps:[S("Everyone stands. Press Next call: do the action only when Simon says.","Simon says: thunder!"),S("Trick them by saying it without 'Simon says', or by doing the wrong action. Out? You sit down and become a caller with me."),S("Last child standing wins a point for their team: press +1 Team A / +1 Team B on this screen.")],watch:"Callers help you spot who is out.",short:"Two rounds."},
  {name:"Team scores",phase:"Conclusion",kind:"score",pur:"bye",mood:"happy",min:1,res:"score",
   steps:[S("Show today's scores and the week total. Winners cheer, the other team claps them.","Team A wins today!"),S("Remind them: practise, and you can win tomorrow.")],watch:"Model good losing: clap the winners.",short:"Say the winner."},
  {name:"Goodbye check",phase:"Conclusion",kind:"bye",pur:"bye",mood:"bye",min:2,res:"bye",
   steps:[S("Look out of the window. Ask 6-8 named children today (different children on Wed and Fri, so everyone is checked by Friday). Sticker for each answer.","How's the weather today?"),S("Tick the Week 8 checklist: full sentence / word / action.")],watch:"This is your assessment. The rest of the class answers together.",short:"Four children."},
  {name:"Goodbye song",phase:"Conclusion",kind:"timetogo",pur:"bye1",mood:"bye",min:1,res:"yt",ytBank:"bye",
   steps:[S("Play the goodbye song. Wave goodbye.","Goodbye! See you tomorrow!")],watch:"End on a happy note.",short:"Wave and say goodbye."}
 ],
 stages:[],prefer:[],songsName:"Songs and videos",homework:"Look out of the window at home. Ask your family: How's the weather?"
};
})();

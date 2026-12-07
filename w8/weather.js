/* K1 Integration · Seasons and Natural Disasters (Week 8) · Lesson 1 "How's the Weather?" · fixed 40-minute lesson.
   Same standard as senses_obs: fixed stages, real photos and clips (weather topic + Pexels), real sounds (Wikimedia Commons).
   Stage types sx / touchme / pmatch from senses_obs/stages.js. Credits: w8/MEDIA_CREDITS.md */
window.EXTRA_LESSONS=window.EXTRA_LESSONS||{};
(function(){
const WI='weather/media/img/',WV='weather/media/video/',R='w8/real/real-',SN='w8/sound/',SK='sky/sound/',SM='sky/media/';
const Y=(id,t,b)=>({id,t,b});
const SONGS=[Y("rD6FRDd9Hew","How's The Weather? (Super Simple Songs)","How's the Weather?"),Y("KBL5aXSJTlE","How's The Weather? with puppets (Super Simple Songs)","How's the Weather? (puppets)"),
 Y("CEFL-4weVsI","Sunny Day (Super Simple Songs)","Sunny Day"),Y("KUSbazn3STo","What's The Weather Like Today (The Kiboomers)","What's the weather like?"),Y("D1qV5PsDoQw","How's The Weather? (Noodle & Pals)","How's the weather? (Noodle & Pals)"),
 Y("LFrKYjrIDs8","Rain Rain Go Away (Super Simple Songs)","Rain, Rain, Go Away")];
const DANCE=[Y("xoyEDrMDirA","Red Light, Green Light freeze dance (Super Simple Songs)","Freeze dance")];
const S=(d,y)=>y?{do:d,say:y}:{do:d};
const card=(part,word,say,pic,pre)=>({t:'card',part,word,say,pic,pre:pre||"It's..."});
const item=(w,o)=>Object.assign({t:'item',w},o);
window.EXTRA_LESSONS.w8_weather={
 title:"The Weather",level:"K1 · age 3",ribSub:"Integration",plain:true,
 sub:"K1 Integration · Seasons and Natural Disasters (Week 8) · Lesson 1 · How's the Weather? · 40 minutes",teacher:"",
 week:"8",unit:"8",unitName:"Seasons and Natural Disasters",date:"Tuesday 8 December 2026",cls:"K1A",
 objective:"Children can name sunny, rainy, cloudy, windy, hot and cold, answer How's the weather? with It's (sunny), and match an umbrella, a hat, a coat and a kite to the weather.",
 objectives:["Name six kinds of weather: sunny, rainy, cloudy, windy, hot and cold.","Answer How's the weather? with It's (sunny).","Match things to the weather: umbrella - rainy, hat - sunny, coat - cold, kite - windy.","Show each kind of weather with an action."],
 vocab:["sunny","rainy","cloudy","windy","hot","cold","umbrella","hat","coat","kite"],
 structures:["How's the weather?","It's (sunny).","It's rainy! I need an umbrella.","Look out of the window!"],
 prep:["Open the Lesson Builder, choose 'How's the Weather?' and press Open lesson player","Press 'Open student screen' and drag that window onto the TV; press Full screen","Test the sound (one bird or rain sound, one YouTube song)","Open the curtains so the class can see out of the window"],
 materials:["Laptop and TV with the Lesson Builder (How's the Weather?)","Speakers","The classroom window","Stickers"],
 words:["sunny","rainy","cloudy","windy","hot","cold"],
 emo:{sunny:'☀️',rainy:'\u{1F327}️',cloudy:'☁️',windy:'\u{1F4A8}',hot:'\u{1F975}',cold:'\u{1F976}'},
 wordLine:{sunny:"It's sunny!",rainy:"It's rainy!",cloudy:"It's cloudy!",windy:"It's windy!",hot:"It's hot!",cold:"It's cold!"},
 pics:{sunny:WI+'real-sunny.jpg',rainy:WI+'real-rainy.jpg',cloudy:WI+'real-cloudy.jpg',windy:WI+'real-windy.jpg',hot:R+'hot.jpg',cold:R+'cold.jpg',
  umbrella:R+'umbrella.jpg',hat:R+'hat.jpg',coat:R+'coat.jpg',kite:R+'kite.jpg',
  'sunny shadow':WI+'sil-sunny.png','rainy shadow':WI+'sil-rainy.png','cloudy shadow':WI+'sil-cloudy.png','windy shadow':WI+'sil-windy.png'},
 sil:{sunny:WI+'sil-sunny.png',rainy:WI+'sil-rainy.png',cloudy:WI+'sil-cloudy.png',windy:WI+'sil-windy.png'},
 sfx:{good:SM+'sound/good.mp3',oops:SM+'sound/oops.mp3',win:SM+'sound/win.mp3',tap:SM+'sound/tap.mp3',
  an_sunny:SN+'birds.mp3',an_rainy:SK+'rain.mp3',an_storm:SK+'thunder.mp3',an_heavy:SN+'heavyrain.mp3',an_umbrella:SK+'rain.mp3',an_hat:SN+'birds.mp3'},
 mascot:{idle:WI.replace('img/','')+"mascot/cloud_idle.webm",hello:"weather/media/mascot/cloud_hello.webm",think:"weather/media/mascot/cloud_think.webm",bye:"weather/media/mascot/cloud_bye.webm",sleep:"weather/media/mascot/cloud_sleep.webm",windy:"weather/media/mascot/cloud_windy.webm",happy:"weather/media/mascot/cloud_happy.webm",sad:"weather/media/mascot/cloud_sad.webm",angry:"weather/media/mascot/cloud_angry.webm"},
 hello:{q:"How's the weather?",pic:"sunny",t:"It's sunny!"},
 bye:{q:"Goodbye! See you!",pic:"sunny"},
 poster:null,
 theme:{bg:WI+"bg.jpg",scene:"meadow",deco:"none",sky:["#4C9BE8","#A9D8FF","#EAF6FF"],hills:["#B5E48C","#8BD17C","#62BC6A"]},
 yt:SONGS,dance:DANCE,
 chant:["Sunny, sunny, shine, shine, shine!","Rainy, rainy, drip, drip, drop!","Cloudy, cloudy, grey, grey sky!","Windy, windy, whoosh, whoosh, whoosh!","Hot, hot, hot! Fan, fan, fan!","Cold, cold, cold! Brrr, brrr, brrr!"],
 chantActions:["Make a big sun with your arms.","Wiggle your fingers down like rain.","Make a big puffy cloud with your arms.","Sway like a tree in the wind.","Fan your face with your hand.","Shiver and hug yourself."],
 touch:{parts:["sunny","rainy","cloudy","windy","hot","cold"],head:"Show me...",
  say:{sunny:"Sunny! Make a big sun!",rainy:"Rainy! Drip, drop!",cloudy:"Cloudy! A big cloud!",windy:"Windy! Whoosh!",hot:"Hot! Fan your face!",cold:"Cold! Brrr!"},intro:"Stand up! Show me the weather!",winner:"We have a winner!"},
 match:{q:"Dress for the weather! What do we need?",rounds:[
   [["rainy","umbrella"],["sunny","hat"],["cold","coat"],["windy","kite"]],
   [["sunny","sunny shadow"],["rainy","rainy shadow"],["cloudy","cloudy shadow"],["windy","windy shadow"]]],
  say:{umbrella:"It's rainy! I need an umbrella!",hat:"It's sunny! I need a hat!",coat:"It's cold! I need a coat!",kite:"It's windy! Let's fly a kite!",
   "sunny shadow":"It's sunny!","rainy shadow":"It's rainy!","cloudy shadow":"It's cloudy!","windy shadow":"It's windy!"}},
 fixed:[
  {name:"Welcome",phase:"Intro",kind:"intro",pur:"intro",mood:"hello",min:1,res:"intro",
   steps:[S("Children sit on the carpet. Show the title page on the TV."),S("Point to the pictures. Children copy.","Sunny, rainy, cloudy, windy!"),S("Press Let's go!")],watch:"Keep it to one minute.",short:"Skip to the hello song."},
  {name:"Hello song",phase:"Intro",kind:"greet",pur:"greet",mood:"hello",min:3,res:"yt",ytBank:"greet",
   steps:[S("Greet the class. Play the hello song and sing with the actions.","Good morning, everyone!"),S("Then go to the window together. Look outside.","How's the weather today?"),S("Model the answer. Children repeat.","It's sunny!")],watch:"Use the real weather outside: whatever it is today.",short:"Sing one verse, then the window."},
  {name:"Meet the words",phase:"Presentation",kind:"words",pur:"words",mood:"idle",min:5,res:"words",
   steps:[S("Tap each picture. Say the word, children repeat.","It's rainy!"),S("Do the action for each one: sunny = big sun with your arms, rainy = fingers fall like rain, cloudy = puffy cloud, windy = sway like a tree, hot = fan your face, cold = shiver."),S("Ask, then answer together.","How's the weather? It's windy!")],watch:"Praise any word or action.",short:"Say each word once with the action."},
  {name:"How's the Weather? song",phase:"Presentation",kind:"yt",pur:"song",mood:"happy",min:3,res:"yt",
   steps:[S("Play How's the Weather? (Super Simple Songs). Do the weather actions as you sing."),S("Use ◀ ▶ or Choose a video for another weather song.")],watch:"Stop after one verse if they lose focus.",short:"One verse."},
  {name:"Sunny, hot and cold",phase:"Development",kind:"sx",pur:"act",mood:"happy",min:4,res:"sx",
   seq:[card("sunny","SUNNY","It's sunny! Look at the big sun!","sunny"),item("sunny",{img:WI+'real-sunny.jpg',vid:WV+'real-sunny.mp4',snd:'an_sunny',say:"Tweet, tweet! It's sunny!"}),
    card("hot","HOT","It's hot! Fan your face!","hot"),item("hot",{img:R+'hot.jpg',vid:R+'hot.mp4',say:"Phew! It's hot! Fan, fan, fan!"}),
    card("cold","COLD","It's cold! Brrr!","cold"),item("cold",{img:R+'cold.jpg',say:"Brrr! It's cold! I need a coat."})],
   steps:[S("Sunny card: big sun with your arms. The birds sing.","It's sunny!"),S("Hot: everyone fans their face and says phew.","It's hot!"),S("Cold: everyone shivers and hugs themselves.","Brrr! It's cold!")],watch:"Big, slow actions. Everyone copies.",short:"Cards only."},
  {name:"Rainy, cloudy and windy",phase:"Development",kind:"sx",pur:"act",mood:"windy",min:4,res:"sx",
   seq:[card("rainy","RAINY","It's rainy! Drip, drop!","rainy"),item("rainy",{img:WI+'real-rainy.jpg',vid:WV+'real-rainy.mp4',snd:'an_rainy',say:"Drip, drop! It's rainy!"}),
    card("cloudy","CLOUDY","It's cloudy! Grey clouds!","cloudy"),item("cloudy",{img:WI+'real-cloudy.jpg',vid:WV+'real-cloudy.mp4',say:"Look at the big grey clouds. It's cloudy!"}),
    card("windy","WINDY","It's windy! Whoosh!","windy"),item("windy",{img:WI+'real-windy.jpg',vid:WV+'real-windy.mp4',say:"Whoosh! The trees are moving. It's windy!"}),item("kite",{img:R+'kite.jpg',vid:R+'kite.mp4',say:"It's windy! Let's fly a kite!"})],
   steps:[S("Rainy: wiggle your fingers down like rain. Listen to the rain.","It's rainy!"),S("Cloudy: make a big puffy cloud with your arms.","It's cloudy!"),S("Windy: sway like a tree, then fly a kite with your arm.","Whoosh! It's windy!")],watch:"Press Play video to see the real weather move.",short:"Rainy and windy only."},
  {name:"What's the weather?",phase:"Development",kind:"scratch",pur:"recog",mood:"think",min:4,res:"scratch",
   steps:[S("A photo is hidden under the squares. A child taps a square to look.","What's the weather?"),S("Children guess after each square. When they know, say it together.","It's rainy!"),S("Next round: a new photo.")],watch:"Give every child a turn to tap.",short:"Play three rounds."},
  {name:"Brain break: freeze dance",phase:"Development",kind:"yt",pur:"act",mood:"windy",min:3,res:"yt",ytBank:"dance",
   steps:[S("Everyone stands up and dances. Freeze when the music stops."),S("Use ◀ ▶ to pick another dance.")],watch:"Join in.",short:"One minute."},
  {name:"Game: Show me the weather!",phase:"Production",kind:"touchme",pur:"act",mood:"windy",min:4,res:"touchme",
   steps:[S("Everyone stands up. Press Next call: Cloud calls a weather.","Rainy! Drip, drop!"),S("Children do the action. Trick them by doing a different action."),S("Wrong or too slow: sit down. Last one or two standing: press Winner!","We have a winner!")],watch:"First three calls slowly, with no tricks.",short:"Play two rounds."},
  {name:"Game: Dress for the weather!",phase:"Production",kind:"pmatch",pur:"recog",mood:"think",min:5,res:"pmatch",
   steps:[S("Two teams. A child taps a weather, then the thing we need.","It's rainy! What do we need?"),S("A correct match: everyone mimes it (open the umbrella, put on the hat, zip up the coat, fly the kite).","It's rainy! I need an umbrella!"),S("Round 2 (button): match each weather photo to its picture.")],watch:"Every child gets a turn.",short:"Play one round."},
  {name:"Weather chant",phase:"Conclusion",kind:"chant",pur:"chant",mood:"happy",min:2,res:"chant",
   steps:[S("Say the chant line by line with the actions. Children copy.","Sunny, sunny, shine, shine, shine!"),S("Second time: you say the weather word, children do the action and finish the line.")],watch:"Tick who can say four or more weather words.",short:"Say it once."},
  {name:"Goodbye",phase:"Conclusion",kind:"bye",pur:"bye",mood:"bye",min:1,res:"bye",
   steps:[S("Look out of the window one more time.","How's the weather today?"),S("Each child says one weather word to get a sticker.","It's sunny!")],watch:"Praise effort.",short:"Wave and go."},
  {name:"Goodbye song",phase:"Conclusion",kind:"timetogo",pur:"bye1",mood:"bye",min:1,res:"yt",ytBank:"bye",
   steps:[S("Play the goodbye song. Wave goodbye.","Goodbye! See you!")],watch:"End on a happy note.",short:"Wave and say goodbye."}
 ],
 stages:[],prefer:[],songsName:"Songs and videos",homework:"Look out of the window at home with someone. Say: It's sunny / rainy / cloudy / windy!"
};
})();

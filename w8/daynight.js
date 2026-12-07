/* K1 Integration · Seasons and Natural Disasters (Week 8) · Lesson 2 "Sky and Space" (Wed 9 Dec 2026) · fixed 40-minute lesson.
   Question-led design (agreed 7 Dec): What's in the sky? / Is it day or night? / What do you do at night?
   Known answers: sun, moon, stars, rainbow, cloud, day, night. New words: rocket, astronaut.
   Opens with a team recap quiz on Tuesday (Slow reveal). Team A vs Team B score continues from Tuesday.
   Relay "Jump on it" uses the printed photo cards (w8/W8_photo_cards.pdf). */
window.EXTRA_LESSONS=window.EXTRA_LESSONS||{};
(function(){
const SR_='sky/media/real/real-',SM='sky/media/',SK='sky/sound/',WI='weather/media/img/',WV='weather/media/video/',R='w8/real/real-',SN='w8/sound/';
const Y=(id,t,b)=>({id,t,b});
const SONGS=[Y("yCjJyiqpAuU","Twinkle Twinkle Little Star (Super Simple Songs)","Twinkle Twinkle Little Star"),Y("vcUyDAO1Fk0","Sun, Moon, and Stars (The Singing Walrus)","Sun, Moon and Stars"),Y("XcW9Ct000yY","The Sun Comes Up! (Dream English Kids)","The Sun Comes Up")];
const S=(d,y)=>y?{do:d,say:y}:{do:d};
const card=(part,word,say,pic,pre)=>({t:'card',part,word,say,pic,pre:pre||'Look... the'});
const item=(w,o)=>Object.assign({t:'item',w},o);
const SAY={sun:"I see the sun!",moon:"I see the moon!",stars:"I see the stars!",rainbow:"I see a rainbow!",cloud:"I see a cloud!",rocket:"A rocket!",astronaut:"An astronaut!"};
window.EXTRA_LESSONS.w8_daynight={
 title:"Sky and Space",level:"K1",ribSub:"Integration",plain:true,chipItem:true,
 sub:"K1 Integration · Seasons and Natural Disasters (Week 8) · Lesson 2 · Sky and Space, Day and Night · 40 minutes",teacher:"",
 week:"8",unit:"8",unitName:"Seasons and Natural Disasters",date:"Wednesday 9 December 2026",cls:"K1A",
 objective:"Children answer What's in the sky?, Is it day or night? and What do you do at night? in full sentences, recall Tuesday's weather sentences, and learn two new words: rocket and astronaut.",
 objectives:["Recall Tuesday's language: How's the weather? It's (sunny).","Answer What's in the sky? with I see the (sun / moon / stars / a rainbow).","Answer Is it day or night? with It's day / It's night, and What do you do at night? with I go to sleep.","Recognise and say two new words: rocket and astronaut.","Take turns and compete fairly in teams."],
 vocab:["sun","moon","stars","rainbow","cloud","day","night","school","sleep","rocket (new)","astronaut (new)"],
 structures:["What's in the sky? I see the (moon).","Is it day or night? It's night.","What do you do at night? I go to sleep.","In the morning, I go to school.","A rocket! / An astronaut!"],
 prep:["Open the Lesson Builder, choose 'Sky and Space' and press Open lesson player","Press 'Open student screen' and drag that window onto the TV; press Full screen","Same Team A / Team B as Tuesday (the score carries on)","Lay the printed photo cards on the floor for Jump on it: sun, moon, stars, rainbow, rocket, astronaut","Children come back from the church visit at about 09:20: start calmly"],
 materials:["Laptop and touchscreen TV with the Lesson Builder (Sky and Space)","Speakers","Printed photo cards (W8_photo_cards.pdf): sun, moon, stars, rainbow, rocket, astronaut","Week 8 checklist (W8_checklist.pdf)","Stickers"],
 words:["sun","moon","stars","rocket","astronaut"],
 emo:{sun:'☀️',moon:'\u{1F319}',stars:'⭐',cloud:'☁️',rainbow:'\u{1F308}',day:'☀️',night:'\u{1F319}',sky:'❓',rocket:'\u{1F680}',astronaut:'\u{1F468}‍\u{1F680}'},
 wordLine:SAY,
 pics:{sun:R+'sun.jpg',moon:SR_+'moon.jpg',stars:SR_+'stars.jpg',cloud:WI+'real-cloudy.jpg',rainbow:R+'rainbow.jpg',sky:R+'rainbow.jpg',
  day:R+'dayst.jpg',night:R+'nightst.jpg',school:R+'school.jpg',play:R+'play.jpg',teeth:R+'teeth.jpg',sleep:R+'sleep.jpg',owl:R+'owl.jpg',rocket:R+'rocket.jpg',astronaut:R+'astronaut.jpg'},
 sfx:{good:SM+'sound/good.mp3',oops:SM+'sound/oops.mp3',win:SM+'sound/win.mp3',tap:SM+'sound/tap.mp3',
  an_owl:SK+'owl.mp3'},
 mascot:{idle:SM+"mascot/cloud_idle.webm",hello:SM+"mascot/cloud_hello.webm",think:SM+"mascot/cloud_think.webm",bye:SM+"mascot/cloud_bye.webm",sleep:SM+"mascot/cloud_sleep.webm",windy:SM+"mascot/cloud_windy.webm",happy:SM+"mascot/cloud_happy.webm",sad:SM+"mascot/cloud_sad.webm",angry:SM+"mascot/cloud_angry.webm"},
 hello:{q:"What's in the sky?",pic:"sun",t:"I see the sun!"},
 light:{q:"Is it day or night?",
  day:{img:R+'dayst.jpg',ans:"It's day! \u2600\uFE0F",say:"It's day! In the morning, I go to school.",rt:[{img:R+'school.jpg',say:"It's day! In the morning, I go to school."},{img:R+'play.jpg',say:"It's day! I play outside."}]},
  night:{img:R+'nightst.jpg',ans:"It's night! \u{1F319}",say:"It's night! I go to sleep.",rt:[{img:R+'sleep.jpg',say:"It's night! I go to sleep."},{img:R+'teeth.jpg',say:"At night, I brush my teeth."}]}},
 bye:{q:"Goodbye! See you on Friday!",pic:"moon"},
 poster:null,
 theme:{bg:SM+"img/bg.jpg",scene:"meadow",deco:"none",sky:["#4C9BE8","#A9D8FF","#EAF6FF"],hills:["#B5E48C","#8BD17C","#62BC6A"]},
 yt:SONGS,
 chant:["What's in the sky? I see the sun! It's day, it's day! Hooray!","What's in the sky? I see the moon! It's night, it's night! Shh...","What's in the sky? I see the stars! Twinkle, twinkle, twinkle!","Good morning! Good morning! I go to school!","Good night! Good night! I go to sleep..."],
 chant2:{title:"Sky and space chant",sing:'w8/audio/chant-sky-sing.mp3',turn:'w8/audio/chant-sky-turn.mp3',parts:["sun", "moon", "stars", "school", "sleep"],lines:[[5.06, 14.36], [16.22, 24.86], [26.94, 35.64], [36.76, 46.36], [47.76, 56.4]],len:58.5,credit:'Made with Gemini for this lesson'},
 chantActions:["Big sun with your arms, then hands up.","Hands by your cheek, finger on lips.","Twinkle your fingers.","Walk on the spot with a backpack.","Hands by your cheek, slow and quiet."],
 reveal:{head:"Recap quiz: Tuesday's weather!",q:"How's the weather?",intro:"Remember Tuesday? Hands up when you know!",dur:12,zoom:7,items:[
   {img:WI+'real-rainy.jpg',say:"It's rainy!"},{img:R+'hotseason.jpg',say:"It's hot!"},{img:WI+'real-windy.jpg',say:"It's windy!"},{img:R+'hat.jpg',say:"It's sunny! I need my hat!"},{img:R+'coat.jpg',say:"It's cold! I need my coat!"},{img:R+'thunder.jpg',say:"It's cloudy! Boom! Thunder!"}]},
 match:{q:"Is it day or night?",rounds:[
   [["day","sun"],["night","moon"],["day","school"],["night","sleep"]],
   [["day","play"],["night","stars"],["day","rainbow"],["night","owl"]]],
  ok:{sun:['day'],school:['day'],play:['day'],rainbow:['day'],moon:['night'],sleep:['night'],stars:['night'],owl:['night']},
  say:{sun:"I see the sun! It's day!",moon:"I see the moon! It's night!",school:"In the morning, I go to school!",sleep:"At night, I go to sleep!",play:"In the day, I play outside!",stars:"I see the stars! It's night!",rainbow:"I see a rainbow! It's day!",owl:"I see an owl! It's night! Hoo, hoo!"}},
 countdown:{from:10,head:"Rocket countdown!",intro:"Crouch down! Count with me!",vid:R+'rocket.mp4',img:R+'rocket.jpg',say:"Blast off! A rocket! Up to the moon and the stars!"},
 caller:{head:"Jump on it!",how:"Cards on the floor. One player from each team. Listen, then jump on the right card!",intro:"Line up in your teams!",words:["sun","moon","stars","rainbow","rocket","astronaut"],
  say:{sun:"Jump on the sun!",moon:"Jump on the moon!",stars:"Jump on the stars!",rainbow:"Jump on the rainbow!",rocket:"Jump on the rocket!",astronaut:"Jump on the astronaut!"}},
 fixed:[
  {name:"Welcome",phase:"Intro",kind:"intro",pur:"intro",mood:"hello",min:1,res:"intro",
   steps:[S("Children sit in their teams (same as Tuesday). Show the title page."),S("Point up.","Look up! What's in the sky?")],watch:"Back from the church visit: calm start.",short:"Skip to the hello song."},
  {name:"Hello song",phase:"Intro",kind:"greet",pur:"greet",mood:"hello",min:2,res:"yt",ytBank:"greet",
   steps:[S("Play the hello song and sing with the actions.","Good morning, everyone!")],watch:"Sing and move with them.",short:"One verse."},
  {name:"Recap quiz: Slow reveal",phase:"Intro",kind:"reveal",pur:"recog",mood:"think",min:4,res:"reveal",
   steps:[S("Tuesday's weather photos zoom out slowly. Hands up when you know.","How's the weather?"),S("Point only for a full sentence. Press Team A / Team B got it.","It's windy!")],watch:"Full sentence = point. The scoreboard continues from Tuesday.",short:"Three photos."},
  {name:"What's in the sky?",phase:"Presentation",kind:"sx",pur:"act",mood:"happy",min:5,res:"sx",
   seq:[card("sky","SKY?","What's in the sky?","sky","What's in the..."),
    item("sun",{img:R+'sun.jpg',vid:R+'sun.mp4',say:"What's in the sky? I see the sun!"}),item("moon",{img:SR_+'moon.jpg',vid:SR_+'moon.mp4',say:"What's in the sky? I see the moon!"}),
    item("stars",{img:SR_+'stars.jpg',vid:SR_+'stars.mp4',say:"What's in the sky? I see the stars!"}),item("rainbow",{img:R+'rainbow.jpg',vid:R+'rainbow.mp4',say:"What's in the sky? I see a rainbow!"}),
    item("cloud",{img:WI+'real-cloudy.jpg',vid:WV+'real-cloudy.mp4',say:"What's in the sky? I see a cloud!"})],
   steps:[S("The focus is the QUESTION. Ask it every time and point up.","What's in the sky?"),S("Named child answers: full sentence (strong) or just the word / pointing (not ready yet).","Ploy, what's in the sky? / I see the moon!"),S("Whole class: question and answer together, with the action (sun circle, sleepy moon, twinkle stars, rainbow arc, puffy cloud).")],watch:"Push 'I see the...', not just the word. Pause clips while you talk.",short:"Sun, moon, stars."},
  {name:"Is it day or night? (light switch)",phase:"Presentation",kind:"light",pur:"act",mood:"sleep",min:4,res:"light",
   steps:[S("The street is bright. Ask the question. Children answer, then press Show answer: a school photo appears.","Is it day or night? It's day!"),S("Press Lights off: the street slowly goes dark. Everyone puts their head on their hands and closes their eyes. Ask again, then Show answer.","It's night! I go to sleep."),S("Next photo shows another day or night routine (play, brush teeth). Children mime it: backpack walk, play, brush teeth, sleep. Switch back and forth faster.","What do you do at night? I brush my teeth.")],watch:"Night: quiet voices. Day: big stretch and wake up. Let a child press Lights off / Lights on on the TV.",short:"One switch each way."},
  {name:"New words: rocket and astronaut",phase:"Presentation",kind:"sx",pur:"act",mood:"windy",min:3,res:"sx",
   seq:[card("rocket","ROCKET","A rocket! Whoosh!","rocket","Look... a"),item("rocket",{img:R+'rocket.jpg',vid:R+'rocket.mp4',say:"A rocket! Whoosh! It goes up to the moon!"}),
    card("astronaut","ASTRONAUT","An astronaut!","astronaut","Look... an"),item("astronaut",{img:R+'astronaut.jpg',vid:R+'astronaut.mp4',say:"An astronaut! The astronaut goes to the moon in a rocket."})],
   steps:[S("Rocket: hands together above your head, shoot up.","A rocket! Whoosh!"),S("Astronaut: put on a big helmet with your hands, float slowly.","An astronaut!"),S("Mix them: you do the action, they say the word; then the other way round.")],watch:"Say each word three times. 'Astronaut': clap the three beats as-tro-naut.",short:"One clip each."},
  {name:"Rocket countdown",phase:"Presentation",kind:"countdown",pur:"act",mood:"windy",min:2,res:"countdown",
   steps:[S("Movement break. Everyone stands up and crouches like a rocket. Press Start countdown.","10, 9, 8..."),S("Count down to 1, then jump up high.","Blast off! A rocket!")],watch:"Count loudly together. Then sit down calmly for the song.",short:"Skip if pupils are tired."},
  {name:"Twinkle, Twinkle, Little Star",phase:"Development",kind:"yt",pur:"song",mood:"happy",min:3,res:"yt",
   steps:[S("Play Twinkle, Twinkle, Little Star. Twinkle your fingers and point up."),S("Stop the song after 'How I wonder what you are'. Ask a team: What's in the sky?")],watch:"Use the pause trick.",short:"One verse."},
  {name:"Day and night chant",phase:"Development",kind:"chant2",pur:"chant",mood:"happy",min:2,res:"chant2",
   steps:[S("Press Sing along: everyone sings with the actions.","What's in the sky? I see the sun!"),S("Then press Your turn: the answer words go quiet, so the children shout them. Teams can take alternate lines for a point."),S("Slow makes it easier the first time.")],watch:"Listen for the answer words in Your turn.",short:"Sing along once."},
  {name:"Game: Day or night? (teams)",phase:"Production",kind:"pmatch",pur:"recog",mood:"think",min:4,res:"pmatch",
   steps:[S("Teams take turns. A child taps DAY or NIGHT, then a picture that goes with it.","Is it day or night?"),S("Point only if the child also says the sentence.","It's night! I go to sleep."),S("Round 2 (button): four more pictures.")],watch:"Team points go straight onto the week scoreboard.",short:"Round 1 only."},
  {name:"Game: Jump on it! (printed cards)",phase:"Production",kind:"caller",pur:"act",mood:"windy",min:6,res:"caller",
   steps:[S("Cards on the floor. One player from each team stands at the start line. Press First call.","Jump on the rocket!"),S("First to jump on the right card wins a point (+1 button). Press Show the picture to check."),S("Winner stays on; the other team sends a new player. To score, the winner says the sentence: I see the moon! / A rocket!")],watch:"Space the cards out. Walk, don't run, if the floor is slippery.",short:"Six calls."},
  {name:"Team scores",phase:"Conclusion",kind:"score",pur:"bye",mood:"happy",min:1,res:"score",
   steps:[S("Show today's scores and the week total. Winners cheer, the others clap them.","Team B wins today!"),S("Friday decides the week!")],watch:"Model good losing.",short:"Say the winner."},
  {name:"Goodbye check",phase:"Conclusion",kind:"bye",pur:"bye",mood:"bye",min:2,res:"bye",
   steps:[S("Ask 6-8 named children who were not checked on Tuesday. Sticker for each answer.","What's in the sky? / Is it day or night?"),S("Tick the Week 8 checklist: full sentence / word / action.")],watch:"This is your assessment. The rest of the class answers together.",short:"Four children."},
  {name:"Goodbye song",phase:"Conclusion",kind:"timetogo",pur:"bye1",mood:"bye",min:1,res:"yt",ytBank:"bye",
   steps:[S("Play the goodbye song. Wave goodbye.","Goodbye! See you on Friday!")],watch:"End on a happy note.",short:"Wave and say goodbye."}
 ],
 stages:[],prefer:[],songsName:"Songs and videos",homework:"Look at the sky at home tonight. Ask your family: What's in the sky?"
};
})();

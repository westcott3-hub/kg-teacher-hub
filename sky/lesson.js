/* K1 Integration · Seasons and Natural Disasters (Week 8) · "In the Sky" · fixed 40-minute lesson.
   Same standard as senses_obs: fixed stages, real sounds (Wikimedia Commons), games from senses_obs/stages.js.
   Overrides the generated "sky" entry. Round 2 (1 Dec): real Pexels photos and videos added; Gemini chant still to come. */
window.EXTRA_LESSONS=window.EXTRA_LESSONS||{};
(function(){
const M='sky/media/',I=M+'img/',RL=M+'real/real-',SND='sky/sound/';
const Y=(id,t,b)=>({id,t,b});
const SONGS=[Y("vcUyDAO1Fk0","Sun, Moon, and Stars (The Singing Walrus)","Sun, Moon and Stars"),Y("yCjJyiqpAuU","Twinkle Twinkle Little Star (Super Simple Songs)","Twinkle Twinkle Little Star"),
 Y("XcW9Ct000yY","The Sun Comes Up! (Dream English Kids)","The Sun Comes Up"),Y("CEFL-4weVsI","Sunny Day (Super Simple Songs)","Sunny Day"),Y("rD6FRDd9Hew","How's The Weather? (Super Simple Songs)","How's the weather?")];
const DANCE=[Y("xoyEDrMDirA","Red Light, Green Light freeze dance (Super Simple Songs)","Freeze dance")];
const S=(d,y)=>y?{do:d,say:y}:{do:d};
const card=(part,word,q,say,pic,pre)=>({t:'card',part,word,q,say,pic,pre:pre||'Look... the'});
const item=(w,o)=>Object.assign({t:'item',w},o);
window.EXTRA_LESSONS.sky={
 title:"In the Sky",level:"K1 · age 3",ribSub:"Integration",plain:true,
 sub:"K1 Integration · Seasons and Natural Disasters (Week 8) · In the Sky · 40 minutes",teacher:"",
 objective:"Children can name the sun, the moon, stars and a storm, say I can see the (sun), tell day from night, and know that in a storm we go inside.",
 objectives:["Name the sun, the moon, stars and a storm.","Say what they can see: I can see the (moon).","Tell day from night: the sun = day, the moon and stars = night.","Know the safety rule: Storm! Go inside!"],
 vocab:["sun","moon","stars","storm","day","night","rain","thunder"],
 structures:["What can you see in the sky?","I can see the (sun).","It's day. / It's night.","Storm! Go inside!"],
 prep:["Open the Lesson Builder, choose 'In the Sky' and press Open lesson player","Press 'Open student screen' and drag that window onto the TV; press Full screen","Test the sound (one mystery sound, one YouTube song)","Put a blanket over a table, or mark a corner, as the 'house' for the storm game","Optional: a torch (flashlight) for the sun and the moon"],
 materials:["Laptop and TV with the Lesson Builder (In the Sky)","Speakers","Real day, night and storm sounds (in the lesson)","A 'house' corner or blanket for the storm game","Paper and crayons"],
 words:["sun","moon","stars","storm"],
 emo:{sun:'☀️',moon:'\u{1F319}',stars:'⭐',storm:'⛈️',house:'\u{1F3E0}'},
 wordLine:{sun:"I can see the sun.",moon:"I can see the moon.",stars:"I can see the stars.",storm:"Storm! Go inside!"},
 pics:{sun:RL+'sun.jpg',moon:RL+'moon.jpg',stars:RL+'stars.jpg',storm:RL+'storm.jpg',rain:RL+'rain.jpg',house:I+'sky-house.jpg',
  'sun picture':I+'sky-sun.jpg','moon picture':I+'sky-moon.jpg','stars picture':I+'sky-stars.jpg','storm picture':I+'sky-storm.jpg',
  'sun shadow':I+'sil-sun.png','moon shadow':I+'sil-moon.png','stars shadow':I+'sil-stars.png','storm shadow':I+'sil-storm.png'},
 sil:{sun:I+'sil-sun.png',moon:I+'sil-moon.png',stars:I+'sil-stars.png',storm:I+'sil-storm.png'},
 sfx:{good:M+'sound/good.mp3',oops:M+'sound/oops.mp3',win:M+'sound/win.mp3',tap:M+'sound/tap.mp3',
  an_sun:SND+'rooster.mp3',an_moon:SND+'owl.mp3',an_stars:SND+'crickets.mp3',an_storm:SND+'thunder.mp3',an_rain:SND+'rain.mp3',
  'an_sun picture':SND+'rooster.mp3','an_moon picture':SND+'owl.mp3','an_stars picture':SND+'crickets.mp3','an_storm picture':SND+'thunder.mp3',
  'an_sun shadow':SND+'rooster.mp3','an_moon shadow':SND+'owl.mp3','an_stars shadow':SND+'crickets.mp3','an_storm shadow':SND+'thunder.mp3'},
 mascot:{idle:M+"mascot/cloud_idle.webm",hello:M+"mascot/cloud_hello.webm",think:M+"mascot/cloud_think.webm",bye:M+"mascot/cloud_bye.webm",sleep:M+"mascot/cloud_sleep.webm",windy:M+"mascot/cloud_windy.webm",happy:M+"mascot/cloud_happy.webm",sad:M+"mascot/cloud_sad.webm",angry:M+"mascot/cloud_angry.webm"},
 hello:{q:"What can you see in the sky?",pic:"sun",t:"I can see the sun!"},
 bye:{q:"Goodbye! See you!",pic:"moon"},
 poster:I+'sky-poster.jpg',
 scene:{img:I+'sky-scene.jpg',iw:1600,ih:900,q:"What can you see?",items:[
  {name:"sun",word:"sun",fact:"The sun is up in the day. It is hot and bright.",say:"I can see the sun!",box:[250,210,300,300],spot:[250,210,95],hot:[250,210,200,200]},
  {name:"storm",word:"storm",fact:"A storm has rain, wind and thunder. We go inside!",say:"A storm! Go inside!",box:[800,215,300,300],spot:[800,215,95],hot:[800,215,200,200]},
  {name:"moon",word:"moon",fact:"We see the moon at night. Time to sleep!",say:"I can see the moon!",box:[1300,230,240,280],spot:[1300,230,90],hot:[1300,230,170,190]},
  {name:"stars",word:"stars",fact:"Stars twinkle at night.",say:"I can see the stars!",box:[1290,520,230,220],spot:[1290,520,80],hot:[1290,520,160,150]},
  {name:"house",word:"house",fact:"In a storm we stay in the house. We are safe inside.",say:"Go inside!",box:[800,640,230,240],spot:[800,640,80],hot:[800,640,160,160]}]},
 theme:{bg:I+"bg.jpg",scene:"meadow",deco:"none",sky:["#4C9BE8","#A9D8FF","#EAF6FF"],hills:["#B5E48C","#8BD17C","#62BC6A"]},
 yt:SONGS,dance:DANCE,
 chant:["Sun, sun, in the day!","Moon, moon, at night!","Stars, stars, twinkle, twinkle!","Storm, storm! Boom, boom, boom!","Storm! Storm! Go inside!","Sun, moon, stars. Hooray!"],
 chantActions:["Make a big circle with your arms.","Hands together by your cheek: sleep.","Open and close your hands.","Stamp your feet like thunder.","Run to the 'house' and crouch down.","Hands up high."],
 chant2:{title:'Sky chant',sing:'sky/audio/chant-sing.mp3',turn:'sky/audio/chant-turn.mp3',
  parts:['sun','moon','stars','storm','storm',null],
  lines:[[1.02,3.70],[3.82,6.00],[6.12,8.40],[8.54,11.50],[11.68,15.80],[15.98,21.20]],len:25.0,credit:'Made with Gemini for this lesson'},
 touch:{parts:["sun","moon","stars","storm"],head:"Show me...",
  say:{sun:"The sun! Big and round!",moon:"The moon! Sleep!",stars:"Stars! Twinkle, twinkle!",storm:"Storm! Go inside!"},intro:"Stand up! Show me the sky!",winner:"We have a winner!"},
 match:{q:"Match it! Which one goes together?",rounds:[
   [["sun","sun shadow"],["moon","moon shadow"],["stars","stars shadow"],["storm","storm shadow"]],
   [["storm","storm picture"],["stars","stars picture"],["sun","sun picture"],["moon","moon picture"]]],
  say:{"sun picture":"I can see the sun!","moon picture":"I can see the moon!","stars picture":"I can see the stars!","storm picture":"A storm! Go inside!","sun shadow":"I can see the sun!","moon shadow":"I can see the moon!","stars shadow":"I can see the stars!","storm shadow":"A storm! Go inside!"}},
 fixed:[
  {name:"Welcome",phase:"Intro",kind:"intro",pur:"intro",mood:"hello",min:1,res:"intro",
   steps:[S("Children sit on the carpet. Show the title page on the TV."),S("Point to the four pictures. Children copy.","Sun, moon, stars, storm!"),S("Press Let's go!")],watch:"Keep it to one minute.",short:"Skip to the hello song."},
  {name:"Hello song",phase:"Intro",kind:"greet",pur:"greet",mood:"hello",min:3,res:"yt",ytBank:"greet",
   steps:[S("Greet the class. Play the hello song and sing with the actions.","Good morning, everyone!"),S("Point out of the window.","What can you see in the sky?")],watch:"Sing and move with them.",short:"Sing one verse only."},
  {name:"Meet the words",phase:"Presentation",kind:"words",pur:"words",mood:"idle",min:3,res:"words",
   steps:[S("Tap each picture. Say the word, children repeat.","The sun!"),S("Do the action for each one: sun: big circle with your arms. moon: hands by your cheek, sleep. stars: open and close your hands. storm: stamp like thunder."),S("Say it with the sentence. Children copy.","I can see the moon!")],watch:"Four words only. Praise any sound or action.",short:"Say each word once."},
  {name:"Day: the sun",phase:"Presentation",kind:"sx",pur:"act",mood:"happy",min:3,res:"sx",
   seq:[card("sun","SUN","Look... the SUN!","It's day! I can see the sun!","sun"),item("sun",{img:RL+'sun.jpg',vid:RL+'sun.mp4',snd:'an_sun',say:"Cock-a-doodle-doo! Good morning! It's day. I can see the sun!"})],
   steps:[S("Card: make a big sun with your arms. Children copy.","It's day! I can see the sun!"),S("Next: the rooster says good morning. Stretch and wake up together.","Good morning, sun!")],watch:"Big, slow actions. Everyone copies.",short:"Card only."},
  {name:"Night: the moon and stars",phase:"Presentation",kind:"sx",pur:"act",mood:"sleep",min:4,res:"sx",
   seq:[card("moon","MOON","Look... the MOON!","It's night! I can see the moon!","moon"),item("moon",{img:RL+'moon.jpg',vid:RL+'moon.mp4',snd:'an_moon',say:"Hoo, hoo! It's night. I can see the moon!"}),
    card("stars","STARS","Look... the","Twinkle, twinkle! I can see the stars!","stars"),item("stars",{img:RL+'stars.jpg',vid:RL+'stars.mp4',snd:'an_stars',say:"Twinkle, twinkle! I can see the stars!"})],
   steps:[S("Moon card: hands by your cheek, 'sleep'. Children copy.","It's night! I can see the moon!"),S("Owl sound: Hoo, hoo! Whisper together, it's night time."),S("Stars: open and close your hands like twinkling stars.","Twinkle, twinkle! I can see the stars!")],watch:"Use a quiet night-time voice; it calms the class.",short:"Moon only."},
  {name:"Sun, moon and stars song",phase:"Presentation",kind:"yt",pur:"song",mood:"happy",min:3,res:"yt",
   steps:[S("Play Sun, Moon and Stars (or Twinkle Twinkle). Do the actions for sun, moon and stars."),S("Use ◀ ▶ or Choose a video for another song.")],watch:"Stop after one verse if they lose focus.",short:"One verse."},
  {name:"Storm! Go inside!",phase:"Development",kind:"sx",pur:"act",mood:"windy",min:4,res:"sx",
   seq:[card("storm","STORM","Look... a","Oh! A storm! Boom, boom!","storm"),item("storm",{img:RL+'storm.jpg',vid:RL+'storm.mp4',snd:'an_storm',say:"Boom! A storm! Go inside!"}),item("rain",{img:RL+'rain.jpg',vid:RL+'rain.mp4',snd:'an_rain',say:"Drip, drop! Rain! Stay inside."}),item("house",{img:I+'sky-house.jpg',say:"We are safe inside. Phew!"})],
   steps:[S("Storm card: stamp your feet like thunder.","A storm! Boom, boom!"),S("Thunder sound: everyone runs to the 'house' corner and crouches down.","Storm! Go inside!"),S("Rain sound: wiggle your fingers like rain. Last card: we are safe inside, big smile.","We are safe inside!")],watch:"Keep it fun and calm, not scary. The message: in a storm, we go inside.",short:"Thunder and the house only."},
  {name:"Mystery sounds: day or night?",phase:"Development",kind:"sx",pur:"recog",mood:"think",min:4,res:"sx",
   seq:[item("sun",{img:RL+'sun.jpg',snd:'an_sun',mys:1,say:"A rooster! Cock-a-doodle-doo! It's day!"}),item("moon",{img:RL+'moon.jpg',snd:'an_moon',mys:1,say:"An owl! Hoo, hoo! It's night!"}),
    item("storm",{img:RL+'storm.jpg',snd:'an_storm',mys:1,say:"Thunder! Boom! A storm! Go inside!"}),item("stars",{img:RL+'stars.jpg',snd:'an_stars',mys:1,say:"Crickets! It's night. I can see the stars!"})],
   steps:[S("Finger on lips. Press Play sound. The picture is hidden.","Listen! Day or night?"),S("Children guess: day or night? Then press Show it!","It's night!"),S("Everyone does the action: sun circle, sleep, or run inside.")],watch:"Accept 'day' or 'night' as a great answer.",short:"Do three sounds."},
  {name:"Brain break: freeze dance",phase:"Development",kind:"yt",pur:"act",mood:"windy",min:3,res:"yt",ytBank:"dance",
   steps:[S("Everyone stands up and dances. Freeze when the music stops."),S("Use ◀ ▶ to pick another dance.")],watch:"Join in.",short:"One minute."},
  {name:"Game: Show me...!",phase:"Production",kind:"touchme",pur:"act",mood:"windy",min:4,res:"touchme",
   steps:[S("Everyone stands up. Press Next call: Cloud calls the sky.","Storm! Go inside!"),S("Children do the action: sun = big circle, moon = sleep, stars = twinkle, storm = run to the house. Trick them by doing a different action."),S("Wrong or too slow: sit down. Last one or two standing: press Winner!","We have a winner!")],watch:"First three calls slowly, with no tricks.",short:"Play two rounds."},
  {name:"Game: Match it! (shadows)",phase:"Production",kind:"pmatch",pur:"recog",mood:"think",min:4,res:"pmatch",
   steps:[S("Two teams. A child taps a picture, then its shadow.","Match it! Moon... moon shadow!"),S("A correct match plays its sound. The class says the sentence.","I can see the moon!"),S("Round 2 (button): match each real photo to its picture.")],watch:"Every child gets a turn.",short:"Play one round."},
  {name:"Sky chant",phase:"Conclusion",kind:"chant2",pur:"chant",mood:"happy",min:2,res:"chant2",
   steps:[S("Press Sing along. Do the actions: big sun, sleep, twinkle, stamp, run inside.","Sun, sun, in the day!"),S("Then press Your turn: sun, moon, stars and storm go quiet, so the children shout them.","SUN!"),S("Slow makes it easier the first time.")],watch:"Tick who can say all four words.",short:"Sing along once."},
  {name:"Goodbye",phase:"Conclusion",kind:"bye",pur:"bye",mood:"bye",min:1,res:"bye",
   steps:[S("Ask: what can you see in the sky? Day or night?","I can see the moon! It's night!"),S("Homework: look at the sky at home, in the day and at night.")],watch:"Praise effort.",short:"Wave and go."},
  {name:"Goodbye song",phase:"Conclusion",kind:"timetogo",pur:"bye1",mood:"bye",min:1,res:"yt",ytBank:"bye",
   steps:[S("Play the goodbye song. Wave goodbye.","Goodbye! See you!")],watch:"End on a happy note.",short:"Wave and say goodbye."}
 ],
 stages:[],prefer:[],songsName:"Songs and videos",homework:"Look at the sky with someone at home, in the day and at night. Say: I can see the sun / the moon / the stars!"
};
})();

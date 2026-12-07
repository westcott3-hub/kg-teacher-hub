/* K1 Integration · Seasons and Natural Disasters (Week 8) · Lesson 2 "Day and Night" · fixed 40-minute lesson.
   Sky and space + time (day / night, morning / night routines). Reuses the In the Sky real clips and sounds (sky/),
   adds Pexels photos/clips in w8/real. Stage types: sx / touchme / pmatch (senses_obs/stages.js), countdown (w8/stages.js). */
window.EXTRA_LESSONS=window.EXTRA_LESSONS||{};
(function(){
const SR_='sky/media/real/real-',SM='sky/media/',SK='sky/sound/',WI='weather/media/img/',WV='weather/media/video/',R='w8/real/real-',SN='w8/sound/';
const Y=(id,t,b)=>({id,t,b});
const SONGS=[Y("yCjJyiqpAuU","Twinkle Twinkle Little Star (Super Simple Songs)","Twinkle Twinkle Little Star"),Y("vcUyDAO1Fk0","Sun, Moon, and Stars (The Singing Walrus)","Sun, Moon and Stars"),
 Y("XcW9Ct000yY","The Sun Comes Up! (Dream English Kids)","The Sun Comes Up"),Y("CEFL-4weVsI","Sunny Day (Super Simple Songs)","Sunny Day")];
const DANCE=[Y("xoyEDrMDirA","Red Light, Green Light freeze dance (Super Simple Songs)","Freeze dance")];
const S=(d,y)=>y?{do:d,say:y}:{do:d};
const card=(part,word,say,pic,pre)=>({t:'card',part,word,say,pic,pre:pre||'Look... the'});
const item=(w,o)=>Object.assign({t:'item',w},o);
window.EXTRA_LESSONS.w8_daynight={
 title:"Day and Night",level:"K1 · age 3",ribSub:"Integration",plain:true,
 sub:"K1 Integration · Seasons and Natural Disasters (Week 8) · Lesson 2 · Sky, Day and Night · 40 minutes",teacher:"",
 week:"8",unit:"8",unitName:"Seasons and Natural Disasters",date:"Wednesday 9 December 2026",cls:"K1A",
 objective:"Children can name the sun, the moon, stars, a cloud and a rainbow, say It's day / It's night, and say what they do in the morning and at night.",
 objectives:["Name things in the sky: sun, moon, stars, cloud and rainbow.","Say what they can see: I see the (moon).","Tell day from night: It's day. / It's night.","Say what we do: In the morning, I go to school. At night, I sleep."],
 vocab:["sun","moon","stars","cloud","rainbow","day","night","morning","school","sleep"],
 structures:["What's in the sky?","I see the (sun).","It's day. / It's night.","In the morning, I go to school.","At night, I sleep."],
 prep:["Open the Lesson Builder, choose 'Day and Night' and press Open lesson player","Press 'Open student screen' and drag that window onto the TV; press Full screen","Test the sound (one mystery sound, one YouTube song)","Pupils come back from the church visit at about 09:20: start calmly"],
 materials:["Laptop and TV with the Lesson Builder (Day and Night)","Speakers","Real day and night sounds (in the lesson)","Stickers"],
 words:["sun","moon","stars","cloud","rainbow"],
 emo:{sun:'☀️',moon:'\u{1F319}',stars:'⭐',cloud:'☁️',rainbow:'\u{1F308}',day:'☀️',night:'\u{1F319}'},
 wordLine:{sun:"I see the sun.",moon:"I see the moon.",stars:"I see the stars.",cloud:"I see a cloud.",rainbow:"I see a rainbow!"},
 pics:{sun:SR_+'sun.jpg',moon:SR_+'moon.jpg',stars:SR_+'stars.jpg',cloud:WI+'real-cloudy.jpg',rainbow:R+'rainbow.jpg',
  day:R+'dayst.jpg',night:R+'nightst.jpg',school:R+'school.jpg',play:R+'play.jpg',teeth:R+'teeth.jpg',sleep:R+'sleep.jpg',rocket:R+'rocket.jpg'},
 sfx:{good:SM+'sound/good.mp3',oops:SM+'sound/oops.mp3',win:SM+'sound/win.mp3',tap:SM+'sound/tap.mp3',
  an_sun:SK+'rooster.mp3',an_moon:SK+'owl.mp3',an_stars:SK+'crickets.mp3',an_birds:SN+'birds.mp3'},
 mascot:{idle:SM+"mascot/cloud_idle.webm",hello:SM+"mascot/cloud_hello.webm",think:SM+"mascot/cloud_think.webm",bye:SM+"mascot/cloud_bye.webm",sleep:SM+"mascot/cloud_sleep.webm",windy:SM+"mascot/cloud_windy.webm",happy:SM+"mascot/cloud_happy.webm",sad:SM+"mascot/cloud_sad.webm",angry:SM+"mascot/cloud_angry.webm"},
 hello:{q:"What's in the sky?",pic:"sun",t:"I see the sun!"},
 bye:{q:"Goodbye! See you!",pic:"moon"},
 poster:null,
 theme:{bg:SM+"img/bg.jpg",scene:"meadow",deco:"none",sky:["#4C9BE8","#A9D8FF","#EAF6FF"],hills:["#B5E48C","#8BD17C","#62BC6A"]},
 yt:SONGS,dance:DANCE,
 chant:["Sun in the sky. It's day!","Moon in the sky. It's night!","Twinkle, twinkle, little stars!","In the morning, I go to school.","At night, I go to sleep. Shh!"],
 chantActions:["Make a big sun with your arms.","Hands together by your cheek.","Open and close your hands.","Walk on the spot with a backpack.","Hands by your cheek, finger on your lips."],
 touch:{parts:["sun","moon","stars","cloud","rainbow"],head:"Show me...",
  say:{sun:"The sun! A big circle!",moon:"The moon! Sleep!",stars:"Stars! Twinkle, twinkle!",cloud:"A cloud! Big and puffy!",rainbow:"A rainbow! Draw a big arc!"},intro:"Stand up! Show me the sky!",winner:"We have a winner!"},
 match:{q:"Day or night?",rounds:[
   [["day","sun"],["night","moon"],["day","school"],["night","sleep"]],
   [["day","play"],["night","stars"],["day","rainbow"],["night","teeth"]]],
  ok:{sun:['day'],school:['day'],play:['day'],rainbow:['day'],moon:['night'],sleep:['night'],stars:['night'],teeth:['night']},
  say:{sun:"The sun! It's day!",moon:"The moon! It's night!",school:"In the morning, I go to school!",sleep:"At night, I sleep. Shh!",play:"In the day, I play outside!",stars:"The stars! It's night!",rainbow:"A rainbow! It's day!",teeth:"At night, I brush my teeth!"}},
 countdown:{from:10,head:"Rocket countdown!",intro:"Crouch down! Count with me!",vid:R+'rocket.mp4',img:R+'rocket.jpg',say:"Blast off! Up to the moon and the stars!"},
 fixed:[
  {name:"Welcome",phase:"Intro",kind:"intro",pur:"intro",mood:"hello",min:1,res:"intro",
   steps:[S("Children sit on the carpet. Show the title page on the TV."),S("Point to the pictures. Children copy.","Sun, moon, stars!"),S("Press Let's go!")],watch:"Children are back from the church visit: keep it calm.",short:"Skip to the hello song."},
  {name:"Hello song",phase:"Intro",kind:"greet",pur:"greet",mood:"hello",min:3,res:"yt",ytBank:"greet",
   steps:[S("Greet the class. Play the hello song and sing with the actions.","Good morning, everyone!"),S("Quick weather actions from yesterday: sunny, rainy, windy."),S("Point up.","Look up! What's in the sky?")],watch:"Sing and move with them.",short:"Sing one verse only."},
  {name:"Meet the words",phase:"Presentation",kind:"words",pur:"words",mood:"idle",min:4,res:"words",
   steps:[S("Tap each picture. Say the word, children repeat.","I see the sun!"),S("Do the action for each one: sun = big circle, moon = hands by your cheek, stars = twinkle your fingers, cloud = puffy arms, rainbow = draw a big arc."),S("Ask, then answer together.","What's in the sky? I see a rainbow!")],watch:"Five words only. Praise any word or action.",short:"Say each word once."},
  {name:"In the day",phase:"Presentation",kind:"sx",pur:"act",mood:"happy",min:4,res:"sx",
   seq:[card("day","DAY","It's day! The sun is in the sky.","day","It's..."),item("sun",{img:SR_+'sun.jpg',vid:SR_+'sun.mp4',snd:'an_sun',say:"Cock-a-doodle-doo! Good morning! I see the sun!"}),
    item("rainbow",{img:R+'rainbow.jpg',vid:R+'rainbow.mp4',say:"Wow! I see a rainbow!"}),
    item("school",{img:R+'school.jpg',vid:R+'school.mp4',snd:'an_birds',say:"In the morning, I go to school!"}),item("play",{img:R+'play.jpg',say:"In the day, I play outside!"})],
   steps:[S("Day card: make a big sun with your arms.","It's day! I see the sun!"),S("Rainbow: draw a big arc in the air.","I see a rainbow!"),S("School and play: walk on the spot with a backpack, then jump.","In the morning, I go to school!")],watch:"Big, slow actions. Everyone copies.",short:"Day card, sun and school."},
  {name:"At night",phase:"Presentation",kind:"sx",pur:"act",mood:"sleep",min:4,res:"sx",
   seq:[card("night","NIGHT","It's night! The moon is in the sky.","night","It's..."),item("moon",{img:SR_+'moon.jpg',vid:SR_+'moon.mp4',snd:'an_moon',say:"Hoo, hoo! It's night. I see the moon!"}),
    item("stars",{img:SR_+'stars.jpg',vid:SR_+'stars.mp4',snd:'an_stars',say:"Twinkle, twinkle! I see the stars!"}),
    item("teeth",{img:R+'teeth.jpg',say:"At night, I brush my teeth."}),item("sleep",{img:R+'sleep.jpg',vid:R+'sleep.mp4',say:"At night, I sleep. Shh!"})],
   steps:[S("Night card: hands by your cheek. Use a quiet voice.","It's night!"),S("Moon and stars: owl and crickets. Twinkle your fingers.","I see the stars!"),S("Brush your teeth, then sleep. Everyone lies down for three seconds.","At night, I sleep. Shh!")],watch:"The quiet night voice calms the class.",short:"Night card, moon and sleep."},
  {name:"Twinkle, Twinkle, Little Star",phase:"Development",kind:"yt",pur:"song",mood:"happy",min:3,res:"yt",
   steps:[S("Play Twinkle, Twinkle, Little Star. Twinkle your fingers and point up."),S("Use ◀ ▶ for Sun, Moon and Stars.")],watch:"Stop after one verse if they lose focus.",short:"One verse."},
  {name:"Mystery sounds: day or night?",phase:"Development",kind:"sx",pur:"recog",mood:"think",min:4,res:"sx",
   seq:[item("sun",{img:SR_+'sun.jpg',snd:'an_sun',mys:1,say:"A rooster! Cock-a-doodle-doo! It's day!"}),item("moon",{img:SR_+'moon.jpg',snd:'an_moon',mys:1,say:"An owl! Hoo, hoo! It's night!"}),
    item("school",{img:R+'school.jpg',snd:'an_birds',mys:1,say:"Birds! Tweet, tweet! It's morning. Time for school!"}),item("stars",{img:SR_+'stars.jpg',snd:'an_stars',mys:1,say:"Crickets! It's night. I see the stars!"})],
   steps:[S("Finger on lips. Press Play sound. The picture is hidden.","Listen! Day or night?"),S("Children guess, then press Show it!","It's night!"),S("Everyone does the action: big sun or sleep.")],watch:"Accept 'day' or 'night' as a great answer.",short:"Do three sounds."},
  {name:"Brain break: freeze dance",phase:"Development",kind:"yt",pur:"act",mood:"windy",min:2,res:"yt",ytBank:"dance",
   steps:[S("Everyone stands up and dances. Freeze when the music stops.")],watch:"Join in.",short:"One minute."},
  {name:"Game: Day or night?",phase:"Production",kind:"pmatch",pur:"recog",mood:"think",min:5,res:"pmatch",
   steps:[S("Two teams. A child taps DAY or NIGHT, then a picture that goes with it.","The moon! It's night!"),S("A correct match: the class says the sentence.","In the morning, I go to school!"),S("Round 2 (button): four more pictures.")],watch:"Every child gets a turn.",short:"Play one round."},
  {name:"Rocket countdown",phase:"Production",kind:"countdown",pur:"act",mood:"windy",min:3,res:"countdown",
   steps:[S("Everyone crouches down like a rocket. Press Start countdown.","10, 9, 8..."),S("Count down together to 1, then jump up high.","Blast off!"),S("Watch the real rocket. Do it again.","Up to the moon and the stars!")],watch:"Count slowly and loudly together.",short:"Skip if pupils are tired after the church visit."},
  {name:"Game: Show me...!",phase:"Production",kind:"touchme",pur:"act",mood:"windy",min:3,res:"touchme",
   steps:[S("Everyone stands up. Press Next call: Cloud calls something in the sky.","A rainbow!"),S("Children do the action. Trick them by doing a different action."),S("Wrong or too slow: sit down. Last one or two standing: press Winner!")],watch:"First three calls slowly, with no tricks.",short:"Play one round."},
  {name:"Day and night chant",phase:"Conclusion",kind:"chant",pur:"chant",mood:"happy",min:2,res:"chant",
   steps:[S("Say the chant line by line with the actions. Children copy.","Sun in the sky. It's day!"),S("Second time: children finish each line.")],watch:"Tick who can say day and night.",short:"Say it once."},
  {name:"Goodbye",phase:"Conclusion",kind:"bye",pur:"bye",mood:"bye",min:1,res:"bye",
   steps:[S("Ask: what's in the sky at night?","I see the moon!"),S("Each child says one sky word to get a sticker.")],watch:"Praise effort.",short:"Wave and go."},
  {name:"Goodbye song",phase:"Conclusion",kind:"timetogo",pur:"bye1",mood:"bye",min:1,res:"yt",ytBank:"bye",
   steps:[S("Play the goodbye song. Wave goodbye.","Goodbye! See you!")],watch:"End on a happy note.",short:"Wave and say goodbye."}
 ],
 stages:[],prefer:[],songsName:"Songs and videos",homework:"Look at the sky with someone at home, in the day and at night. Say: I see the sun / the moon / the stars!"
};
})();

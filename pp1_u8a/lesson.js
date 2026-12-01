/* K1 English · Pippa and Pop 1 · Unit 8 Transport · Lesson 1 (pp. 94-96) · fixed 40-minute lesson.
   Built to the same standard as senses_obs (fixed stage list, real sounds, games from senses_obs/stages.js).
   Loaded before engine.js / the player script; window.EXTRA_LESSONS overrides the generated pp1_u8a entry.
   Media credits: pp1_u8a/MEDIA_CREDITS.md. Round 2 (1 Dec): real Pexels videos/photos added; Gemini chant still to come. */
window.EXTRA_LESSONS=window.EXTRA_LESSONS||{};
(function(){
const M='pp1_u8a/media/',I=M+'img/',RL=M+'real/real-',SND='pp1_u8a/sound/',PG='media-lib/pp1/pg/',AU='media-lib/pp1/au/',CL='media-lib/pp1/clip/';
const Y=(id,t,b)=>({id,t,b});
const SONGS=[Y("BdrZWu2dZ4c","Driving In My Car (Super Simple Songs)","Driving In My Car"),Y("GzrjwOQpAl0","The Wheels On The Bus (Super Simple Songs)","The Wheels On The Bus"),
 Y("-FST-CqbqUY","I Like To Ride My Bicycle (Super Simple)","I Like To Ride My Bicycle"),Y("8M9hNqVt1jA","Color Car Song (Dream English Kids)","Color Car Song"),
 Y("KyBYuEgvFl0","Baby Car (Pinkfong)","Baby Car (Pinkfong)"),Y("q4_DfK-ZauQ","Drive My Car (Laurie Berkner)","Drive My Car (Laurie Berkner)"),
 Y("Fh_aD5EswXk","Wheels on the Bus Go Round and Round (The Learning Station)","Wheels on the Bus (Learning Station)"),Y("i6lErD-zpM8","Sing Transportation (Music with Nancy)","Transportation song (Nancy)")];
const DANCE=[Y("xoyEDrMDirA","Red Light, Green Light freeze dance (Super Simple Songs)","Red Light, Green Light (freeze)"),Y("BdrZWu2dZ4c","Driving In My Car (Super Simple Songs)","Driving In My Car")];
const S=(d,y)=>y?{do:d,say:y}:{do:d};
const card=(part,word,q,say,pic)=>({t:'card',part,word,q,say,pic,pre:'Look... a'});
const item=(w,o)=>Object.assign({t:'item',w},o);
const pb=(p,t,a)=>({src:PG+'pb-p'+p+'.jpg',t,w:1600,h:1207,au:a.map(n=>({src:AU+'t'+n+'.mp3',t:'Audio (track '+n+')'}))});
const ab=(p,t,a)=>({src:PG+'ab-p'+p+'.jpg',t,w:1600,h:1236,au:a.map(n=>({src:AU+'t'+n+'.mp3',t:'Audio (track '+n+')'}))});
window.EXTRA_LESSONS.pp1_u8a={
 title:"Transport",level:"K1 · age 3",ribSub:"English",plain:true,
 sub:"K1 English · Pippa and Pop 1 · Unit 8 Transport · Lesson 1 (pp. 94-96) · 40 minutes",teacher:"",
 objective:"Children can name bike, bus, car and van, recognise each one by its sound, and say I can see a (bus).",
 objectives:["Name four vehicles: bike, bus, car, van.","Say what they can see: I can see a (bus).","Recognise a vehicle from its sound (bike bell, bus engine and doors, car engine, van reversing beep).","Follow the transport song and the book pages 94 to 96."],
 vocab:["bike","bus","car","van","transport"],
 structures:["What can you see?","I can see a (bus).","It's a (car).","What can you hear? A bike!"],
 prep:["Open the Lesson Builder, choose 'Transport' (Pippa and Pop 1, Unit 8) and press Open lesson player","Press 'Open student screen' and drag that window onto the TV; press Full screen","Test the sound before the class (the transport song, one mystery sound, one YouTube song)","Clear a space on the carpet so every child can stand up and 'drive'","Pupil's Book and Activity Book pp. 94-96 and crayons; Unit 8 stickers (car and bus)"],
 materials:["Laptop and TV with the Lesson Builder (Transport, Unit 8 Lesson 1)","Speakers","Pippa and Pop 1 Pupil's Book and Activity Book pp. 94-96 (also on screen with audio)","Real vehicle sounds and pictures (in the lesson)","Toy cars, a bus, a van and a bike if you have them","Crayons and Unit 8 stickers"],
 words:["bike","bus","car","van"],
 emo:{bike:'\u{1F6B2}',bus:'\u{1F68C}',car:'\u{1F697}',van:'\u{1F690}'},
 wordLine:{bike:"I can see a bike.",bus:"I can see a bus.",car:"I can see a car.",van:"I can see a van."},
 pics:{bike:I+'pp-bike.jpg',bus:I+'pp-bus.jpg',car:I+'pp-car.jpg',van:I+'pp-van.jpg',
  'real bike':RL+'bike.jpg','real bus':RL+'bus.jpg','real car':RL+'car.jpg','real van':RL+'van.jpg',
  'bike shadow':I+'sil-bike.png','bus shadow':I+'sil-bus.png','car shadow':I+'sil-car.png','van shadow':I+'sil-van.png'},
 sil:{bike:I+'sil-bike.png',bus:I+'sil-bus.png',car:I+'sil-car.png',van:I+'sil-van.png'},
 sfx:{good:M+'sound/good.mp3',oops:M+'sound/oops.mp3',win:M+'sound/win.mp3',tap:M+'sound/tap.mp3',
  an_bike:SND+'bike.mp3',an_bus:SND+'bus.mp3',an_car:SND+'car.mp3',an_van:SND+'van.mp3',
  'an_real bike':SND+'bike.mp3','an_real bus':SND+'bus.mp3','an_real car':SND+'car.mp3','an_real van':SND+'van.mp3',
  'an_bike shadow':SND+'bike.mp3','an_bus shadow':SND+'bus.mp3','an_car shadow':SND+'car.mp3','an_van shadow':SND+'van.mp3'},
 mascot:{idle:M+"mascot/cloud_idle.webm",hello:M+"mascot/cloud_hello.webm",think:M+"mascot/cloud_think.webm",bye:M+"mascot/cloud_bye.webm",sleep:M+"mascot/cloud_sleep.webm",windy:M+"mascot/cloud_windy.webm",happy:M+"mascot/cloud_happy.webm",sad:M+"mascot/cloud_sad.webm",angry:M+"mascot/cloud_angry.webm"},
 hello:{q:"What can you see?",pic:"bus",t:"I can see a bus!"},
 bye:{q:"Goodbye! See you!",pic:"bus"},
 poster:I+'pp-poster-a.jpg',
 scene:{img:I+'pp-scene-a.jpg',iw:1600,ih:900,q:"What can you see?",items:[
  {name:"bus",word:"bus",fact:"A bus is big. Lots of people ride on a bus.",say:"I can see a bus!",box:[560,570,352,212],spot:[560,570,98],hot:[560,570,211,127]},
  {name:"van",word:"van",fact:"A van carries boxes and things.",say:"I can see a van!",box:[1050,560,292,202],spot:[1050,560,81],hot:[1050,560,175,121]},
  {name:"car",word:"car",fact:"A car has four wheels. Beep, beep!",say:"I can see a car!",box:[820,740,262,172],spot:[820,740,73],hot:[820,740,157,103]},
  {name:"bike",word:"bike",fact:"A bike has two wheels. Ring, ring!",say:"I can see a bike!",box:[1290,420,222,152],spot:[1290,420,62],hot:[1290,420,133,91]}]},
 theme:{bg:I+"bg.jpg",scene:"meadow",deco:"none",sky:["#5CC9A7","#B5EBD8","#EAFBF4"],hills:["#B5E48C","#8BD17C","#62BC6A"]},
 yt:SONGS,dance:DANCE,
 chant:["Bike, bike, ring, ring, ring!","Bus, bus, brrm, brrm, pssh!","Car, car, vroom, vroom, vroom!","Van, van, beep... beep... back!","What can you see? I can see a bus!","Bike, bus, car and van. Hooray!"],
 chantActions:["Ring a bell.","Turn a big steering wheel, then open the doors: pssh!","Drive fast: vroom!","Walk backwards slowly.","Hand over your eyes, then point.","Hands up high."],
 chant2:{title:'Transport chant',sing:'pp1_u8a/audio/chant-sing.mp3',turn:'pp1_u8a/audio/chant-turn.mp3',
  parts:['bike','bus','car','van',null,null],
  lines:[[1.76,5.62],[5.62,9.46],[10.0,13.82],[13.82,17.56],[17.56,21.64],[21.64,26.3]],len:29.0,credit:'Made with Gemini for this lesson'},
 touch:{parts:["bike","bus","car","van"],head:"Show me...",
  say:{bike:"Ride a bike!",bus:"Drive a bus!",car:"Drive a car!",van:"Drive a van!"},intro:"Stand up! Let's drive!",winner:"We have a winner!"},
 match:{q:"Match it! Which one goes together?",rounds:[
   [["bike","bike shadow"],["bus","bus shadow"],["car","car shadow"],["van","van shadow"]],
   [["car","real car"],["van","real van"],["bike","real bike"],["bus","real bus"]]],
  say:{"real bike":"I can see a bike!","real bus":"I can see a bus!","real car":"I can see a car!","real van":"I can see a van!","bike shadow":"I can see a bike!","bus shadow":"I can see a bus!","car shadow":"I can see a car!","van shadow":"I can see a van!"}},
 fixed:[
  {name:"Welcome",phase:"Intro",kind:"intro",pur:"intro",mood:"hello",min:1,res:"intro",
   steps:[S("Children sit on the carpet. Show the title page on the TV."),S("Point to the four pictures. Children copy.","Bike, bus, car, van!"),S("Press Let's go!")],watch:"Keep it to one minute.",short:"Skip to the hello song."},
  {name:"Hello song",phase:"Intro",kind:"greet",pur:"greet",mood:"hello",min:3,res:"yt",ytBank:"greet",
   steps:[S("Greet the class. Play the hello song and sing with the actions.","Good morning, everyone!"),S("Use ◀ ▶ to pick another song if you want one.")],watch:"Sing and move with them. Smile at every child.",short:"Sing one verse only."},
  {name:"The transport song (Pupil's Book p. 94)",phase:"Presentation",kind:"clips",pur:"song",mood:"happy",min:3,res:"clips",
   clips:[{src:CL+'u8a-t61.mp4',t:"The transport song (track 61)",b:"The transport song (track 61)",g:"Pippa and Pop"}],
   steps:[S("Say: Song time! Listen! Play The transport song (track 61).","Let's sing about transport!"),S("Play it again. Hold up a toy or point to the picture as each vehicle is sung: car, van, bus, bike."),S("Third time: children join in with Beep! Ring! and drive with their hands.")],watch:"Join in with big actions. Don't wait for words yet.",short:"Play the song twice."},
  {name:"Meet the words",phase:"Presentation",kind:"words",pur:"words",mood:"idle",min:3,res:"words",
   steps:[S("Tap each picture. Say the word, children repeat.","A bus!"),S("Do the action for each one: bike: ring the bell and pedal. bus: turn a big wheel. car: drive fast, vroom, vroom! van: drive backwards, beep, beep, beep."),S("Say it again with the sentence. Children copy.","I can see a bus!")],watch:"Four words only. Praise any sound or action.",short:"Say each word once."},
  {name:"Look and listen: vehicles",phase:"Presentation",kind:"sx",pur:"act",mood:"happy",min:4,res:"sx",
   seq:[card("bike","BIKE","Look... a BIKE!","A bike! Ring, ring!","bike"),item("bike",{img:RL+'bike.jpg',vid:RL+'bike.mp4',snd:'an_bike',say:"Ring, ring! I can see a bike!"}),
    card("bus","BUS","Look... a BUS!","A bus! Brrm... pssh!","bus"),item("bus",{img:RL+'bus.jpg',vid:RL+'bus.mp4',snd:'an_bus',say:"Brrm... pssh! The doors open. I can see a bus!"}),
    card("car","CAR","Look... a CAR!","A car! Vroom, vroom!","car"),item("car",{img:RL+'car.jpg',vid:RL+'car.mp4',snd:'an_car',say:"Vroom, vroom! I can see a car!"}),
    card("van","VAN","Look... a VAN!","A van! Beep, beep, back!","van"),item("van",{img:RL+'van.jpg',vid:RL+'van.mp4',snd:'an_van',say:"Beep, beep, beep! The van goes back. I can see a van!"})],
   steps:[S("Card: say the word with the action. Children copy.","Look, a bike!"),S("Next: a real video with its real sound. Children copy the sound: ring ring, brrm pssh, vroom, beep beep. Play video / Show photo swaps them.","Ring, ring! I can see a bike!"),S("Ask before you model: What can you see? Wait, then say it together.","I can see a bus!")],watch:"Wait 3 seconds before you model the answer. Praise any word.",short:"Bike and bus only."},
  {name:"Book: Kim, Dan and Mummy (p. 95)",phase:"Development",kind:"wbk",pur:"book",mood:"idle",min:4,res:"wbk",
   pages:[pb(94,"Pupil's Book p.94: the transport song",[61]),pb(95,"Pupil's Book p.95: Kim, Dan and Mummy: listen, point, colour",[62])],
   steps:[S("Go to page 95. Ask: Who's this? (Kim, Dan, Mummy). What can they see?","What can they see?"),S("Play track 62. Children listen, then point to each vehicle on the TV and in their books."),S("A child comes up and circles the bus with the pen. Everyone says it.","I can see a bus!")],watch:"Use the page arrows on screen. Pen and colours are in the toolbar under the page.",short:"Page 95 only."},
  {name:"Mystery sounds: what can you hear?",phase:"Development",kind:"sx",pur:"recog",mood:"think",min:3,res:"sx",
   seq:[item("bus",{img:RL+'bus.jpg',snd:'an_bus',mys:1,say:"A bus! Brrm... pssh! I can hear a bus!"}),item("bike",{img:RL+'bike.jpg',snd:'an_bike',mys:1,say:"A bike! Ring, ring! I can hear a bike!"}),
    item("van",{img:RL+'van.jpg',snd:'an_van',mys:1,say:"A van! Beep, beep, beep! I can hear a van!"}),item("car",{img:RL+'car.jpg',snd:'an_car',mys:1,say:"A car! Vroom, vroom! I can hear a car!"})],
   steps:[S("Finger on lips. Press Play sound. The picture is hidden.","Listen! What is it?"),S("Children guess. Then press Show it! The picture appears and Cloud says the answer.","A bike! Ring, ring!"),S("Everyone copies the sound and the action.")],watch:"Let them guess in Thai if they need to, then give the English.",short:"Do three sounds."},
  {name:"Brain break: Red light, green light",phase:"Development",kind:"yt",pur:"act",mood:"windy",min:3,res:"yt",ytBank:"dance",
   steps:[S("Everyone stands up and 'drives'. Play Red Light, Green Light: drive on green, freeze on red."),S("Or pick Driving In My Car or another dance with ◀ ▶.")],watch:"Join in. Stop the song early if you need the time.",short:"One minute of driving."},
  {name:"Activity Book pp. 94-96",phase:"Development",kind:"wbk",pur:"book",mood:"idle",min:4,res:"wbk",
   pages:[ab(94,"Activity Book p.94: listen again, look, stick (car and bus), point",[61]),ab(95,"Activity Book p.95: look, find, circle, say",[62]),ab(96,"Activity Book p.96: look, find, trace, say",[63]),pb(96,"Pupil's Book p.96: What can you see? Listen, stick, point, say",[63])],
   steps:[S("Page 94: play the song. Children find the Unit 8 stickers (car and bus) and stick them in the right place."),S("Page 95: find the vehicles from the shadows and circle them. Count them together.","I can see two cars!"),S("Model each page on the TV with the pen first, then children do it in their books.")],watch:"Walk round and ask each child: What can you see?",short:"Do page 94 only; finish 95-96 next lesson."},
  {name:"Game: Show me... (drive!)",phase:"Production",kind:"touchme",pur:"act",mood:"windy",min:4,res:"touchme",
   steps:[S("Everyone stands up. Press Next call: Cloud says a vehicle.","Drive a bus!"),S("Children do the action: ride a bike, drive a bus (big wheel), drive a car (beep), drive a van (backwards). Trick them by doing a different action from the one Cloud says."),S("Wrong or too slow: sit down. Last one or two standing: press Winner!","We have a winner!")],watch:"Go slowly for the first three calls with no tricks, then speed up.",short:"Play two rounds."},
  {name:"Game: Match it! (shadows)",phase:"Production",kind:"pmatch",pur:"recog",mood:"think",min:4,res:"pmatch",
   steps:[S("Two teams. A child taps a vehicle, then its shadow.","Match it! Bus... bus shadow!"),S("A correct match draws a line and plays the vehicle's sound. The class says the sentence.","I can see a bus!"),S("Round 2 (button): match each picture to a real photo.")],watch:"Every child gets a turn. Let the class help with 'yes' or 'no'.",short:"Play one round."},
  {name:"Transport chant",phase:"Conclusion",kind:"chant2",pur:"chant",mood:"happy",min:2,res:"chant2",
   steps:[S("Press Sing along. Do the actions: ring the bell, turn the big wheel, drive fast, drive backwards.","Bike, bike, ring, ring, ring!"),S("Then press Your turn: the vehicle words go quiet, so the children shout them.","BIKE!"),S("Slow makes it easier the first time.")],watch:"Tick who can say all four words.",short:"Sing along once."},
  {name:"Goodbye",phase:"Conclusion",kind:"bye",pur:"bye",mood:"bye",min:1,res:"bye",
   steps:[S("Ask: what can you see? Children point and say.","Bike, bus, car, van!"),S("Homework: go for a walk at home and say what you can see.","I can see a car!")],watch:"Praise effort, not just answers.",short:"Stickers and go."},
  {name:"Goodbye song",phase:"Conclusion",kind:"timetogo",pur:"bye1",mood:"bye",min:1,res:"yt",ytBank:"bye",
   steps:[S("Play the goodbye song. Wave goodbye.","Goodbye! See you!")],watch:"End on a happy note.",short:"Wave and say goodbye."}
 ],
 stages:[],prefer:[],songsName:"Songs and videos",homework:"Go for a walk with someone at home and say the vehicles you can see: I can see a car!"
};
})();

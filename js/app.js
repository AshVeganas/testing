/* app.js - quad chaos edition */
// --- media pools (expanded) ---
const YT_POOL = [
  "naUGQl02N1M","MsCXTR8gU8","omRYig9Xuqc","ifgdgFae-_g","oSKeQsysuvo","GBkPMPOM_vk",
  "C-aexeQdsRQ","i5trPI2YRpw","hDcRpJFrjTU","ZPqj1WI8d0k","4qHdwbpf4SE","1D9oiW1wnYo",
  "uoufDnDHK9s","7GBLZ1SHEwk","bJ7yQc4SATc","CYGmCqCnToY","cCchepvm6ck","Aero-g23QuY",
  "WWdX158Intw","DgnREA1vjak","dQw4w9WgXcQ","VxY5xLKipp4","eAdCQC_y_hw","dQw4w9WgXcQ",
  // extra meme ids (some real classics and placeholders)
  "tVj0ZTS4WF4","kXYiU_JCYtU","hY7m5jjJ9mM","M3r2XDceM6A","fJ9rUzIMcZQ","9bZkp7q19f0"
];
const GIF_POOL = [
  "https://c.tenor.com/jAwHzSimJ7wAAAAd/tenor.gif",
  "https://media.tenor.com/guKxsG1NljgAAAAj/lietuvos-v%C4%97liava-lietuva.gif",
  "https://media1.tenor.com/m/73RRLx6AfYIAAAAd/kiesa-lithuania.gif",
  "https://media.tenor.com/75N-IpbVRSoAAAAi/among-us-silly-face.gif",
  "https://i.giphy.com/media/v1.Y2lkPTc5MGI3NjExMmdzMDJrMzZxcWtkaXNqOW9waGJhMGxkcHF6aXZjdWpqNTExaGd4NCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/AwsciSjqZrfkhhMD4w/giphy.gif",
  "https://media1.tenor.com/m/dX-mRhEmIlQAAAAd/guitar-lietuviski.gif",
  "https://media1.tenor.com/m/jAwHzSimJ7wAAAAd/kaunas-lietuva.gif",
  // added extras
  "https://media.tenor.com/images/0d8c2f6c6e0e3b0d1a5d6a9b8f7e1c2e/tenor.gif",
  "https://media.tenor.com/images/3c3b7a1a9b2c8f9e4f5d6e7a8b1c2d3e/tenor.gif",
  "https://media.tenor.com/images/0b7a9f0a1b2c3d4e5f6a7b8c9d0e1f2a/tenor.gif"
];
const EXTRA_IMAGES = [
  // PNG/WebP sticker-ish placeholders (external links - GitHub Pages will still load them)
  "https://upload.wikimedia.org/wikipedia/commons/7/77/Delete_key1.svg",
  "https://upload.wikimedia.org/wikipedia/commons/4/47/PNG_transparency_demonstration_1.png"
];

// --- utilities ---
function rand(min,max){return Math.random()*(max-min)+min}
function pick(arr){return arr[Math.floor(Math.random()*arr.length)]}

// --- youtube player (keeps behavior) ---
let player;
function createYT(){const tag=document.createElement('script');tag.src="https://www.youtube.com/iframe_api";document.head.appendChild(tag);}
function onYouTubeIframeAPIReady(){playRandom()}
function getRandomVideoId(){return pick(YT_POOL)}
function playRandom(){const id=getRandomVideoId();if(player && player.loadVideoById){try{player.loadVideoById(id)}catch(e){createYT();}}else{player=new YT.Player('player',{videoId:id,width:'100%',height:'100%',playerVars:{autoplay:1,rel:0,modestbranding:1},events:{'onStateChange':e=>{if(e.data===YT.PlayerState.ENDED) setTimeout(playRandom,500)}}})}}
createYT();window.onYouTubeIframeAPIReady=onYouTubeIframeAPIReady;

// multi-iframe chaos spawner
function spawnMultiIframes(n=4){for(let i=0;i<n;i++){const f=document.createElement('iframe');f.width=rand(160,420);f.height=rand(90,320);f.style.position='absolute';f.style.left=rand(20,window.innerWidth-460)+'px';f.style.top=rand(120,window.innerHeight-420)+'px';f.src=`https://www.youtube.com/embed/${getRandomVideoId()}?autoplay=1&mute=1&controls=0`;f.style.zIndex=2000;f.style.border='6px double rgba(255,255,255,0.12)';document.body.appendChild(f);setTimeout(()=>f.remove(),20000)}}

// --- stats / mini games ---
let clicks=0,bombs=0,score=0,ducks=0
function updateStats(){document.getElementById('clicks').textContent=clicks;document.getElementById('bombs').textContent=bombs;document.getElementById('score').textContent=score;document.getElementById('ducks').textContent=ducks}

document.getElementById('clicker').addEventListener('click',()=>{clicks++;updateStats();spawnFloating('CLICKED!')})
document.getElementById('defuse').addEventListener('click',()=>{bombs++;updateStats();spawnConfetti(160)})
document.getElementById('runBtn').addEventListener('mouseenter',()=>{score++;updateStats();const x=rand(30,360);const y=rand(10,120);document.getElementById('runBtn').style.transform=`translate(${x}px,-${y}px)`})
document.getElementById('spawnDucks').addEventListener('click',spawnDucks)

// chatbox
const chatlog=document.getElementById('chatlog'), chatinput=document.getElementById('chatinput')
chatinput.addEventListener('keydown',e=>{if(e.key==='Enter'&&chatinput.value.trim()){const v=escapeHtml(chatinput.value.trim());chatlog.innerHTML+=`<br><b>You:</b> ${v}<br><b>System:</b> lol`;chatinput.value='';chatlog.scrollTop=chatlog.scrollHeight}})
function escapeHtml(s){return s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]||c));}

// floating gifs and texts
const floating=document.getElementById('floating')
const PHRASES = ["WOW","SPAGHETTI","WHEN V100?","JFF4EVER","PIZZA","AYY BLYAT","HYPE","GLITCH","NOPE","BEEP BOOP","OMG","BRAIN MELT","CONFETTI"]

function spawnGif(){const img=document.createElement('img');img.src=pick(GIF_POOL);img.className='flying-gif';const size=rand(40,220);img.style.width=size+'px';img.style.left=rand(0,window.innerWidth-size)+'px';img.style.top=rand(120,window.innerHeight-size)+'px';img.style.zIndex=1500;floating.appendChild(img);let dx=rand(-3,3),dy=rand(-3,3);function move(){const left=parseFloat(img.style.left||0),top=parseFloat(img.style.top||0);let nx=left+dx,ny=top+dy;if(nx<0||nx>window.innerWidth-size)dx*=-1;if(ny<120||ny>window.innerHeight-size)dy*=-1;img.style.left=nx+'px';img.style.top=ny+'px';img._raf=requestAnimationFrame(move)}move();setTimeout(()=>{cancelAnimationFrame(img._raf);img.remove()},25000)}
setInterval(spawnGif,300)

function spawnText(){const d=document.createElement('div');d.className='flying-text';d.textContent=pick(PHRASES);d.style.fontSize=rand(12,42)+'px';d.style.color=pick(['#ff0044','#00ffd1','#fff200','#00ff6a','#ff00ff']);d.style.left=rand(0,window.innerWidth-200)+'px';d.style.top=rand(120,window.innerHeight-60)+'px';d.style.zIndex=1600;floating.appendChild(d);let vx=rand(-1.5,1.5),vy=rand(-1.5,1.5);function drift(){const r=d.getBoundingClientRect();if(r.left<0||r.right>window.innerWidth)vx*=-1;if(r.top<120||r.bottom>window.innerHeight)vy*=-1;d.style.left=(r.left+vx)+'px';d.style.top=(r.top+vy)+'px';d._raf=requestAnimationFrame(drift)}drift();setTimeout(()=>{cancelAnimationFrame(d._raf);d.remove()},20000)}
setInterval(spawnText,450)

// --- confetti (canvas) ---
const confettiCanvas=document.getElementById('confettiCanvas');const cc=confettiCanvas.getContext('2d');function fitCanvas(){confettiCanvas.width=window.innerWidth;confettiCanvas.height=window.innerHeight;matrix.width=window.innerWidth;matrix.height=window.innerHeight}window.addEventListener('resize',fitCanvas);fitCanvas()
let confettiParticles=[];function spawnConfetti(n=100){for(let i=0;i<n;i++){confettiParticles.push({x:rand(0,confettiCanvas.width),y:rand(-confettiCanvas.height,0),vx:rand(-6,6),vy:rand(2,9),size:rand(4,12),color:pick(["#ff0044","#ffee33","#00ffd1","#ff00ff","#00ff6a"]),rot:rand(0,6.28),vr:rand(-0.2,0.2)})}}
function confettiLoop(){cc.clearRect(0,0,confettiCanvas.width,confettiCanvas.height);for(let p of confettiParticles){p.x+=p.vx;p.y+=p.vy;p.rot+=p.vr;cc.save();cc.translate(p.x,p.y);cc.rotate(p.rot);cc.fillStyle=p.color;cc.fillRect(-p.size/2,-p.size/2,p.size,p.size);cc.restore()}confettiParticles=confettiParticles.filter(p=>p.y<confettiCanvas.height+50);requestAnimationFrame(confettiLoop)}confettiLoop()

document.getElementById('confettiBtn').addEventListener('click',()=>spawnConfetti(220))

// --- matrix rain ---
const matrix=document.getElementById('matrix');const mc=matrix.getContext('2d');const cols=[];const fontSize=16;function initMatrix(){matrix.width=window.innerWidth;matrix.height=window.innerHeight;const colCount=Math.floor(matrix.width/fontSize);for(let i=0;i<colCount;i++)cols[i]=Math.floor(Math.random()*matrix.height/fontSize)}function matrixLoop(){mc.fillStyle='rgba(0,0,0,0.08)';mc.fillRect(0,0,matrix.width,matrix.height);mc.fillStyle='#00ff6a';mc.font=fontSize+'px monospace';for(let i=0;i<cols.length;i++){const text=String.fromCharCode(0x30A0+Math.random()*96);mc.fillText(text,i*fontSize,cols[i]*fontSize);if(cols[i]*fontSize>matrix.height && Math.random()>0.975)cols[i]=0;cols[i]++;}requestAnimationFrame(matrixLoop)}initMatrix();matrixLoop()

// --- chaos / max out ---
let chaos=false;document.getElementById('maxBtn').addEventListener('click',()=>{if(chaos)return;chaos=true;spawnConfetti(800);for(let i=0;i<400;i++){setTimeout(()=>spawnGif(),Math.random()*8000);setTimeout(()=>spawnText(),Math.random()*8000);if(Math.random()>0.7)spawnMultiIframes(1)};playAudioSpam();})

/* audio spam */
const audioFiles=[
  "https://interactive-examples.mdn.mozilla.net/media/examples/t-rex-roar.mp3",
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  "https://cdn.pixabay.com/download/audio/2022/03/15/audio_6d9a4e6d6a.mp3?filename=cartoon-voice-1-6153.mp3"
];
let audioOn=false;let audioObj=null;document.getElementById('soundBtn').addEventListener('click',()=>{audioOn=!audioOn;if(audioOn){audioObj=new Audio(pick(audioFiles));audioObj.loop=true;audioObj.volume=0.6;audioObj.play()}else{if(audioObj)audioObj.pause()}});
function playAudioSpam(){for(let i=0;i<8;i++){setTimeout(()=>{const a=new Audio(pick(audioFiles));a.volume=0.4;a.play();setTimeout(()=>a.pause(),6000)},i*500)}}

// --- ducks mini-game ---
function spawnDucks(n=8){for(let i=0;i<n;i++){const d=document.createElement('img');d.src='https://upload.wikimedia.org/wikipedia/commons/2/2c/Yellow_duck_icon.png';d.style.position='fixed';d.style.left=rand(0,window.innerWidth-80)+'px';d.style.top=rand(140,window.innerHeight-80)+'px';d.style.width='80px';d.style.zIndex=2500;document.body.appendChild(d);d.addEventListener('click',()=>{ducks++;updateStats();spawnConfetti(20);d.remove()});let dx=rand(-3,3),dy=rand(-1,1);function fly(){const left=parseFloat(d.style.left),top=parseFloat(d.style.top);let nx=left+dx,ny=top+dy;if(nx<0||nx>window.innerWidth-80)dx*=-1;if(ny<140||ny>window.innerHeight-80)dy*=-1;d.style.left=nx+'px';d.style.top=ny+'px';d._raf=requestAnimationFrame(fly)}fly();setTimeout(()=>{cancelAnimationFrame(d._raf);d.remove()},30000)}}

// --- spawn quick helpers ---
document.getElementById('nextBtn').addEventListener('click',playRandom)
document.getElementById('moreVideos').addEventListener('click',()=>spawnMultiIframes(6))

// cursor trail
const trail=[];const trailLayer=document.getElementById('trailLayer')
window.addEventListener('mousemove',e=>{trail.push({x:e.clientX,y:e.clientY,t:Date.now()});if(trail.length>40)trail.shift();renderTrail()});
function renderTrail(){trailLayer.innerHTML='';for(let i=0;i<trail.length;i++){const p=trail[i];const el=document.createElement('div');el.style.position='absolute';el.style.left=(p.x-6)+'px';el.style.top=(p.y-6)+'px';el.style.width=(6+i*0.6)+'px';el.style.height=(6+i*0.6)+'px';el.style.borderRadius='50%';el.style.background=`radial-gradient(circle,#fff,${i%2? '#ff0044':'#00ffd1'})`;el.style.opacity=(i/trail.length)*0.75;trailLayer.appendChild(el);}}

// initial spawns
for(let i=0;i<16;i++){setTimeout(spawnGif,i*120);setTimeout(spawnText,i*80)}
spawnConfetti(60);updateStats()

// keyboard shortcuts
document.addEventListener('keydown',e=>{if(e.key==='z')spawnConfetti(200);if(e.key==='x')document.getElementById('maxBtn').click();if(e.key==='g')spawnGif();if(e.key==='t')spawnText()})

// safety note in console
console.log('Quadruple Chaos loaded — have fun but be safe!')
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// salju
const cv=$('#snow'),cx=cv.getContext('2d');let W,H,fl=[];
function resz(){const d=devicePixelRatio||1;W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)}
resz();addEventListener('resize',resz);
for(let i=0;i<(innerWidth<600?60:120);i++)fl.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.8+.8,v:Math.random()*.9+.35,s:Math.random()*6});
(function f(){cx.clearRect(0,0,W,H);cx.fillStyle='rgba(255,255,255,.88)';for(const o of fl){o.y+=o.v;o.s+=.015;o.x+=Math.sin(o.s)*.6;if(o.y>H+5){o.y=-5;o.x=Math.random()*W}cx.beginPath();cx.arc(o.x,o.y,o.r,0,7);cx.fill()}requestAnimationFrame(f)})();
// musik: taruh lagu di folder music/ (lagu.mp3), atau ganti src di <audio id="bgm"> pada index.html
const audio=$('#bgm');let mute=false;
function startMusic(){audio.volume=.5;audio.play().then(()=>document.body.classList.add('playing')).catch(()=>{})}
$('#mu').onclick=()=>{mute=!mute;audio.muted=mute;document.body.classList.toggle('mute',mute)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)audio.pause();else if($('#gate').classList.contains('gone')&&!mute)audio.play().catch(()=>{})});
$('#open').onclick=()=>{$('#gate').classList.add('gone');startMusic();document.body.classList.add('in');if(typeof onOpen=='function')onOpen()};
// percikan bintang
function burst(x,y,ch='✦'){for(let k=0;k<9;k++){const s=document.createElement('span');s.className='bt';s.textContent=ch;s.style.left=x+'px';s.style.top=y+'px';const a=Math.random()*6.28,r=40+Math.random()*55;s.style.setProperty('--x',Math.cos(a)*r+'px');s.style.setProperty('--y',Math.sin(a)*r+'px');document.body.append(s);setTimeout(()=>s.remove(),900)}}
// titik ketuk di atas gambar (koordinat gambar 736x1308)
const HS={moon:[28,20,175,205],bell:[430,0,560,175],nut:[205,255,335,680],clock:[510,190,680,430],mush:[372,540,505,750],cat:[655,520,736,745],glass:[0,595,160,850],horse:[385,890,685,1140],house:[170,1045,340,1270]};
for(const k in HS){const[a,b,c,d]=HS[k],o=document.createElement('button');o.className='hs';o.dataset.k=k;o.setAttribute('aria-label',k);
 o.style.cssText=`left:${a/7.36}%;top:${b/13.08}%;width:${(c-a)/7.36}%;height:${(d-b)/13.08}%`;o.innerHTML='<i>✦</i>';$('#scene').append(o)}
const T={moon:["🌙","Goodnight, My Dearest.","May the sweetest dreams find you tonight. The moon itself seems to be waiting for you to get some well-deserved rest."],
bell:["🔔","Jingle-jingle!","A certain gentleman misses having his favourite person by his side all day long."],
cat:["🐈","Meow-meow!","This little kitty has donned its Santa hat and is here to wish you a purr-fect Christmas."],
glass:["❄️","Snow Globe.","Within this snowy little world lie all the good wishes I hold for you."],
horse:["🐴","Wooden Wonder Horse.","May you never lose the joy of discovering something extraordinary in the simplest of things."],
house:["🏠","Tiny Cottage.","May you always return to a place filled with warmth and a heart glad to see you."]};
const DOA=["May happiness find you in the smallest of things.","May your heart always have more reasons to smile than to worry.","May life be gentle with you, even on the days I cannot be by your side.","May every path you take lead you to something beautiful.","May you never run short of love, laughter, and little reasons to be happy."];
const PLACE={moon:'the moon',bell:'the jingle bell',mush:'the magic mushroom',cat:'the little kitty',glass:'the snow globe',horse:'the wooden horse',house:'the tiny cottage'};
const SANTA=['moon','bell','mush','cat','glass','horse','house'];
let sa,tr,found,tm;
function hide(){sa=SANTA[Math.floor(Math.random()*SANTA.length)];tr=0;found=false;hud()}
function hud(){$('#hud').textContent=found?'🎅 You found Santa! 🎉':`🎅 Find Santa · ${tr} ${tr==1?'knock':'knocks'}`}
const p=(v,u)=>`${v} ${u}${v==1?'':'s'}`;
function nextWish(){const e=$('#doa'),o=DOA.filter(w=>w!=e.textContent);e.textContent=o[Math.floor(Math.random()*o.length)]}
function cd(){const n=new Date(),y=n.getFullYear();if(n.getMonth()==11&&n.getDate()==25)return'<div class="cd">It’s Christmas today!<br><small>Merry Christmas, Cherlys 🎄</small></div>';
 let t=new Date(y,11,25),l='till Christmas';if(n>t){t=new Date(y+1,0,1);l='till midnight on New Year’s Eve'}
 let s=Math.floor((t-n)/1000);const d=Math.floor(s/86400),h=Math.floor(s%86400/3600),m=Math.floor(s%3600/60);
 return`<div class="cd">${p(d,'day')} ${p(h,'hour')}<br>${p(m,'minute')} ${p(s%60,'second')}<br><small>${l}</small></div>`}
function open_(k){clearInterval(tm);let h;
 if(k=='nut')h=`<div class="em">💌</div><h2>A Letter Delivered by Mr. Nutcracker.</h2><p>Ho, ho! A letter for Miss Cherlys! Well, well, look what I have here! I’ve been asked to deliver a little message from a certain someone. He tells me he’s put quite a bit of effort into preparing this Christmas tree, carefully decorating it with all the love he could muster, just to make you smile.</p><p>And goodness, between you and me, I think he’s rather eager for you to see it! I do hope you’ll enjoy every little ornament and surprise he’s tucked away for you. Don’t keep this old Nutcracker waiting. Off you go, have a merry little Christmas!</p><p>Holly Jolly Christmas!<br>Yours In Yuletide.</p>`;
 else if(k=='clock'){h=`<div class="em">⏰</div><h2>Just how long?</h2><div id="cdv">${cd()}</div>`;tm=setInterval(()=>{$('#cdv').innerHTML=cd()},1000)}
 else if(k=='mush')h=`<div class="em">🍄</div><h2>Magic Mushroom</h2><p id="doa">${DOA[Math.floor(Math.random()*DOA.length)]}</p><button class="again" onclick="nextWish()">Another Wish.</button>`;
 else h=`<div class="em">${T[k][0]}</div><h2>${T[k][1]}</h2><p>${T[k][2]}</p>`;
 if(k==sa&&!found){found=true;hud();h=`<div class="em">🎅</div><h2>Peekaboo!</h2><p>Santa has been discovered! Ho, ho, ho! ${tr==1?'You did it on your very first try':'It took you a few tries, but you did it'}, Cherlys! A very merry Christmas to you, my dear.</p><button class="again" onclick="open_(sa)">Read this ornament</button><br><button class="again" onclick="hide();shut()">Shall we play hide-and-seek once more?</button>`}
 else h+=`<p class="note">${!found?'No Santa in sight, ho ho! 🤫':k==sa?'Santa was found right here. 🎅':'Santa has already been found at '+PLACE[sa]+'. 🎅'}</p>`;
 $('#tc').innerHTML=h;$('#tag').classList.add('on');$('#ov').classList.add('on')}
function shut(){clearInterval(tm);$('#tag').classList.remove('on');$('#ov').classList.remove('on')}
$$('.hs').forEach(b=>b.onclick=e=>{if(!found)tr++;hud();burst(e.clientX,e.clientY);open_(b.dataset.k)});
$('#ov').onclick=$('#x').onclick=shut;hide();

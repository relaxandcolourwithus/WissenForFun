let T,S;const SER=()=>serie('Kalender-Chaos',2,3);
async function setup(){T=await(await fetch('folgen/zehn-tage/timing.json')).json();S=T.map(x=>x.start);
 captions(T,[['fünfzehnhundertzweiundachtzig','1582'],['vierten Oktober','4. Oktober'],['der fünfzehnte','der 15'],['siebzehnhundert','1700'],['Teil drei','Teil 3']]);
 const m=f=>t=>{f(t);SER()};SC=[{a:0,f:m(hook)},{a:S[2]-.2,f:m(rom)},{a:S[3]-.2,f:m(schnitt)},{a:S[4]-.2,f:m(elf)},{a:S[5]-.2,f:m(rutsch)},{a:S[6]-.2,f:m(sprung)},{a:S[7]-.2,f:m(spaet)},{a:S[8]-.15,f:m(zwei)},{a:S[9]-.25,f:m(ende)}]}
function hook(t){const w=S[1],d=io(pr(t,w-.35,.5));const c=(p,q)=>`rgb(${p.map((z,i)=>Math.round(lerp(z,q[i],d))).join()})`;bg(c([42,35,80],[255,217,140]));strahlen(c([50,42,94],[255,226,160]),t);boden(1190,'#8A5A34');
 // Fenster mit Mond oder Sonne
 rr(90,520,300,330,20);g.save();g.clip();g.fillStyle=c([24,18,58],[126,200,255]);g.fillRect(90,520,300,330);ell(240,lerp(640,980,d),62,62);fs(CREAM,9);ell(240,lerp(1000,660,d),70,70);fs(YEL,9);g.restore();rr(90,520,300,330,20);fs(0,20);pts([[240,520],[240,850]]);fs(0,12);pts([[90,685],[390,685]]);fs(0,12);
 // Kalender an der Wand
 const f=pr(t,w+.1,.45);blatt(780,680,1.35,'Okt','15',{col:'#4DBB62',r:.02*Math.sin(t*3)});if(f<1)blatt(780+f*330,680-f*250+f*f*350,1.35,'Okt','4',{r:f*2+.02*Math.sin(t*3)});
 // Bett mit Schläfer
 const up=io(pr(t,w+.15,.35)),br=Math.sin(t*3)*8;rr(110,860,60,330,16);fs('#6B4226',11);rr(120,1040,830,110,20);fs('#6B4226',11);rr(910,960,60,230,16);fs('#6B4226',11);rr(180,975,230,95,40);fs(WHITE,11);
 at(lerp(330,370,up),lerp(985,905,up),1,lerp(-.35,0,up),()=>{if(up>.2)tube([[0,70],[10,140]],100,MINT);ell(0,0,84,82);fs(SKIN,11);g.beginPath();g.moveTo(-86,-14);g.quadraticCurveTo(-70,-100,10,-92);g.quadraticCurveTo(110,-100,86,-14);g.closePath();fs(BLUE,10);tube([[60,-85],[130,-40]],34,BLUE,9);ell(140,-28,24,24);fs(WHITE,8);
  if(up<.5){for(const k of[-1,1]){g.beginPath();g.arc(k*30,10,16,.2,PI-.2);fs(0,8)}ell(0,44,11+br*.5,11+br*.5);fs(INK,0)}else{eyes(0,14,32,24,1,-.7,0);ell(0,56,18,20);fs(INK,5)}});
 g.beginPath();g.moveTo(400,1070);g.quadraticCurveTo(460,930+br,660,960+br);g.quadraticCurveTo(900,960,925,1070);g.lineTo(925,1120);g.lineTo(400,1120);g.closePath();fs(RED,11);for(const[a,b]of[[520,1010],[660,1040],[800,1015]])stern(a,b,28,YEL,.2,7);
 if(up<.3)for(let i=0;i<3;i++){const v=cyc(t,i*.6,1.8);g.globalAlpha=Math.sin(v*PI);text('Z',450+v*110+i*12,880-v*200,60+v*50,WHITE,{st:16});g.globalAlpha=1}
 text('10 Tage',540,270,128,YEL,{st:28});text('einfach weg?',540,398,100,WHITE,{st:26})}
function rom(t){const a=S[2],n=a+3.1,d=io(pr(t,n-.4,.6));const c=(p,q)=>`rgb(${p.map((z,i)=>Math.round(lerp(z,q[i],d))).join()})`;bg(c([42,46,110],[255,190,130]));if(d<1){g.globalAlpha=1-d;sterne(t,50,900);g.globalAlpha=1}ell(180,lerp(560,1300,d),70,70);fs(CREAM,10);ell(180,lerp(1300,560,d),80,80);fs(YEL,10);boden(1190,c([90,60,110],[220,130,80]));
 // Stadt: Rundbögen, Kuppel, Pinien
 const st=c([150,130,190],[246,224,190]);rr(330,960,420,230,6);fs(st,11);g.beginPath();g.moveTo(380,960);g.bezierCurveTo(380,740,700,740,700,960);g.closePath();fs(c([110,100,170],[120,170,200]),11);rr(505,715,70,80,8);fs(st,10);pts([[540,715],[540,660]]);fs(0,12);for(let i=0;i<4;i++){g.beginPath();const x=385+i*103;g.moveTo(x-28,1190);g.lineTo(x-28,1080);g.arc(x,1080,28,PI,0);g.lineTo(x+28,1190);g.closePath();fs('#4B3F6F',9)}
 for(const y of[0,1])for(let i=0;i<4;i++){const x=770+i*82;rr(x-41,1000+y*95,82,95,2);fs(st,9);g.beginPath();g.moveTo(x-22,1095+y*95);g.lineTo(x-22,1050+y*95);g.arc(x,1050+y*95,22,PI,0);g.lineTo(x+22,1095+y*95);g.closePath();fs('#4B3F6F',8)}
 for(const x of[90,235]){tube([[x,1190],[x,1020]],18,'#8A5A34',8);ell(x,985,88,48);fs('#3F9B62',10)}
 const f=pr(t,n,.5),p=pop(t,a+.3);if(p>0){if(f>0)blatt(560,560,1.15,'Okt','15',{col:'#4DBB62',r:-.03});if(f<1)blatt(560-f*400,560-160*f+500*f*f,1.15*p,'Okt','4',{r:-f*2.4})}
 if(f>0&&f<.99)tag('?!',800,560,90,RED,WHITE,pop(t,n+.1));tag('Rom, 1582',540,275,104,YEL,INK,pop(t,a+.6),-.03);if(t>n+.45)tag('Am nächsten Tag!',540,800,60,WHITE,INK,pop(t,n+.45),.02)}
function schnitt(t){const a=S[3],c=a+.35;bg('#FFD9C7');strahlen('#FFE3D5',t);boden(1190,'#E07A5F');const u=pr(t,c,1.0);
 pts([[0,560],[1080,560]]);fs(0,12);for(let i=0;i<5;i++)for(const y of[0,1]){const d=5+i+y*5,x=150+i*195,y0=690+y*235,cut=u*5.4>i+.4?t-(c+(i+.4)/5.4):0,q=Math.max(0,cut-y*.08);at(x,y0+1500*q*q*.9,1,q*(i%2?3:-3),()=>blatt(0,0,.72,'Okt',''+d,{col:ORG}))}
 if(u<1)schere(lerp(-150,1250,u),570,.95,0,.1+.28*Math.abs(Math.sin(t*16)));
 const z=t>S[3]+1.75;tag('10 Tage!',540,290,120,RED,WHITE,z?0:pop(t,a+.05),-.03);if(z){tag('Warum?',540,290,130,YEL,INK,pop(t,a+1.75),-.03);frag(540,1180-202*1.05,1.05*pop(t,a+1.65),0,{t,look:[Math.sin(t*4),-.6],r:Math.sin(t*5)*.06})}}
function elf(t){const a=S[4],e=io(pr(t,a+.75,.7));bg(BLUE);strahlen('#6A89FF',t);boden(1190,'#3F55C4');uhr(540,825,1.25,0,e*11/60*2*PI,{t,extra:e,look:[e,-.6],mood:e>.3?1:0});for(const k of[-1,1])if(e>0)for(const q of[-.5,0,.5])at(540+k*370,800,1,q*k,()=>{pts([[k*10,0],[k*(60+18*Math.sin(t*20)),0]]);fs(0,13,WHITE)});
 tag('+11 Minuten',540,285,118,RED,WHITE,pop(t,a+.8),-.03);tag('jedes Jahr',540,420,64,WHITE,INK,pop(t,a+1.25),.02)}
function blume(x,y,s,t){at(x,y,s,Math.sin(t*5)*.06,()=>{tube([[0,0],[0,-150]],18,'#4DBB62',8);for(const k of[-1,1]){ell(k*42,-55,40,18,-k*.5);fs('#4DBB62',8)}for(let i=0;i<8;i++){const q=i*PI/4;ell(Math.cos(q)*66,-215+Math.sin(q)*66,36,36);fs('#FF9ECF',9)}ell(0,-215,58,58);fs(YEL,10);eyes(0,-225,22,14,-1,0,blink(t));g.beginPath();g.arc(0,-200,16,.2,PI-.2);fs(0,7)})}
function rutsch(t){const a=S[5],u=io(pr(t,a+1.05,2.0));bg(MINT);strahlen('#B7EDD0',t);boden(1190,'#5FB88A');
 const X=d=>140+(d-11)*80;rr(60,960,960,120,24);fs(WHITE,11);for(let d=11;d<=21;d++){pts([[X(d),960],[X(d),d%10==1?1010:990]]);fs(0,d%10==1?14:8)}text('11.',X(11),1045,56,RED);text('März',540,1040,56,INK);text('21.',X(21),1045,56,INK);
 const x=X(lerp(21,11,u));if(u>.02){g.globalAlpha=.35;blume(X(21),950,.9,0);g.globalAlpha=1}if(u>0&&u<1)for(let i=0;i<3;i++){pts([[x+110+i*20,700+i*70],[x+190+i*20,700+i*70]]);fs(0,12,WHITE)}blume(x,950,1.15,t);
 tag('Frühling',X(21)-60,515,58,WHITE,INK,u<=0?pop(t,a+.3):0,-.05);tag('Jahr '+Math.round(lerp(325,1582,u)),540,290,118,YEL,INK,pop(t,a+.7),-.02);tag('10 Tage zu früh!',540,430,72,RED,WHITE,pop(t,a+2.95),.02)}
function sprung(t){const a=S[6],u=pr(t,a+.75,1.1);bg('#8C2F4B');strahlen('#97365A',t);boden(1190,'#5E1C33');
 const px=[150,930];for(let i=0;i<10;i++){const x=305+(i%5)*117,y=1115-(i<5?120:0);blatt(x,y,.42,'Okt',''+(5+i),{col:'#6A6399',zc:'#8D87B8',r:Math.sin(t*3+i)*.04})}
 for(const[x,z,c]of[[150,'4',RED],[930,'15','#4DBB62']]){rr(x-120,1010,240,180,16);fs(CREAM,11);blatt(x,1098,.52,'Okt',z,{col:c})}
 const e=io(u),x=lerp(150,930,e),y=1005-235*Math.sin(e*PI)-(u<=0?Math.abs(Math.sin(t*8))*24:0);for(let i=1;i<14;i++)if(e*14>i){const q=i/14;ell(lerp(150,930,q),930-235*Math.sin(q*PI),8,8);g.fillStyle=YEL;g.fill()}
 at(x,y,1,Math.sin(e*PI*2)*.18,()=>{frag(0,-86,.42,1,{t,look:[1,0],happy:u>=1?1:0});mitra(0,-288,.46)});
 tag('Hopp!',540,275,112,YEL,INK,pop(t,a+.8),-.03)}
function spaet(t){const a=S[7];bg('#C9B8FF');strahlen('#D4C6FF',t);boden(1190,'#7A5AC8');const z=t>a+1.7;
 // Kirche mit Turmuhr, Figur verschränkt die Arme
 at(300,1186,1.15,0,()=>{rr(-60,-330,330,330,6);fs(CREAM,11);pts([[-60,-330],[105,-450],[300,-330]]);g.closePath();fs(RED,11);rr(-190,-520,160,520,6);fs(WHITE,11);pts([[-215,-520],[-110,-730],[-5,-520]]);g.closePath();fs('#7A5AC8',11);pts([[-110,-730],[-110,-800]]);fs(0,12);ell(-110,-410,54,54);fs(YEL,10);pts([[-110,-410],[-110,-445]]);fs(0,9);pts([[-110,-410],[-82,-400]]);fs(0,9);for(const x of[60,170]){g.beginPath();g.moveTo(x-28,-90);g.lineTo(x-28,-200);g.arc(x,-200,28,PI,0);g.lineTo(x+28,-90);g.closePath();fs(BLUE,9)}});
 at(810,1186,1.15,Math.sin(t*(z?3:9))*(z?.02:.05),()=>{for(const k of[-1,1])tube([[k*28,-100],[k*30,-14]],36,'#3B3561');g.beginPath();g.roundRect(-85,-300,170,220,46);fs(z?'#4DBB62':'#6A6399',11);tube([[-70,-230],[60,-190]],32,z?'#4DBB62':'#6A6399',9);tube([[70,-230],[-60,-185]],32,z?'#4DBB62':'#6A6399',9);ell(0,-370,78,78);fs(SKIN,11);eyes(0,-370,30,19,z?0:-1,0,blink(t));g.beginPath();if(z){g.arc(0,-335,20,.2,PI-.2)}else g.arc(0,-318,18,PI+.3,-.3);fs(0,8);rr(-110,-445,220,26,12);fs(INK,0);rr(-68,-545,136,110,12);fs(INK,0);pts([[-66,-462],[66,-462]]);fs(0,16,YEL)});
 if(!z)tag('Nö!',810,470,104,WHITE,INK,pop(t,a+.45),.06);tag('erst 1700!',540,290,120,YEL,INK,pop(t,a+1.6),-.03)}
function zwei(t){const a=S[8];bg('#BFE6FF');strahlen('#CBEBFF',t);boden(1190,'#5FB06A');g.fillStyle='#FFD9C7';g.fillRect(540,480,540,705);g.fillStyle=INK;g.fillRect(0,1185,W,10);
 stadt(180,1186,1,'#7A5AC8',t);stadt(900,1186,1,RED,t);tube([[540,1186],[540,560]],26,WHITE,9);for(let i=0;i<6;i++){pts([[540,1140-i*100],[540,1100-i*100]]);fs(0,26,RED)}
 blatt(250,650,1.2*pop(t,a+.5),'Mai','1',{col:'#7A5AC8',r:-.04});blatt(830,650,1.2*pop(t,a+1.0),'Mai','11',{col:RED,r:.04});
 wanderer(395,1186,.82,t,{geh:0,look:[1,0],mood:1});at(690,1186,[-1,1],0,()=>wanderer(0,0,.82,t+1,{geh:0,look:[1,0],mood:1}));tag('?!',395,790,70,YEL,INK,0);
 const s=pop(t,a+1.5);if(s>0)at(540,640,s*(1+.06*Math.sin(t*8)),0,()=>{ell(0,0,78,78);fs(YEL,11);text('?',0,6,120,INK)});
 tag('Am selben Tag!',540,290,100,YEL,INK,pop(t,a+1.35),-.03);tag('alt',250,455,54,'#7A5AC8',WHITE,pop(t,a+.65),-.04);tag('neu',830,455,54,RED,WHITE,pop(t,a+1.15),.04)}
function ende(t){const a=S[9],b=a+2.15;bg(YEL);strahlen('#FFD15A',t);boden(1185,'#F2A516');teaser.next=3;
 const M=['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'],C=[RED,ORG,MINT,BLUE,'#C9B8FF','#4DBB62'],q=lerp(-PI*4.6,0,out(pr(t,a-.1,2.0)));
 at(620,850,out(pr(t,a-.2,.4)),0,()=>{for(let i=0;i<12;i++){const w=q+i*PI/6-PI/2;g.beginPath();g.moveTo(0,0);g.arc(0,0,330,w-PI/12,w+PI/12);g.closePath();fs(C[i%6],9);at(0,0,1,w+PI/2,()=>text(M[i],0,-262,58,i==0?WHITE:INK))}ell(0,0,92,92);fs(WHITE,11);text('?',0,6,140,INK,{r:Math.sin(t*5)*.12})});
 pts([[590,475],[650,475],[620,555]]);g.closePath();fs(INK,14);frag(105,1180-202*.42,.42*pop(t,a+.2),0,{t,look:[1,-.5],r:Math.sin(t*3)*.05});
 if(t<b)tag('Warum Januar?',540,290,108,WHITE,INK,pop(t,a+.5),-.03);else{tag('Morgen: Teil 3',540,250,70,INK,WHITE,pop(t,b),-.02);tag('Wieso startet das Jahr im Januar?',540,375,48,WHITE,INK,pop(t,b+.25),.015)}}

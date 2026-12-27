let T,S;const PK='#FF5FB0',CY='#4FD8FF',GR='#6BE58A',NIGHT='#16123A',FC=[PK,CY,YEL,GR];
async function setup(){T=await(await fetch('folgen/leuchtstaebe/timing.json')).json();S=T.map(x=>x.start);captions(T,[['Bi Ti Ess','BTS']]);
 SC=[{a:0,f:hook},{a:S[2]-.2,f:show},{a:S[3]-.2,f:probe},{a:S[4]-.2,f:app},{a:S[5]-.2,f:funk},{a:S[6]-.25,f:punkt},{a:S[7]-.2,f:pult},{a:S[8]-.2,f:welle},{a:S[9]-.25,f:handy},{a:S[10]-.25,f:ende}]}
function kegel(t,y=430){for(let i=0;i<5;i++){const q=Math.sin(t*1.3+i*1.3)*.45;at(100+i*220,y,1,q,()=>{const c=g.createLinearGradient(0,0,0,700);c.addColorStop(0,'rgba(255,255,255,.35)');c.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=c;g.beginPath();g.moveTo(-14,0);g.lineTo(14,0);g.lineTo(110,700);g.lineTo(-110,700);g.fill()})}}
function hook(t){bg(NIGHT);const c=FC[Math.floor((t+.05)/.62)%4];menge(470,900,9,()=>c,t);boden(1190,'#2F2866');
 [[135,'#6B4226',BLUE,SKIN,0],[465,INK,ORG,'#A86B45',1],[795,YEL,MINT,SKIN,1]].forEach(([x,h,s,k,l],i)=>fan(x,1186,1.05,t,{haar:h,shirt:s,haut:k,licht:c,lang:l,takt:10.13,look:[0,-1],mood:t<S[1]?1:0}));
 text('Wer steuert',540,215,122,WHITE,{st:26});text('die Leuchtstäbe?',540,340,112,c,{st:26});
 const s=pop(t,S[1]+.25);if(s>0&&t<S[1]+1.75)at(540,620,s,-.04,()=>{rr(-150,-60,300,150,30);fs('#8D87B8',12);ell(0,-55,95,50);fs(RED,12);for(const k of[-1,1]){pts([[-170,k*110],[170,-k*110]]);fs(0,40);pts([[-170,k*110],[170,-k*110]]);fs(0,20,WHITE)}});
 if(t>S[1]+1.75)text('?',540,640,330,YEL,{s:pop(t,S[1]+1.75),st:40,r:Math.sin(t*5)*.1})}
function show(t){bg('#2B1A5E');strahlen('#34206E',t,700);const c=FC[Math.floor(t/.6)%4];
 // Bühne ohne Personen
 rr(90,440,900,430,20);fs('#120E30',12);for(let i=0;i<9;i++)for(let j=0;j<4;j++){const h=.5+.5*Math.sin(t*5+i*.7+j);rr(115+i*96,465+j*62,80,48,8);g.globalAlpha=.35+.65*h;g.fillStyle=FC[(i+j)%4];g.fill();g.globalAlpha=1}
 rr(40,800,1000,100,14);fs('#4B3F8F',12);for(const x of[150,930]){rr(x-55,630,110,170,12);fs('#3B3561',10);for(const y of[680,750]){ell(x,y,30+3*Math.sin(t*20),30+3*Math.sin(t*20));fs('#8D87B8',8)}}kegel(t,440);
 const v=t-S[2];for(let i=0;i<4;i++){const u=cyc(t,i*.4,1.4);stern(300+i*160,790-u*300,34*Math.sin(u*PI),FC[i],u*2,6)}
 for(let r=0;r<2;r++)for(let i=0;i<5+r;i++){const x=(i+.5)*W/(5+r),y=1010+r*150,w=Math.sin(t*7+i)*20;leuchtstab(x+62+w,y-60,.5,c,{r:w*.01});tube([[x+35,y+30],[x+60+w,y-70]],26,FC[(i+r)%4],8);ell(x,y,62,66);fs(['#6B4226',INK,'#C2452F',YEL,'#8A5A34'][(i+r*2)%5],10)}
 g.fillStyle=INK;g.fillRect(0,1215,W,H);
 tag('Jakarta, Dezember 2026',540,245,76,YEL,INK,pop(t,S[2]+.5),-.03);tag('ausverkauft!',540,368,56,RED,WHITE,pop(t,S[2]+1.5),.03)}
function probe(t){const a=S[3],n=t>a+1.75;bg(MINT);strahlen('#B7EDD0',t);boden(1190,'#5FB88A');const p=Math.floor((t-a)/.42)%2;
 [[120,'#6B4226',BLUE,SKIN,0],[375,INK,ORG,'#A86B45',1],[630,YEL,RED,SKIN,1]].forEach(([x,h,s,k,l],i)=>at(x,1186,1,n?0:(p?.08:-.08)*(i==1?-1:1),()=>fan(0,0,.86,n?t:t*1.5+i,{haar:h,shirt:s,haut:k,licht:FC[i],lang:l,mood:n?0:.8,look:[1,0],takt:n?3:9})));
 frag(945,1180-202*.62,.62,0,{t,look:[-1,0],r:n?0:Math.sin(t*9)*.12});if(!n)for(const k of[-.4,0,.4])at(840,900,1,-.6+k,()=>{pts([[-20,0],[-70-15*Math.sin(t*20),0]]);fs(0,11)});
 tag('Geheime Probe?',540,265,92,WHITE,INK,n?0:pop(t,a+.2),-.03);const s=pop(t,a+1.75);if(s>0)at(540,480,s,-.06,()=>{rr(-260,-120,520,240,40);fs(RED,14);text('Nein!',0,8,190,WHITE)})}
function telefon(x,y,s,f,r=0){at(x,y,s,r,()=>{rr(-250,-430,500,860,64);fs(INK,0);rr(-222,-400,444,800,42);g.save();g.clip();g.fillStyle=CREAM;g.fillRect(-250,-430,500,860);f();g.restore();rr(-222,-400,444,800,42);fs(0,8);rr(-60,-386,120,22,11);fs(INK,0)})}
function platz(t,a){text('Dein Platz',0,-300,66,INK);[['Block','C'],['Reihe','7'],['Platz','12']].forEach(([k,v],i)=>{const y=-180+i*150,on=pr(t,a+i*.45,.12);rr(-185,y-58,370,116,22);fs(WHITE,8,on&&t<a+i*.45+.45?BLUE:INK);text(k,-155,y+3,48,'#6A6399',{al:'left'});if(on)text(v,125,y+3,82,RED,{s:pop(t,a+i*.45,.25)})})}
function app(t){const a=S[4],b=a+2.0;bg('#FFD9C7');strahlen('#FFE3D5',t);boden(1190,'#E07A5F');
 tag('Vor der Show',540,240,84,WHITE,INK,t<b-.1?pop(t,a+.2):0,-.03);tag('Sitzplatz eintippen',540,240,84,YEL,INK,pop(t,b),.02);
 telefon(470,lerp(1500,760,out(pr(t,a-.1,.5))),.95,()=>{platz(t,b+.15);const s=pop(t,b+1.6);if(s>0)at(0,295,s,0,()=>{rr(-150,-52,300,104,30);fs('#4DBB62',9);text('Fertig!',0,3,60,WHITE)})});
 const i=cl(Math.floor((t-b-.15)/.45),0,3),fy=t<b?1000:[590,732,875,1040][i],pr0=.5+.5*Math.sin(t*14);
 at(650,fy+8*pr0+30,1,-.35,()=>{tube([[20,330],[0,40]],58,SKIN,11);rr(-38,300,120,300,20);fs(BLUE,11);rr(-15,4,30,34,12);fs('#FFD9C7',5)})}
function funk(t){const a=S[5];bg(BLUE);strahlen('#6A89FF',t);boden(1190,'#3F55C4');const ok=t>a+1.9;
 telefon(270,790,.72,()=>{text('Dein Platz',0,-300,66,INK);text('C · 7 · 12',0,-150,86,RED);stern(0,90,ok?110:90+14*Math.sin(t*10),ok?PK:'#C3CADF');text(ok?'verbunden':'sucht …',0,290,62,INK)},-.05);
 leuchtstab(800,1170+(ok?-20*Math.abs(Math.sin((t-a)*6)):0),1.55,PK,{an:ok?1:0,ges:1,t,look:[-1,0]});
 if(!ok)for(let i=0;i<3;i++){const u=cyc(t,i*.3,.9);g.beginPath();g.arc(430,720,60+u*230,-.55,.55);g.globalAlpha=Math.sin(u*PI);fs(0,16,WHITE);g.globalAlpha=1}
 else{for(let i=0;i<8;i++){const q=i*PI/4+t,s=230+20*Math.sin(t*8);pts([[800+Math.cos(q)*s,775+Math.sin(q)*s],[800+Math.cos(q)*(s+45),775+Math.sin(q)*(s+45)]]);fs(0,12,YEL)}}
 tag('Funkverbindung',540,240,88,WHITE,INK,ok?0:pop(t,a+.25),-.03);tag('Platz C · 7 · 12',540,240,100,YEL,INK,pop(t,a+1.95),.02);}
const HZ=(x,y)=>{x*=1.25;y=-y*1.25+.12;const q=x*x+y*y-1;return q*q*q-x*x*y*y*y<0};
function punkt(t){const a=S[6],b=a+1.55;bg(NIGHT);const z=io(pr(t,a+.75,1.0));const n=11,cell=lerp(620,88,z);
 g.save();g.beginPath();g.rect(0,0,W,1290);g.clip();for(let i=0;i<n;i++)for(let j=0;j<n;j++){const x=540+(i-5)*cell,y=790+(j-5)*cell;if(x<-400||x>1480||y<-400||y>1700)continue;const h=HZ((i-5)/5,(j-5)/5),on=t>b?pop(t,b+Math.hypot(i-5,j-5)*.05):0,me=i==5&&j==5;rr(x-cell*.42,y-cell*.42,cell*.84,cell*.84,cell*.14);fs(me||(h&&on>0)?PK:(on>0?'#3D3A8C':'#2A2458'),me?8:4);if(z<.9||me)stern(x,y,cell*.3*(me?1:.8),me?WHITE:'#4B4390',0,me?6:3)}g.restore();
 if(z<.5)at(540,800,1-z*1.6,0,()=>eyes(0,0,55,34,0,0,blink(t)));
 const k=pop(t,b+.4);if(k>0){g.beginPath();g.arc(540,790,72+6*Math.sin(t*9),0,7);fs(0,26);g.lineWidth=13;g.strokeStyle=YEL;g.stroke()}
 g.fillStyle=INK;g.fillRect(0,1290,W,H);tag('1 Leuchtstab',540,215,88,WHITE,INK,t<b?pop(t,a+.1):0,-.03);tag('= 1 Bildpunkt!',540,215,100,YEL,INK,pop(t,b+.35),.02)}
function pult(t){const a=S[7],b=a+2.25,c=a+3.45;bg(NIGHT);
 menge(400,700,6,(i)=>i==2&&t>b?CY:i==4&&t>c?PK:null,t,22);
 text('7',50,455,64,CY,{s:pop(t,b),st:16});text('8',50,590,64,PK,{s:pop(t,c),st:16});
 boden(1190,'#2F2866');// Technikerin am Pult
 at(540,1010,1,0,()=>{tube([[0,-40],[0,40]],60,ORG);g.beginPath();g.roundRect(-110,-90,220,230,60);fs(ORG,11);ell(0,-165,80,82);fs('#A86B45',11);g.beginPath();g.moveTo(-84,-165);g.bezierCurveTo(-95,-290,95,-290,84,-165);g.bezierCurveTo(40,-215,-40,-215,-84,-165);fs(INK,9);g.beginPath();g.arc(0,-175,96,PI,0);fs(0,30);g.lineWidth=14;g.strokeStyle=WHITE;g.stroke();for(const k of[-1,1]){rr(k*92-20,-200,40,66,16);fs(RED,9)}eyes(0,-155,30,19,t>c?.6:t>b?-.6:0,.9,blink(t));g.beginPath();g.arc(0,-118,18,.2,PI-.2);fs(0,8);
  tube([[-95,-50],[-190,60],[-150,125]],40,ORG,10);tube([[95,-50],[190,60],[150,125]],40,ORG,10)});
 g.beginPath();g.moveTo(130,1110);g.lineTo(950,1110);g.lineTo(1030,1240);g.lineTo(50,1240);g.closePath();fs('#5D5590',12);
 [0,1,2,3,4,5,6,7].forEach(i=>{const x=200+i*97,on=(i==2&&t>b)||(i==5&&t>c),cc=i<4?CY:PK;rr(x-34,1140+(on?8:0),68,58,14);fs(on?cc:'#8D87B8',8)});
 for(const[z,cc,xx]of[[b,CY,394],[c,PK,685]]){const u=pr(t,z,.55);if(u>0&&u<1)for(let i=0;i<3;i++){g.beginPath();g.arc(xx,1130,80+u*620+i*46,-PI*.75,-PI*.25);g.globalAlpha=1-u;fs(0,13,cc);g.globalAlpha=1}}
 tag('Das Lichtpult',540,235,88,WHITE,INK,t<b?pop(t,a+.35):0,-.03);tag('Reihe 7: blau!',540,235,96,CY,INK,t<c?pop(t,b):0,.02);tag('Reihe 8: pink!',540,235,96,PK,INK,pop(t,c),-.02)}
function welle(t){const a=S[8],b=a+1.75;bg(NIGHT);const u0=(t-a)*.85;
 if(t<b)menge(400,1090,12,(i,u)=>{const d=((u-u0+i*.02)%1+1)%1;return d>.72?YEL:d>.45?PK:d>.2?CY:'#5B4BD6'},t);
 else menge(400,1090,12,(i,u)=>HZ((u-.5)*2.5,(i/11-.5)*2.15)?PK:(Math.sin(t*8+i)>0?'#4A55E0':'#3B44C0'),t,28);
 g.fillStyle=INK;g.fillRect(0,1225,W,H);tag('La-Ola aus Licht',540,240,92,YEL,INK,t<b?pop(t,a+.3):0,-.03);tag('Sogar ganze Bilder!',540,240,92,PK,INK,pop(t,b+.1),.02)}
function handy(t){const a=S[9];bg('#C9B8FF');strahlen('#D4C6FF',t);boden(1190,'#7A5AC8');const z=io(pr(t,a+1.1,.6));
 telefon(lerp(540,330,z),800,lerp(.92,.8,z),()=>{g.fillStyle='#8FD6FF';g.fillRect(-250,-430,500,860);ell(100,-210,70,70);fs(YEL,9);g.beginPath();g.ellipse(-60,420,330,270,0,0,7);fs('#5FB06A',9);at(0,215,.55,0,()=>frag(0,0,1,1,{t,happy:1}))},-.04);
 const s=out(pr(t,a+1.35,.45));if(s>0)at(735,750+8*Math.sin(t*3),s,0,()=>{tube([[170,190],[270,330]],52,'#A8692F',11);ell(0,0,262,262);fs(NIGHT,0);g.save();g.clip();for(let i=-4;i<5;i++)for(let j=-4;j<5;j++){const c=[RED,'#4DBB62',BLUE][((i%3)+3)%3],h=pr(t,a+1.6+((i*7+j*3+60)%9)*.06,.2);rr(i*62-24,j*76-31,48,62,12);g.globalAlpha=.25+.75*h*(.75+.25*Math.sin(t*4+i+j));g.fillStyle=c;g.fill();g.globalAlpha=1}g.restore();ell(0,0,262,262);fs(0,46);g.lineWidth=26;g.strokeStyle=WHITE;g.stroke();
  if(t>a+3.2){rr(-31,-38,62,76,14);fs(0,20,INK);fs(0,10,YEL)}});
 tag('Und dein Display?',540,240,88,WHITE,INK,t<a+1.5?pop(t,a+.2):0,-.03);tag('Millionen Lichtpunkte',540,240,82,YEL,INK,t<a+3.2?pop(t,a+1.6):0,.02);tag('Jeder hat seinen Platz',540,240,82,WHITE,INK,pop(t,a+3.2),-.02)}
function ende(t){const a=S[10],m=io(pr(t,a+1.45,.45));bg(NIGHT);for(let i=0;i<11;i++)for(let j=0;j<12;j++){rr(i*100-8,j*100-4,88,88,14);g.globalAlpha=.16+.16*Math.sin(t*4+i*.8+j*.6);g.fillStyle=FC[(i+j)%4];g.fill();g.globalAlpha=1}boden(1190,'#2F2866');
 fan(200,1186,.85,t,{licht:CY,haar:'#6B4226',shirt:ORG,look:[1,0]});fan(830,1186,.85,t,{licht:GR,haar:INK,haut:'#A86B45',shirt:BLUE,lang:1,look:[-1,0]});
 at(540,1180,1+.04*Math.sin(t*9),0,()=>{rr(-165,-330,330,330,44);g.globalAlpha=.35*(1+m);fs(PK,0);g.globalAlpha=1;rr(-145,-310,290,310,38);fs(PK,12);eyes(0,-185,55,33,0,-.3,m>.5?0:blink(t));g.beginPath();if(m>.5){g.moveTo(-45,-110);g.quadraticCurveTo(0,-100,45,-110);g.quadraticCurveTo(0,-20,-45,-110);fs(WHITE,8)}else{g.arc(0,-115,30,.3,PI-.3);fs(0,9)}});
 at(540,620,pop(t,a+.1),0,()=>frag(0,85,.52,m,{t,happy:m>.6?1:0,r:Math.sin(m*PI)*.2}));
 if(m>.5){konfetti(t,a+1.8,540,650);text('WissenForFun',540,215,136,WHITE,{s:pop(t,a+1.8),st:26});tag('Jeden Tag ein neues Thema',540,335,52,YEL,INK,pop(t,a+2.1))}else tag('Du bist ein Pixel!',540,240,100,YEL,INK,pop(t,a+.5),-.03)}

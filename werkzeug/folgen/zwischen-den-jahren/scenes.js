let T,S;const SER=()=>serie('Kalender-Chaos',1,3);
async function setup(){T=await(await fetch('folgen/zwischen-den-jahren/timing.json')).json();S=T.map(x=>x.start);
 captions(T,[['sechzehnhunderteinundneunzig','1691'],['Teil zwei','Teil 2'],['zehn ganze','10 ganze']]);
 const m=f=>t=>{f(t);SER()};SC=[{a:0,f:m(hook)},{a:S[2]-.2,f:m(reise)},{a:S[3]-.2,f:m(orte)},{a:S[5]-.2,f:m(weg)},{a:S[6]-.25,f:m(streit)},{a:S[7]-.25,f:m(name)},{a:S[8]-.25,f:m(papst)},{a:S[9]-.25,f:m(ende)}]}
function schnee(t,c='#fff'){for(let i=0;i<36;i++){const v=cyc(t,i*.37,5+(i%4));ell((i*293+40*Math.sin(t+i))%1080,150+v*1040,5+i%5,5+i%5);g.fillStyle=c;g.fill()}}
function hook(t){bg('#3E4FC8');strahlen('#4A5CD6',t);schnee(t);boden(1190,'#E8EEFF');
 text('Warum heißt es',540,262,92,WHITE,{st:24});text('„zwischen den Jahren“?',540,372,90,YEL,{st:24});
 const q=Math.sin(t*5),e=out(pr(t,-.3,.7)),b=t>S[1]?1:0;
 jahr(lerp(60,245,e)+q*14,1188,.94,'2026',1,{t,look:[1,.2],r:.03+q*.02});jahr(lerp(1020,835,e)-q*14,1188,.94,'2027',0,{t,look:[-1,.2],r:-.03-q*.02});
 at(540,1180-Math.abs(q)*22,[.62*(1+.12*q),.62*(1-.06*q)],0,()=>frag(0,-202,1,0,{t,look:[b?Math.sin(t*3.2)*1.2:0,b?0:-1],r:q*.05}));
 if(b)for(const[i,x,y]of[[0,400,640],[1,540,560],[2,680,650]])text('?',x,y+8*Math.sin(t*5+i),130,YEL,{s:pop(t,S[1]+.3+i*.3),st:26,r:(i-1)*.2});
 tag('läuft noch!',245,520,54,WHITE,INK,pop(t,S[1]+1.55),-.06)}
function reise(t){const a=S[2],v=t-a;if(v<1.35){bg('#2A2350');for(let i=14;i>=0;i--){const z=((i+t*3.2)%15)/15,R=1300*z**2+20;g.beginPath();g.ellipse(540,790,R,R,0,0,7);g.fillStyle=(i%2)?'#4B3F8F':'#7A5AC8';}
  const L=[];for(let i=0;i<12;i++)L.push(((i+t*2.4)%12)/12);L.map((z,i)=>[z,i]).sort((p,q)=>q[0]-p[0]).forEach(([z,i])=>{ell(540,790,1500*z*z+10,1500*z*z+10);fs(['#4B3F8F','#6A55C0','#8F78E6'][i%3],8)});
  at(540,800,1,-t*6,()=>{ell(0,0,215,215);fs(WHITE,14);for(let i=0;i<12;i++){const q=i*PI/6;pts([[Math.sin(q)*165,Math.cos(q)*165],[Math.sin(q)*190,Math.cos(q)*190]]);fs(0,11)}});
  at(540,800,1,-t*22,()=>{pts([[0,0],[0,-150]]);fs(0,18,RED)});at(540,800,1,-t*4,()=>{pts([[0,0],[0,-100]]);fs(0,22)});ell(540,800,20,20);fs(YEL,8);
  tag(''+Math.round(lerp(2026,1350,io(pr(v,0,1.25)))),540,330,150,YEL,INK,1)}
 else{bg('#BFE6FF');strahlen('#CBEBFF',t);wolke(200+t*8,470,.8);wolke(870-t*8,560,.7);g.beginPath();g.ellipse(250,1250,620,230,0,0,7);fs('#8FD18A',11);g.beginPath();g.ellipse(900,1290,560,220,0,0,7);fs('#7CC579',11);boden(1190,'#5FB06A');
  stadt(790,1100,1.05,RED,t);wanderer(lerp(-150,330,out(pr(v,1.35,1.2))),1186,1.05,t,{geh:1-pr(v,2.4,.2),look:[1,v>2.4?-.8:0]});
  tag('Mittelalter',540,265,100,YEL,INK,pop(v,1.5),-.03);for(let i=0;i<3;i++)text('?',640+i*150,600-(i%2)*60,130,RED,{s:pop(v,2.3+i*.25),st:22,r:(i-1)*.15})}}
function orte(t){const a=S[3],b=S[4];bg('#24305E');sterne(t,50,900);g.beginPath();g.ellipse(540,1330,900,250,0,0,7);fs('#E8EEFF',11);boden(1190,'#D5DFFA');
 const X=[205,540,875],A=[a+1.55,b+.3,b+1.75],K=['Dez','Jan','Jan'],Z=['25','1','6'],D=[RED,BLUE,'#4DBB62'];
 X.forEach((x,i)=>{stadt(x,1150,.86,D[i],t);const s=pop(t,A[i]);if(s>0){blatt(x,600+8*Math.sin(t*3+i),.98*s,K[i],Z[i],{col:D[i],r:(i-1)*.05});for(let k=0;k<2;k++){const v=pr(t,A[i]+k*.45,.8);if(v>0&&v<1)for(let j=0;j<10;j++){const q=j*PI/5,R=20+100*out(v),cx=x+(k?55:-60),cy=800-k*20;pts([[cx+Math.cos(q)*R*.6,cy+Math.sin(q)*R*.6],[cx+Math.cos(q)*R,cy+Math.sin(q)*R]]);g.globalAlpha=1-v;fs(0,9,k?YEL:'#FF9ECF');g.globalAlpha=1}}}else text('?',x,600,170,'#5B6BB0',{})});
 tag('Neujahr ist …',540,265,88,WHITE,INK,pop(t,a+.25),-.02);
 tag('Weihnachten!',235,415,50,YEL,INK,pop(t,A[0]+.25),-.05);tag('hier!',540,415,50,YEL,INK,pop(t,A[1]+.2),.03);tag('und hier!',860,415,50,YEL,INK,pop(t,A[2]+.2),.04)}
function weg(t){const a=S[5];bg('#FFD9C7');strahlen('#FFE3D5',t);const u=pr(t,a-.1,2.7),x=lerp(300,620,u),alt=t>a+1.95;
 g.beginPath();g.ellipse(540,1330,1000,300,0,0,7);fs('#8FD18A',11);boden(1190,'#5FB06A');g.fillStyle='#E9C98F';g.fillRect(0,1130,W,56);pts([[0,1130],[W,1130]]);fs(0,8);
 stadt(190,1125,1.0,RED,t);stadt(890,1125,1.0,'#7A5AC8',t);
 blatt(190,485,.8,'JAHR','neu',{col:RED,r:-.04});blatt(890,485,.8,'JAHR','alt',{col:'#7A5AC8',r:.04});
 // Zeitgrenze
 g.setLineDash([26,24]);pts([[540,500],[540,1125]]);fs(0,12,ORG);g.setLineDash([]);
 wanderer(x,1175,.98,t,{geh:1-pr(t,a+2.55,.15),mood:alt?1:0,look:[alt?.4:1,alt?-1:0]});
 tag(alt?'altes Jahr?!':'neues Jahr',cl(x,250,800),645,56,alt?'#7A5AC8':RED,WHITE,alt?pop(t,a+1.95):pop(t,a+.2),-.03);
 tag('Zeitreise zu Fuß!',540,270,92,YEL,INK,pop(t,a+2.3),-.03)}
function streit(t){const a=S[6];bg(CREAM);strahlen('#FFF9EB',t);boden(1190,'#F3C98B');
 const n=['25','26','27','28','29','30','31'];n.forEach((z,i)=>{const s=pop(t,a-.05+i*.09);const x=125+i*138;at(x,430+(i%2)*22+6*Math.sin(t*4+i),.52*s,0,()=>{if(s>0)blatt(0,0,1,'Dez',z,{col:t>a+1.25&&(cyc(t,i*.1,1.1)<.5)?'#7A5AC8':RED})})});
 const L=t>a+1.2,R=t>a+2.45;wanderer(270,1186,1.15,t,{geh:0,mood:L&&!R?Math.abs(Math.sin(t*14)):0,look:[1,0]});
 at(810,1186,[-1,1],0,()=>{at(0,0,1.15,0,()=>{ell(0,8,110,14);g.fillStyle='rgba(31,26,61,.22)';g.fill();for(const k of[-1,1])tube([[k*20,-100],[k*22,-14]],30,'#6B4226');g.beginPath();g.moveTo(-45,-290);g.lineTo(45,-290);g.lineTo(105,-70);g.lineTo(-105,-70);g.closePath();fs(BLUE,11);tube([[25,-260],[95,-215],[130,-270+(R?14*Math.sin(t*14):0)]],26,BLUE);ell(132,-275+(R?14*Math.sin(t*14):0),19,19);fs('#A86B45',8);ell(0,-355,68,70);fs('#A86B45',11);eyes(16,-358,26,19,1,0,blink(t+1));g.beginPath();if(R)ell(18,-316,13,7+9*Math.abs(Math.sin(t*14)));else g.arc(18,-325,16,.3,PI-.3);fs(R?INK:0,7);g.beginPath();g.moveTo(-78,-300);g.bezierCurveTo(-110,-470,60,-470,72,-395);g.bezierCurveTo(10,-420,-40,-400,-48,-300);g.closePath();fs(YEL,10)})});
 tag('altes Jahr!',290,608,62,'#7A5AC8',WHITE,pop(t,a+1.35),-.05);tag('neues Jahr!',790,608,62,RED,WHITE,pop(t,a+2.55),.05);tag('Hä?',540,265,96,YEL,INK,t<a+1.3?pop(t,a+.35):0,-.03);tag('Beide haben recht!',540,265,88,YEL,INK,pop(t,a+3.0),-.03)}
function name(t){const a=S[7];bg('#7A5AC8');strahlen('#8566D3',t);boden(1190,'#5B3FA5');const e=io(pr(t,a+.9,.7));
 jahr(lerp(400,200,e),1188,.86,'alt',1,{t,look:[1,0]});jahr(lerp(680,880,e),1188,.86,'neu',0,{t,look:[-1,0]});
 const s=pop(t,a+1.2);if(s>0){const p=560+0*s;[['27',0],['28',1],['29',2]].forEach(([z,i])=>blatt(540+(i-1)*14,1110-i*150+5*Math.sin(t*4+i),.6*pop(t,a+1.2+i*.15),'Dez',z,{r:(i-1)*.08,col:ORG}))}
 text('zwischen',540,270,130,WHITE,{s:pop(t,a+1.3),st:28});text('den Jahren',540,410,130,YEL,{s:pop(t,a+1.65),st:28});tag('wohl daher:',540,265,80,WHITE,INK,t<a+1.25?pop(t,a+.2):0,-.03)}
function papst(t){const a=S[8];bg('#8C2F4B');strahlen('#97365A',t);
 // Tisch mit Urkunde
 g.fillStyle='#8A5A34';g.fillRect(0,1080,W,H);g.fillStyle=INK;g.fillRect(0,1075,W,11);for(let i=0;i<4;i++){pts([[0,1160+i*200],[W,1160+i*200]]);fs(0,6,'#6B4226')}
 const w=pr(t,a+1.95,.9),st=t>a+3.15;at(500,790,out(pr(t,a-.1,.4)),-.03,()=>{rr(-350,-300,700,610,14);fs('#FBE9C6',12);for(const y of[-300,310]){rr(-385,y-34,770,68,34);fs('#E9C98F',12)}
  text('Neujahr:',0,-175,92,INK);g.save();g.beginPath();g.rect(-330,-90,660*w,190);g.clip();text('1. Januar',0,5,140,RED);g.restore();for(const y of[125,165]){pts([[-250,y],[110,y]]);fs(0,8,'#C9A56B')}
  if(st)at(225,170,pop(t,a+3.15),0,()=>{g.beginPath();for(let i=0;i<=24;i++){const q=i*PI/12,R=i%2?72:88;i?g.lineTo(R*Math.cos(q),R*Math.sin(q)):g.moveTo(R,0)}fs(RED,11);ell(0,0,48,48);fs(0,7);pts([[-20,0],[-4,18],[24,-18]]);fs(0,13,WHITE)})});
 // Hand mit Feder bzw. Stempel
 if(!st){const k=w,hx=500+lerp(-300,310,k),hy=800+18*Math.sin(t*26)*(k>0&&k<1?1:0);at(hx+(k<=0?260*(1-pr(t,a+1.5,.4)):0)+(k>=1?80*pr(t,a+2.9,.2):0),hy+(k<=0?500*(1-pr(t,a+1.5,.4)):0),1,0,()=>{g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(40,-190,190,-330);g.quadraticCurveTo(210,-160,30,-20);g.closePath();fs(WHITE,10);pts([[0,0],[150,-260]]);fs(0,6);tube([[95,-50],[330,210]],96,WHITE,11);tube([[250,120],[420,310]],120,RED,11);ell(85,-62,58,50,.6);fs(SKIN,10);for(const q of[0,28])tube([[70+q,-88+q],[38+q,-72+q]],20,SKIN,7)})}
 text('1691',540,300,190,YEL,{s:pop(t,a+.5),st:34})}
function ende(t){const a=S[9],b=S[10];bg(YEL);strahlen('#FFD15A',t);boden(1185,'#F2A516');teaser.next=2;
 const f=t>a+1.7;at(330,790,out(pr(t,a-.1,.4)),-.02,()=>{});
 // Wandkalender mit Loch
 at(620,800,1,.015*Math.sin(t*2),()=>{rr(-400,-310,800,640,30);fs(WHITE,12);g.save();rr(-400,-310,800,640,30);g.clip();g.fillStyle=BLUE;g.fillRect(-400,-310,800,120);g.restore();rr(-400,-310,800,640,30);fs(0,12);text('Oktober',0,-245,80,WHITE);
  for(let i=0;i<31;i++){const x=-324+(i%7)*108,y=-130+Math.floor(i/7)*100,d=i+1,weg=d>=5&&d<=14;const v=weg?pr(t,a+1.55+(d-5)*.09,.7):0;if(weg&&v>0){rr(x-44,y-40,88,80,14);fs('#F2D9A8',0);g.setLineDash([10,10]);rr(x-44,y-40,88,80,14);fs(0,5,'#B98A3A');g.setLineDash([])}
   if(!weg||v<=0)text(''+d,x,y,58,INK)}
  for(let i=4;i<14;i++){const v=pr(t,a+1.55+(i-4)*.09,.8);if(v>0&&v<1){const x=-324+(i%7)*108,y=-130+Math.floor(i/7)*100;at(x+v*(i%2?380:-420),y-420*v+300*v*v,1-.3*v,v*6,()=>{rr(-44,-40,88,80,14);fs(ORG,8);text(''+(i+1),0,2,54,WHITE)})}}});
 const s=pop(t,a+.3);frag(108,1180-202*.5,.5*s,0,{t,look:[1,-.5],r:Math.sin(t*3)*.05});
 tag('10 Tage weg!',540,270,100,RED,WHITE,t<b-.05?pop(t,a+2.2):0,-.03);
 if(t>b-.05)teaserTief(t,b+.05)}
function teaserTief(t,a){tag('Morgen: Teil 2',540,245,70,INK,WHITE,pop(t,a),-.02);tag('Wo sind 10 Tage hin?',540,380,72,WHITE,INK,pop(t,a+.25),.015)}

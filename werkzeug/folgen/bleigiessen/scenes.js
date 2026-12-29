let T,S;const PB='#8D94AE',WX='#FF7FA8';
async function setup(){T=await(await fetch('folgen/bleigiessen/timing.json')).json();S=T.map(x=>x.start);captions(T,[['einundsiebzig Prozent','71 Prozent'],['zweitausendachtzehn','2018'],['E U','EU'],['null Komma drei Prozent','0,3 Prozent'],['zweihundertmal','200-mal']]);
 SC=[{a:0,f:hook},{a:S[2]-.2,f:schmelz},{a:S[3]-.2,f:gift},{a:S[3]+2.9,f:finger},{a:S[4]-.2,f:test},{a:S[5]-.2,f:grenz},{a:S[6]-.15,f:viel},{a:S[7]-.2,f:wachs},{a:S[8]-.2,f:giess},{a:S[8]+2.3,f:gross},{a:S[9]-.25,f:ende}]}
function tisch(y=1130,c='#A8692F'){g.fillStyle=c;g.fillRect(0,y,W,H-y);g.fillStyle=INK;g.fillRect(0,y-5,W,10);g.globalAlpha=.25;for(const q of[90,230,410])g.fillRect(0,y+q,W,7);g.globalAlpha=1}
function hook(t){const w=S[1];bg('#2A2358');sterne(t,40,1000);for(let i=0;i<4;i++)feuerwerk([170,900,250,860][i],[560,540,880,900][i],150,[YEL,'#FF9ECF',MINT,ORG][i],cyc(t,i*.45-.6,1.8));tisch(1150);
 // Regal-Packung wird weggezogen
 const z=t<w?0:pr(t,w+.1,.55);packung(540-z*z*1000,840+Math.sin(t*6)*10,1.08,-.04+.05*Math.sin(t*4)-z);
 const s=pop(t,1.35,.3);if(s>0&&z<1)at(540-z*z*1000,870,(2-s)*1,-.16,()=>{rr(-330,-75,660,150,20);fs(RED,12);text('Verkauf verboten',0,5,74,WHITE)});
 if(t>w)frag(540,1150-202*.9,.95*pop(t,w+.3),0,{t,look:[Math.sin(t*4),-.6],r:Math.sin(t*5)*.06});
 text('Warum gibt es kein',540,215,92,WHITE,{st:26});text('Bleigießen mehr?',540,335,116,YEL,{st:26})}
function schmelz(t){const a=S[2],u=io(pr(t,a+.35,1.4)),b=a+2.05;bg('#3B2F78');strahlen('#453889',t);tisch();kerze(400,1130,1.05,t,{look:[.2,-1]});
 const y=640+Math.sin(t*3)*6;loeffel(400,y,1.3,0,{inhalt:u});if(u<1)klecks(400,y-75*(1-u),105*(1-u*.75),PB,t,{mood:u>.1?1:0,look:[0,1]});for(let i=0;i<3;i++)if(u>.5){const v=cyc(t,i*.3,.9);g.globalAlpha=1-v;ell(340+i*60,y-30-v*110,10+v*10,10+v*10);g.fillStyle='#C9D3E6';g.fill();g.globalAlpha=1}
 tag('Blei',760,500,80,PB,INK,t<b?pop(t,a+.15):0,.05);tag('schmilzt leicht',540,240,100,WHITE,INK,t<b?pop(t,a+.6):0,-.03);tag('so einfach!',540,240,112,YEL,INK,pop(t,b),-.03);if(t>b)for(let i=0;i<3;i++){const q=pop(t,b+.2+i*.18);klecks(690+(i%2)*190,820+i*110,72*q,PB,t+i,{r:i*1.3,look:[-.5,0]})}}
function gift(t){const a=S[3],b=a+1.35;bg('#5E7F3A');strahlen('#698C43',t);tisch(1130,'#4A3A2A');loeffel(540,1010,1.7,0,{inhalt:1});klecks(540,880,175*pop(t,a),PB,t,{mood:-1,look:[Math.sin(t*3),0],r:.05*Math.sin(t*7)});
 // Dampfwolken mit bösem Blick
 if(t>b-.2)for(let i=0;i<4;i++){const v=cyc(t-b,i*.45-.6,1.9),x=540+[-300,280,-170,190][i]*(.4+v*.8),y=850-v*430;at(x,y,(.35+v*.65)*Math.min(1,(1-v)*4),0,()=>{wolke(0,0,1.15,'#C6D98C');eyes(-5,-12,34,20,0,0,0);for(const k of[-1,1]){pts([[-5+k*12,-42],[-5+k*56,-54]]);fs(0,9)}})}
 tag('giftig!',540,240,140,RED,WHITE,t<b?pop(t,a+.4):0,-.04);tag('Dampf in der Luft',540,240,96,YEL,INK,pop(t,b),-.02)}
function finger(t){const a=S[3]+3.1;bg('#EF9A6A');strahlen('#F3A77B',t);const s=out(pr(t,a-.2,.4));at(540,lerp(1500,1010,s),1.35,.03*Math.sin(t*4),()=>{tube([[0,120],[0,900]],150,BLUE,11);for(let i=0;i<4;i++){const q=-.42+i*.28;tube([[Math.sin(q)*70,-40],[Math.sin(q)*(i==0||i==3?235:270),-Math.cos(q)*(i==0?235:i==3?215:275)]],56,SKIN,11)}tube([[90,60],[190,-10]],58,SKIN,11);rr(-108,-90,216,240,70);fs(SKIN,11);g.fillStyle=SKIN;for(let i=0;i<4;i++){const q=-.42+i*.28;ell(Math.sin(q)*85,-70,28,30);g.fill()}
  for(let i=0;i<4;i++){const q=-.42+i*.28,R=(i==0?235:i==3?215:275),p=pop(t,a+.25+i*.14);if(p>0){ell(Math.sin(q)*(i==0||i==3?235:270),-Math.cos(q)*R,33*p,33*p);fs(PB,8);}}eyes(0,20,36,24,0,-1,blink(t));g.beginPath();g.arc(0,82,20,PI+.3,-.3);fs(0,8)});
 tag('klebt am Finger',540,250,104,WHITE,INK,pop(t,a+.35),-.03)}
function test(t){const a=S[4],b=a+1.75;bg('#BFE6FF');strahlen('#CBEBFF',t);boden(1190,'#5B8FB9');packung(300,840,.98*out(pr(t,a-.2,.35)),-.05);
 // Balken 71 %
 const u=.71*io(pr(t,b-.5,1.0));rr(700,470,230,660,30);fs(WHITE,12);g.save();rr(700,470,230,660,30);g.clip();g.fillStyle=PB;g.fillRect(700,1130-660*u,230,660);g.restore();rr(700,470,230,660,30);fs(0,12);if(u>.4)eyes(815,1130-660*u+110,44,28,-.6,0,blink(t));
 const lx=300+110*Math.sin(t*2.2),ly=860+70*Math.cos(t*2.8);tube([[lx+85,ly+85],[lx+185,ly+200]],36,'#8A5A34',10);ell(lx,ly,120,120);g.fillStyle='rgba(255,255,255,.35)';g.fill();ell(lx,ly,120,120);fs(0,40);ell(lx,ly,120,120);g.lineWidth=20;g.strokeStyle=YEL;g.stroke();
 tag('Test 2012: altes Set',540,240,84,WHITE,INK,t<b?pop(t,a+.2):0,-.03);tag('71 % Blei!',540,240,130,RED,WHITE,pop(t,b),-.03)}
function grenz(t){const a=S[5],b=a+3.0;bg('#4E63C9');strahlen('#5B70D6',t);boden(1190,'#2F3E8F');
 // Schranke am Ladeneingang
 at(540,1190,1,0,()=>{rr(-330,-520,660,520,10);fs(CREAM,12);for(let i=0;i<7;i++){g.beginPath();g.moveTo(-360+i*103,-560);g.lineTo(-257+i*103,-560);g.lineTo(-257+i*103,-460);g.arc(-308+i*103,-460,51,0,PI);g.closePath();fs(i%2?WHITE:RED,9)}rr(-110,-330,220,330,8);fs('#8FD6FF',11);text('Laden',0,-615,80,YEL,{st:22})});
 const v=pr(t,a+.3,1.2),h=t>a+1.5?pr(t,a+1.5,.7):0,x=lerp(-150,300,out(v))-h*150;klecks(x,1120-Math.abs(Math.sin(t*8))*25*(1-h),105,PB,t,{mood:t>a+1.4?-1:0,look:[1,0],r:-h*2*PI});
 if(t>a+1.2)at(430,1010,pop(t,a+1.2),0,()=>{ell(0,0,95,95);fs(RED,11);rr(-60,-18,120,36,8);fs(WHITE,8)});
 tag('seit 2018',540,240,120,YEL,INK,t<b?pop(t,a+.3):0,-.03);tag('unter 0,3 % Blei',540,240,100,YEL,INK,pop(t,b),-.02);klecks(850,1140,46*pop(t,b),PB,t,{look:[-1,0]});tag('winzig!',860,1010,54,WHITE,INK,pop(t,b+.5),.05)}
function viel(t){const a=S[6];bg('#FF8A5C');strahlen('#FF9A70',t);const n=Math.floor(236*io(pr(t,a-.1,1.5)));for(let i=0;i<n;i++){const x=95+(i%16)*59.5,y=1185-Math.floor(i/16)*55;ell(x,y,23,23);fs(i==0?YEL:PB,6)}
 tag('erlaubt: 1 Punkt',540,230,82,WHITE,INK,t<a+.95?pop(t,a):0,-.02);tag('über 200-mal!',540,230,120,RED,WHITE,pop(t,a+.95),-.03)}
function wachs(t){const a=S[7],b=a+1.35;bg('#7A5AC8');strahlen('#8768D2',t*2);tisch();const u=pr(t,b-.35,.45),y=1130-Math.sin(u*PI)*160;for(const k of[-1,1]){at(540+k*350,1130,1,0,()=>{pts([[-45,-150],[45,-150],[30,-90],[-30,-90]]);g.closePath();fs('#BFE6FF',9);tube([[0,-90],[0,-14]],10,WHITE,7);tube([[-34,-8],[34,-8]],12,WHITE,7)})}
 kerze(540,y,lerp(.75,1.35,out(u)),t,{c:WX,umhang:t>b-.1?1:0,arme:t>b-.1?1:0,mood:t>b?1:0,look:t<b?[Math.sin(t*4),0]:[0,0]});if(t<b)for(let i=0;i<3;i++)text('?',250+i*290,650-(i%2)*70,110,YEL,{s:pop(t,a+.2+i*.2),st:22,r:Math.sin(t*4+i)*.1});
 tag('Die Lösung?',540,240,108,WHITE,INK,t<b?pop(t,a+.1):0,-.03);tag('Kerzenwachs!',540,240,122,YEL,INK,pop(t,b),-.03);if(t>b)konfetti(t,b,540,700,30)}
function giess(t){const a=S[8],b=a+.75,c=a+1.75;bg(MINT);strahlen('#B7EDD0',t);tisch();
 if(t<b){kerze(420,1130,.95,t,{look:[.3,-1]});const u=pr(t,a-.1,.7);loeffel(420,680,1.25,0,{inhalt:.4+.6*u,c:WX});if(u<.9)klecks(420,625,70*(1-u),WX,t,{ges:0});tag('1. Schmelzen',540,240,108,WHITE,INK,pop(t,a-.05),-.03);return}
 const v=pr(t,b,.35),d=pr(t,b+.25,.6);loeffel(500,690,1.2,-.5*v,{inhalt:1-d,c:WX});if(d>0&&d<1){tube([[375,775],[375,lerp(785,1000,Math.min(1,d*2))]],30,WX,8)}
 schale(470,1180,1.35,t,()=>{if(t>b+.5)klecks(-30,-185-10*Math.sin(t*5),95*pop(t,b+.55),WX,t,{r:.1*Math.sin(t*4),mood:1})});if(d>.4&&d<1)for(let i=0;i<8;i++){const q=-PI*(i+.5)/8,R=60+190*(d-.4);ell(375+Math.cos(q)*R*1.4,950+Math.sin(q)*R,12,16);fs('#8FD6FF',6)}
 tag('2. Ins kalte Wasser',540,240,92,WHITE,INK,t<c?pop(t,b):0,-.03);tag('Fertig!',540,240,130,YEL,INK,pop(t,c),-.03)}
function gross(t){const a=S[8]+2.5;bg('#FFD9C7');strahlen('#FFE3D5',t);tisch();const s=out(pr(t,a-.2,.35));kicker(lerp(-200,310,s),1150,1.25,t,{trikot:'#4DBB62',hose:'#3B3561',haar:'#3B2A1E',look:[1,.3],arme:.15});kicker(lerp(1280,740,s),1150,.8,t+1,{trikot:ORG,hose:BLUE,haar:'#C2452F',look:[-.6,-.8],mood:1,arme:.9});tisch();kerze(545,1175,.42,t,{c:WX,h:260});schale(870,1240,.55,t);
 tag('nur mit Erwachsenen',540,250,86,RED,WHITE,pop(t,a+.2),-.02)}
function ende(t){const a=S[9],c=T[9].end-.35,m=io(pr(t,c,.4));bg('#2A2358');sterne(t,40,1000);for(let i=0;i<4;i++)feuerwerk([170,900,160,920][i],[600,560,900,880][i],150,[YEL,'#FF9ECF',MINT,ORG][i],cyc(t,i*.45,1.8));boden(1200,'#4B3F8F');
 if(m<1){const f=t<a+.75?0:t<a+1.35?io(pr(t,a+.75,.35)):1+io(pr(t,a+1.55,.35));at(540,770,1-m,0,()=>klecks(0,0,255*pop(t,a-.1),f>1.5?'#D9A05B':WX,t,{form:f,look:[Math.sin(t*3),0],r:.07*Math.sin(t*5),mood:f>1.5?1:0}));
  tag('Was siehst du?',540,240,112,WHITE,INK,t<a+.75?pop(t,a):0,-.03);if(t>=a+.75&&t<a+1.55)tag('Ein Herz?',540,240,120,RED,WHITE,pop(t,a+.75),-.03);if(t>=a+1.55)tag('Eine Kartoffel?!',540,240,108,YEL,INK,pop(t,a+1.55)*(1-m),-.03)}
 if(m>0)frag(540,1200-202*.95,.95*m,m,{t,happy:1,look:[0,-.4]});if(m>.4){konfetti(t,c+.2,540,650);text('WissenForFun',540,220,136,WHITE,{s:pop(t,c+.2),st:26});tag('Jeden Tag ein neues Thema',540,340,52,YEL,INK,pop(t,c+.4))}}

let T,S;const TA=2*Math.PI/5;
// Echter Bildtakt: das Video hat 30 Bilder pro Sekunde, das Rad dreht sich je Bild wirklich um fast einen Speichenabstand weiter
const rueck=t=>Math.round(t*30)*(TA*.86);
async function setup(){T=await(await fetch('folgen/rueckwaertsrad/timing.json')).json();S=T.map(x=>x.start);captions(T,[['vierundzwanzig','24']]);
 SC=[{a:0,f:hook},{a:S[1]-.15,f:kaputt},{a:S[2]-.2,f:bilder},{a:S[3]-.2,f:fast},{a:S[4]-.2,f:zurueck},{a:S[5]-.25,f:test},{a:S[6]-.2,f:ende}]}
function strasse(t,sp,y=1210){boden(y,'#4A4270');for(let i=0;i<6;i++){const x=1300-cyc(t*sp,i*.5,3)*1700;rr(x,y+95,170,26,8);fs(YEL,0)}}
function stadtlauf(t,sp,y=1210){for(let i=0;i<7;i++){const x=1350-cyc(t*sp,i*.9,6.3)*1900,h=3+(i*2)%4;hochhaus(x,y,.95,h,['#C9B8FF','#A6E6C3','#FFD9A8','#FF9ECF'][i%4])}}
function wind(t,n=9){for(let i=0;i<n;i++){const v=cyc(t,i*.083,.38),x=1200-v*1500,y=420+(i*127)%700;pts([[x,y],[x+190,y]]);fs(0,12,'rgba(255,255,255,.75)')}}
function hook(t){bg('#FF9A4A');strahlen('#FFA65E',t,1210);const k=io(pr(t,.5,.35)),z=lerp(1,2.05,k);
 at(lerp(0,540-790*2.05,k),lerp(0,900-1118*2.05,k),z,0,()=>{stadtlauf(t,2.6);strasse(t,3.4);auto(535,1210,1.02,rueck(t),t,{r:-.02+.012*Math.sin(t*23),mood:t>.5?1:0,look:[t>.6?-.2:.9,t>.6?.9:0]})});wind(t);
 if(k>.6)at(540,900,1,0,()=>{for(let i=0;i<3;i++){const q=-t*3.2+i*2*PI/3;g.beginPath();g.arc(0,0,300,q,q-1.35,true);fs(0,50);g.lineWidth=28;g.strokeStyle=RED;g.stroke();const e=q-1.35,X=Math.cos(e)*300,Y=Math.sin(e)*300;at(X,Y,1,e+PI,()=>{pts([[-62,-4],[62,-4],[0,82]]);g.closePath();fs(RED,12)})}});
 text('Auto fährt vorwärts.',540,195,98,WHITE,{st:26});text('Räder rückwärts?!',540,312,108,YEL,{st:26})}
function kaputt(t){const a=S[1],n=a+1.22;bg('#3FB5C4');strahlen('#4ABFCD',t);boden(1210,'#2F8F9D');const u=pr(t,a-.1,.4);auto(540,1210,1.08,Math.sin(t*3)*.1,t,{r:Math.sin(t*30)*.012,mood:t<n?-1:0,look:t<n?[.2,-.6]:[-.8,-.6]});
 if(t<n){for(let i=0;i<4;i++){const v=cyc(t,i*.3,1.2);g.globalAlpha=1-v;ell(900+i*12,880-v*300,40+v*60,36+v*55);fs(WHITE,8);g.globalAlpha=1}at(930,660,pop(t,a+.1),Math.sin(t*9)*.12,()=>text('?',0,0,230,YEL,{st:30}))}
 tag(t<n?'Auto kaputt?':'Nein!',540,265,t<n?104:150,t<n?WHITE:RED,t<n?INK:WHITE,pop(t,t<n?a:n),-.03);
 if(t>n+.35)at(lerp(1400,800,out(pr(t,n+.35,.35))),790,1,.03*Math.sin(t*5),()=>{kamera(0,350,.8,t,{dir:-1,look:[-.8,.4],mood:1})})}
function foto(x,y,s,r,w,nr,o={}){if(s<=0)return;at(x,y,s,r,()=>{rr(-210,-235,420,490,18);fs(WHITE,14);rr(-180,-205,360,360,10);fs(o.c||'#BFE6FF',9);rad(0,-25,148,w,{n:5,rot:1});text(nr,0,205,62,INK)})}
function bilder(t){const a=S[2],e=t-a;bg('#4B3F8F');strahlen('#5749A2',t);const f=Math.max(0,1-cyc(t,a,.42)*4);kamera(540,1290,.98,t,{dir:1,look:[.5,-.7],mood:f>.3?1:0});
 for(let i=0;i<7;i++){const v=pr(t,a+i*.38-.2,1.1);if(v>0&&v<1)foto(lerp(540,i%2?250:830,out(v)),lerp(720,490-60*v,out(v)),lerp(.2,.78,out(v))*(v>.85?(1-v)/.15:1),(i%2?1:-1)*.2*v+.05,i*TA*.86,'Bild '+(i+1))}
 if(f>.1){g.globalAlpha=f*.9;stern(830,845,110+90*f,WHITE,t*3,9);g.globalAlpha=1}
 tag('24 Bilder pro Sekunde',540,235,82,YEL,INK,pop(t,a+.15),-.03)}
const WEG=2*Math.PI*.88;
function fast(t){const a=S[3],u=io(pr(t,a+.55,1.9));bg('#2F7F6B');strahlen('#388E78',t);const w=WEG*u;rad(540,780,345,w,{n:5,rot:1});
 if(u>.02){const A=-PI/2,B=A+w,R=425;g.beginPath();g.arc(540,780,R,A,B);fs(0,52);g.lineWidth=28;g.strokeStyle=YEL;g.stroke();at(540+Math.cos(B)*R,780+Math.sin(B)*R,1,B,()=>{pts([[-66,0],[66,0],[0,92]]);g.closePath();fs(YEL,13)})}
 tag(u<.05?'Bild 1':u>=1?'Bild 2':'… dreht …',540,235,104,WHITE,INK,u<.05?pop(t,a):1,-.03);if(u>=1)tag('fast einmal rum!',540,1235,76,YEL,INK,pop(t,a+2.45),-.02)}
function zurueck(t){const a=S[4],b=a+.85,n=Math.floor(Math.max(0,t-b)/.28)%2;bg('#8E2437');strahlen('#9C2C40',t);if(t<b){foto(290,760,1.12*pop(t,a-.1),-.04,0,'Bild 1');foto(790,760,1.12*pop(t,a+.15),.04,WEG,'Bild 2')}
 else{const u=io(pr(t,b,.35)),w=-(2*PI-WEG)*u;rad(540,780,345,w,{n:5,rot:1,ges:0});const R=425,A=-PI/2,B=A+w;g.beginPath();g.arc(540,780,R,A,B,true);fs(0,52);g.lineWidth=28;g.strokeStyle=RED;g.stroke();at(540+Math.cos(B)*R,780+Math.sin(B)*R,1,B+PI,()=>{pts([[-66,0],[66,0],[0,92]]);g.closePath();fs(WHITE,13)})}
 tag(t<b?'Was fehlt dazwischen?':'Kleines Stück zurück!',540,235,80,YEL,INK,pop(t,t<b?a:b),-.03)}
// Live-Versuch: Winkel je Bild wächst gleichmäßig von 0 bis knapp über einen Speichenabstand
function test(t){const a=S[5]+1.0,e=S[6]-.2,D=e-a,F=Math.max(0,Math.round((t-a)*30)),n=D*30,mx=TA*1.0;const h=n*.86,V=f=>f<h?.985*f/h:lerp(.985,1,cl((f-h)/(n-h)));let w=0;for(let i=1;i<=F;i++)w+=mx*V(i);const sp=V(F);
 bg('#1F1A3D');strahlen('#2A2358',t);rad(540,760,360,w,{n:5,reif:BLUE,ges:0});
 const X=540,Y=1215;rr(150,Y-38,780,76,38);fs('#3B3561',13);if(sp>0){g.save();rr(150,Y-38,780,76,38);g.clip();g.fillStyle=sp>.95?RED:ORG;g.fillRect(150,Y-38,780*sp,76);g.restore();rr(150,Y-38,780,76,38);fs(0,13)}text('Tempo',540,Y+3,50,WHITE,{st:14});
 const q=sp/1;let s='Schau aufs Rad!',c=YEL,f=INK,aa=S[5];if(t>a){if(q<.45){s='vorwärts';c='#4DBB62';f=WHITE;aa=a+.15}else if(q>.6&&q<.985){s='RÜCKWÄRTS?!';c=RED;f=WHITE;aa=a+D*.86*.6}else if(q>=.985){s='STEHT STILL?!';c=WHITE;aa=a+D*.86*.985}else{s='schneller …';c=YEL;aa=a+D*.86*.45}}tag(s,540,255,112,c,f,pop(t,aa,.25),-.03)}
function ende(t){const a=S[6],m=io(pr(t,a+.9,.4));bg('#5B7CFA');strahlen('#6A89FF',t);rad(190,1120,130,rueck(t),{n:5});rad(890,1120,130,rueck(t),{n:5});frag(540,1110,1.0,m,{t,look:[Math.sin(t*4)*.6,-.3],happy:m>.6?1:0});konfetti(t,a+.95,540,640);text('WissenForFun',540,205,132,WHITE,{s:pop(t,a+.1),st:26});tag('In welchem Film?',540,345,76,YEL,INK,pop(t,a+.3),-.02)}

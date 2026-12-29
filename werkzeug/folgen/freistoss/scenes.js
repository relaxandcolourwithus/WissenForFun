let T,S;const GR='#4DBB62',GR2='#45AB59';
async function setup(){T=await(await fetch('folgen/freistoss/timing.json')).json();S=T.map(x=>x.start);captions(T,[['zehnmal','10-mal'],['dreißig Metern','30 Metern'],['vier Meter','4 Meter']]);
 SC=[{a:0,f:hook},{a:S[2]-.2,f:frage},{a:S[3]-.2,f:fuss},{a:S[4]-.2,f:dreh},{a:S[5]-.2,f:luft},{a:S[6]-.2,f:druck},{a:S[7]-.2,f:meter},{a:S[8]-.25,f:ende}]}
const bez=(P,u)=>{const v=1-u;return[0,1].map(i=>v*v*v*P[0][i]+3*v*v*u*P[1][i]+3*v*u*u*P[2][i]+u*u*u*P[3][i])};
function spur(P,u,n=46,c=WHITE,r=8){for(let i=0;i<n*u;i++){const[x,y]=bez(P,i/n);ell(x,y,r,r);g.fillStyle=c;g.fill()}}
function hook(t){bg('#5BB8F5');wolke(180,520,.9);wolke(930,470,.7);
 // Publikum
 g.fillStyle='#3B3561';g.fillRect(0,585,W,240);for(let r=0;r<4;r++)for(let i=0;i<19;i++){const y=618+r*50-Math.abs(Math.sin(t*(t>4?11:5)+i*1.7+r))*(t>4?18:7);ell(i*60+(r%2)*30,y,23,23);fs([RED,YEL,MINT,'#C9B8FF',ORG][(i*3+r)%5],6)}rasen(GR,GR2,810);g.fillStyle=INK;g.fillRect(0,805,W,10);
 pts([[60,1010],[1020,1010]]);fs(0,9,WHITE);const P=[[525,1235],[760,980],[1230,770],[765,780]],end=S[1]+2.35,u=t<S[1]?.60*pr(t,-.35,S[1]+.35):lerp(.60,1,io(pr(t,S[1],end-S[1]))),goal=pr(t,end,.35);
 tor(500,950,1.12,{wackel:goal,t,bx:236,by:-152});const kj=io(pr(t,end-.55,.5));kicker(lerp(500,530,kj),950,.62,t,{trikot:YEL,hose:INK,haar:'#C2452F',hs:1,arme:Math.max(.25,kj),r:kj*.55,sprung:kj*46,look:[1,t>S[1]?-.3:0],mood:t>S[1]+.7?1:0});
 for(let i=0;i<3;i++)kicker(95+i*98,1040,.55,t+i,{trikot:BLUE,haar:['#3B2A1E','#E8B84A','#6B4226'][i],haut:[SKIN,'#8D5A3A',SKIN][i],look:[1,-.4],sprung:Math.max(0,Math.sin(pr(t,.1,.9)*PI))*50,mood:t>S[1]+.4?1:0});
 spur(P,u);const[x,y]=bez(P,u);if(t<end+.1||1)fussball(x,y+goal*30*Math.sin(goal*PI),lerp(74,38,u),-t*11);
 kicker(395,1300,.82,t,{hinten:1,bein:1-pr(t,.1,.5),arme:goal>0?1:.25,sprung:goal>0?Math.abs(Math.sin(t*9))*40:0});
 if(t<S[1]+.05)tag('Daneben!',890,1130,66,WHITE,INK,pop(t,.85),.06);if(goal>0){tag('TOOOR!',760,1160,120,RED,WHITE,pop(t,end),-.05);konfetti(t,end,540,700)}
 text('Wie fliegt ein',540,220,104,WHITE,{st:26});text('Freistoß um die Kurve?',540,345,92,YEL,{st:26})}
function frage(t){const a=S[2];rasen('#7CCB6B','#72C061');const P=[[540,1420],[1250,1130],[-150,850],[620,480]];const R=[];for(let i=0;i<=40;i++)R.push(bez(P,i/40));tube(R,170,'#6A6399',13);for(let i=1;i<40;i+=2){pts([R[i],R[i+1]]);fs(0,11,WHITE)}
 const u=io(pr(t,a-.1,2.1)),[x,y]=bez(P,lerp(.1,.93,u)),[x2]=bez(P,lerp(.12,.95,u));fussball(x,y,112,-t*7,{ges:1,t,look:[(x2-x)/12,-.5],mood:1});
 // Kurvenschild
 at(880,820,pop(t,a+.35),.05*Math.sin(t*6),()=>{tube([[0,60],[0,330]],20,'#C9D3E6');at(0,-20,1,PI/4,()=>{rr(-95,-95,190,190,24);fs(YEL,12)});pts([[24,50],[24,-5],[-26,-45],[-26,-78]]);fs(0,20);pts([[-56,-62],[-26,-98],[4,-62]]);g.closePath();fs(INK,6)});
 tag('Wie geht das?',540,260,116,WHITE,INK,pop(t,a+.2),-.03);frag(200,1185,.62*pop(t,a+.5),0,{t,look:[.8,-.5],r:Math.sin(t*4)*.06})}
function fuss(t){const a=S[3],b=a+1.65,h=a+4.35;rasen(GR,GR2);const X=540,Y=620,k=io(pr(t,b-.1,.5));
 if(t<b+.1){const w=pop(t,a-.15);schuh(540,lerp(1500,560,w),1.45,Math.sin(t*5)*.07,ORG,{ges:1,t});tag('Der Fuß ist der Trick!',540,260,78,WHITE,INK,pop(t,a+.4),-.02);for(const q of[-1,1])stern(540+q*330,650+20*Math.sin(t*5+q),52,YEL,t);return}
 const f=pr(t,h,.6);fussball(X-90*f*f,Y-700*f*f,205,-f*9);
 if(f<=0){tube([[X-60,Y-60],[X+60,Y+60]],22,RED,8);tube([[X+60,Y-60],[X-60,Y+60]],22,RED,8);tag('Mitte',300,390,66,RED,WHITE,pop(t,b+.4),-.06);
  const p=pop(t,b+1.75);if(p>0){g.globalAlpha=.35+.3*Math.sin(t*10);ell(X+130,Y+110,95*p,95*p);g.fillStyle=YEL;g.fill();g.globalAlpha=1;ell(X+130,Y+110,46*p,46*p);fs(YEL,11);tag('hier!',875,560,76,YEL,INK,p,.06)}}
 // Fuß schwingt: erst Mitte zeigen, dann nach rechts
 const m=io(pr(t,b+1.5,.5)),st=io(pr(t,h-.22,.2)),z=io(pr(t,h-.7,.45));schuh(lerp(540,690,m),lerp(1000,910,k)+z*110-st*(260),1.05,lerp(0,-.12,m),ORG);
 if(f>0){for(let i=0;i<6;i++){const q=-2.6+i*.35;pts([[X+130+Math.cos(q)*90,Y+110+Math.sin(q)*90],[X+130+Math.cos(q)*(130+60*f),Y+110+Math.sin(q)*(130+60*f)]]);fs(0,14,YEL)}}
 tag(t<b+1.7?'nicht in die Mitte':'etwas daneben!',540,235,92,t<b+1.7?WHITE:YEL,INK,f>0?0:t<b+1.7?pop(t,b):pop(t,b+1.7),-.03)}
function dreh(t){const a=S[4];bg('#7A5AC8');strahlen('#8768D2',t*4);const s=pop(t,a-.15);
 fussball(540,780,250*s,-t*14);for(let i=0;i<3;i++){const q=-t*9+i*2*PI/3,R=325;g.beginPath();g.arc(540,780,R,q,q+1.35);fs(0,48);g.lineWidth=28;g.strokeStyle=YEL;g.lineCap='round';g.stroke();at(540+R*Math.cos(q),780+R*Math.sin(q),1,q,()=>{pts([[-46,8],[46,8],[0,-66]]);g.closePath();fs(YEL,11)})}
 const n=Math.round(10*io(pr(t,a+1.0,1.0)));tag('Drall!',540,250,120,WHITE,INK,t<a+1?pop(t,a+.2):0,-.03);if(t>=a+1)tag(n+' Drehungen',540,235,108,YEL,INK,pop(t,a+1),-.03);tag('pro Sekunde',540,1190,76,WHITE,INK,pop(t,a+1.9),.02)}
// Blick von oben: Ball fliegt nach oben, dreht links herum. Luft kommt von oben, links schneller
function wind(t,k=1){for(let i=0;i<9;i++){const L=i<4,j=L?i:i-5;if(i==4)continue;const d=L?-(j*62+18):(j*78+30),v=L?1.75:.62,P=[];for(let q=0;q<=44;q++){const y=150+q*26,z=(y-760)/300,b=Math.exp(-z*z);const x0=540+d*.95,x=540+(L?Math.min(d*.95,lerp(d*.95,-218+d*.45,b)):Math.max(d*.95,lerp(d*.95,235+d*.55,b)));P.push([x,y])}
  pts(P);g.globalAlpha=.35;fs(0,9,WHITE);g.globalAlpha=1;for(let m=0;m<(L?4:3);m++){const c=((t*v*.75+m/(L?4:3)+i*.13)%1),i0=Math.floor(c*44),i1=Math.min(44,i0+(L?8:3));if(i1-i0>1){pts(P.slice(i0,i1+1));fs(0,24);pts(P.slice(i0,i1+1));fs(0,13,L?'#FFD84A':'#BFE6FF')}}}}
function luft(t){const a=S[5],b=a+1.75,c=b+1.75;bg('#2E6FD6');wind(t);fussball(540,760,195,-t*5,{ges:0});
 // Flugrichtung
 const p=t<b?pop(t,a+.25):1;at(540,760,1,0,()=>{for(let i=0;i<3;i++){const q=-t*5+i*2*PI/3;g.beginPath();g.arc(0,0,150,q,q+.9);fs(0,30);g.beginPath();g.arc(0,0,150,q,q+.9);fs(0,14,ORG)}});
 tag('Blick von oben',540,1165,56,INK,WHITE,p,0);tag('Der Ball zieht Luft mit',540,235,80,WHITE,INK,t<b?pop(t,a+.4):0,-.02);
 tag('schneller!',255,420,82,YEL,INK,pop(t,b+.55),-.06);tag('langsamer',820,420,76,'#BFE6FF',INK,pop(t,c+.6),.06);if(t>b)tag('zwei Seiten, zwei Tempos',540,235,70,WHITE,INK,pop(t,b+.1),-.02)}
function druck(t){const a=S[6],u=io(pr(t,a+.8,1.3));bg('#EF6A5A');strahlen('#F27A6B',t);const x=lerp(640,300,u),y=760+Math.sin(t*20)*4*(1-u);
 // Luftkugeln schieben von rechts
 for(let i=0;i<5;i++){const s=pop(t,a+.1+i*.08),yy=y-240+i*120,xx=x+255-Math.abs(i-2)*38+12*Math.sin(t*12+i);if(s>0)at(xx+60,yy,s,0,()=>{ell(0,0,66,62);fs('#BFE6FF',10);eyes(0,-8,24,17,-1,0,blink(t+i));g.beginPath();g.arc(0,24,12,.1,PI-.1);fs(0,6);for(const q of[34,58])tube([[-30,q],[-82,q-8]],16,'#BFE6FF',7)})}
 for(let i=0;i<3;i++){const v=cyc(t,i*.2,.6);pts([[960+v*70,560+i*190],[1040+v*70,560+i*190]]);fs(0,14,WHITE)}
 fussball(x,y,185,-t*4,{ges:1,t,look:[-1,0],mood:1});const w=pop(t,a+.95);if(w>0)at(x-60,1110,w,0,()=>{pts([[190,-32],[10,-32],[10,-85],[-120,0],[10,85],[10,32],[190,32]]);g.closePath();fs(YEL,12)});
 tag('Die Luft schiebt!',540,245,106,WHITE,INK,pop(t,a+.3),-.03)}
function meter(t){const a=S[7];rasen(GR,GR2);const Y0=1170,Y1=460;pts([[120,Y1],[960,Y1]]);fs(0,12,WHITE);pts([[250,Y1],[250,Y1+130],[880,Y1+130],[880,Y1]]);fs(0,10,WHITE);
 at(500,Y1,1,0,()=>{rr(-170,-70,340,66,6);fs('rgba(255,255,255,.35)',11);for(let i=-130;i<170;i+=42){pts([[i,-66],[i,-6]]);fs(0,5,WHITE)}});
 const u=io(pr(t,a-.1,1.45)),P=[[700,Y0],[745,900],[765,650],[570,Y1-20]];g.setLineDash([6,34]);pts([[700,Y0],[757,Y1-20]]);fs(0,13,'#D9F5DF');g.setLineDash([]);spur(P,u,50,YEL,11);const[x,y]=bez(P,u);fussball(x,y,58,-t*12);
 kicker(800,1255,.55,t,{hinten:1});tube([[140,Y0],[140,Y1+40]],12,WHITE,7);for(const q of[Y0,Y1+40])tube([[105,q],[175,q]],12,WHITE,7);tag('30 Meter',250,840,64,WHITE,INK,pop(t,a+.3),-.05);
 const w=pr(t,a+1.35,.35);if(w>0){tube([[757,Y1-105],[lerp(757,570,w),Y1-105]],16,RED,8);tag('4 Meter!',640,Y1-225,104,YEL,INK,pop(t,a+1.4),-.03)}}
function ende(t){const a=S[8],b=a+1.6,c=T[8].end-.75;bg('#8FD6FF');ell(880,470,105,105);fs(YEL,11);wolke(230,520,1);g.fillStyle='#3FA9E0';g.fillRect(0,850,W,200);for(let i=0;i<7;i++){const x=((i*190+t*40)%1250)-80;g.beginPath();g.arc(x,900+(i%3)*45,40,PI*1.15,PI*1.85);fs(0,9,WHITE)}boden(1040,'#FFDf9E');
 const m=io(pr(t,c,.4)),v=cyc(t,b,1.7),go=t>b;const P=[[330,800],[640,520],[1120,560],[870,990]];if(go&&m<1){const u=Math.min(1,v*1.25);spur(P,u,34,WHITE,9);const[x,y]=bez(P,u);fussball(x,y,88,-t*9,{strand:1})}else if(!go)fussball(700,860+Math.sin(t*5)*20,150*pop(t,a),-t*5,{ges:0});
 frag(lerp(go?270:290,540,m),lerp(1110,1080,m),lerp(.85,.95,m),m,{t,look:go?[1,-.4]:[.8,-.3],happy:m>.6?1:0,r:go&&m<1?.12*Math.sin(v*2*PI):0});
 if(m>.4){konfetti(t,c+.2,540,650);text('WissenForFun',540,220,136,WHITE,{s:pop(t,c+.2),st:26});tag('Jeden Tag ein neues Thema',540,340,52,YEL,INK,pop(t,c+.45))}else if(!go)tag('Magnus-Effekt',540,260,120,YEL,INK,pop(t,a+.4),-.03);else tag('Probier es selbst!',540,250,100,WHITE,INK,pop(t,b),-.03)}

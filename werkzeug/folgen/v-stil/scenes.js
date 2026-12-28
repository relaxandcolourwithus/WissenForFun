let T,S;const HB='#7EC8FF';
async function setup(){T=await(await fetch('folgen/v-stil/timing.json')).json();S=T.map(x=>x.start);captions(T,[['Vau','V'],['zwanzig','20']]);
 SC=[{a:0,f:hook},{a:S[2]-.2,f:news},{a:S[3]-.2,f:frueher},{a:S[4]-.2,f:patzer},{a:S[5]+1.55,f:weit},{a:S[6]-.2,f:spott},{a:S[6]+1.75,f:jury},{a:S[7]-.2,f:sieg},{a:S[8]-.25,f:trick},{a:S[9]-.15,f:luft},{a:S[10]-.2,f:ende}]}
function wind(t,n=12,al=.7,y0=1220){for(let i=0;i<n;i++){const v=cyc(t,i*.13,.7),x=40+i*W/n;pts([[x,y0-v*1050],[x,y0-v*1050-130]]);g.globalAlpha=al*Math.sin(v*PI);fs(0,10,WHITE);g.globalAlpha=1}}
function hook(t){bg(HB);strahlen('#8FD0FF',t);berge(1190,'#BFD6F2');boden(1190,'#D6E5FA');wind(t,10,.6);const j=t>S[1]-.05,sc=lerp(.45,1.0,out(pr(t,-.5,1.3)));
 if(j)[[190,BLUE,.5],[890,'#4DBB62',.75]].forEach(([x,c,d],i)=>{const s=pop(t,S[1]+d-.35);if(s>0)springer(x,960+12*Math.sin(t*4+i),.46*s,{t:t+i,anzug:c,ski:i?ORG:RED,r:(i?1:-1)*.05,haut:i?'#A86B45':SKIN})});
 springer(540,(j?800:850)+16*Math.sin(t*3.4),(j?lerp(1,.84,io(pr(t,S[1],.4))):sc),{t,r:Math.sin(t*4)*.05,look:[Math.sin(t*2),0],mood:j?0:.6});
 text('Warum springen',540,215,108,WHITE,{st:26});text('alle im V?',540,340,130,YEL,{st:28});
 tag('hässlich?!',228,1110,76,RED,WHITE,j?0:pop(t,.75),-.08)}
function schanze(x,y,s,nr,c){at(x,y,s,0,()=>{g.beginPath();g.moveTo(-90,0);g.lineTo(-90,-330);g.lineTo(-40,-330);g.quadraticCurveTo(-10,-110,100,-95);g.lineTo(100,0);g.closePath();fs(c,11);g.beginPath();g.moveTo(-40,-330);g.quadraticCurveTo(-10,-110,100,-95);fs(0,26);g.lineWidth=14;g.strokeStyle=WHITE;g.stroke();rr(-105,-390,80,64,8);fs(CREAM,9);text(''+nr,-20,-48,84,WHITE,{st:16})})}
function news(t){const a=S[2];bg('#1E2A66');sterne(t,50,700);for(const x of[60,1020]){g.globalAlpha=.22;pts([[x,420],[x<500?700:380,1190],[x<500?200:880,1190]]);g.closePath();g.fillStyle='#FFF7C8';g.fill();g.globalAlpha=1;tube([[x,1190],[x,430]],16,'#8D87B8',8);rr(x-48,370,96,66,12);fs(YEL,10)}
 // Große Schanze, Springer fährt an und hebt ab
 const C=u=>[lerp(60,620,u),lerp(480,860,1-(1-u)**2)];g.beginPath();g.moveTo(0,1190);g.lineTo(0,480);for(let i=0;i<=20;i++)g.lineTo(...C(i/20));g.lineTo(620,1190);g.closePath();fs('#5B7CFA',11);const P=[];for(let i=0;i<=20;i++)P.push(C(i/20));tube(P,26,WHITE,9);
 g.beginPath();g.moveTo(620,1010);g.quadraticCurveTo(820,1010,1080,1185);g.lineTo(1080,1200);g.lineTo(620,1200);g.closePath();fs(WHITE,11);
 const v=pr(t,a-.1,1.35),w=pr(t,a+1.25,1.3);if(w<=0){const p=C(v*v),q=C(Math.min(1,v*v+.02));springerSeite(p[0],p[1]-62,.5,Math.atan2(q[1]-p[1],q[0]-p[0]+.01),{t,hock:1})}else springerSeite(lerp(620,900,w),lerp(780,700,Math.sin(w*PI*.6)),.62,-.12+.15*w,{t});
 boden(1190,'#C9DDF5');[1,2,3,4].forEach((n,i)=>schanze(160+i*255,1262,.42*pop(t,a+1.1+i*.22),n,[RED,'#4DBB62',ORG,'#7A5AC8'][i]));
 tag('Vierschanzentournee',540,235,82,YEL,INK,pop(t,a+1.0),-.02);tag('Start in Oberstdorf',540,375,58,WHITE,INK,pop(t,a+.35),.02)}
function frueher(t){const a=S[3];bg('#E9CFA0');strahlen('#EFD9B2',t);berge(1190,'#D3B27C','#FBEBCB');boden(1190,'#F7E6C4');
 const u=pr(t,a-.2,2.9);springer(540,lerp(830,770,u),.95,{v:0,t,anzug:'#8A5A34',ski:'#D98A3A',r:Math.sin(t*2)*.015});
 const s=pr(t,a+1.05,.5);for(const k of[-1,1]){g.setLineDash([30,24]);pts([[540+k*150,1130],[540+k*150,lerp(1130,440,s)]]);if(s>0)fs(0,13,RED);g.setLineDash([])}
 const c=pop(t,a+1.75);if(c>0)at(850,560,c,.1,()=>{ell(0,0,95,95);fs('#4DBB62',11);pts([[-42,2],[-10,40],[48,-36]]);fs(0,24,WHITE)});
 tag('Früher',230,520,70,WHITE,INK,pop(t,a+.15),-.06);tag('schön parallel!',540,245,100,'#8A5A34',WHITE,pop(t,a+1.15),-.02)}
function patzer(t){const a=S[4],b=S[5];bg('#8FD6FF');strahlen('#9EDCFF',t);berge(1190);boden(1190,'#D6E5FA');wind(t,9,.5);
 const m=pr(t,a+.7,.4),v=t<b?.12+.2*m*Math.abs(Math.sin(t*9)):pop(t,b+.35,.5),w=t<b?m*.22*Math.sin(t*13):.03*Math.sin(t*5);
 springer(540+(t<b?m*40*Math.sin(t*8):0),800,.95,{v,t,r:w,mood:t<b+1?1:0,anzug:BLUE,ski:YEL,look:[Math.sin(t*9)*m,.6],arm:m*(.5+.5*Math.sin(t*12))});
 if(t>b+.35&&t<b+1)for(const k of[-1,1])at(540+k*330,560,pop(t,b+.4),k*.5,()=>{for(const q of[-40,0,40]){pts([[q,20],[q*1.4,-50]]);fs(0,14,ORG)}});
 tag('Training',250,250,64,WHITE,INK,t<b?pop(t,a+.15):0,-.05);tag('Ups!',760,265,120,RED,WHITE,t<b?pop(t,a+1.0):0,.06);tag('Klapp!',540,250,130,YEL,INK,pop(t,b+.4),-.04)}
function weit(t){const a=S[5]+1.55,u=pr(t,a-.1,1.9);bg('#8FD6FF');strahlen('#9EDCFF',t);wolke(230,480,.8);wolke(850,620,.6);
 const hy=x=>lerp(800,1190,cl((x-60)/880)**.8);g.beginPath();g.moveTo(-30,760);for(let x=60;x<=1080;x+=30)g.lineTo(x,hy(x));g.lineTo(1120,1190);g.lineTo(1120,1300);g.lineTo(-30,1300);g.closePath();fs('#EAF2FF',11);g.fillStyle='#EAF2FF';g.fillRect(0,1280,W,H);
 const fl=(x,c,tx,s)=>{if(s>0)at(x,hy(x),s,0,()=>{tube([[0,0],[0,-190]],12,'#8A5A34',7);rr(0,-200,190,82,10);fs(c,9);text(tx,95,-157,50,WHITE)})};
 fl(430,'#6A6399','sonst',pop(t,a+.1));const x=lerp(60,690,io(u)),y=hy(x)-lerp(150,95,u)-190*Math.sin(u*PI);
 for(let i=1;i<12;i++){const q=io(u)*i/12;ell(lerp(60,690,q),hy(lerp(60,690,q))-150-160*Math.sin(q*PI)+30,7,7);g.fillStyle='#fff';g.fill()}
 fl(860,RED,'neu!',pop(t,a+1.0));springerSeite(x,y,.66,lerp(-.1,.25,u),{t,anzug:BLUE,mood:1});
 tag('+20 Meter!',540,270,136,YEL,INK,pop(t,a+.45),-.03)}
function spott(t){const a=S[6];bg('#FFD9C7');strahlen('#FFE3D5',t);boden(1190,'#E07A5F');at(540,770+18*Math.sin(t*5),1.15,Math.sin(t*3)*.06,()=>{for(const k of[-1,1])tube([[k*20,330],[k*175,150]],34,YEL,10);kraehe(0,0,1,t,{look:[Math.sin(t*3),0],auf:Math.sin(t*14)});rr(-84,-160,168,20,8);fs(RED,8)});
 [[175,'Ha!'],[905,'Ha! Ha!'],[230,'Hihi!']].forEach(([x,s],i)=>tag(s,x,[1090,1040,520][i],60,WHITE,INK,pop(t,a+.25+i*.3),(i-1)*.1));tag('Krähenhüpfer!',540,260,112,INK,YEL,pop(t,a+.75),-.03)}
function jury(t){const a=S[6]+1.75;bg('#C9B8FF');strahlen('#D4C6FF',t);boden(1190,'#7A5AC8');[[195,'#6B4226',SKIN,BLUE],[540,INK,'#A86B45','#4DBB62'],[885,'#B8B0CC',SKIN,ORG]].forEach(([x,h,s,j],i)=>richter(x,1186,1.05,t,{haar:h,haut:s,jacke:j,daumen:pop(t,a+.3+i*.22)}));
 const u=pr(t,a+.7,.9);for(let i=0;i<3;i++)text('−',195+i*345,500+u*45,190,RED,{s:pop(t,a+.4+i*.22),st:30});tag('Punktabzug',540,265,116,WHITE,INK,pop(t,a+.25),-.03)}
function sieg(t){const a=S[7];bg(YEL);strahlen('#FFD15A',t);boden(1190,'#F2A516');[[250,150,'#C9DDF5','2'],[830,110,'#E0A878','3'],[540,240,WHITE,'1']].forEach(([x,h,c,n])=>{rr(x-150,1190-h,300,h+4,8);fs(c,11);text(n,x,1190-h/2,100,INK)});
 at(540,950-20*Math.abs(Math.sin(t*6)),.001+out(pr(t,a-.1,.4)),0,()=>{for(const k of[-1,1])tube([[k*150,0],[k*300,-420]],36,YEL,10);for(const k of[-1,1])tube([[k*34,-110],[k*36,-20]],48,BLUE);tube([[-70,-270],[-140,-380]],40,BLUE);tube([[70,-270],[135,-390]],40,BLUE);g.beginPath();g.roundRect(-90,-310,180,220,46);fs(BLUE,11);ell(0,-370,80,82);fs(SKIN,11);g.beginPath();g.arc(0,-385,84,PI,0);g.closePath();fs(WHITE,11);rr(-66,-430,132,40,18);fs('#8FD6FF',8);eyes(0,-355,30,18,0,-.4,blink(t));g.beginPath();g.arc(0,-325,26,.1,PI-.1);g.closePath();fs(RED,7)});
 pokal(690,640,.62*pop(t,a+.55),t);if(t>a+.8)konfetti(t,a+.85,540,620);tag('Gesamtsieg!',540,215,116,RED,WHITE,pop(t,a+.65),-.03);tag('Winter 1988/89',540,345,54,INK,WHITE,pop(t,a+1.0),.02)}
function trick(t){const a=S[8],b=a+2.55;bg('#2A2350');strahlen('#322A5E',t);boden(1190,'#4B3F8F');tag('Blick von unten',540,220,84,YEL,INK,pop(t,a+.15),-.02);
 g.setLineDash([24,22]);pts([[540,330],[540,1170]]);fs(0,8,'#8D87B8');g.setLineDash([]);
 const s1=pop(t,a+.45),s2=pop(t,a+1.0);if(s1>0)springer(265,770,.68*s1,{v:0,t,anzug:RED});if(s2>0)springer(800,770,.74*s2,{v:1,t,glanz:t>b+.7?.6+.4*Math.sin(t*8):0});
 tag('Skier davor',268,1105,58,RED,WHITE,pop(t,a+1.7),-.03);tag('Körper frei!',805,1105,62,'#4DBB62',WHITE,pop(t,b+.7),.03);tag('früher',265,395,54,WHITE,INK,s1,-.03);tag('V-Stil',810,395,60,WHITE,INK,s2,.03)}
function luft(t){const a=S[9];bg(BLUE);strahlen('#6A89FF',t);boden(1190,'#D6E5FA');wind(t,14,.6);const y=lerp(870,700,io(pr(t,a+.3,1.5)));
 for(let i=0;i<5;i++){const v=cyc(t,i*.17,.75);arrow(220+i*160,1150-v*120,170,PI,i%2?ORG:YEL,pop(t,a+.1+i*.1)*(1-.3*v))}
 springer(540,y+8*Math.sin(t*6),.95,{t,r:Math.sin(t*3)*.03,glanz:.35});tag('mehr Auftrieb!',540,245,112,WHITE,INK,pop(t,a+.65),-.03)}
function ende(t){const a=S[10],m=io(pr(t,a+1.2,.45));bg(YEL);strahlen('#FFD15A',t);boden(1185,'#D6E5FA');const u=out(pr(t,a-.2,.8));
 at(540,1130-60*(1-u)-30*Math.abs(Math.sin(t*5))*(1-m),1,(1-m)*.06*Math.sin(t*4),()=>{for(const k of[-1,1])tube([[k*30,30],[k*330,-430]],46,RED,11);frag(0,-172,.88,m,{t,happy:m>.6?1:0,look:[0,-.3]})});
 if(m>.5){konfetti(t,a+1.55,540,650);text('WissenForFun',540,225,136,INK,{s:pop(t,a+1.55)});tag('Jeden Tag ein neues Thema',540,345,52,INK,WHITE,pop(t,a+1.85))}else tag('Fehler?',540,240,120,WHITE,INK,pop(t,a+.3),-.03)}

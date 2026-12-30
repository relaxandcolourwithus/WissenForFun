let T,S;const WA='#2F7F6B',WB='#35897A';
async function setup(){T=await(await fetch('folgen/dartscheibe/timing.json')).json();S=T.map(x=>x.start);captions(T,[['Zwanzig','20'],['Eins!','1!'],['Fünf!','5!'],['Neunzehn','19'],['Drei','3'],['Sieben','7'],['Achtzehn','18'],['Eins und Vier','1 und 4']]);
 SC=[{a:0,f:hook},{a:S[1]-.1,f:fuenf},{a:S[2]-.15,f:pech},{a:S[3]-.15,f:schau},{a:S[3]+1.55,f:neunz},{a:S[4]-.15,f:achtz},{a:S[5]-.2,f:falle},{a:S[5]+1.75,f:strafe},{a:S[6]-.2,f:rechnung},{a:S[6]+2.3,f:tipp},{a:S[7]-.2,f:ende}]}
function wand(c=WA,d=WB){bg(c);g.fillStyle=d;for(let i=0;i<6;i+=1)g.fillRect(i*200,0,100,H)}
function licht(x,y,R){g.globalAlpha=.22;ell(x,y,R,R);g.fillStyle='#FFF3B0';g.fill();g.globalAlpha=1}
// Pfeil fliegt von unten zur Scheibe: P Start, Z Ziel, Kurve mit Versatz
function flug(P,Z,u,off,s0,s1,c){const v=1-u,m=[(P[0]+Z[0])/2+off,(P[1]+Z[1])/2-120],x=v*v*P[0]+2*u*v*m[0]+u*u*Z[0],y=v*v*P[1]+2*u*v*m[1]+u*u*Z[1];dart(x,y,lerp(s0,s1,u),u<1?Math.sin(u*9)*.16:0,c)}
function hook(t){wand();licht(610,820,560);const X=610,Y=835,R=350,h=1.55,u=pr(t,-.35,h+.35),hit=t>h,Z=dpos(X,Y,R,1,.58),w=hit?Math.exp(-(t-h)*7)*Math.sin((t-h)*50)*14:0;
 dartscheibe(X+w,Y,R,{hi:hit?{1:RED,20:YEL}:{20:YEL}});const Z20=dpos(X,Y,R,20,.58);if(!hit)ziel(Z20[0],Z20[1],46+8*Math.sin(t*9),WHITE);
 kicker(150,1330,.9,t,{hinten:0,trikot:ORG,hose:INK,haar:'#3B2A1E',haut:'#C98A5E',arme:hit?.95:.35,look:[.7,-.9],mood:hit?1:0,sprung:hit?0:0});
 flug([330,1180],[Z[0]+w,Z[1]],io(u),-190,2.0,.95,BLUE);if(hit){for(let i=0;i<7;i++){const q=i*.9,e=out(pr(t,h,.3));if(e<1)pts([[Z[0]+Math.cos(q)*40,Z[1]+Math.sin(q)*40],[Z[0]+Math.cos(q)*(40+60*e),Z[1]+Math.sin(q)*(40+60*e)]]),fs(0,10,WHITE)}tag('nur 1 Punkt!',800,1225,72,RED,WHITE,pop(t,h+.15),-.05)}
 text('Warum liegt neben',540,205,92,WHITE,{st:26});text('der 20 die 1?',540,325,122,YEL,{st:26})}
function fuenf(t){const a=S[1],h=a+1.35;wand('#5A3F9E','#6247A8');const z=lerp(1.0,1.12,io(pr(t,a,1.3))),X=540,R=690*z,Y=1200;licht(540,700,640);dartscheibe(X,Y,R,{hi:t>h?{20:YEL,5:RED}:{20:YEL}});const Z=dpos(X,Y,R,5,.56),Z1=dpos(X,Y,R,1,.58);dart(Z1[0],Z1[1],1.5,0,BLUE);
 flug([900,1600],Z,io(pr(t,a-.1,h-a+.1)),240,3.0,1.6,ORG);if(t<h){const q=dpos(X,Y,R,20,.56);ziel(q[0]+Math.sin(t*11)*22,q[1]+Math.cos(t*9)*14,64,WHITE)}else{const w=out(pr(t,h,.3));if(w<1){ell(Z[0],Z[1],60+90*w,60+90*w);fs(0,14*(1-w)+2,WHITE)}}
 tag(t<h?'Versuch 2':'5 statt 20!',540,260,110,t<h?WHITE:RED,t<h?INK:WHITE,t<h?pop(t,a):pop(t,h),-.03)}
function pech(t){const a=S[2];bg('#4A6FA5');strahlen('#5479B0',t);const f=Math.sin(t*4)*8;brust(540,1110,1.35,t,{haut:'#C98A5E',haar:'#3B2A1E',shirt:ORG,mood:-1,look:[Math.sin(t*3)*.6,-.9],r:Math.sin(t*5)*.03});wolke(540,560+f,1.9,'#8D94AE');for(let i=0;i<8;i++){const v=cyc(t,i*.13,.7);pts([[330+i*60,620+v*150],[322+i*60,655+v*150]]);fs(0,13,'#BFE4FA')}tag('Nur Pech?',540,250,124,WHITE,INK,pop(t,a+.1),-.03)}
function schau(t){const a=S[3];wand();const u=io(pr(t,a+.9,.8));licht(540,800,560);dartscheibe(540,790-u*60,lerp(395,430,u),{hi:{}});const q=t*3.2,x=540+Math.cos(q)*250,y=770+Math.sin(q)*250;
 // Lupe
 tube([[x+85,y+85],[x+190,y+190]],36,'#A8692F',11);g.globalAlpha=.28;ell(x,y,112,112);g.fillStyle='#BFE6FF';g.fill();g.globalAlpha=1;ell(x,y,112,112);fs(0,34);g.lineWidth=14;g.strokeStyle=YEL;g.stroke();tag('Schau genau hin!',540,255,96,WHITE,INK,pop(t,a+.1),-.03)}
function nah(t,a,c,d,z,n1,n2,t1,t2,t3,kopf){wand(c,d);const p=dpos(0,0,1,z,1),R=880,X=540-p[0]*R*.74,Y=830-p[1]*R*.74,k=1+.03*pr(t,a,3);at(540,810,k,0,()=>{const hi={};if(t>t1)hi[z]=YEL;if(t>t2)hi[n1]=RED;if(t>t3)hi[n2]=RED;dartscheibe(X-540,Y-810,R,{hi});
for(const[n,q]of[[z,t1],[n1,t2],[n2,t3]]){const o=dpos(X-540,Y-810,R,n,.89),m=pop(t,q);if(m>0)at(o[0],o[1],m*(1.12+.05*Math.sin(t*8+n)),0,()=>{ell(0,0,100,100);fs(n==z?YEL:RED,14);text(''+n,0,5,n>9?116:140,n==z?INK:WHITE)})}});tag(kopf,540,240,88,WHITE,INK,pop(t,t2),-.02)}
function neunz(t){const a=S[3]+1.6;nah(t,a,'#C2452F','#CB4F39',19,3,7,a+.35,a+1.55,a+2.1,'viel neben wenig')}
function achtz(t){const a=S[4];nah(t,a,'#2E6FD6','#3978DC',18,1,4,a+.2,a+1.15,a+1.5,'Schon wieder!')}
function falle(t){const a=S[5];bg('#8E2437');strahlen('#9C2C40',t*3);const s=pop(t,a-.1);dartscheibe(540,780+Math.sin(t*6)*10,410*s,{ges:1,t,look:[Math.sin(t*3)*.7,.3]});tag('Das ist wohl Absicht!',540,240,92,YEL,INK,pop(t,a+.35),-.03)}
function strafe(t){const a=S[5]+1.75;bg('#3B2F78');strahlen('#453889',t);const X=540,Y=1000,R=640;dartscheibe(X,Y,R,{hi:{20:YEL,1:RED,5:RED}});const j=Math.sin(t*13);const q=dpos(X,Y,R,20,.62);ziel(q[0]+j*150,q[1]+20*Math.cos(t*17),62,WHITE);
 [[1,.45,.62],[5,.8,.55],[1,1.15,.42]].forEach(([n,d,f],i)=>{const Z=dpos(X,Y,R,n,f),u=pr(t,a+d-.3,.3);if(u>0)flug([540+i*120-120,1700],Z,u,0,2.6,1.35,[BLUE,ORG,'#4DBB62'][i])});
 tag('gewackelt = bestraft',540,235,84,RED,WHITE,pop(t,a+.5),-.02)}
function rechnung(t){const a=S[6];bg('#1F6672');for(let i=0;i<12;i++)for(let k=0;k<20;k++){ell(45+i*90,45+k*95,4,4);g.fillStyle='#2F7F8C';g.fill()}
 dartscheibe(540,810,400,{});const n=Math.floor(cl((t-a)*26,0,60));for(let i=0;i<n;i++){const r=Math.sqrt(Math.abs(Math.sin(i*91.7)*4375.8)%1)*320,q=i*2.4;ell(540+Math.cos(q)*r,650+Math.sin(q)*r*.95,15,15);fs(ORG,6)}
 const m=dpos(540,810,400,20,.45);ziel(m[0],m[1],52,WHITE);tag(t<a+1.3?'Nachgerechnet:':'Ziel 20, Treffer überall',540,245,t<a+1.3?100:80,WHITE,INK,t<a+1.3?pop(t,a):pop(t,a+1.3),-.02)}
function tipp(t){const a=S[6]+2.3;wand('#E08A2E','#E69338');licht(540,800,560);const X=540,Y=820,R=430,u=io(pr(t,a+.25,.8));dartscheibe(X,Y,R,{});const A=dpos(X,Y,R,20,.45),B=[X-R*.22,Y+R*.24],x=lerp(A[0],B[0],u),y=lerp(A[1],B[1],u);g.globalAlpha=.5*u;ell(B[0],B[1],115+8*Math.sin(t*7),115+8*Math.sin(t*7));g.fillStyle=YEL;g.fill();g.globalAlpha=1;ell(B[0],B[1],115,115);if(u>.9)fs(0,12,YEL);ziel(x,y,60,WHITE);
 if(t>a+1.2)flug([900,1650],B,pr(t,a+1.2,.3),60,2.6,1.35,BLUE);tag('Tipp: hierhin!',540,245,112,YEL,INK,pop(t,a+.5),-.03);}
function ende(t){const a=S[7],m=io(pr(t,a+.55,.4));bg('#5B7CFA');strahlen('#6A89FF',t);dartscheibe(540,840,390,{});at(0,0,1,0,()=>{g.globalAlpha=.62;ell(540,840,398,398);g.fillStyle='#5B7CFA';g.fill();g.globalAlpha=1});
 frag(540,1130,1.0,m,{t,look:[Math.sin(t*4)*.6,-.3],happy:m>.6?1:0});konfetti(t,a+.6,540,650);text('WissenForFun',540,215,132,WHITE,{s:pop(t,a+.1),st:26});tag('Worauf zielst du zuerst?',540,350,72,YEL,INK,pop(t,a+.3),-.02)}

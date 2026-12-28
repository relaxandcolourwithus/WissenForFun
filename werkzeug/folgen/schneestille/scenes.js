let T,S;const NA='#2B3A7A',SN='#E4EDFC',EIS='#BFE4FA';
async function setup(){T=await(await fetch('folgen/schneestille/timing.json')).json();S=T.map(x=>x.start);captions(T,[['neunzig Prozent','90 Prozent']]);
 SC=[{a:0,f:hook},{a:S[2]-.2,f:news},{a:S[3]-.2,f:flocke},{a:S[4]-.2,f:hoehlen},{a:S[5]-.2,f:schall},{a:S[6]-.2,f:studio},{a:S[7]-.2,f:zenti},{a:S[8]-.2,f:eis},{a:S[9]-.25,f:ende}]}
function strasse(t){bg(NA);sterne(t,30,700);haus(170,1150,1,'#7A5AC8','#4B3F8F',{licht:1});haus(900,1150,1.12,'#C2452F','#7A2E3C',{});haus(545,1140,.8,'#3F9B8F','#2A5F66',{licht:0});g.beginPath();g.moveTo(-20,1300);g.lineTo(-20,1150);g.quadraticCurveTo(270,1110,540,1145);g.quadraticCurveTo(820,1175,1100,1130);g.lineTo(1100,1300);g.closePath();fs(SN,11);g.fillStyle=SN;g.fillRect(0,1290,W,H)}
function hook(t){strasse(t);laterne(735,1165,1.05);schneefall(t,60,WHITE,1280,1.2);const w=S[1];
 // Ton kommt an und verstummt
 const u=pr(t,-.4,1.6);if(u<1)ton(lerp(-60,420,u),940+20*Math.sin(t*8),1.0*(1-.75*u*u),t,{dir:0,kraft:1-u,look:[1,0],mood:1-u});
 const q=pop(t,-.3,.4);at(500,1215,1,.04*Math.sin(t*4),()=>{frag(0,-202*.8,.8*q,0,{t,look:t<w?[-1,0]:[Math.sin(t*3),-1]});if(t>.4&&t<w+.2)at(-150,-150,pop(t,.4),-.5,()=>{for(const k of[-1,1]){g.beginPath();g.arc(0,0,34,k>0?-.9:PI-.9,k>0?.9:PI+.9);}ell(0,0,1,1)})});
 text('Warum macht',540,215,104,WHITE,{st:26});text('Schnee so still?',540,335,118,YEL,{st:26});tag('Psst!',215,560,92,WHITE,INK,pop(t,.75),-.08);if(t>w)for(const[i,x,y]of[[0,840,560],[1,930,660]])text('?',x,y,130,YEL,{s:pop(t,w+.3+i*.4),st:24,r:.2})}
function news(t){const a=S[2];bg('#4E63C9');strahlen('#5B70D6',t);boden(1190,SN);const s=out(pr(t,a-.2,.6));wolke(540,510,1.6*s);for(let i=0;i<22;i++){const v=cyc(t,i*.31,2.4);kristall(240+(i*97)%620+20*Math.sin(t*2+i),560+v*600,20+i%3*7,WHITE,t+i,5)}
 blatt(540,865,1.33*pop(t,a+.3),'Dez','31',{r:.04*Math.sin(t*3)});for(let k=0;k<2;k++){const v=pr(t,a+.9+k*.7,.9);if(v>0&&v<1)for(let j=0;j<12;j++){const q=j*PI/6,R=20+130*out(v),x=k?890:190,y=760-k*90;pts([[x+Math.cos(q)*R*.6,y+Math.sin(q)*R*.6],[x+Math.cos(q)*R,y+Math.sin(q)*R]]);g.globalAlpha=1-v;fs(0,11,k?YEL:'#FF9ECF');g.globalAlpha=1}}
 tag('Silvester-Wetter',540,240,98,YEL,INK,pop(t,a+.35),-.03);tag('mancherorts Schnee?',540,1110,60,WHITE,INK,pop(t,a+1.7),.02)}
function flocke(t){const a=S[3],b=a+1.9;bg(BLUE);strahlen('#6A89FF',t);boden(1190,'#3F55C4');const z=io(pr(t,b-.1,.6));at(lerp(540,300,z),lerp(790,770,z),out(pr(t,a-.2,.5)),0,()=>kristall(0,0,lerp(360,215,z),WHITE,t*.35,lerp(13,10,z)));if(z<.5)eyes(540,790,46,30,Math.sin(t*3),0,blink(t));
 if(z>.4)for(let i=0;i<10;i++){const s=pop(t,b+.45+i*.09),x=690+(i%2)*170,y=1090-Math.floor(i/2)*150,luft=i>0;if(s<=0)continue;if(luft){ell(x,y+5*Math.sin(t*4+i),64*s,64*s);fs('#BFE6FF',9);ell(x-20,y-22,14*s,9*s,-.6);g.fillStyle=WHITE;g.fill()}else at(x,y,s,0,()=>{rr(-56,-56,112,112,18);fs(WHITE,9);kristall(0,0,38,BLUE,.5,0,null)})}
 tag('Schneeflocke',540,235,100,WHITE,INK,t<b?pop(t,a+.25):0,-.03);tag('90 % Luft!',540,235,122,YEL,INK,pop(t,b+.55),-.03);tag('nur 10 % Eis',300,1105,52,WHITE,INK,pop(t,b+1.3),.03)}
const HP=[];for(let r=0;r<5;r++)for(let i=0;i<5+(r%2);i++)HP.push([(r%2?0:108)+i*216,1130-r*150,100+((i*7+r*3)%4)*9,(i*1.7+r)%1,r]);
function haufen(t,a,o={}){HP.forEach(([x,y,R,r,z],i)=>{const u=o.fest?1:pr(t,a+z*.22+(i%5)*.06,.45),yy=lerp(y-900,y,u*u);if(u>0)kristall(x,yy,R,o.c||WHITE,r*2+(1-u)*3,8)})}
function hoehlen(t){const a=S[4],b=a+2.15;bg(NA);strahlen('#32428A',t);boden(1210,'#4B3F6F');haufen(t,a-.1);
 [[216,1055],[648,1055],[432,905],[864,905],[216,755]].forEach(([x,y],i)=>{const s=pop(t,b+.1+i*.2);if(s>0){g.globalAlpha=.45;ell(x,y,84*s,70*s);g.fillStyle=YEL;g.fill();g.globalAlpha=1;ell(x,y,58*s,50*s);fs('#1B2250',9,YEL);if(s>.8)eyes(x,y,20,13,Math.sin(t*3+i),0,blink(t+i))}});
 tag('Sterne verhaken sich',540,235,82,WHITE,INK,t<b?pop(t,a+.6):0,-.02);tag('winzige Höhlen!',540,235,102,YEL,INK,pop(t,b+.1),-.03)}
function schall(t){const a=S[5],b=a+1.55;bg('#22306B');boden(1210,'#4B3F6F');haufen(t,a,{fest:1,c:'#D3E2F8'});
 const W0=[[540,330],[540,560],[324,680],[430,760],[650,790],[700,905],[440,905],[330,1050],[650,1060]],u=pr(t,a-.1,3.7),k=u*(W0.length-1),i=Math.min(W0.length-2,Math.floor(k)),f=io(k-i),x=lerp(W0[i][0],W0[i+1][0],f),y=lerp(W0[i][1],W0[i+1][1],f);
 const P=W0.slice(0,i+1).concat([[x,y]]);g.setLineDash([4,30]);pts(P);fs(0,14,ORG);g.setLineDash([]);ton(x,y,lerp(1.15,.38,u),t,{dir:PI/2,kraft:1-u*.9,look:[Math.sin(t*6),.6],mood:u<.3?1:u>.55?-1:0,boegen:u<.6});
 tag('Hallooo!',830,440,70,ORG,WHITE,t<b?pop(t,a+.2):0,.06);tag('gefangen!',540,235,112,YEL,INK,pop(t,a+2.35),-.03)}
function studio(t){const a=S[6];bg('#5B3FA5');const s=out(pr(t,a-.2,.4));for(let i=0;i<6;i++)for(let j=0;j<6;j++){const x=90+i*180,y=420+j*150,c=(i+j)%2;const p=pop(t,a-.15+(i+j)*.05,.3);if(p>0)at(x,y,p,c?PI/2:0,()=>{const w=86,h=c?86:72;rr(-w,-72,w*2,144,8);fs('#3B3561',9);for(const q of[-54,0,54]){pts([[q-24,-66],[q-24,66]]);fs(0,22,'#6A5BB0');pts([[q,-66],[q,66]]);fs(0,12,'#8D7FD6')}})}boden(1190,'#3F2B7A');
 at(540,1190,1,0,()=>{tube([[0,0],[0,-250]],24,'#8D87B8');rr(-130,-22,260,30,12);fs('#8D87B8',10);rr(-85,-560,170,310,85);fs('#C9D3E6',12);g.save();rr(-85,-560,170,310,85);g.clip();for(let q=-540;q<-380;q+=30){pts([[-90,q],[90,q]]);fs(0,6,'#6A6399')}g.restore();pts([[-85,-385],[85,-385]]);fs(0,12);eyes(0,-335,34,22,Math.sin(t*2.5),0,blink(t));g.beginPath();g.arc(0,-298,18,.2,PI-.2);fs(0,8)});
 for(const k of[-1,1]){const u=cyc(t,k>0?.35:0,1.1),x=540+k*lerp(150,430,u);ton(x,820-90*Math.sin(u*PI),.55*(1-u*.8),t,{dir:k>0?0:PI,kraft:1-u,col:ORG,look:[k,0]})}
 tag('Tonstudio',540,215,120,YEL,INK,pop(t,a+.3),-.03);tag('Schaumstoff',270,1080,62,WHITE,INK,pop(t,a+.9),-.04)}
function zenti(t){const a=S[7],b=a+2.0;bg('#8FD6FF');strahlen('#9EDCFF',t);const h=lerp(0,190,io(pr(t,a+.1,1.1)));boden(1190,'#5FB06A');if(h>2){g.beginPath();g.moveTo(-20,1200);g.lineTo(-20,1190-h);g.quadraticCurveTo(270,1190-h-24,540,1190-h);g.quadraticCurveTo(800,1190-h+20,1100,1190-h-8);g.lineTo(1100,1200);g.closePath();fs(WHITE,11)}schneefall(t,26,WHITE,1190-h);
 rr(80,740,120,450,12);fs(YEL,11);for(let i=0;i<8;i++){pts([[80,1190-i*50],[i%2?120:145,1190-i*50]]);fs(0,8)}text('cm',150,790,46,INK);
 // Lautstärke-Balken
 const n=10,on=lerp(10,3,io(pr(t,b,.9)))+.25*Math.sin(t*15);for(let i=0;i<n;i++){const y=960-i*56;rr(800,y-22,170,44,10);fs(i<on?(i>6?RED:i>3?YEL:'#4DBB62'):'#6BB0D8',8)}
 ton(480,lerp(600,1190-h-60,pr(t,b-.6,.6)**2),lerp(1.2,.62,io(pr(t,b,.6))),t,{dir:PI/2,kraft:1-.7*pr(t,b,.6),mood:t<b?1:-1,look:[.6,0]});
 tag('ein paar Zentimeter',540,235,84,WHITE,INK,t<b?pop(t,a+.3):0,-.02);tag('über die Hälfte weg!',540,235,88,YEL,INK,pop(t,b+.25),-.03)}
function eis(t){const a=S[8],b=a+1.75;bg('#24305E');strahlen('#2B3870',t);const f=pr(t,a+.5,.8);const c=(p,q)=>`rgb(${p.map((z,i)=>Math.round(lerp(z,q[i],f))).join()})`;
 g.beginPath();g.moveTo(-20,1300);g.lineTo(-20,1010);for(let i=0;i<=8;i++)g.lineTo(i*140-20,1010+(i%2?0:lerp(-46,0,f)));g.lineTo(1100,1300);g.closePath();fs(c([255,255,255],[150,215,245]),12);g.fillStyle=c([228,237,252],[110,185,225]);g.fillRect(0,1290,W,H);
 if(f>.3){g.globalAlpha=f;for(const x of[120,400,690,930]){pts([[x,1045],[x+70,1045]]);fs(0,13,WHITE);pts([[x+30,1110],[x+60,1150],[x+40,1190],[x+90,1235]]);fs(0,7,'#4FA6CE')}g.globalAlpha=1}
 for(let i=0;i<7;i++)if(f>0){const x=80+i*155;pts([[x-24,1016],[x+24,1016],[x,1016-(70+i%3*30)*f]]);g.closePath();if(f>.05)fs(EIS,9)}
 if(t>b-.35){const v=cyc(t-(b-.35),0,.72),k=Math.floor((t-(b-.35))/.72)%2;for(const m of[0,1]){const x=lerp(130,950,((t-b+.35)*.42+m*.5)%1),y=920-430*Math.abs(Math.sin((t-b+.35)*4.4+m*1.6));at(x,y,[1+.12*(y>860?1:0),1-.18*(y>860?1:0)],0,()=>ton(0,0,.95,t,{dir:-PI/2,look:[.5,0],mood:1,col:m?RED:ORG,boegen:y<840}))}}
 else{const s=pop(t,a);at(540,700,s,0,()=>{kristall(0,0,200,c([255,255,255],[150,215,245]),.5+.04*Math.sin(t*30)*f,12);eyes(0,0,40,27,0,0,0);})}
 tag('hart gefroren!',540,235,108,EIS,INK,t<b-.1?pop(t,a+.65):0,-.03);tag('Boing! Schall prallt ab',540,235,78,YEL,INK,pop(t,b),-.03)}
function ende(t){const a=S[9],m=io(pr(t,a+1.4,.45));strasse(t);schneefall(t,45,WHITE,1280);
 at(540,1215,1,0,()=>{frag(0,-202*.95,.95,m,{t,happy:m>.6?1:0,look:[0,-.4]});const s=pop(t,a+.2);if(s>0)at(0,-125,s,0,()=>{g.beginPath();g.arc(0,0,150,PI,0);fs(0,46);g.lineWidth=24;g.strokeStyle=RED;g.stroke();for(const k of[-1,1]){rr(k*138-36,-52,72,125,30);fs(RED,11)}})});
 if(m>.5){konfetti(t,a+1.75,540,650);text('WissenForFun',540,220,136,WHITE,{s:pop(t,a+1.75),st:26});tag('Jeden Tag ein neues Thema',540,340,52,YEL,INK,pop(t,a+2.05))}else tag('Gratis-Tonstudio!',540,240,100,YEL,INK,pop(t,a+.4),-.03)}

let T,S;const N='Körper-Rätsel',P={haar:'#6B4226',shirt:YEL,haut:SKIN};
async function setup(){T=await(await fetch('folgen/gaensehaut/timing.json')).json();S=T.map(x=>x.start);captions(T,[]);teaser.next=2;
 const q=f=>t=>{f(t);serie(N,1,3)};SC=[{a:0,f:q(hook)},{a:2.05,f:q(arm)},{a:S[1]-.2,f:q(muskel)},{a:S[2]-.2,f:q(warm)},{a:S[3]-.2,f:q(katz)},{a:S[4]-.15,f:q(wau)},{a:S[5]-.25,f:q(du)},{a:S[6]-.2,f:ende}]}
function haufen(x,y,s,r=0,ges=0,t=0){at(x,y,s,r,()=>{g.beginPath();g.moveTo(-190,40);g.bezierCurveTo(-230,-60,-130,-120,-70,-95);g.bezierCurveTo(-40,-160,70,-160,90,-95);g.bezierCurveTo(160,-120,225,-40,185,40);g.quadraticCurveTo(0,80,-190,40);g.closePath();fs(WHITE,13);g.beginPath();g.moveTo(-150,25);g.quadraticCurveTo(0,55,150,20);fs(0,8,'#C9DDF5')})}
function brocken(x,y,t,a,n=16){const v=t-a;if(v<0||v>1.1)return;for(let i=0;i<n;i++){const q=i*2.4,sp=420+(i*97)%520;ell(x+Math.cos(q)*sp*v,y+Math.sin(q)*sp*v*.7-260*v+1100*v*v,24-i%4*4,22-i%4*4);fs(WHITE,8)}}
function hook(t){const h=.35,z=t>h?Math.sin(t*46)*9:0,f=t>h?Math.exp(-(t-h)*6)*Math.sin((t-h)*55)*26:0;bg('#3978DC');strahlen('#4685E8',t);schneefall(t,26,WHITE,1300);
 at(0,f,1,0,()=>{rr(-30,545,1140,80,20);fs('#C2452F',13);for(let i=0;i<9;i++){rr(-10+i*125,510,105,60,14);fs('#D9654F',10)}for(const i of[0,1,6,7,8]){at(50+i*125,505,.42,0,()=>haufen(0,0,1))}
 const sq=t>h?1-.1*Math.exp(-(t-h)*7):1;if(t>h)for(const k of[-1,1]){tube([[540+k*190+z,1330],[540+k*330+z,1290],[540+k*350+z,1120+Math.sin(t*30)*16]],66,YEL,13);ell(540+k*350+z,1090+Math.sin(t*30)*16,46,44);fs(SKIN,12)}
 at(540+z,1310,[1.12/sq,1.12*sq],0,()=>brust(0,0,1,t,{...P,haut:t>1.3?'#C7B9D9':SKIN,mund:t>h?1:0,mood:t>h?-1:0,look:t>h?[0,0]:[0,-.9]}));
 const u=pr(t,-.22,h+.22);if(t<h)haufen(540,lerp(560,980,u*u),1.25,Math.sin(t*20)*.05);else{haufen(540+z,1020,1.15*[1,1][0],0);for(const k of[-1,1])haufen(540+k*165+z,1385,.5,k*.2);brocken(540,960,t,h)}});
 if(t>h&&t<1.5)tag('PLATSCH!',540,760,140,WHITE,BLUE,lerp(1.6,1,out(pr(t,h,.16))),-.08);
 text('Deine Haut spinnt.',540,235,104,WHITE,{st:26});text('Warum?',540,345,108,YEL,{st:26})}
function arm(t){const a=2.05;bg('#5B7CFA');strahlen('#6A89FF',t);schneefall(t,20,WHITE,1300);const z=Math.sin(t*40)*5;at(540+z,800,1,-.3,()=>{tube([[-900,20],[60,0]],330,'#E9A888',16);tube([[-900,20],[-560,10]],380,YEL,16);ell(190,-10,190,160);fs('#E9A888',16);rr(210,-165,290,82,41);fs('#E9A888',14);for(let i=0;i<3;i++){rr(260,-80+i*72,200-i*14,76,38);fs('#E9A888',14)}ell(170,-10,150,122);fs('#E9A888',0);
  for(let i=0;i<22;i++){const x=-440+(i%8)*58+(Math.floor(i/8)%2)*29,y=-82+Math.floor(i/8)*100,s=pop(t,a+.25+i*.03);if(s>0){at(x,y,s,0,()=>{ell(0,0,27,24);fs('#FFC7A8',8);ell(-7,-8,8,6);fs(WHITE,0);pts([[0,-18],[6,-72]]);fs(0,8,'#6B4226')})}}});
 tag('Gänsehaut!',540,300,120,YEL,INK,pop(t,a+.35),-.03)}
function muskel(t){const a=S[1],b=a+1.95,u=t<b?.0+.06*Math.abs(Math.sin(t*4)):lerp(.06,1,pop(t,b,.5));bg('#BFE6FF');const y=790;g.fillStyle='#F2B48C';g.beginPath();g.moveTo(0,y);const bh=75*cl(u);for(let x=0;x<=W;x+=20)g.lineTo(x,y-bh*Math.exp(-((x-500)**2)/16000));g.lineTo(W,H);g.lineTo(0,H);g.closePath();g.fill();g.beginPath();for(let x=-20;x<=W+20;x+=20)g.lineTo(x,y-bh*Math.exp(-((x-500)**2)/16000));fs(0,14);g.fillStyle='#E08F74';g.fillRect(0,1230,W,H);g.fillStyle=INK;g.fillRect(0,1226,W,8);for(let i=0;i<9;i++){ell(60+i*125,1020+(i*83)%150*(i%2?1:-.3),13,13);g.fillStyle='rgba(194,96,74,.35)';g.fill()}
 haarmuskel(480,y+5-bh*.6,1.12,cl(u,0,1.08),t,{});
 if(t>b&&t<b+.5)for(const k of[-1,0,1]){pts([[500+k*120,350],[500+k*170,290]]);fs(0,15,WHITE)}
 if(t<b)tag('Muskel am Haar',700,720+0,62,RED,WHITE,pop(t,a+.8),.02);else tag('HAU RUCK!',540,270,120,YEL,INK,pop(t,b),-.04)}
function warm(t){const a=S[2],n=a+.98;bg('#3978DC');strahlen('#4685E8',t);schneefall(t,40,WHITE,1330,2.4);const z=Math.sin(t*44)*9;brust(540+z,1120,1.25,t,{...P,haut:'#AFC3EE',mund:0,mood:-1,look:[Math.sin(t*6)*.5,-.2]});
 for(let i=0;i<3;i++){const q=(i-1)*.22;at(540+z+q*420,745,1,q+Math.sin(t*9+i)*.05,()=>{pts([[0,0],[0,-95]]);fs(0,24);pts([[0,0],[0,-92]]);fs(0,10,'#6B4226')})}
 if(t>n)tag('NEIN!',540,430,190,WHITE,RED,lerp(1.7,1,out(pr(t,n,.15))),-.07);else tag('Warm? So?',540,300,104,YEL,INK,pop(t,a),-.03)}
function katz(t){const a=S[3],b=a+1.15,u=pop(t,b,.5);bg('#2F8F9D');strahlen('#379BAA',t);boden(1180,WHITE);schneefall(t,30,WHITE,1180);if(u>0){g.globalAlpha=.3*cl(u);ell(540,800,430,500);g.fillStyle=YEL;g.fill();g.globalAlpha=1}
 katze(510,1270,1.42,t,{puff:u*.75,look:[0,-.1]});if(u>.5)for(const k of[-1,1])for(let i=0;i<2;i++){const v=cyc(t,i*.5,1);g.globalAlpha=Math.sin(v*PI);ell(540+k*400,900-v*170-i*50,22,22);fs('#FFD9A8',7);g.globalAlpha=1}
 tag(t<b?'Fell stellt sich auf …':'Fell = Winterjacke',540,275,80,YEL,INK,pop(t,t<b?a:b),-.03)}
function wau(t){const a=S[4],b=a+1.05,u=io(pr(t,b,.3));bg('#8E2437');strahlen('#9C2C40',t*2);boden(1200,'#6B1B2B');const e=out(pr(t,a-.1,.35)),hx=lerp(1300,790,e)+u*125,z=t>b?Math.sin(t*50)*6:0;
 hund(hx+z,1290,lerp(1.2,.92,u),t,{look:[-.9,u>.3?-.6:0],mood:t<b?(Math.sin(t*16)>0?1:0):.7,r:u*.1});katze(lerp(330,345,u),1290,lerp(.95,1.28,pop(t,b,.45)),t,{puff:lerp(0,1,pop(t,b,.45)),mood:t>b?1:0,look:[.9,0]});
 if(t<b)tag('WUFF!',780,560,120,WHITE,INK,pop(t,a+.1),.06);else tag('RIESIG!',540,275,140,YEL,INK,pop(t,b),-.04)}
function du(t){const a=S[5],w=a+2.75,f=t<w?1:0,v=t-w,z=t<a+1.9?Math.sin(t*38)*8:0;bg('#4B3F8F');strahlen('#5749A2',t);
 const fell=(cx,cy,R,Q,n)=>{for(let k=0;k<2;k++){g.beginPath();for(let i=0;i<=n*2;i++){const q=i*PI/n,r=(i%2?1:1.2+.05*Math.sin(t*17+i))*(k?.86:1);g.lineTo(cx+Math.cos(q)*R*r,cy+Math.sin(q)*Q*r)}g.closePath();fs(k?'#A8692F':'#8A5A34',13)}};
 if(f){const s=pop(t,a+.35,.5);if(s>0){fell(540+z,900,300*s,300*s,20);fell(540+z,1420,430*s,310*s,26)}}else for(let i=0;i<46;i++){const q=i*2.4,sp=260+(i*71)%520,u=cl(v/1.1);if(u<1){g.globalAlpha=1-u*u;at(540+Math.cos(q)*(250+sp*out(u)),980+Math.sin(q)*(260+sp*out(u))+240*u*u,1,q+u*4,()=>{pts([[-10,-46],[10,-46],[0,46]]);g.closePath();fs(i%2?'#8A5A34':'#A8692F',7)});g.globalAlpha=1}}
 const cheek=t<w&&t>a+.3?1:0;brust(540+z,1160,1.28,t,{...P,shirt:f?'#A8692F':YEL,rot:cheek,mund:f?0:.55,mood:f?0:-1,look:f?[0,-.5]:[0,.9]});
 if(!f)for(let i=0;i<3;i++){const q=(i-1)*.24,s=pop(t,w+.15+i*.1);at(540+q*430,782,s,q+Math.sin(t*10+i)*.08,()=>{pts([[0,0],[0,-110]]);fs(0,24);pts([[0,0],[0,-107]]);fs(0,10,'#6B4226')})}
 if(f)tag('Gleicher Trick …',540,290,92,YEL,INK,pop(t,a+.2),-.03);else tag('… aber Fell weg!',540,290,100,WHITE,RED,pop(t,w),-.03)}
function ende(t){const a=S[6];bg('#5B7CFA');strahlen('#6A89FF',t);const o=Math.sin(cl((t-a-.3)/1.5)*PI);katze(330,1110,.98,t,{look:[.7,-.2]});if(o>.05){at(330,1110,.98,0,()=>{ell(0,-322,20+26*o,14+44*o);fs('#7A1F2B',10);ell(0,-322+26*o,16*o+6,14*o+3);fs('#F27A8A',0)})}frag(790,1000,.84,0,{t,look:[-.9,-.1],r:Math.sin(t*4)*.05});teaser(t,a,'Warum steckt Gähnen an?');text('WissenForFun',540,1225,104,WHITE,{s:pop(t,a+.4),st:22})}

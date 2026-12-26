let T,S;const EV=[];
async function setup(){T=await(await fetch('folgen/gabelapfel/timing.json')).json();S=T.map(x=>x.start);
 captions(T,[['Tick Tock','TikTok'],['U S A','USA'],['Neunzehnhundertdreiundsiebzig','1973'],['Plastikgabeln.','Plastikgabeln.']]);
 SC=[{a:0,f:hook},{a:S[2]-.2,f:trend},{a:S[5]-.25,f:schule},{a:S[6]-.25,f:warum},{a:S[10]-.2,f:lab},{a:S[13]-.2,f:graph},{a:S[15]-.25,f:sehne},{a:S[18]-.25,f:du},{a:S[21]-.2,f:ende}]}
const cyc=(t,a,P)=>(((t-a)%P)+P)%P/P;
function strahlen(c,t){g.save();g.translate(540,820);g.rotate(t*.06);g.fillStyle=c;for(let i=0;i<14;i++){g.rotate(PI/7);g.beginPath();g.moveTo(0,0);g.lineTo(1500,-150);g.lineTo(1500,150);g.fill()}g.restore()}
function hook(t){bg(YEL);strahlen('#FFD15A',t);boden(1190,'#F2A516');const m=io(pr(t,S[1]-.05,.45));
 text('Warum springt',540,225,122,INK);text('dieser Apfel?',540,352,122,RED);
 const h=huepf(cyc(t,-.18,1.12),150);gabelapfel(lerp(540,300,m),1185,lerp(1.1,.88,m),{...h,t,mood:h.air>60?1:0,look:[0,h.air>60?-1:0]});
 if(m>0)bein(lerp(1500,745,out(pr(t,S[1],.5))),1185,.84,cyc(t,-.18,1.12),{sehne:1})}
function trend(t){bg(BLUE);strahlen('#6A89FF',t);
 const b=lerp(1500,0,out(pr(t,S[2]-.1,.5)));at(540,790+b,1,0,()=>{rr(-355,-590,710,1090,80);fs(INK,0);rr(-325,-560,650,1030,54);g.save();g.clip();g.fillStyle=CREAM;g.fillRect(-400,-600,800,1200);g.fillStyle='#F4C98F';g.fillRect(-400,300,800,400);g.fillStyle=INK;g.fillRect(-400,295,800,9);
  const a=S[3],n=Math.min(4,Math.floor(cl((t-a-.05)/.42,0,3.99))+1),ins=t<a?0:t>a+1.73?1:io(cl(((t-a-.05)%.42)/.36));const pu=a+2.0,rel=a+2.95;let c=0,air=0,cnt=t<a?0:n;
  if(t>pu)c=io(pr(t,pu,.55));if(t>rel){const q=huepf(cl(.33+(t-rel)/1.05*.67+0),300);if(t-rel<1.05){c=q.comp;air=q.air}else{const z=huepf(cyc(t,rel+1.05,1.05),300);c=z.comp;air=z.air}}
  const stand=cnt>0||t>a?1:0;const d=t<a?0:1;
  gabelapfel(0,298+(1-io(pr(t,a,.5)))*230*1,.95,{comp:c,air,n:cnt,ins,t,mood:air>40?1:0,look:[0,air>40?-1:t<rel&&t>pu?-1:0]});
  if(t>pu-.35&&t<rel+.5){const y=lerp(-420,298-.95*(lerp(330,175,c)+205),io(pr(t,pu-.35,.35)))-io(pr(t,rel-.03,.3))*700;hand(0,t<pu?y:y,.8)}
  g.restore();rr(-325,-560,650,1030,54);fs(0,10);
  // Herzen
  for(let i=0;i<7;i++){const u=cyc(t,i*.47,2.6);at(235+22*Math.sin(u*9+i),180-u*560,.55*Math.sin(u*PI),.2*Math.sin(u*7),()=>{g.beginPath();g.moveTo(0,40);g.bezierCurveTo(-90,-20,-50,-80,0,-35);g.bezierCurveTo(50,-80,90,-20,0,40);fs(RED,9)})}});
 tag('#bouncyapple',540,205,62,YEL,INK,pop(t,S[2]+.5),-.04)}
function schule(t){bg('#FFD9C7');g.fillStyle='#FFE6DA';for(let y=0;y<10;y++)for(let x=0;x<7;x++)if((x+y)%2)g.fillRect(x*160-20,y*125-10,160,125);boden(1010,'#E07A5F');g.fillStyle='#F2947B';g.fillRect(0,1015,W,60);
 at(540,300,1,Math.sin(t*2)*.012,()=>{rr(-330,-95,660,190,24);fs(INK,0);text('Schulkantine',0,4,92,WHITE)});
 const go=io(pr(t,S[5]+1.75,.7));const f=(x,c,l)=>{for(const[k,q]of[[-40,-.13],[0,.02],[42,.14]]){at(x+k,800-c*900,1,q,()=>{tube([[0,0],[0,150]],20,WHITE,8);if(l){ell(0,-35,34,48);fs(WHITE,8)}else{rr(-28,-60,56,65,16);fs(WHITE,8);for(const z of[-19,0,19]){pts([[z,-55],[z,-115]]);g.lineWidth=24;g.strokeStyle=INK;g.stroke();g.lineWidth=9;g.strokeStyle=WHITE;g.stroke()}}})}};
 f(320,0,1);f(740,go,0);for(const x of[320,740]){g.beginPath();g.moveTo(x-125,830);g.lineTo(x+125,830);g.lineTo(x+100,1010);g.lineTo(x-100,1010);g.closePath();fs(x<500?MINT:BLUE,11)}
 text('Löffel',320,922,56,INK);text('Gabeln',740,922,56,WHITE);
 if(go>0&&go<1||t>S[5]+1.2&&go<1)at(740,560-go*900,.75,0,()=>hand(0,130,1));
 const p=pop(t,S[5]+2.5);if(p>0)at(740,690,p,-.1,()=>{pts([[-130,-105],[130,105]]);rr(-190,-78,380,156,18);fs(RED,11);text('Leider nein!',0,4,62,WHITE)});
 const h=huepf(cyc(t,S[5],1.3),70);gabelapfel(150,1290,.42,{...h,t,look:[1,-1]})}
function warum(t){const drk=io(pr(t,S[9],.4))*0;bg(CREAM);g.fillStyle='#FBE6BF';for(let y=60;y<1200;y+=90)for(let x=45;x<W;x+=90){ell(x,y,6,6);g.fill()}boden(1210,'#F3C98B');
 const a=S[7],rel=S[9]+1.05;let c=io(pr(t,a+.15,1.1)),air=0,en=io(pr(t,S[8]+1.0,.9));
 if(t>rel){const u=pr(t,rel,.16);c=1-u;if(u>=1){const v=t-rel-.16;air=Math.max(0,1500*v-760*v*v);c=-.08}en*=1-pr(t,rel+.05,.35)}
 const fl=Math.min(air,560);
 if(t<a){const v=pop(t,S[6]);at(800,520,v,.12+Math.sin(t*3)*.05,()=>frag(0,0,.72,0,{t,look:[-1,.4]}));gabelapfel(430,1205,1.35,{t,look:[1,-.6]})}
 else{const X=lerp(430,540,io(pr(t,a,.4)));if(t>rel)for(let i=0;i<9;i++){const xx=X-260+i*65;const L=180+((i*73)%140);pts([[xx,1150-fl*.2],[xx,1150-fl*.2-L*pr(t,rel+.1,.4)]]);g.globalAlpha=1-pr(t,rel+.7,.5);fs(0,10,ORG);g.globalAlpha=1}
 gabelapfel(X,1205,1.5,{comp:c,air:fl/1.5*.62,en,t,mood:air>60?1:0,look:[0,air>60||t<rel?-1:0]});
 const top=1205-1.5*(lerp(330,175,cl(c))+190);if(t<rel+.35)hand(X,lerp(-200,top,io(pr(t,a-.1,.3)))-io(pr(t,rel-.05,.3))*1300,1.15);
 arrow(860,430,250,0,ORG,t<S[9]?pop(t,a+.25):0);tag('Deine Kraft',830,240,54,WHITE,INK,t<S[9]?pop(t,a+.3):0,.05);
 // Energie wandert
 if(t>S[8]+.7&&t<S[8]+2.4)for(let i=0;i<12;i++){const u=cl((t-S[8]-.7-i*.07)/.8);if(u>0&&u<1){const k=i%2?1:-1,tx=X+k*(300+(i%3)*30),ty=1060;const mx=X+k*420,my=600;const x=(1-u)**2*860+2*u*(1-u)*mx+u*u*tx,y=(1-u)**2*560+2*u*(1-u)*my+u*u*ty;ell(x,y,17,17);fs(ORG,6)}}
 tag('gespeichert!',250,640,58,ORG,WHITE,t<rel?pop(t,S[8]+1.9):0,-.08);
 if(t>rel+.4)tag('Boing!',820,760,96,YEL,INK,pop(t,rel+.4),.1)}}
function forscher(x,y,s,o,t){at(x,y,s,0,()=>{tube([[-35,-20],[-35,-150]],44,'#3B3561');tube([[35,-20],[35,-150]],44,'#3B3561');g.beginPath();g.moveTo(-85,-430);g.quadraticCurveTo(0,-480,85,-430);g.lineTo(110,-110);g.lineTo(-110,-110);g.closePath();fs(WHITE);pts([[0,-440],[0,-115]]);fs(0,7);
 ell(0,-545,82,92);fs(o.skin);if(o.bart){g.beginPath();g.moveTo(-80,-530);g.quadraticCurveTo(-60,-420,0,-425);g.quadraticCurveTo(60,-420,80,-530);g.quadraticCurveTo(0,-480,-80,-530);fs(o.haar,9)}g.beginPath();g.moveTo(-88,-555);g.bezierCurveTo(-110,-690,110,-690,88,-555);g.bezierCurveTo(50,-610,-40,-610,-88,-555);fs(o.haar,9);
 for(const k of[-1,1]){ell(k*32,-550,25,25);fs('#DDF1FF',7);ell(k*32+7,-548+2*Math.sin(t*3),8,9);g.fillStyle=INK;g.fill()}
 if(!o.bart){g.beginPath();g.arc(0,-500,18,.2,PI-.2);fs(0,7)}
 rr(10,-330,130,165,10);fs('#D9A05B',9);rr(24,-305,102,125,4);fs(WHITE,5);for(let i=0;i<4;i++){pts([[36,-285+i*26],[36+75*cl(pr(t,o.a+i*.7,.6)),-285+i*26]]);if(t>o.a+i*.7)fs(0,5,BLUE)}
 tube([[80,-400],[125,-330],[75,-245]],34,WHITE,9);ell(72,-243,24,24);fs(o.skin,8)})}
function lab(t){bg(MINT);g.fillStyle='#B7EDD0';for(let y=0;y<11;y++)for(let x=0;x<8;x++){rr(x*150-60,y*110+6,138,98,10);g.fill()}boden(1130,'#5FB88A');
 const j=pop(t,S[11]-.1);text('1973',430,235,250,WHITE,{s:j,st:34});
 const inn=out(pr(t,S[11]+.9,.7));forscher(150,1290,.82,{skin:SKIN,haar:'#6B4226',bart:1,a:S[12]},t);forscher(945,1290,.82,{skin:'#A86B45',haar:INK,a:S[12]+.8},t);
 if(t<S[11]-.1){at(540,700,pop(t,S[10]),Math.sin(t*9)*.05,()=>frag(0,0,1.05,0,{t,look:[0,0]}));return}
 const x=lerp(-500,470,inn),by=1110;
 // Laufband
 at(530,by,1,0,()=>{tube([[300,40],[330,-330]],26,'#8D87B8');rr(255,-395,150,78,16);fs(INK,0);text(Math.round(lerp(9,22,pr(t,S[12],3)))+' km/h',330,-355,34,YEL);rr(-370,-2,740,76,38);fs('#3B3561',11);g.save();rr(-364,4,728,64,32);g.clip();for(let i=-1;i<13;i++){const q=i*70-((t*420)%70)-370;pts([[q,4],[q,24]]);fs(0,9,'#8D87B8')}g.restore();for(const k of[-335,335]){ell(k,36,20,20);fs(WHITE,8)}});
 // Schlauch + Messgerät
 const p=cyc(t,S[11],.62);const ma=t>S[12]-.05;const hy=p<.38?-215+58*Math.sin(p/.38*PI):-215-150*.75*4*((p-.38)/.62)*(1-(p-.38)/.62);
 if(ma){const mx=x+.82*285,my=by+.82*(hy-262);g.beginPath();g.moveTo(mx,my);g.bezierCurveTo(mx+110,my+30,mx+30,420,850,420);fs(0,34);g.beginPath();g.moveTo(mx,my);g.bezierCurveTo(mx+110,my+30,mx+30,420,850,420);g.lineWidth=16;g.strokeStyle='#CFE3FF';g.stroke();
  at(900,420,pop(t,S[12]-.05),0,()=>{rr(-110,-75,220,150,22);fs('#CFE3FF');g.beginPath();g.arc(0,30,66,PI,2*PI);fs(WHITE,8);const a=PI+PI*(.45+.12*Math.sin(t*9));pts([[0,30],[52*Math.cos(a),30+52*Math.sin(a)]]);fs(0,9,RED);text('O₂',0,54,34,INK)})}
 kaenguru(x,by,.82,p,{maske:ma,t,hop:.75})}
function graph(t){bg('#2A2350');g.strokeStyle='#3A3268';g.lineWidth=5;for(let i=0;i<9;i++){g.beginPath();g.moveTo(170,1130-i*100);g.lineTo(960,1130-i*100);g.stroke()}
 const X=u=>200+720*u,Y=v=>1130-v*820;pts([[190,280],[190,1130],[970,1130]]);fs(0,14,WHITE);
 text('Sauerstoff',190,215,58,WHITE,{al:'left'});text('Tempo',955,1195,58,WHITE,{al:'right'});text('langsam',200,1195,42,'#A79FD8',{al:'left'});
 const a=S[13]+.6,u=io(pr(t,a,2.0));const P=[];for(let i=0;i<=40*u;i++)P.push([X(i/40),Y(.2+.72*i/40)]);if(P.length>1){pts(P);fs(0,24,'#8D87B8')}
 if(u>0){const q=[X(u),Y(.2+.72*u)];ell(q[0],q[1],24,24);fs(WHITE,9)}tag('erwartet',560,430,54,'#8D87B8',WHITE,pop(t,a+1.6),-.42*1);
 const b=S[14],w=pr(t,b+.3,2.9),K=[];for(let i=0;i<=40*w;i++)K.push([X(i/40),Y(.2+.03*i/40)]);if(K.length>1){pts(K);fs(0,30,INK);pts(K);fs(0,24,YEL)}
 if(t>b-.1){const ph=((t-b)*(1.3+.42*(t-b)))%1;const xx=X(w*.80+.02);for(let i=0;i<4;i++){const y=640+i*75;pts([[xx-190-60*w-((t*900+i*70)%130),y],[xx-190-((t*900+i*70)%130),y]]);g.globalAlpha=w*.8;fs(0,9,WHITE);g.globalAlpha=1}
  at(0,0,1,0,()=>{g.save();const s=pop(t,b-.1);kaenguru(xx,Y(.2+.03*w)-16,.72*s+.001,ph,{t,hop:.7});g.restore()});tag('Känguru',400,1050,54,YEL,INK,pop(t,b+2.6),-.02)}}
function sehne(t){bg(ORG);strahlen('#FF8B35',t);boden(1185,'#D95B00');
 const P=lerp(1.5,1.5,0),p=cyc(t,S[15],P);const z=1;
 const r=kaenguru(345,1180,1.18,p,{sehne:pop(t,S[15]+.5)>0?cl(pr(t,S[15]+.4,.4)):0,t,hop:.8});
 let c,air=0;if(p<.38){c=Math.sin(p/.38*PI)*.95}else{const u=(p-.38)/.62;c=-.05;air=230*4*u*(1-u)}
 const s=pop(t,S[15]+1.65);if(s>0)gabelapfel(845,1180,.62*s,{comp:c,air,en:cl(c),t,look:[-1,0]});
 tag('Sehne',330,270,84,YEL,INK,t<S[16]?pop(t,S[15]+.8):0,-.05);
 if(t>=S[16]&&t<S[17]-.1){const k=p<.19||p>.97;tag(p<.38?(p<.2?'dehnen …':'… zurück!'):'… und hüpf!',540,270,96,p<.2?WHITE:YEL,INK,1,-.03)}
 if(t>=S[17]-.1){tag('Gratis-Energie',540,265,100,YEL,INK,pop(t,S[17]+.5),-.03);for(let i=0;i<10;i++){const u=cyc(t,i*.17,1.3),x=250+((i*97)%650);at(x,1100-u*750,Math.sin(u*PI)*.9,.2*Math.sin(i),()=>{g.beginPath();g.moveTo(12,-60);g.lineTo(-34,10);g.lineTo(-4,10);g.lineTo(-14,60);g.lineTo(34,-14);g.lineTo(4,-14);g.closePath();fs('#FFF07A',8)})}}}
function du(t){bg('#8FD6FF');strahlen('#9EDCFF',t);boden(1185,'#3F9BD6');const run=t>S[20]-.1;
 const k=io(pr(t,S[20]-.1,.3));bein(lerp(560,380,k),1180,lerp(1.3,1.08,k),run?cyc(t,S[20]-.1,.95):0,{still:!run,sehne:cl(pr(t,S[19],.4))});
 if(!run){const q=io(pr(t,S[18]+.6,.6)),w=12*Math.sin(t*7);// Zeigefinger
  at(lerp(-300,205+w,q),1000,1.15,0,()=>{rr(-700,-62,470,124,20);fs(RED,11);rr(-250,-75,60,150,20);fs(WHITE,11);rr(-195,-70,150,140,46);fs(SKIN,11);rr(-90,-66,185,56,28);fs(SKIN,11);g.fillStyle=SKIN;g.fillRect(-120,-55,60,38);for(const y of[14,42]){pts([[-95,y],[-55,y]]);fs(0,8)}});
  tag('Achillessehne',540,265,96,YEL,INK,pop(t,S[19]+.7),-.03)}
 else{const p=cyc(t,S[20]-.1,.95),h=p<.45?{comp:Math.sin(p/.45*PI)*.9,air:0}:{comp:-.05,air:230*4*((p-.45)/.55)*(1-(p-.45)/.55)};text('=',690,830,170,INK,{s:pop(t,S[20]+.3)});gabelapfel(870,1180,.62*pop(t,S[20]+.1)+.001,{...h,en:cl(h.comp),t,look:[-1,0]});tag('Gleicher Trick!',540,265,96,YEL,INK,pop(t,S[20]+.8),-.03)}}
function ende(t){bg(YEL);strahlen('#FFD15A',t);boden(1185,'#F2A516');const o=pop(t,S[21]+.9),f=pop(t,S[22]+.55),m=io(pr(t,S[23]+.15,.5)),off=1-pr(t,S[23]-.1,.25);
 const h=huepf(cyc(t,S[21],1.0),90);let c=cl(h.comp,0,1),air=h.air;const X=540;const leg=170*f*off;
 ell(X,1192,170,20);g.fillStyle='rgba(31,26,61,.22)';g.fill();
 const Z=lerp(.72,.86,m),y=1180-202*Z-air-leg*(1-.45*c);
 if(leg>5)for(const k of[-150,-60,60,150]){const X0=X+k*.5,Y0=y+90,X1=X+k*(1+.3*c),Y1=1180-air,cx=(X0+X1)/2+Math.sign(k)*(15+110*c),cy=(Y0+Y1)/2,P=[];for(let i=0;i<=14;i++){const v=i/14;P.push([(1-v)**2*X0+2*v*(1-v)*cx+v*v*X1,(1-v)**2*Y0+2*v*(1-v)*cy+v*v*Y1])}tube(P,22,WHITE,8)}
 if(o*off>0.01)at(X,y,1,0,()=>{const w=30*Math.sin(t*6);g.beginPath();g.moveTo(-60,60);g.bezierCurveTo(-190,110,-260,90+w,-330*o*off-20,-10+w);g.bezierCurveTo(-300,130+w,-180,190,-40,160);g.closePath();fs(ROO,12)});
 frag(X,y,Z,m,{t,ohren:o*off,look:[0,m>.5?0:-.4],happy:m>.6?1:0,r:m>0&&m<1?Math.sin(m*PI)*.15:0});
 if(m>.5){for(let i=0;i<46;i++){const v=t-S[23]-.4,a=i*2.4,sp=500+(i*83)%700,x=X+Math.cos(a)*sp*v*.75,yy=700+Math.sin(a)*sp*v*.7-250*v+520*v*v;at(x,yy,1,a+v*5,()=>{rr(-15,-9,30,18,5);fs([RED,BLUE,WHITE,'#4DBB62'][i%4],5)})}
  text('WissenForFun',540,230,136,INK,{s:pop(t,S[23]+.5)});tag('Jeden Tag ein neues Thema',540,350,52,INK,WHITE,pop(t,S[23]+1.0))}
 else tag(t<S[22]+.4?'Känguru-Modus':'Gabel-Modus',540,215,84,WHITE,INK,t<S[22]+.4?pop(t,S[21]+1):t<S[23]?pop(t,S[22]+.5):0,-.03)}

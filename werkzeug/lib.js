// Gemeinsame Zeichen-Bibliothek: Farben, Bewegung, Figuren, Untertitel. Alles 1080x1920.
const W=1080,H=1920,INK='#1F1A3D',YEL='#FFC52E',CREAM='#FFF3DC',BLUE='#5B7CFA',MINT='#A6E6C3',RED='#EF4136',ORG='#FF7A1A',WHITE='#fff',SKIN='#F2B48C',ROO='#C9793F';
const cv=document.createElement('canvas');cv.width=W;cv.height=H;const g=cv.getContext('2d',{alpha:false});
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),lerp=(a,b,u)=>a+(b-a)*u,PI=Math.PI;
const pr=(t,a,d)=>cl((t-a)/d);                       // Fortschritt 0..1
const io=u=>u*u*(3-2*u),out=u=>1-(1-u)**3;
const pop=(t,a,d=.45)=>{const u=pr(t,a,d);return u<=0?0:u>=1?1:1+2.7*(u-1)**3+1.7*(u-1)**2};
function at(x,y,s,r,f){g.save();g.translate(x,y);if(r)g.rotate(r);if(Array.isArray(s))g.scale(s[0],s[1]);else g.scale(s,s);f();g.restore()}
function fs(fill,lw=10,st=INK){if(fill){g.fillStyle=fill;g.fill()}if(lw){g.lineWidth=lw;g.strokeStyle=st;g.lineJoin=g.lineCap='round';g.stroke()}}
const ell=(x,y,a,b,r=0)=>{g.beginPath();g.ellipse(x,y,a,b,r,0,7)};
const rr=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};
function pts(p){g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]))}
function tube(p,w,col,lw=10){pts(p);g.lineJoin=g.lineCap='round';g.lineWidth=w+2*lw;g.strokeStyle=INK;g.stroke();g.lineWidth=w;g.strokeStyle=col;g.stroke()}
function text(s,x,y,size,col=INK,o={}){g.save();g.translate(x,y);if(o.r)g.rotate(o.r);if(o.s!=null)g.scale(o.s,o.s);g.font=`800 ${size}px BG`;g.textAlign=o.al||'center';g.textBaseline='middle';
 if(o.st){g.lineWidth=o.st;g.strokeStyle=o.sc||INK;g.lineJoin='round';g.strokeText(s,0,0)}g.fillStyle=col;g.fillText(s,0,0);g.restore()}
function tag(s,x,y,size,bg,col,sc,r=0){if(sc<=0)return;at(x,y,sc,r,()=>{g.font=`800 ${size}px BG`;const w=g.measureText(s).width+size*1.1;rr(-w/2,-size*.8,w,size*1.6,size*.4);fs(bg,8);text(s,0,size*.05,size,col)})}
function arrow(x,y,len,dir,col,sc){if(sc<=0)return;at(x,y,sc,dir,()=>{g.beginPath();g.moveTo(-26,-len/2);g.lineTo(26,-len/2);g.lineTo(26,len/2-60);g.lineTo(70,len/2-60);g.lineTo(0,len/2+30);g.lineTo(-70,len/2-60);g.lineTo(-26,len/2-60);g.closePath();fs(col,9)})}
function eyes(x,y,d,r,lx=0,ly=0,bl=0){for(const k of[-1,1]){if(bl){pts([[x+k*d-r,y],[x+k*d+r,y]]);fs(0,r*.5);continue}ell(x+k*d,y,r,r*1.15);fs(WHITE,r*.32);ell(x+k*d+lx*r*.4,y+ly*r*.4,r*.5,r*.55);g.fillStyle=INK;g.fill()}}
const blink=t=>(t%2.9)>2.78;
// Figur: comp 0..1 = wie stark die Gabeln verbogen sind, air = Höhe über Boden, en 0..1 = Energie sichtbar, n = Gabeln drin
function gabelapfel(x,ground,s,{comp=0,air=0,en=0,n=4,ins=1,t=0,look=[0,0],mood=0}={}){at(x,ground,s,0,()=>{
 if(1){ell(0,8,190*(1-cl(air/900)*.5),22);g.fillStyle='rgba(31,26,61,.22)';g.fill()}
 g.translate(0,-air);const ay=-lerp(330,175,comp),fx=[-175,-70,70,175];
 const legs=[0,3,1,2];
 legs.forEach((k,o)=>{const u=o<n-1?1:o===n-1?ins:0;if(!u)return;const dx=(1-u)*fx[k]*2.2,dy=(1-u)*170;
  const X0=fx[k]*.42+dx,Y0=ay+70+dy,X1=fx[k]*(1+.32*comp)+dx,Y1=dy,sg=Math.sign(fx[k]);
  const cx=(X0+X1)/2+sg*(18+165*comp),cy=(Y0+Y1)/2+20*comp,P=[];for(let i=0;i<=16;i++){const v=i/16;P.push([(1-v)**2*X0+2*v*(1-v)*cx+v*v*X1,(1-v)**2*Y0+2*v*(1-v)*cy+v*v*Y1])}
  if(en>0){pts(P);g.lineCap='round';g.lineWidth=62;g.strokeStyle=`rgba(255,122,26,${.35*en})`;g.stroke()}
  tube(P,22,WHITE,8);if(en>0){g.globalAlpha=en;pts(P);g.lineWidth=22;g.strokeStyle=ORG;g.stroke();g.globalAlpha=1}
  if(u<1)at(X0,Y0,1,-sg*.35,()=>{rr(-26,-52,52,60,16);fs(WHITE,8);for(const q of[-18,0,18]){pts([[q,-48],[q,-100]]);g.lineWidth=22;g.strokeStyle=INK;g.stroke();g.lineWidth=9;g.strokeStyle=WHITE;g.stroke()}})});
 const sq=1+.1*comp-.06*cl(air/200);at(0,ay-60,[sq,2-sq],0,()=>{
  g.beginPath();g.moveTo(0,-125);g.bezierCurveTo(60,-180,190,-160,190,-20);g.bezierCurveTo(190,95,110,170,50,160);g.bezierCurveTo(20,152,-20,152,-50,160);g.bezierCurveTo(-110,170,-190,95,-190,-20);g.bezierCurveTo(-190,-160,-60,-180,0,-125);g.closePath();fs(RED,11);
  g.beginPath();g.ellipse(-112,-62,20,42,.5,0,7);g.fillStyle='rgba(255,255,255,.55)';g.fill();
  pts([[0,-122],[8,-160],[26,-195]]);fs(0,17,'#5A3A22');g.beginPath();g.moveTo(16,-165);g.quadraticCurveTo(60,-225,130,-200);g.quadraticCurveTo(95,-145,16,-165);fs('#4DBB62',8);
  eyes(0,0,58,27,look[0],look[1],blink(t));g.beginPath();if(mood>0){ell(0,66,26*mood,30*mood);fs(INK,6)}else{g.arc(0,48,30,.3,PI-.3);fs(0,9)}
 })})}
// Sprungzyklus für Apfel: p 0..1 -> {comp,air}
function huepf(p,hgt=260){if(p<.32)return{comp:io(p/.32),air:0};if(p<.38)return{comp:1-(p-.32)/.06,air:0};if(p<.86){const u=(p-.38)/.48;return{comp:-.08*Math.sin(u*PI),air:hgt*4*u*(1-u)}}const u=(p-.86)/.14;return{comp:.35*Math.sin(u*PI)*(1-u*.4),air:0}}
function hand(x,y,s,r=0){at(x,y,s,r,()=>{rr(-62,-900,124,730,20);fs(BLUE,10);rr(-78,-215,156,70,22);fs(WHITE,10);g.beginPath();g.moveTo(-58,-145);g.lineTo(58,-145);g.bezierCurveTo(125,-110,140,-60,135,-25);g.bezierCurveTo(130,15,-130,15,-135,-25);g.bezierCurveTo(-140,-60,-125,-110,-58,-145);fs(SKIN,10);for(const q of[-65,0,65]){pts([[q,-48],[q,-8]]);fs(0,7)}})}
function ik(ax,ay,bx,by,l1,l2,sg){let dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy);d=cl(d,Math.abs(l1-l2)+1,l1+l2-1);const a=Math.atan2(dy,dx),c=Math.acos((l1*l1+d*d-l2*l2)/(2*l1*d));return[ax+Math.cos(a+sg*c)*l1,ay+Math.sin(a+sg*c)*l1]}
// Känguru, Blick nach rechts. p = Hüpfphase 0..1, sehne 0..1 = Sehne sichtbar. (x,ground) = Boden unter der Hüfte
function kaenguru(x,ground,s,p,{sehne=0,maske=0,t=0,hop=1}={}){const con=p<.38,u=con?p/.38:(p-.38)/.62;
 const hy=con?-215+58*Math.sin(u*PI):-215-150*hop*4*u*(1-u);
 const e=io(u);let toe,ank;
 if(con){toe=[lerp(120,20,u),0];const a=lerp(-.12,1.05,u**2);ank=[toe[0]-125*Math.cos(a),toe[1]-22-125*Math.sin(a)]}
 else{const a=lerp(1.05,-.12,e);toe=[lerp(20,120,e)-60*Math.sin(u*PI),hy+215-(40*Math.sin(u*PI))];ank=[toe[0]-125*Math.cos(a),toe[1]-22-125*Math.sin(a)]}
 const tilt=con?.10*Math.sin(u*PI):-.05*Math.sin(u*PI),str=con?Math.sin(u*PI):0;let A;
 at(x,ground,s,0,()=>{ell(20,14,190*(1-.35*(con?0:Math.sin(u*PI))),20);g.fillStyle='rgba(31,26,61,.22)';g.fill();
 const hip=[0,hy+25],kn=ik(hip[0],hip[1],ank[0],ank[1],112,135,-1);
 at(0,hy,1,tilt,()=>{const w=con?30*Math.sin(u*PI):-45*Math.sin(u*PI);
  g.beginPath();g.moveTo(-40,-55);g.bezierCurveTo(-140,-20,-210,60+w,-345,20+w*1.5);g.bezierCurveTo(-355,35+w*1.5,-350,45+w*1.5,-340,48+w*1.5);g.bezierCurveTo(-210,110+w,-110,80,-20,75);g.closePath();fs(ROO);
  at(140,-300,1,-.35,()=>{ell(0,-38,20,62);fs('#A85F2E',9)});
  g.beginPath();g.moveTo(-70,30);g.bezierCurveTo(-95,-90,20,-130,75,-215);g.bezierCurveTo(90,-240,110,-270,135,-290);g.lineTo(190,-235);g.bezierCurveTo(165,-200,150,-150,135,-90);g.bezierCurveTo(115,-20,80,60,10,80);g.bezierCurveTo(-30,88,-62,70,-70,30);g.closePath();fs(ROO);
  g.save();g.clip();g.beginPath();g.ellipse(120,-60,55,130,.35,0,7);g.fillStyle='#F0C79A';g.fill();g.restore();
  g.beginPath();g.moveTo(122,-300);g.bezierCurveTo(140,-340,200,-335,222,-300);g.bezierCurveTo(265,-290,290,-262,270,-240);g.bezierCurveTo(240,-218,170,-215,140,-240);g.bezierCurveTo(118,-258,112,-280,122,-300);g.closePath();fs(ROO);
  at(165,-318,1,-.05,()=>{ell(0,-42,20,64);fs(ROO,9);ell(0,-38,8,40);g.fillStyle='#F2A68C';g.fill()});
  ell(196,-288,15,17);fs(WHITE,5);ell(200,-286,7,9);g.fillStyle=INK;g.fill();ell(270,-262,10,8);g.fill();
  if(maske){rr(222,-300,72,78,22);fs('#CFE3FF',9)}
  tube([[105,-150],[150,-95],[190,-110+12*Math.sin(p*2*PI)]],24,ROO,9)});
 A=[ank,kn];
 // Bein
 if(1){const q=[hip,kn];g.beginPath();const a=Math.atan2(kn[1]-hip[1],kn[0]-hip[0]),n=[-Math.sin(a),Math.cos(a)];
  tube([ank,toe],30,ROO,10);tube([kn,ank],36,ROO,10);
  g.beginPath();g.moveTo(hip[0]+n[0]*72-Math.cos(a)*40,hip[1]+n[1]*72-Math.sin(a)*40);g.quadraticCurveTo(kn[0]+n[0]*50,kn[1]+n[1]*50,kn[0]+Math.cos(a)*24,kn[1]+Math.sin(a)*24);g.quadraticCurveTo(kn[0]-n[0]*50,kn[1]-n[1]*50,hip[0]-n[0]*72-Math.cos(a)*40,hip[1]-n[1]*72-Math.sin(a)*40);g.quadraticCurveTo(hip[0]-Math.cos(a)*110,hip[1]-Math.sin(a)*110,hip[0]+n[0]*72-Math.cos(a)*40,hip[1]+n[1]*72-Math.sin(a)*40);fs(ROO);
  pts([kn,ank]);g.lineWidth=36;g.strokeStyle=ROO;g.stroke();
  if(sehne>0){const b=Math.atan2(ank[1]-kn[1],ank[0]-kn[0]),m=[-Math.sin(b),Math.cos(b)],o=24,S=[kn[0]*.75+ank[0]*.25+m[0]*o,kn[1]*.75+ank[1]*.25+m[1]*o],E=[ank[0]+m[0]*20+Math.cos(b)*14,ank[1]+m[1]*20+Math.sin(b)*14];
   g.globalAlpha=sehne;pts([S,E]);g.lineCap='round';g.lineWidth=30+50*str;g.strokeStyle=`rgba(255,197,46,${.25+.45*str})`;g.stroke();tube([S,E],lerp(20,12,str),str>.35?ORG:YEL,7);g.globalAlpha=1}}
 });return{str,con}}
// Menschliches Bein von der Seite, Zehen nach rechts. p = Schrittphase, sehne 0..1
function bein(x,ground,s,p,{sehne=1,still=0}={}){const con=p<.45,u=con?p/.45:(p-.45)/.55;let a,lift=0,ex=0,str=0,kx;
 if(still){a=0;kx=30}else if(con){a=.75*u**3;str=Math.sin(u*PI)**1;kx=lerp(-30,150,u)}else{a=lerp(.75,0,io(u));lift=170*Math.sin(u*PI);kx=lerp(150,-30,io(u))}
 at(x,ground,s,0,()=>{ell(20,12,210*(1-lift/500),20);g.fillStyle='rgba(31,26,61,.22)';g.fill();g.translate(0,-lift);
 // Fuß dreht um den Ballen (130,0)
 const R=(X,Y)=>{const dx=X-130,c=Math.cos(a),q=Math.sin(a);return[130+dx*c-Y*q*1,Y*c+dx*q]};
 const an=R(-45,-120),kn=[an[0]+kx,an[1]-480],P=(X,Y)=>{const v=(-Y)/480,ux=kn[0]-an[0],uy=kn[1]-an[1],L=Math.hypot(ux,uy);return[an[0]+ux*v-uy/L*X*-1*-1,an[1]+uy*v+ux/L*X]};
 const M=q=>g.moveTo(...q),L=q=>g.lineTo(...q),B=(b,c,d)=>g.bezierCurveTo(...b,...c,...d);
 g.beginPath();M(P(-95,-500));B(P(-130,-380),P(-150,-300),P(-62,-150));B(P(-44,-100),P(-46,-50),R(-108,-70));B(R(-140,-20),R(-120,0),R(-85,0));L(R(130,0));if(1){L([R(130,0)[0]+75,0-0]);}B([R(130,0)[0]+100,-30],[R(130,0)[0]+60,-52],R(125,-58));B(R(60,-80),R(30,-120),P(48,-60));B(P(52,-200),P(75,-350),P(85,-500));g.closePath();fs(SKIN,11);
 g.beginPath();M(P(-122,-560));L(P(-122,-430));L(P(102,-430));L(P(102,-560));g.closePath();fs(BLUE,11);
 if(sehne>0){const S=P(-84,-215),E=R(-104,-45),C=P(-48,-90),Q=[];for(let i=0;i<=12;i++){const v=i/12;Q.push([(1-v)**2*S[0]+2*v*(1-v)*C[0]+v*v*E[0],(1-v)**2*S[1]+2*v*(1-v)*C[1]+v*v*E[1]])}
  g.globalAlpha=sehne;pts(Q);g.lineCap='round';g.lineWidth=40+60*str;g.strokeStyle=`rgba(255,122,26,${.2+.4*str})`;g.stroke();tube(Q,lerp(26,17,str),str>.35?ORG:YEL,8);g.globalAlpha=1}
 });return{str}}
// Maskottchen "Frag": m 0 = Fragezeichen, 1 = Ausrufezeichen
const FR=[],AU=[];for(let i=0;i<=40;i++){const v=i/40;if(v<.72){const a=lerp(-PI*1.02,PI*.42,v/.72);FR.push([150*Math.cos(a),-330+150*Math.sin(a)])}else{const u=(v-.72)/.28,e=[150*Math.cos(PI*.42),-330+150*Math.sin(PI*.42)];FR.push([(1-u)**2*e[0]+2*u*(1-u)*0+0,(1-u)**2*e[1]+2*u*(1-u)*-160+u*u*-75])}AU.push([0,lerp(-500,-75,v)])}
function frag(x,y,s,m=0,{t=0,look=[0,-.5],ohren=0,col=WHITE,happy=0,r=0}={}){at(x,y,s,r,()=>{
 const P=FR.map((q,i)=>[lerp(q[0],AU[i][0],m),lerp(q[1],AU[i][1],m)]);const tw=lerp(92,112,m);
 if(ohren>0)for(const k of[-1,1])at(k*55,-540,ohren,k*.22,()=>{ell(0,-60,38,105);fs(ROO,11);ell(0,-52,15,66);g.fillStyle='#F2A68C';g.fill()});
 tube(P,tw,col,13);ell(0,90,118,112);fs(col,13);
 eyes(0,72,45,27,look[0],look[1],!happy&&blink(t));g.beginPath();if(happy>0){g.moveTo(-42,115);g.quadraticCurveTo(0,120,42,115);g.quadraticCurveTo(30,168,0,168);g.quadraticCurveTo(-30,168,-42,115);fs(RED,8)}else{g.arc(0,118,24,.3,PI-.3);fs(0,9)}})}
// Untertitel
let CAP=[];function captions(T,rep){for(const s of T){let x=s.text;for(const[a,b]of rep)x=x.replace(a,b);const w=x.split(' '),ln=w.map(q=>q.length+1.6+(/[.,:?!]$/.test(q)?3.5:0)+(/^\d+/.test(q)?16:0)),tot=ln.reduce((a,b)=>a+b),D=s.end-s.start;let c=[],acc=0,n=0;const flush=()=>{if(c.length){CAP.push({w:c,a:c[0].a});c=[];n=0}};
 w.forEach((q,i)=>{const a=s.start+D*acc/tot;acc+=ln[i];if(n+q.length>21)flush();c.push({q,a,b:s.start+D*acc/tot});n+=q.length+1;if(/[.,:?!]$/.test(q))flush()});flush();CAP.at(-1).e=s.end+.25}
 CAP.forEach((c,i)=>c.e=c.e||CAP[i+1].a)}
function drawCap(t,y=1395){const c=CAP.find(c=>t>=c.a-.04&&t<c.e);if(!c)return;let size=88;g.font=`800 ${size}px BG`;let lines=[c.w];const wd=l=>g.measureText(l.map(q=>q.q).join(' ')).width;
 if(wd(c.w)>820&&c.w.length>1){let best=1e9;for(let i=1;i<c.w.length;i++){const m=Math.max(wd(c.w.slice(0,i)),wd(c.w.slice(i)));if(m<best){best=m;lines=[c.w.slice(0,i),c.w.slice(i)]}}}
 const mx=Math.max(...lines.map(wd));if(mx>850){size*=850/mx;g.font=`800 ${size}px BG`}
 const sc=lerp(.9,1,out(pr(t,c.a-.04,.12)));at(520,y,sc,0,()=>{lines.forEach((l,i)=>{let x=-wd(l)/2,yy=(i-(lines.length-1)/2)*size*1.12;g.font=`800 ${size}px BG`;g.textAlign='left';g.textBaseline='middle';g.lineJoin='round';const full=l.map(q=>q.q).join(' ');g.lineWidth=26;g.strokeStyle=INK;g.strokeText(full,x,yy);l.forEach((q,j)=>{const xx=x+g.measureText(l.slice(0,j).map(z=>z.q).join(' ')+(j?' ':'')).width;g.fillStyle=t>=q.a-.03&&t<q.b?'#FFD84A':WHITE;g.fillText(q.q,xx,yy)})})})}
const bg=c=>{g.fillStyle=c;g.fillRect(0,0,W,H)};
function boden(y,c){g.fillStyle=c;g.fillRect(0,y,W,H-y);g.fillStyle=INK;g.fillRect(0,y-5,W,10)}
// Szenen mit Kreisblende: SC=[{a:Start,f:Zeichenfunktion}]
let SC=[];function frame(t){let i=SC.length-1;while(i>0&&t<SC[i].a)i--;const u=pr(t,SC[i].a,.38);g.setTransform(1,0,0,1,0,0);
 if(i>0&&u<1){SC[i-1].f(t);g.save();g.beginPath();g.arc(540,900,1200*io(u),0,7);g.clip();SC[i].f(t);g.restore();g.beginPath();g.arc(540,900,1200*io(u),0,7);fs(0,18)}else SC[i].f(t);drawCap(t)}
async function init(){const f=new FontFace('BG','url(font.woff2)',{weight:'800'});await f.load();document.fonts.add(f);document.body.appendChild(cv);await setup();window.ready=1}
// Serien: Abzeichen "Name · Teil 1/3" ab dem ersten Bild (oben) und Vorschau auf den nächsten Teil am Schluss
function serie(name,i,n,y=125){tag(`${name} · Teil ${i}/${n}`,540,y,46,INK,YEL,1,-.02)}
function teaser(t,a,frage,wann='Morgen: '){const s=pop(t,a);tag(wann+'Teil '+(teaser.next||2),540,235,64,INK,WHITE,s,-.02);tag(frage,540,365,62,WHITE,INK,pop(t,a+.25),.015)}

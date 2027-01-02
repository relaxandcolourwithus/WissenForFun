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
// Weitere Bausteine (27.12.2026)
function cyc(t,a,P){return(((t-a)%P)+P)%P/P}
function strahlen(c,t,y=820){g.save();g.translate(540,y);g.rotate(t*.06);g.fillStyle=c;for(let i=0;i<14;i++){g.rotate(PI/7);g.beginPath();g.moveTo(0,0);g.lineTo(1700,-170);g.lineTo(1700,170);g.fill()}g.restore()}
function sterne(t,n=60,y1=1250){for(let i=0;i<n;i++){const x=(i*397)%1080,y=(i*251)%y1,r=2+(i%4)+Math.sin(t*3+i)*1.2;ell(x,y,Math.max(1,r),Math.max(1,r));g.fillStyle=i%5?'#fff':YEL;g.fill()}}
function wolke(x,y,s,c=WHITE){at(x,y,s,0,()=>{g.beginPath();g.moveTo(-130,40);g.bezierCurveTo(-190,40,-180,-40,-115,-35);g.bezierCurveTo(-110,-110,0,-120,20,-60);g.bezierCurveTo(80,-100,140,-40,105,-15);g.bezierCurveTo(170,-10,160,40,120,40);g.closePath();fs(c,9)})}
function konfetti(t,a,x0,y0,n=40,k=1){const v=t-a;if(v<0||v>2.5)return;for(let i=0;i<n;i++){const q=i*2.4,sp=(400+(i*83)%700)*k;at(x0+Math.cos(q)*sp*v*.75,y0+Math.sin(q)*sp*v*.7-250*k*v+520*v*v,1,q+v*5,()=>{rr(-15,-9,30,18,5);fs([RED,BLUE,WHITE,'#4DBB62'][i%4],5)})}}
// Rakete, Mitte = Ursprung, Nase oben, Hitzeschild rechts (Drehung PI/2 = Bauchlage, Nase rechts). fl 0..1 Flamme, halt 0..1 Haltepunkte, voll=1 auch Unterteil-Optik
function rakete(x,y,s,r=0,{fl=0,halt=0,t=0,look=[0,0],mood=0,typ='schiff',beine=0}={}){at(x,y,s,r,()=>{
 if(fl>0)for(const k of[-42,0,42]){const L=(150+30*Math.sin(t*40+k))*fl;for(const[w,l,c]of[[34,1,ORG],[18,.62,YEL]]){g.beginPath();g.moveTo(k-w,285);g.quadraticCurveTo(k-w*.9,285+L*l*.7,k,290+L*l);g.quadraticCurveTo(k+w*.9,285+L*l*.7,k+w,285);g.closePath();fs(c,w>20?8:0)}}
 if(beine>0)for(const k of[-1,1]){tube([[k*60,150],[k*(60+110*beine),300]],36,'#8D87B8');tube([[k*(60+110*beine)-45,318],[k*(60+110*beine)+45,318]],30,'#6A6399')}
 for(const k of[-42,0,42]){g.beginPath();g.moveTo(k-14,255);g.lineTo(k+14,255);g.lineTo(k+24,292);g.lineTo(k-24,292);g.closePath();fs('#6A6399',7)}
 if(typ==='schiff'){for(const k of[-1,1]){const c=k>0?'#3B3561':'#AEB6D0';g.beginPath();g.moveTo(k*80,-205);g.lineTo(k*138,-160);g.lineTo(k*138,-100);g.lineTo(k*80,-95);g.closePath();fs(c,9);g.beginPath();g.moveTo(k*85,90);g.lineTo(k*172,165);g.lineTo(k*172,255);g.lineTo(k*85,255);g.closePath();fs(c,9)}}
 else for(const k of[-1,1]){rr(k>0?85:-165,-215,80,46,8);fs('#8D87B8',9)}
 g.beginPath();if(typ==='schiff'){g.moveTo(-92,262);g.lineTo(-92,-140);g.bezierCurveTo(-90,-250,-45,-320,0,-345);g.bezierCurveTo(45,-320,90,-250,92,-140);g.lineTo(92,262)}else{g.moveTo(-92,262);g.lineTo(-92,-262);g.lineTo(92,-262);g.lineTo(92,262)}g.closePath();fs('#E6EAF5',0);
 g.save();g.clip();if(typ==='schiff'){g.fillStyle='#3B3561';g.fillRect(46,-400,80,700)}g.fillStyle='#C3CADF';for(const q of[0,90,180])g.fillRect(-92,q,typ==='schiff'?138:184,6);g.fillStyle='rgba(255,255,255,.8)';g.fillRect(-74,-150,14,380);g.restore();fs(0,11);
 if(halt>0)for(const k of[-1,1])at(k*92,-42,[halt,halt],0,()=>{rr(k>0?-10:-52,-20,62,40,10);fs(YEL,9)});
 const ex=typ==='schiff'?-18:0;eyes(ex,-130,36,23,look[0],look[1],blink(t));g.beginPath();if(mood>0){ell(ex,-72,16*mood+4,20*mood+4);fs(INK,5)}else if(mood<0){g.arc(ex,-58,18,PI+.3,-.3);fs(0,8)}else{g.arc(ex,-86,20,.3,PI-.3);fs(0,8)}})}
// Turm mit Greifarmen, steht hinter der Rakete. zu 0 = Arme weit offen, 1 = geschlossen; ay = Höhe der Schultern über Boden
function turm(x,ground,s,{zu=0,t=0,look=[0,0],mood=0,vorn=0,ay=420,h=700}={}){at(x,ground,s,0,()=>{
 if(!vorn){ell(0,6,210,20);g.fillStyle='rgba(31,26,61,.25)';g.fill();
 rr(-95,-h,190,h,10);fs('#5D5590',0);for(let q=0;q<h-40;q+=95){pts([[-88,-q],[88,-q-95]]);fs(0,13,'#8D87B8');pts([[88,-q],[-88,-q-95]]);fs(0,13,'#8D87B8')}rr(-95,-h,190,h,10);fs(0,12);
 rr(-140,-h-150,280,175,34);fs(ORG,12);pts([[0,-h-150],[0,-h-205]]);fs(0,11);ell(0,-h-215,17,17);fs(RED,8);
 eyes(0,-h-75,58,32,look[0],look[1],blink(t));g.beginPath();if(mood>0){ell(0,-h-15,20*mood,18*mood);fs(INK,5)}else{g.arc(0,-h-34,26,.3,PI-.3);fs(0,9)}}
 else for(const k of[-1,1]){const wv=(1-zu)*Math.sin(t*6+k)*14,E=[k*lerp(330,225,zu),-ay-lerp(60,-10,zu)+wv],P=[k*lerp(400,135,zu),-ay-lerp(230,0,zu)+wv*1.5];tube([[k*105,-ay-10],E,P],46,ORG,11);ell(E[0],E[1],19,19);fs(YEL,8);at(P[0],P[1],1,0,()=>{rr(-38,-34,76,68,16);fs('#FFB07A',10)})}})}
// Kochtopf, Ursprung = Bodenmitte
function topf(x,y,s,{t=0,happy=0,look=[0,0]}={}){at(x,y,s,0,()=>{for(let i=0;i<3;i++){const u=cyc(t,i*.5,1.5);g.globalAlpha=Math.sin(u*PI)*.8;ell(-70+i*70+12*Math.sin(u*8),-330-u*130,22+u*16,22+u*16);g.fillStyle=WHITE;g.fill();g.globalAlpha=1}
 for(const k of[-1,1]){rr(k>0?165:-275,-215,110,52,22);fs(YEL,11)}
 g.beginPath();g.moveTo(-190,-265);g.lineTo(190,-265);g.lineTo(180,-50);g.quadraticCurveTo(170,0,120,0);g.lineTo(-120,0);g.quadraticCurveTo(-170,0,-180,-50);g.closePath();fs(RED,12);rr(-205,-290,410,44,20);fs('#FF7B70',11);
 eyes(0,-155,62,30,look[0],look[1],blink(t));g.beginPath();g.arc(0,-105,30,.3,PI-.3);if(happy){g.closePath();fs(WHITE,8)}else fs(0,9)})}
// Kalenderblatt mit Kopfzeile und großer Zahl, Mitte = Ursprung
function blatt(x,y,s,kopf,zahl,{r=0,col=RED,bgc=WHITE,zc=INK}={}){if(s<=0)return;at(x,y,s,r,()=>{rr(-120,-130,240,265,24);fs(bgc,0);g.save();g.clip();g.fillStyle=col;g.fillRect(-120,-130,240,82);g.restore();fs(0,11);for(const k of[-60,60]){pts([[k,-150],[k,-112]]);fs(0,16);}text(kopf,0,-86,46,WHITE);text(zahl,0,48,zahl.length>2?104:140,zc)})}
// Jahr als Figur: alt=1 mit Bart und Stock, alt=0 jung mit Partyhut. Ursprung = Boden
function jahr(x,ground,s,zahl,alt,{t=0,look=[0,0],r=0}={}){at(x,ground,s,r,()=>{ell(0,6,170,18);g.fillStyle='rgba(31,26,61,.22)';g.fill();const c=alt?'#B9A3E3':MINT;
 for(const k of[-1,1]){tube([[k*60,-70],[k*62,-12]],30,c);ell(k*72,-10,44,22);fs(INK,0)}
 if(alt)tube([[205,-250],[205,-5]],16,'#A8692F',8);
 rr(-160,-520,320,460,60);fs(c,12);
 if(alt)tube([[150,-290],[205,-245]],28,c,10);else tube([[-150,-290],[-215,-370+18*Math.sin(t*8)]],28,c,10);
 eyes(0,-395,62,34,look[0],look[1],blink(t));
 if(alt){for(const k of[-1,1]){pts([[k*30,-458],[k*95,-446]]);fs(0,22,INK);pts([[k*30,-458],[k*95,-446]]);fs(0,12,WHITE)}g.beginPath();g.moveTo(-110,-330);g.bezierCurveTo(-60,-365,60,-365,110,-330);g.bezierCurveTo(120,-240,40,-225,0,-170);g.bezierCurveTo(-40,-225,-120,-240,-110,-330);fs(WHITE,10);g.beginPath();g.arc(0,-318,20,.2,PI-.2);fs(0,8)}
 else{g.beginPath();g.arc(0,-335,30,.1,PI-.1);g.closePath();fs(RED,9);g.beginPath();g.moveTo(-70,-515);g.lineTo(0,-660);g.lineTo(70,-515);g.closePath();fs(YEL,11);ell(0,-665,22,22);fs(RED,8)}
 text(zahl,0,-120,96,INK)})}
// Fachwerkstadt mit Mauer, Ursprung = Bodenmitte, Breite etwa 300
function stadt(x,ground,s,dach=RED,t=0){at(x,ground,s,0,()=>{for(const[q,h,w]of[[-85,200,110],[80,230,115],[0,300,100]]){rr(q-w/2,-h,w,h,4);fs(CREAM,10);pts([[q-w/2,-h+60],[q+w/2,-h+60]]);fs(0,8,'#8A5A34');pts([[q-w/2,-h+60],[q+w/2,-h+130]]);fs(0,8,'#8A5A34');g.beginPath();g.moveTo(q-w/2-18,-h);g.lineTo(q,-h-95);g.lineTo(q+w/2+18,-h);g.closePath();fs(dach,10);rr(q-13,-h+14,26,34,5);fs(YEL,6)}
 rr(-160,-105,320,105,4);fs('#B8B0CC',11);for(let i=0;i<5;i++){rr(-160+i*68,-135,46,36,4);fs('#B8B0CC',9)}g.beginPath();g.moveTo(-36,0);g.lineTo(-36,-48);g.arc(0,-48,36,PI,0);g.lineTo(36,0);g.closePath();fs('#6B4226',9)})}
// Wanderer im Mittelalter, Blick nach rechts, Ursprung = Boden
function wanderer(x,ground,s,t,{geh=1,mood=0,look=[1,0],dir=1}={}){const w=Math.sin(t*9)*geh;at(x,ground-Math.abs(w)*10,[s*dir,s],0,()=>{ell(0,8,110,14);g.fillStyle='rgba(31,26,61,.22)';g.fill();
 for(const k of[-1,1]){tube([[k*14,-120],[k*18+k*w*48,-14]],30,'#7A5AC8');tube([[k*18+k*w*48,-8],[k*18+k*w*48+34,-8]],24,'#6B4226')}
 tube([[-60,-250],[-135,-400]],14,'#A8692F',8);ell(-140,-405,52,46);fs(RED,10);
 g.beginPath();g.moveTo(-50,-290);g.lineTo(50,-290);g.lineTo(82,-95);g.lineTo(-82,-95);g.closePath();fs('#4DBB62',11);tube([[-70,-160],[70,-160]],8,'#6B4226',7);
 tube([[30,-260],[82,-200],[120,-235+w*12]],26,'#4DBB62');ell(122,-238+w*12,19,19);fs(SKIN,8);
 ell(0,-355,68,70);fs(SKIN,11);eyes(16,-358,26,19,look[0],look[1],blink(t));g.beginPath();if(mood>0){ell(18,-316,13,16);fs(INK,5)}else{g.arc(18,-325,16,.3,PI-.3);fs(0,7)}
 g.beginPath();g.moveTo(-82,-385);g.quadraticCurveTo(-60,-480,30,-440);g.lineTo(105,-385);g.closePath();fs('#C2452F',10);g.beginPath();g.moveTo(-50,-430);g.quadraticCurveTo(-120,-520,-150,-470);g.quadraticCurveTo(-110,-440,-50,-430);fs(YEL,8)})}
// Konzert: Leuchtstab (Stern, Ursprung = Griffende), Fan von vorn, Menge als Lichtpunkte auf Rängen
function stern(x,y,R,c,r=0,lw=9){g.beginPath();for(let i=0;i<10;i++){const q=-PI/2+i*PI/5+r,k=i%2?R*.52:R;i?g.lineTo(x+k*Math.cos(q),y+k*Math.sin(q)):g.moveTo(x+k*Math.cos(q),y+k*Math.sin(q))}g.closePath();fs(c,lw)}
function leuchtstab(x,y,s,c,{r=0,an=1,ges=0,t=0,look=[0,0]}={}){at(x,y,s,r,()=>{if(an>0){g.globalAlpha=.28*an;ell(0,-255,170,170);g.fillStyle=c;g.fill();g.globalAlpha=.3*an;ell(0,-255,125,125);g.fill();g.globalAlpha=1}
 tube([[0,-20],[0,-140]],34,WHITE,9);rr(-34,-172,68,36,12);fs('#8D87B8',9);stern(0,-255,100,an>0?c:'#6A6399',0,11);if(ges){eyes(0,-262,24,16,look[0],look[1],blink(t));g.beginPath();g.arc(0,-236,13,.3,PI-.3);fs(0,6)}})}
function fan(x,ground,s,t,{shirt=BLUE,haut=SKIN,haar='#6B4226',licht=RED,an=1,takt=5,mood=0,look=[0,0],stab=1,lang=0}={}){const w=Math.sin(t*takt+x*.01);at(x,ground-Math.abs(w)*10,s,0,()=>{
 if(lang){rr(-88,-400,176,210,60);fs(haar,10)}
 for(const k of[-1,1])tube([[k*34,-90],[k*34,-12]],36,'#3B3561',9);g.beginPath();g.roundRect(-78,-250,156,180,40);fs(shirt,11);
 tube([[-66,-215],[-112,-140]],30,shirt,9);if(stab)leuchtstab(130+w*26,-330,.62,licht,{r:w*.25,an});tube([[66,-215],[122+w*12,-335]],30,shirt,9);ell(126+w*18,-350,21,21);fs(haut,8);
 ell(0,-325,76,78);fs(haut,11);g.beginPath();g.moveTo(-80,-325);g.bezierCurveTo(-95,-445,95,-445,80,-325);g.bezierCurveTo(40,-375,-30,-380,-80,-325);fs(haar,9);
 eyes(0,-318,28,18,look[0],look[1],blink(t+x));g.beginPath();if(mood>0){ell(0,-277,15*mood,16*mood);fs(INK,5)}else{g.arc(0,-285,19,.2,PI-.2);fs(0,8)}})}
// farbe(reihe, u) mit u = 0..1 links nach rechts
function menge(y0,y1,reihen,farbe,t,n0=26){for(let i=0;i<reihen;i++){const v=i/(reihen-1),n=n0-Math.round(v*n0*.35),y=lerp(y0,y1,v),R=lerp(9,17,v);g.fillStyle=i%2?'#1B1740':'#231E4E';g.beginPath();g.moveTo(0,y+R*2.2);g.quadraticCurveTo(540,y+R*2.2+55,W,y+R*2.2);g.lineTo(W,y+R*6);g.lineTo(0,y+R*6);g.fill();
 for(let k=0;k<n;k++){const u=(k+.5)/n,x=u*W,yy=y+110*u*(1-u)+3*Math.sin(t*6+k*1.7+i),c=farbe(i,u,k);if(!c){ell(x,yy,R*.7,R*.7);g.fillStyle='#3A3268';g.fill();continue}g.globalAlpha=.3;ell(x,yy,R*2,R*2);g.fillStyle=c;g.fill();g.globalAlpha=1;ell(x,yy,R,R);g.fill()}}}
// Seit 28.12.2026: Skispringen. springer = Blick von schräg unten, v=0 Skier parallel, v=1 V-Stil (Spitzen oben auseinander)
function springer(x,y,s,{v=1,t=0,r=0,anzug=RED,ski=YEL,haut=SKIN,look=[0,0],mood=0,glanz=0,arm=0}={}){at(x,y,s,r,()=>{const tip=k=>[k*lerp(48,265,v),-330],end=k=>[k*lerp(46,40,v),300],P=(k,u)=>[lerp(end(k)[0],tip(k)[0],u),lerp(end(k)[1],tip(k)[1],u)];
 if(glanz>0){g.globalAlpha=.5*glanz;ell(0,-40,250,330);g.fillStyle=YEL;g.fill();g.globalAlpha=1}
 const skier=()=>{for(const k of[-1,1]){tube([end(k),tip(k)],54,ski,11);const a=P(k,.12),b=P(k,.9);pts([a,b]);fs(0,8,'#D98A00')}};
 const koerper=()=>{for(const k of[-1,1]){tube([[k*70,-130],[k*(135+arm*50),-10-arm*90],[k*(125+arm*110),90-arm*190]],44,anzug,10);ell(k*(125+arm*110),100-arm*200,28,28);fs(INK,0)}
  for(const k of[-1,1])tube([[k*34,40],P(k,.32)],58,anzug,10);
  g.beginPath();g.moveTo(-88,-170);g.quadraticCurveTo(0,-205,88,-170);g.lineTo(66,60);g.quadraticCurveTo(0,95,-66,60);g.closePath();fs(anzug,11);rr(-46,-100,92,74,14);fs(WHITE,8);
  ell(0,-235,84,86);fs(WHITE,11);g.beginPath();g.ellipse(0,-205,60,52,0,0,7);fs(haut,8);rr(-72,-262,144,60,28);fs('#8FD6FF',9);eyes(0,-232,32,17,look[0],look[1],blink(t));g.beginPath();if(mood>0){ell(0,-180,14*mood,15*mood);fs(INK,5)}else{g.arc(0,-190,17,.2,PI-.2);fs(0,7)}};
 // parallel: Skier liegen von unten gesehen vor dem Körper
 if(v<.35){koerper();skier();for(const k of[-1,1]){const q=P(k,.32);rr(q[0]-30,q[1]-38,60,76,16);fs(INK,0)}ell(0,-235,0,0)}else{skier();koerper();for(const k of[-1,1]){const q=P(k,.32);rr(q[0]-32,q[1]-40,64,80,16);fs(INK,0);fs(BLUE,8)}}})}
// Springer von der Seite, fliegt nach rechts
function springerSeite(x,y,s,r=0,{t=0,anzug=RED,ski=YEL,hock=0,mood=0}={}){at(x,y,s,r,()=>{tube([[-230,95],[190,95],[250,60]],26,ski,10);if(hock){tube([[-30,75],[50,20],[-50,-20]],46,anzug);tube([[-50,-20],[50,-70]],66,anzug);tube([[30,-60],[-70,-55]],28,anzug,9);ell(95,-95,52,52);fs(WHITE,10)}else{tube([[-60,75],[40,-5]],50,anzug);tube([[40,-5],[150,-75]],70,anzug);tube([[130,-75],[10,-50]],28,anzug,9);ell(205,-105,54,54);fs(WHITE,10)}
 const X=hock?95:205,Y=hock?-95:-105;rr(X+4,Y-24,52,34,14);fs('#8FD6FF',7);ell(X+36,Y-7,7,8);g.fillStyle=INK;g.fill();rr(-92,55,64,50,12);fs(INK,0);if(mood){ell(X+30,Y+28,10,11);fs(INK,0)}})}
function berge(y,c1='#C9DDF5',c2=WHITE,t=0){for(const[x,h,w]of[[120,420,340],[470,560,420],[860,480,400],[1060,360,300]]){pts([[x-w,y],[x,y-h],[x+w,y]]);g.closePath();fs(c1,11);pts([[x-w*.3,y-h*.7],[x,y-h],[x+w*.3,y-h*.7],[x+w*.12,y-h*.62],[x,y-h*.72],[x-w*.14,y-h*.6]]);g.closePath();fs(c2,8)}}
function schneefall(t,n=36,c=WHITE,y1=1190,sp=1){for(let i=0;i<n;i++){const v=cyc(t*sp,i*.37,5+(i%4));ell((i*293+40*Math.sin(t+i))%1080,150+v*(y1-150),5+i%5,5+i%5);g.fillStyle=c;g.fill()}}
function kraehe(x,y,s,t,{r=0,look=[1,0],auf=0}={}){const f=Math.sin(t*11);at(x,y,s,r,()=>{for(const k of[-1,1]){g.beginPath();g.moveTo(k*60,-30);g.quadraticCurveTo(k*190,-150-90*f,k*330,-60-150*f);g.lineTo(k*265,-10-90*f);g.lineTo(k*240,35-70*f);g.lineTo(k*180,30-30*f);g.lineTo(k*150,65);g.lineTo(k*60,50);g.closePath();fs('#4B3F8F',11)}
 g.beginPath();g.moveTo(-40,110);g.lineTo(-70,200);g.lineTo(0,175);g.lineTo(70,200);g.lineTo(40,110);g.closePath();fs('#3A3268',10);ell(0,20,95,120);fs('#3A3268',11);ell(0,-110,78,74);fs('#3A3268',11);eyes(0,-120,34,24,look[0],look[1],blink(t));g.beginPath();g.moveTo(-34,-92);g.lineTo(34,-92);g.lineTo(0,-42+auf*10);g.closePath();fs(ORG,9);for(const k of[-1,1])pts([[k*30,130],[k*34,215]]),fs(0,14,ORG)})}
function pokal(x,y,s,t=0){at(x,y,s,0,()=>{for(const k of[-1,1]){g.beginPath();g.arc(k*92,-215,48,0,7);fs(0,34);g.lineWidth=16;g.strokeStyle=YEL;g.stroke()}rr(-75,-40,150,44,10);fs('#8A5A34',10);tube([[0,-120],[0,-50]],34,YEL);g.beginPath();g.moveTo(-105,-290);g.lineTo(105,-290);g.quadraticCurveTo(100,-105,0,-105);g.quadraticCurveTo(-100,-105,-105,-290);g.closePath();fs(YEL,11);stern(0,-205,42,WHITE,Math.sin(t*3)*.15,7)})}
// Punktrichter hinter Pult, daumen = Daumen runter 0..1
function richter(x,ground,s,t,{haar='#6B4226',haut=SKIN,jacke=BLUE,daumen=0}={}){at(x,ground,s,0,()=>{g.beginPath();g.roundRect(-95,-330,190,240,50);fs(jacke,11);pts([[-30,-330],[0,-270],[30,-330]]);g.closePath();fs(WHITE,8);ell(0,-405,80,82);fs(haut,11);g.beginPath();g.moveTo(-84,-410);g.bezierCurveTo(-90,-530,90,-530,84,-410);g.bezierCurveTo(30,-460,-30,-460,-84,-410);fs(haar,9);eyes(0,-398,31,19,0,-.6,blink(t+x));for(const k of[-1,1]){pts([[k*14,-432],[k*52,-446]]);fs(0,10)}g.beginPath();g.arc(0,-335,20,PI+.3,-.3);fs(0,8);rr(-150,-170,300,170,14);fs('#8A5A34',11);
 if(daumen>0)at(0,-215,daumen,0,()=>{ell(0,-20,92,92);fs(RED,11);tube([[-22,-30],[-26,36]],26,WHITE,8);rr(-46,-74,88,58,16);fs(WHITE,8);for(const q of[-60,-45,-30]){pts([[8,q],[36,q]]);fs(0,6)}})})}
// Zeit und Schnee: Schere, Uhr mit Gesicht, Mitra, Schneekristall, Haus, Laterne, Ton (Schallwelle als Figur)
function schere(x,y,s,r=0,auf=.3){at(x,y,s,r,()=>{for(const k of[-1,1])at(0,0,1,k*auf,()=>{ell(-150,k*46,58,46);fs(0,46);g.lineWidth=26;g.strokeStyle=RED;g.stroke();pts([[-100,k*22],[0,-14],[250,-6*k],[0,18]]);g.closePath();fs('#C9D3E6',10)});ell(0,0,17,17);fs(YEL,8)})}
function uhr(x,y,s,h,m,{t=0,look=[0,0],mood=0,extra=0}={}){at(x,y,s,0,()=>{for(const k of[-1,1]){tube([[k*110,190],[k*150,262]],34,'#8A5A34');ell(k*120,-215,62,50,k*.6);fs(RED,11)}ell(0,0,240,240);fs(YEL,12);ell(0,0,200,200);fs(WHITE,10);
 if(extra>0){g.beginPath();g.moveTo(0,0);g.arc(0,0,194,-PI/2,-PI/2+extra*11/60*2*PI);g.closePath();g.fillStyle='rgba(239,65,54,.55)';g.fill()}
 for(let i=0;i<12;i++){const q=i*PI/6;pts([[Math.sin(q)*165,-Math.cos(q)*165],[Math.sin(q)*184,-Math.cos(q)*184]]);fs(0,i%3?8:15)}eyes(0,-62,48,27,look[0],look[1],blink(t));g.beginPath();if(mood>0){ell(0,80,20,24);fs(INK,5)}else{g.arc(0,70,34,.3,PI-.3);fs(0,9)}
 at(0,0,1,h,()=>{pts([[0,0],[0,-95]]);fs(0,20)});at(0,0,1,m,()=>{pts([[0,0],[0,-150]]);fs(0,13,RED)});ell(0,0,16,16);fs(INK,0)})}
function mitra(x,y,s,r=0){at(x,y,s,r,()=>{g.beginPath();g.moveTo(-95,0);g.quadraticCurveTo(-125,-110,0,-215);g.quadraticCurveTo(125,-110,95,0);g.closePath();fs(WHITE,11);pts([[0,-200],[0,-10]]);fs(0,30,YEL);pts([[-88,-22],[88,-22]]);fs(0,30,YEL)})}
function kristall(x,y,R,c=WHITE,r=0,lw=10,st=INK){const zw=(w,col)=>{g.lineCap='round';g.strokeStyle=col;g.lineWidth=w;g.beginPath();for(let i=0;i<6;i++){const q=r+i*PI/3,X=Math.cos(q),Y=Math.sin(q);g.moveTo(x,y);g.lineTo(x+X*R,y+Y*R);for(const[f,l]of[[.45,.3],[.74,.22]])for(const k of[-1,1]){const p=q+k*PI/3.4;g.moveTo(x+X*R*f,y+Y*R*f);g.lineTo(x+X*R*f+Math.cos(p)*R*l,y+Y*R*f+Math.sin(p)*R*l)}}g.stroke()};const b=R*.1;if(st)zw(b+2*lw,st);zw(b,c)}
function haus(x,ground,s,wand,dach,{t=0,schnee=1,licht=1}={}){at(x,ground,s,0,()=>{rr(-130,-330,260,330,6);fs(wand,11);pts([[-165,-325],[0,-490],[165,-325]]);g.closePath();fs(dach,11);if(schnee){g.beginPath();g.moveTo(-172,-322);g.lineTo(0,-498);g.lineTo(172,-322);g.quadraticCurveTo(140,-300,110,-345);g.quadraticCurveTo(60,-350,40,-405);g.quadraticCurveTo(0,-420,-35,-405);g.quadraticCurveTo(-60,-350,-110,-345);g.quadraticCurveTo(-140,-300,-172,-322);g.closePath();fs(WHITE,9)}
 for(const k of[-62,62]){rr(k-38,-265,76,84,8);fs(licht?YEL:'#4B4390',9);pts([[k,-265],[k,-181]]);fs(0,7)}rr(-40,-125,80,125,8);fs('#8A5A34',10);ell(20,-60,7,7);fs(YEL,0)})}
function laterne(x,ground,s){at(x,ground,s,0,()=>{g.globalAlpha=.25;ell(0,-455,170,170);g.fillStyle=YEL;g.fill();g.globalAlpha=1;tube([[0,0],[0,-390]],20,'#3B3561',8);pts([[-45,-400],[45,-400],[62,-510],[-62,-510]]);g.closePath();fs(YEL,10);pts([[-80,-510],[0,-565],[80,-510]]);g.closePath();fs(WHITE,10)})}
// Ton: runde Figur mit Schallbögen, dir = Flugrichtung, kraft 0..1
function ton(x,y,s,t,{dir=0,kraft=1,col=ORG,look=[0,0],mood=0,boegen=1}={}){if(s<=0)return;at(x,y,s,0,()=>{if(boegen)for(let i=0;i<3;i++){const u=(i+cyc(t,0,.5))/3;g.beginPath();g.arc(0,0,105+u*110,dir+PI-.6,dir+PI+.6);g.globalAlpha=(1-u)*kraft;fs(0,26);g.lineWidth=13;g.strokeStyle=col;g.stroke();g.globalAlpha=1}
 g.beginPath();for(let i=0;i<=40;i++){const q=i/40*2*PI,R=84+9*kraft*Math.sin(q*9+t*22);i?g.lineTo(R*Math.cos(q),R*Math.sin(q)):g.moveTo(R,0)}g.closePath();fs(col,11);eyes(0,-12,30,20,look[0],look[1],blink(t));g.beginPath();if(mood>0){ell(0,36,20*mood,19*mood);fs(INK,5)}else if(mood<0){g.arc(0,52,18,PI+.3,-.3);fs(0,8)}else{g.arc(0,26,22,.2,PI-.2);fs(0,8)}})}
// Seit 29.12.2026: Fußball. R = Radius, r = Drehung, ges = Gesicht 0/1
function fussball(x,y,R,r=0,{ges=0,t=0,look=[0,0],mood=0,strand=0}={}){if(R<=0)return;at(x,y,R/100,r,()=>{const lw=Math.max(8,Math.min(16,900/R));ell(0,0,100,100);fs(WHITE,0);g.save();g.clip();
 if(strand){for(let i=0;i<6;i++){g.beginPath();g.moveTo(0,0);g.arc(0,0,110,i*PI/3,(i+1)*PI/3);g.closePath();fs([RED,WHITE,YEL,WHITE,BLUE,WHITE][i],7)}ell(0,0,20,20);fs(WHITE,7)}
 else{const f=(X,Y,q,w)=>{g.beginPath();for(let i=0;i<5;i++){const a=w+i*2*PI/5;g.lineTo(X+q*Math.cos(a),Y+q*Math.sin(a))}g.closePath();fs(INK,6)};for(let i=0;i<5;i++){const a=-PI/2+i*2*PI/5,c=Math.cos(a),s=Math.sin(a);pts([[c*34,s*34],[c*68,s*68]]);fs(0,7);f(c*92,s*92,32,a+PI);const b=a+PI/5;pts([[c*68,s*68],[Math.cos(b)*82,Math.sin(b)*82]]);fs(0,7);const d=a-PI/5;pts([[c*68,s*68],[Math.cos(d)*82,Math.sin(d)*82]]);fs(0,7)}if(!ges)f(0,0,38,-PI/2)}
 g.restore();ell(0,0,100,100);fs(0,lw);
 if(ges)at(0,0,1,-r,()=>{ell(0,4,62,56);fs(WHITE,0);eyes(0,-10,34,24,look[0],look[1],blink(t));g.beginPath();if(mood>0){ell(0,34,15*mood,16*mood);fs(INK,4)}else if(mood<0){g.arc(0,50,18,PI+.3,-.3);fs(0,8)}else{g.arc(0,24,20,.2,PI-.2);fs(0,8)}})})}
// Tor von vorn, Ursprung = Mitte der Torlinie, 600 breit. wackel 0..1 = Netz beult aus
function tor(x,ground,s,{wackel=0,t=0,bx=0,by=-140}={}){at(x,ground,s,0,()=>{g.fillStyle='rgba(255,255,255,.18)';g.fillRect(-300,-260,600,260);const N=(X,Y)=>{const d=Math.hypot(X-bx,Y-by),k=wackel*Math.exp(-d*d/16000)*(26+8*Math.sin(t*22));return[X+(X-bx)*k/60,Y+(Y-by)*k/60-k*.4]};
 for(let i=-300;i<=300;i+=40){const P=[];for(let j=-260;j<=0;j+=26)P.push(N(i,j));pts(P);fs(0,5,'#E9EEF9')}for(let j=-260;j<=0;j+=37){const P=[];for(let i=-300;i<=300;i+=30)P.push(N(i,j));pts(P);fs(0,5,'#E9EEF9')}
 tube([[-300,0],[-300,-265],[300,-265],[300,0]],22,WHITE,8)})}
// Fußballer. hinten=1 von hinten. arme 0..1 hoch, sprung hebt an, bein 0..1 rechtes Bein schwingt
function kicker(x,ground,s,t,{trikot=RED,hose=WHITE,haar='#6B4226',haut=SKIN,hinten=0,arme=0,sprung=0,bein=0,look=[0,0],mood=0,r=0,hs=0}={}){at(x,ground-sprung,s,r,()=>{
 for(const k of[-1,1]){const b=k>0?bein:0;tube([[k*30,-150],[k*34+b*70,-85],[k*34+b*120,-18-b*60]],36,haut,9);tube([[k*34+b*96,-52-b*40],[k*34+b*118,-22-b*60]],38,trikot,9);ell(k*42+b*130,-10-b*66,36,20,-b*.5);fs(INK,0)}
 g.beginPath();g.roundRect(-72,-205,144,85,22);fs(hose,10);for(const k of[-1,1]){const Y=lerp(-215,-450,arme),X=k*lerp(125,150,arme);tube([[k*62,-300],[k*lerp(110,125,arme),lerp(-255,-370,arme)],[X,Y]],32,haut,9);tube([[k*62,-300],[k*lerp(88,100,arme),lerp(-275,-335,arme)]],38,trikot,9);if(hs){ell(X,Y,34,34);fs(YEL,9)}}
 g.beginPath();g.roundRect(-78,-330,156,160,42);fs(trikot,11);if(hinten)text('10',0,-245,84,WHITE);
 ell(0,-400,74,76);fs(hinten?haar:haut,11);if(!hinten){g.beginPath();g.moveTo(-78,-400);g.bezierCurveTo(-92,-515,92,-515,78,-400);g.bezierCurveTo(40,-448,-30,-452,-78,-400);fs(haar,9);eyes(0,-392,28,18,look[0],look[1],blink(t+x));g.beginPath();if(mood>0){ell(0,-352,15*mood,16*mood);fs(INK,5)}else{g.arc(0,-360,18,.2,PI-.2);fs(0,8)}}})}
// Fußballschuh von oben, Spitze nach oben, Ursprung = Spitze
function schuh(x,y,s,r=0,c=ORG,{ges=0,t=0}={}){at(x,y,s,r,()=>{tube([[0,330],[0,1500]],120,BLUE,11);g.beginPath();g.moveTo(0,0);g.bezierCurveTo(105,0,105,120,82,210);g.bezierCurveTo(72,270,92,360,60,400);g.lineTo(-60,400);g.bezierCurveTo(-92,360,-72,270,-82,210);g.bezierCurveTo(-105,120,-105,0,0,0);g.closePath();fs(c,12);for(let i=0;i<4;i++){pts([[-34,190+i*42],[34,205+i*42]]);fs(0,20);pts([[-34,190+i*42],[34,205+i*42]]);fs(0,10,WHITE)}if(ges){eyes(0,82,36,24,0,-.8,blink(t));g.beginPath();g.arc(0,118,20,.2,PI-.2);fs(0,7)}})}
function rasen(c1,c2,y=0){g.fillStyle=c1;g.fillRect(0,y,W,H-y);g.fillStyle=c2;for(let i=0;i<10;i+=2)g.fillRect(0,y+i*150,W,150)}
// Altes Rom: Tempel, Legionär, Konsul (Toga und Lorbeerkranz), Blume
function tempel(x,ground,s,{c=CREAM,dach='#C2452F',saeulen=5}={}){at(x,ground,s,0,()=>{for(let i=0;i<3;i++){rr(-250+i*20,-30-i*28,500-i*40,32,4);fs(c,10)}rr(-190,-330,380,246,4);fs('#8D6BB0',9);for(let i=0;i<saeulen;i++){const q=-180+i*360/(saeulen-1);rr(q-24,-330,48,246,8);fs(WHITE,9);for(const k of[-8,8]){pts([[q+k,-312],[q+k,-102]]);fs(0,5,'#C9D3E6')}rr(q-33,-346,66,24,6);fs(c,8)}rr(-230,-385,460,44,4);fs(c,10);pts([[-250,-385],[0,-510],[250,-385]]);g.closePath();fs(dach,11);ell(0,-428,26,26);fs(YEL,8)})}
function legionaer(x,ground,s,t,{geh=0,dir=1,look=[1,0],mood=0,schild=1,speer=1,helm=1,r=0,mantel=0}={}){const w=Math.sin(t*9)*geh;at(x,ground-Math.abs(w)*12,[s*dir,s],r,()=>{ell(0,6,115,14);g.fillStyle='rgba(31,26,61,.22)';g.fill();
 if(mantel){g.beginPath();g.moveTo(-50,-300);g.quadraticCurveTo(-170-w*20,-160,-140-w*30,-40);g.lineTo(-20,-60);g.closePath();fs('#A32A20',10)}
 if(speer){tube([[118,0],[118,-560]],12,'#A8692F',8);pts([[92,-555],[118,-650],[144,-555]]);g.closePath();fs('#C9D3E6',9)}
 for(const k of[-1,1]){tube([[k*32,-110],[k*32+k*w*42,-20]],34,SKIN,9);tube([[k*32+k*w*42-6,-8],[k*32+k*w*42+32,-8]],22,'#6B4226',8)}
 pts([[-82,-170],[82,-170],[94,-85],[-94,-85]]);g.closePath();fs(RED,10);for(let i=-1;i<2;i++){pts([[i*40,-160],[i*46,-92]]);fs(0,16,'#A32A20')}
 g.beginPath();g.roundRect(-80,-315,160,155,36);fs('#C9D3E6',11);for(const y of[-270,-230,-195]){pts([[-70,y],[70,y]]);fs(0,7)}
 tube([[66,-285],[112,-225]],30,SKIN,9);ell(118,-222,22,22);fs(SKIN,8);
 if(schild){rr(-150,-290,130,215,34);fs(RED,11);pts([[-85,-275],[-85,-90]]);fs(0,10,YEL);ell(-85,-182,27,27);fs(YEL,9)}
 ell(0,-385,76,78);fs(SKIN,11);eyes(12,-375,28,19,look[0],look[1],blink(t));g.beginPath();if(mood>0){ell(14,-333,15,17);fs(INK,5)}else if(mood<0){g.arc(14,-322,17,PI+.3,-.3);fs(0,8)}else{g.arc(14,-342,18,.2,PI-.2);fs(0,8)}
 if(helm){g.beginPath();g.moveTo(-88,-350);g.bezierCurveTo(-105,-500,105,-500,88,-402);g.lineTo(-30,-402);g.lineTo(-38,-335);g.closePath();fs(YEL,10);g.beginPath();g.moveTo(-105,-440);g.bezierCurveTo(-95,-600,95,-600,105,-455);g.bezierCurveTo(70,-510,-60,-515,-105,-440);g.closePath();fs(RED,10)}})}
function konsul(x,ground,s,t,{look=[0,0],mood=0,geh=0,dir=1,arm=0,haar='#6B4226',haut=SKIN,band=RED}={}){const w=Math.sin(t*8+x)*geh;at(x,ground-Math.abs(w)*10,[s*dir,s],0,()=>{ell(0,6,115,14);g.fillStyle='rgba(31,26,61,.22)';g.fill();for(const k of[-1,1]){ell(k*36+k*w*20,-10,36,18);fs('#8A5A34',8)}
 g.beginPath();g.moveTo(-62,-310);g.lineTo(62,-310);g.quadraticCurveTo(105,-170,98,-26);g.lineTo(-98,-26);g.quadraticCurveTo(-105,-170,-62,-310);g.closePath();fs(WHITE,11);g.save();g.clip();pts([[-90,-330],[110,-120]]);fs(0,38,band);for(const q of[-50,0,50]){pts([[q,-150],[q*1.3,-30]]);fs(0,6,'#C9D3E6')}g.restore();
 tube([[62,-285],[108,lerp(-215,-330,arm)],[lerp(90,150,arm),lerp(-160,-420,arm)]],34,haut,9);tube([[-62,-285],[-104,-215],[-60,-165]],34,haut,9);
 ell(0,-385,78,80);fs(haut,11);g.beginPath();g.moveTo(-80,-385);g.bezierCurveTo(-92,-500,92,-500,80,-385);g.bezierCurveTo(40,-425,-40,-425,-80,-385);fs(haar,9);for(const k of[-1,1])for(let i=0;i<4;i++){const q=k*(.35+i*.33);ell(Math.sin(q)*84,-388-Math.cos(q)*76,24,12,q+k*.5);fs('#4DBB62',7)}
 eyes(0,-375,30,20,look[0],look[1],blink(t+x));g.beginPath();if(mood>0){ell(0,-330,16*mood,18*mood);fs(INK,5)}else if(mood<0){g.arc(0,-318,18,PI+.3,-.3);fs(0,8)}else{g.arc(0,-340,19,.2,PI-.2);fs(0,8)}})}
function blume(x,y,s,t,c='#FF9ECF'){at(x,y,s,Math.sin(t*5+x)*.06,()=>{tube([[0,0],[0,-150]],18,'#4DBB62',8);for(const k of[-1,1]){ell(k*42,-55,40,18,-k*.5);fs('#4DBB62',8)}for(let i=0;i<8;i++){const q=i*PI/4;ell(Math.cos(q)*66,-215+Math.sin(q)*66,36,36);fs(c,9)}ell(0,-215,58,58);fs(YEL,10);eyes(0,-225,22,14,0,0,blink(t));g.beginPath();g.arc(0,-200,16,.2,PI-.2);fs(0,7)})}
// Feuerwerk am Himmel, p 0..1
function feuerwerk(x,y,R,c,p){if(p<=0||p>=1)return;g.globalAlpha=1-p*p;for(let i=0;i<14;i++){const q=i*PI/7,a=R*out(p)*.55,b=R*out(p);pts([[x+Math.cos(q)*a,y+Math.sin(q)*a+p*p*30],[x+Math.cos(q)*b,y+Math.sin(q)*b+p*p*50]]);fs(0,12,c)}g.globalAlpha=1}
// Gießen an Silvester: Kerze mit Gesicht (Ursprung = Boden), Löffel (Ursprung = Laffe), Klecks (erstarrte Figur), Wasserschale, Packung
function kerze(x,ground,s,t,{c=RED,look=[0,0],mood=0,an=1,umhang=0,h=330,arme=0}={}){at(x,ground,s,0,()=>{if(umhang){g.beginPath();g.moveTo(-80,-h+30);g.quadraticCurveTo(-260-20*Math.sin(t*7),-h*.5,-230-30*Math.sin(t*7),-10);g.lineTo(-40,-30);g.lineTo(80,-h+30);g.closePath();fs(BLUE,11)}
 ell(0,0,125,22);fs('#C9D3E6',10);if(an){const f=1+.08*Math.sin(t*17)+.05*Math.sin(t*29);g.globalAlpha=.25;ell(0,-h-85,125*f,125*f);g.fillStyle=YEL;g.fill();g.globalAlpha=1;for(const[a,b,c2]of[[46,135,ORG],[25,78,YEL]]){g.beginPath();g.moveTo(5*Math.sin(t*13),-h-30-b*f);g.bezierCurveTo(a*1.3,-h-30-b*.4,a,-h-14,0,-h-14);g.bezierCurveTo(-a,-h-14,-a*1.3,-h-30-b*.4,5*Math.sin(t*13),-h-30-b*f);g.closePath();fs(c2,a>30?9:0)}}
 pts([[0,-h+6],[0,-h-28]]);fs(0,9);rr(-82,-h,164,h,20);fs(c,11);g.beginPath();g.moveTo(-82,-h+16);g.quadraticCurveTo(-82,-h-4,-60,-h-4);g.lineTo(60,-h-4);g.quadraticCurveTo(82,-h-4,82,-h+16);g.lineTo(82,-h+70);g.quadraticCurveTo(62,-h+100,44,-h+62);g.quadraticCurveTo(10,-h+40,-18,-h+58);g.quadraticCurveTo(-40,-h+125,-60,-h+60);g.lineTo(-82,-h+50);g.closePath();fs(CREAM,9);
 if(arme)for(const k of[-1,1])tube([[k*82,-h*.45],[k*140,-h*.45+20],[k*150,-h*.45-60-20*Math.sin(t*8)]],24,c,9);
 eyes(0,-h+165,36,24,look[0],look[1],blink(t));g.beginPath();if(mood>0){g.arc(0,-h+205,26*mood,.1,PI-.1);g.closePath();fs(WHITE,8)}else if(mood<0){ell(0,-h+225,15,17);fs(INK,4)}else{g.arc(0,-h+200,22,.2,PI-.2);fs(0,8)}})}
function loeffel(x,y,s,r=0,{inhalt=0,c='#8D94AE'}={}){at(x,y,s,r,()=>{tube([[105,-6],[430,-60]],26,'#C9D3E6',10);ell(0,0,125,58);fs('#C9D3E6',11);ell(0,-6,98,40);fs('#A9B4CE',7);if(inhalt>0){ell(0,-8,88*inhalt,33*inhalt);fs(c,7);ell(-26*inhalt,-18*inhalt,20*inhalt,7*inhalt);g.fillStyle='rgba(255,255,255,.6)';g.fill()}})}
function klecks(x,y,R,c,t,{look=[0,0],mood=0,form=0,r=0,ges=1}={}){if(R<=0)return;at(x,y,R/100,r,()=>{const F=[q=>100+17*Math.sin(q*5+1)+12*Math.sin(q*8+2)+7*Math.sin(q*3),q=>{const k=q+PI/2;return 104*(1-.32*Math.max(0,1-Math.abs(((k+PI*3)%(2*PI))-PI)*1.6))},q=>94+9*Math.sin(q*2+.6)+6*Math.sin(q*3+2)];
 g.beginPath();for(let i=0;i<=72;i++){const q=i*PI/36,a=F[0](q);let X=a*Math.cos(q),Y=a*Math.sin(q);if(form>0){const hx=6.6*16*Math.sin(q-0)**3,hy=0;const u=q+PI/2,H=[6.3*16*Math.sin(u)**3,-6.3*(13*Math.cos(u)-5*Math.cos(2*u)-2*Math.cos(3*u)-Math.cos(4*u))],K=[F[2](q)*1.22*Math.cos(q),F[2](q)*.86*Math.sin(q)];const HH=[-H[0],H[1]];const m=Math.min(1,form),n=cl(form-1);const u2=PI/2-0+0;X=lerp(X,HH[0]*-1,m);Y=lerp(Y,HH[1],m);X=lerp(X,K[0],n);Y=lerp(Y,K[1],n)}i?g.lineTo(X,Y):g.moveTo(X,Y)}g.closePath();fs(c,11*100/R>16?16:11);
 ell(-48,-42,16,10,-.6);g.fillStyle='rgba(255,255,255,.7)';g.fill();if(ges){eyes(0,-10,32,22,look[0],look[1],blink(t));g.beginPath();if(mood<0){g.arc(0,48,20,PI+.2,-.2);fs(0,8);for(const k of[-1,1]){pts([[k*12,-38],[k*56,-52]]);fs(0,10)}}else if(mood>0){ell(0,36,15,17);fs(INK,4)}else{g.arc(0,22,20,.2,PI-.2);fs(0,8)}}})}
function schale(x,ground,s,t,f){at(x,ground,s,0,()=>{ell(0,-165,240,58);fs('#8FD6FF',11);for(const k of[-90,60]){g.beginPath();g.arc(k+10*Math.sin(t*3),-165,38,.2,PI-.2);fs(0,7,WHITE)}if(f)f();g.beginPath();g.moveTo(-240,-165);g.quadraticCurveTo(-220,0,-90,0);g.lineTo(90,0);g.quadraticCurveTo(220,0,240,-165);g.quadraticCurveTo(200,-105,0,-105);g.quadraticCurveTo(-200,-105,-240,-165);g.closePath();fs(BLUE,12);for(const k of[-110,0,110]){ell(k,-62+(k?-12:0),16,16);fs(WHITE,0)}})}
function packung(x,y,s,r=0){at(x,y,s,r,()=>{rr(-210,-260,420,520,26);fs('#4B3F8F',12);rr(-60,-300,120,52,14);fs('#4B3F8F',10);text('Blei-',0,-170,92,YEL);text('gießen',0,-85,92,YEL);rr(-165,-20,330,240,20);fs('#D9E4FA',10);stern(-85,60,48,'#8D94AE',.2,8);g.beginPath();g.moveTo(75,118);g.bezierCurveTo(-5,60,40,0,75,38);g.bezierCurveTo(110,0,155,60,75,118);fs('#8D94AE',8);tube([[-110,165],[100,165]],16,'#C9D3E6',7);ell(110,165,36,20);fs('#C9D3E6',8)})}
// Seit 30.12.2026: Darts, Singen, Feuerwerk. Dartscheibe R = Radius der Zahlenscheibe, hi = {Zahl: Farbe}, ges = Gesicht 0/1
const DZ=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5];
const dpos=(x,y,R,z,f=.6)=>{const q=DZ.indexOf(z)*PI/10-PI/2;return[x+Math.cos(q)*R*f,y+Math.sin(q)*R*f]};
function dartscheibe(x,y,R,{hi={},ges=0,t=0,look=[0,0],zahlen=1}={}){at(x,y,R/400,0,()=>{ell(0,0,400,400);fs('#2B2448',14);const ring=(a,b,i,c)=>{const q=i*PI/10-PI/2-PI/20;g.beginPath();g.arc(0,0,b,q,q+PI/10);g.arc(0,0,a,q+PI/10,q,true);g.closePath();fs(c,4)};
 for(let i=0;i<20;i++){const h=hi[DZ[i]],k=i%2;ring(30,312,i,h||(k?CREAM:'#4A4270'));if(!h){ring(170,196,i,k?'#4DBB62':RED);ring(286,312,i,k?'#4DBB62':RED)}if(zahlen){const q=i*PI/10-PI/2;if(h){ell(Math.cos(q)*356,Math.sin(q)*356,42,42);fs(h,5)}text(''+DZ[i],Math.cos(q)*356,Math.sin(q)*356+3,54,h?(h===YEL?INK:WHITE):WHITE)}}
 ell(0,0,30,30);fs('#4DBB62',5);ell(0,0,14,14);fs(RED,4);
 if(ges){eyes(0,-60,95,58,look[0],look[1],0);for(const k of[-1,1]){pts([[k*35,-120],[k*165,-165]]);fs(0,26)}g.beginPath();g.moveTo(-130,70);g.quadraticCurveTo(0,130,130,70);g.quadraticCurveTo(90,215,0,215);g.quadraticCurveTo(-90,215,-130,70);g.closePath();fs(WHITE,12);pts([[-60,102],[-52,196]]);fs(0,7);pts([[0,108],[0,212]]);fs(0,7);pts([[60,102],[52,196]]);fs(0,7)}})}
// Dartpfeil, Ursprung = Spitze, Schaft zeigt nach unten
function dart(x,y,s,r=0,c=BLUE){if(s<=0)return;at(x,y,s,r,()=>{pts([[0,0],[0,60]]);fs(0,12,'#C9D3E6');tube([[0,62],[0,130]],20,'#C9D3E6',8);tube([[0,140],[0,190]],9,c,7);for(const k of[-1,1]){pts([[0,180],[k*48,215],[k*48,275],[0,255]]);g.closePath();fs(c,9)}})}
// Fadenkreuz
function ziel(x,y,R,c=YEL){for(const[w,q]of[[26,INK],[13,c]]){ell(x,y,R,R);fs(0,w,q);for(let i=0;i<4;i++){const a=i*PI/2;pts([[x+Math.cos(a)*R*.6,y+Math.sin(a)*R*.6],[x+Math.cos(a)*R*1.4,y+Math.sin(a)*R*1.4]]);fs(0,w,q)}}}
// Brustbild von vorn: Ursprung = Kinn. lang = lange Haare, mund 0..1 offen (singen), mood -1 traurig, rot = Anstrengung, brille
function brust(x,y,s,t,{haut=SKIN,haar='#6B4226',shirt=RED,lang=0,mund=0,mood=0,look=[0,0],rot=0,r=0,zu=0}={}){at(x,y,s,r,()=>{if(lang){g.beginPath();g.moveTo(-165,-150);g.bezierCurveTo(-190,-400,190,-400,165,-150);g.bezierCurveTo(210,20,190,120,150,150);g.lineTo(-150,150);g.bezierCurveTo(-190,120,-210,20,-165,-150);g.closePath();fs(haar,12)}
 g.beginPath();g.moveTo(-215,1300);g.lineTo(-215,420);g.bezierCurveTo(-225,120,-110,70,-55,55);g.lineTo(55,55);g.bezierCurveTo(110,70,225,120,215,420);g.lineTo(215,1300);g.closePath();fs(shirt,12);tube([[0,-20],[0,70]],78,haut,11);
 ell(0,-135,145,155);fs(haut,12);if(rot>0){g.globalAlpha=rot*.6;for(const k of[-1,1]){ell(k*88,-95,38,28);g.fillStyle=RED;g.fill()}g.globalAlpha=1}
 g.beginPath();g.moveTo(-150,-140);g.bezierCurveTo(-175,-345,175,-345,150,-140);g.bezierCurveTo(95,-235,-60,-245,-150,-140);g.closePath();fs(haar,11);
 if(zu)for(const k of[-1,1]){g.beginPath();g.arc(k*55,-140,28,PI+.3,-.3);fs(0,11)}else eyes(0,-140,55,34,look[0],look[1],blink(t+x));
 for(const k of[-1,1]){pts(mood<0?[[k*28,-208],[k*82,-188]]:[[k*28,-198],[k*82,-205]]);fs(0,11)}
 g.beginPath();if(mund>0){ell(0,-52,26+14*mund,14+34*mund);fs('#7A1F2B',9);ell(0,-52+22*mund,18+8*mund,10*mund);fs('#F27A8A',0)}else if(mood<0){g.arc(0,-28,32,PI+.3,-.3);fs(0,10)}else{g.arc(0,-75,34,.25,PI-.25);fs(0,10)}})}
function mikro(x,y,s,r=0){at(x,y,s,r,()=>{tube([[0,40],[0,210]],40,'#4B3F8F',10);ell(0,0,52,58);fs('#C9D3E6',11);for(const q of[-22,0,22]){pts([[q,-42],[q,42]]);fs(0,5);pts([[-42,q],[42,q]]);fs(0,5)}rr(-46,42,92,24,8);fs(YEL,8)})}
// Teekessel mit Gesicht, Ursprung = Boden. dampf 0..1
function kessel(x,ground,s,t,{dampf=1,mood=0,look=[0,0]}={}){at(x,ground,s,Math.sin(t*38)*.012*dampf,()=>{if(dampf>0)for(let i=0;i<5;i++){const v=cyc(t,i*.16,.8);g.globalAlpha=(1-v)*dampf;ell(285+v*190,-330-v*130,20+v*46,18+v*40);fs(WHITE,6);g.globalAlpha=1}
 tube([[150,-140],[215,-180],[262,-300]],50,'#2F8F9D',11);g.beginPath();g.arc(0,-250,150,PI*1.08,-PI*.08);fs(0,52);g.lineWidth=30;g.strokeStyle='#6B4226';g.stroke();
 g.beginPath();g.moveTo(-165,-20);g.bezierCurveTo(-230,-190,-120,-290,0,-290);g.bezierCurveTo(120,-290,230,-190,165,-20);g.quadraticCurveTo(0,20,-165,-20);g.closePath();fs('#3FB5C4',12);ell(0,-298,82,20);fs('#2F8F9D',10);ell(0,-330,22,22);fs(YEL,9);
 eyes(0,-170,60,36,look[0],look[1],blink(t));g.beginPath();if(mood>0){ell(0,-85,24,26);fs(INK,5)}else{g.arc(0,-115,32,.2,PI-.2);fs(0,10)}})}
// Stimmlippen von oben gesehen, auf 0..1 = Spalt offen
function stimmlippen(x,y,s,auf){at(x,y,s,0,()=>{ell(0,0,400,360);fs('#C94F66',14);ell(0,10,315,290);fs('#8E2F48',11);g.save();ell(0,10,315,290);g.clip();const w=8+95*auf;g.fillStyle='#2A1024';g.fillRect(-300,-300,600,640);for(const k of[-1,1]){g.beginPath();g.moveTo(k*4,-300);g.bezierCurveTo(k*(w*.5),-190,k*w,60,k*w*1.1,320);g.lineTo(k*340,320);g.lineTo(k*340,-300);g.closePath();fs('#E07A8C',12);g.beginPath();g.moveTo(k*4,-300);g.bezierCurveTo(k*(w*.5),-190,k*w,60,k*w*1.1,320);g.lineTo(k*(w*1.1+82),320);g.bezierCurveTo(k*(w+80),60,k*(w*.5+62),-170,k*4,-300);g.closePath();fs('#FFE9E4',9)}g.restore();ell(0,10,315,290);fs(0,11)})}
// Treppe aus Klaviertasten, n Stufen, Ursprung = unten links
function tastentreppe(x,ground,b,h,n,u=1){for(let i=0;i<n;i++){const s=out(pr(u*n,i*.6,1.5));if(s<=0)continue;rr(x+i*b,ground-(i+1)*h*s,b,(i+1)*h*s+10,10);fs(i%2?'#4A4270':WHITE,10)}}
// Silvesterrakete mit Gesicht, Ursprung = Mitte
function srakete(x,y,s,r=0,{c=BLUE,t=0,look=[0,-.4],mood=0,fl=1}={}){at(x,y,s,r,()=>{tube([[70,60],[70,430]],16,'#A8692F',8);if(fl>0)for(let i=0;i<9;i++){const v=cyc(t,i*.055,.5);stern(Math.sin(i*2.3)*46*v,175+v*230,(1-v)*34,i%2?YEL:ORG,t*4+i,5)}rr(-85,-140,170,300,24);fs(c,12);g.fillStyle='rgba(255,255,255,.85)';g.fillRect(-79,86,158,34);pts([[-112,-135],[0,-290],[112,-135]]);g.closePath();fs(YEL,12);
 eyes(0,-60,42,29,look[0],look[1],blink(t));g.beginPath();if(mood>0){ell(0,14,20,24);fs(INK,5)}else if(mood<0){g.arc(0,34,24,PI+.3,-.3);fs(0,9)}else{g.arc(0,-6,28,.2,PI-.2);fs(0,9)}})}
// Großer Funkenball mit Schweif, p 0..1
function funken(x,y,R,c,p,n=22){if(p<=0||p>=1)return;g.globalAlpha=Math.min(1,(1-p)*2.2);for(let k=0;k<2;k++)for(let i=0;i<n;i++){const q=i*2*PI/n+k*.14,e=out(p)*(k?.62:1)*R,a=Math.max(0,e-R*.3),d=p*p*90,X=x+Math.cos(q)*e,Y=y+Math.sin(q)*e+d;pts([[x+Math.cos(q)*a,y+Math.sin(q)*a+d*.6],[X,Y]]);fs(0,k?8:12,c);ell(X,Y,k?11:16,k?11:16);g.fillStyle=WHITE;g.fill();ell(X,Y,k?8:12,k?8:12);g.fillStyle=c;g.fill()}g.globalAlpha=1}
// Salzstreuer, Ursprung = Boden
function salz(x,ground,s,t,r=0){at(x,ground,s,r,()=>{g.beginPath();g.moveTo(-85,-190);g.lineTo(85,-190);g.lineTo(108,0);g.lineTo(-108,0);g.closePath();fs(WHITE,12);g.beginPath();g.moveTo(-90,-190);g.bezierCurveTo(-85,-300,85,-300,90,-190);g.closePath();fs('#C9D3E6',12);for(const q of[-35,0,35]){ell(q,-232-(q?0:14),8,8);fs(INK,0)}eyes(0,-115,38,25,0,-.5,blink(t));g.beginPath();g.arc(0,-72,24,.2,PI-.2);fs(0,8);text('Salz',0,-24,44)})}
// Sektflasche, Ursprung = Boden, wackel in rad; korken 0..1 fliegt nach oben
function sekt(x,ground,s,r=0,{t=0,korken=0,look=[0,0]}={}){at(x,ground,s,r,()=>{if(korken>0)for(let i=0;i<9;i++){const v=cyc(t,i*.07,.6);ell(Math.sin(i*2.1)*90*v,-560-v*190,16*(1-v)+5,16*(1-v)+5);fs(WHITE,5)}g.beginPath();g.moveTo(-105,0);g.lineTo(-105,-270);g.bezierCurveTo(-105,-370,-42,-380,-42,-460);g.lineTo(-42,-540);g.lineTo(42,-540);g.lineTo(42,-460);g.bezierCurveTo(42,-380,105,-370,105,-270);g.lineTo(105,0);g.closePath();fs('#2F8F5B',12);rr(-46,-545,92,95,12);fs(YEL,10);rr(-105,-215,210,120,6);fs(CREAM,10);eyes(0,-290,38,26,look[0],look[1],blink(t));g.beginPath();ell(0,-155,16,18);fs(INK,4);at(0,-545-korken*420,1,korken*5,()=>{rr(-34,-62,68,66,10);fs('#D9A066',10);ell(0,-68,46,26);fs('#D9A066',10)})})}
// Seit 31.12.2026: Fernsehen, Sekt, Handynetz. fernseher: Ursprung = Boden; ges=1 Gesicht auf dem Schirm, sonst f() im Schirm (-190..190, -420..-130)
function fernseher(x,ground,s,t,{ges=1,look=[0,0],mood=0,schirm='#BFE6FF',f=0,r=0}={}){at(x,ground,s,r,()=>{for(const k of[-1,1]){tube([[k*150,-70],[k*185,-8]],24,'#6B4226',9);pts([[k*20,-470],[k*130,-640]]);fs(0,13);ell(k*130,-645,17,17);fs(RED,7)}
 rr(-290,-480,580,420,44);fs('#A8692F',13);rr(-255,-445,400,345,60);fs(schirm,11);if(f){g.save();rr(-255,-445,400,345,60);g.clip();f();g.restore();rr(-255,-445,400,345,60);fs(0,11)}for(const y of[-390,-300]){ell(217,y,34,34);fs(YEL,9);pts([[217,y],[217+20*Math.sin(t*2+y),y-20*Math.cos(t*2+y)]]);fs(0,8)}for(const y of[-215,-180,-145]){pts([[190,y],[245,y]]);fs(0,8)}
 if(ges){eyes(-55,-300,70,40,look[0],look[1],blink(t));g.beginPath();if(mood>0){ell(-55,-190,34,16+36*mood);fs('#7A1F2B',9)}else{g.arc(-55,-225,42,.2,PI-.2);fs(0,11)}}})}
// Hut (Melone) und Fliege für brust(): im selben Ursprung und Maßstab wie brust zeichnen
function melone(x,y,s,r=0){at(x,y,s,r,()=>{g.beginPath();g.moveTo(-130,-235);g.bezierCurveTo(-135,-420,135,-420,130,-235);g.closePath();fs('#3A3268',12);rr(-190,-258,380,42,20);fs('#3A3268',12);pts([[-122,-282],[122,-282]]);fs(0,20,RED);for(const k of[-1,1]){pts([[0,85],[k*70,50],[k*70,125]]);g.closePath();fs(RED,10)}ell(0,87,18,20);fs(RED,8)})}
// Sofa: hinten = Lehne (vor den Figuren zeichnen), vorn = Sitz und Armlehnen (danach)
function sofa(x,ground,b,c,vorn,c2=c){if(!vorn){rr(x-b/2,ground-430,b,420,70);fs(c,13);return}rr(x-b/2+40,ground-160,b-80,130,34);fs(c2,13);for(const k of[-1,1]){rr(x+k*(b/2-35)-60,ground-290,120,280,54);fs(c,13)}}
// Britische Flagge als Wimpel, Ursprung = Mitte
function flagge(x,y,s,r=0){at(x,y,s,r,()=>{rr(-150,-95,300,190,14);fs('#2F4FB5',0);g.save();g.clip();for(const[c,w]of[[WHITE,42],[RED,16]]){for(const k of[-1,1]){pts([[-160*k,-102],[160*k,102]]);fs(0,w,c)}}for(const[c,w]of[[WHITE,66],[RED,38]]){pts([[-170,0],[170,0]]);fs(0,w,c);pts([[0,-120],[0,120]]);fs(0,w,c)}g.restore();rr(-150,-95,300,190,14);fs(0,11)})}
// Alte Fernsehkamera mit Gesicht auf Stativ, Ursprung = Boden, Objektiv zeigt nach dir
function kamera(x,ground,s,t,{dir=1,look=[0,0],mood=0,an=1}={}){at(x,ground,[s*dir,s],0,()=>{for(const k of[-1,0,1])tube([[0,-330],[k*150,-10]],24,'#8D87B8',9);for(const k of[-1,1])at(k*88-20,-690,1,t*3,()=>{ell(0,0,98,98);fs('#4B3F8F',12);for(let i=0;i<5;i++){const q=i*2*PI/5;ell(Math.cos(q)*55,Math.sin(q)*55,18,18);fs(CREAM,7)}});rr(-190,-600,360,270,36);fs(BLUE,13);pts([[165,-540],[285,-585],[285,-345],[165,-390]]);g.closePath();fs('#3B3561',12);ell(-150,-565,15,15);fs(an&&(t%1<.6)?RED:'#7A1F2B',7);at(-15,-480,[dir,1],0,()=>{eyes(0,0,58,34,look[0],look[1],blink(t));g.beginPath();if(mood>0){ell(0,75,20,22);fs(INK,5)}else{g.arc(0,48,34,.2,PI-.2);fs(0,10)}})})}
// Filmklappe, auf 0..1
function klappe(x,y,s,z1,z2,auf=0,r=0){at(x,y,s,r,()=>{rr(-190,-60,380,250,18);fs('#3A3268',12);text(z1,0,20,64,WHITE);text(z2,0,115,120,YEL);at(-185,-72,1,-auf*.5,()=>{rr(0,-58,375,58,10);fs(WHITE,11);for(let i=0;i<4;i++){pts([[30+i*90,-52],[72+i*90,-52],[52+i*90,-6],[10+i*90,-6]]);g.closePath();fs(INK,0)}})})}
// Korken als Figur, Ursprung = Mitte, breit 0..1 = aufgeplatzt
function korken(x,y,s,r=0,{t=0,look=[0,0],mood=0,breit=0,brille=0,ges=1}={}){at(x,y,s,r,()=>{const b=1+.5*breit;at(0,0,[b,1-.08*breit],0,()=>{g.beginPath();g.moveTo(-78,-40);g.lineTo(78,-40);g.lineTo(lerp(66,96,breit),165);g.lineTo(-lerp(66,96,breit),165);g.closePath();fs('#D9A066',12);g.beginPath();g.moveTo(-108,-45);g.bezierCurveTo(-125,-175,125,-175,108,-45);g.closePath();fs('#E8B87E',12);for(const[a,c]of[[-40,120],[30,95],[8,140],[-52,70],[52,60]]){ell(a,c,8,5);fs('#A8692F',0)}});
 if(ges){eyes(0,-35,44,29,look[0],look[1],!brille&&blink(t));if(brille){for(const k of[-1,1]){ell(k*46,-35,42,42);fs(0,13)}pts([[-88,-40],[-112,-48]]);fs(0,13);pts([[88,-40],[112,-48]]);fs(0,13)}g.beginPath();if(mood>0){ell(0,48,20,24);fs(INK,5)}else if(mood<0){g.arc(0,62,22,PI+.3,-.3);fs(0,9)}else{g.arc(0,25,28,.2,PI-.2);fs(0,9)}}})}
// Gas als Figur: rasende Wolke, fliegt nach rechts (r dreht)
function gas(x,y,s,r,t,{mood=0,c='#CFF3FF'}={}){at(x,y,s,r,()=>{for(let i=0;i<7;i++){const v=cyc(t,i*.06,.42),k=i%3-1;g.globalAlpha=1-v;ell(-140-v*330,k*62+12*Math.sin(t*20+i),62*(1-v)+14,46*(1-v)+12);fs(c,8);g.globalAlpha=1}g.beginPath();for(let i=0;i<=48;i++){const q=i*PI/24,R=128+13*Math.sin(q*7+t*18);g.lineTo(R*1.18*Math.cos(q),R*.92*Math.sin(q))}g.closePath();fs(c,12);at(35,0,1,-r*.6,()=>{eyes(0,-22,46,31,.9,0,0);for(const k of[-1,1]){pts([[k*18,-68],[k*78,-84]]);fs(0,13)}g.beginPath();g.moveTo(-42,32);g.quadraticCurveTo(0,44,42,32);g.quadraticCurveTo(30,80,0,80);g.quadraticCurveTo(-30,80,-42,32);fs(mood?INK:RED,9)})})}
// Mauer aus Steinen, p 0..1 = Durchbruch bei (bx,by)
function mauer(x0,y0,n,m,b,h,c,p=0,bx=0,by=0){for(let j=0;j<m;j++)for(let i=0;i<n;i++){const X=x0+i*b+(j%2?b/2:0),Y=y0+j*h,d=Math.hypot(X-bx,Y-by),k=p>0&&d<330?1-d/330:0,q=Math.atan2(Y-by,X-bx+60);at(X+k*p*(900+((i*7+j*3)%5)*140)*Math.cos(q)+k*p*500,Y+k*p*800*Math.sin(q)+k*p*p*700,1,k*p*(4+(i+j)%3*2),()=>{rr(-b/2+3,-h/2+3,b-6,h-6,8);fs((i+j)%3?c:'#D9654F',9)})}}
// Sprechblase/Nachricht als Figur, Ursprung = Mitte, w x h
function blase(x,y,s,c,txt,{w=300,h=190,ges=1,t=0,look=[0,0],mood=0,r=0,gr=54,dreh=0}={}){if(s<=0)return;at(x,y,s,r,()=>{g.beginPath();g.moveTo(-w*.28,h/2-8);g.lineTo(-w*.38,h/2+48);g.lineTo(-w*.05,h/2-8);g.closePath();fs(c,12);rr(-w/2,-h/2,w,h,46);fs(c,12);pts([[-w*.25,h/2-9],[-w*.08,h/2-9]]);fs(0,14,c);if(txt)text(txt,0,ges?-h*.24:4,gr,INK);if(ges){const Y=txt?h*.08:-h*.08;eyes(0,Y,40,24,look[0],look[1],blink(t));g.beginPath();if(mood>0){ell(0,Y+45,15,16);fs(INK,4)}else if(mood<0){g.arc(0,Y+56,18,PI+.3,-.3);fs(0,8)}else{g.arc(0,Y+30,20,.2,PI-.2);fs(0,8)}}if(dreh){g.save();g.translate(w*.5,-h*.5);ell(0,0,46,46);fs(WHITE,9);g.beginPath();g.arc(0,0,24,t*7,t*7+4.4);fs(0,11,RED);g.restore()}})}
// Handy, Ursprung = Mitte, 340x680. balken 0..5, f() zeichnet den Inhalt, ges = Gesicht
function handy(x,y,s,r=0,{t=0,balken=5,ges=0,look=[0,0],mood=0,schirm='#D9E4FA',c='#4B3F8F',f=0}={}){at(x,y,s,r,()=>{rr(-185,-355,370,710,58);fs(c,14);rr(-155,-322,310,644,36);fs(schirm,9);if(f){g.save();rr(-155,-322,310,644,36);g.clip();f();g.restore()}for(let i=0;i<5;i++){rr(30+i*22,-262-i*9,15,20+i*9,4);fs(i<balken?'#2FA85A':'#A9B4CE',4)}if(ges){eyes(0,-60,62,40,look[0],look[1],blink(t));g.beginPath();if(mood>0){ell(0,50,26,30);fs(INK,5)}else if(mood<0){g.arc(0,75,34,PI+.3,-.3);fs(0,11)}else{g.arc(0,20,38,.2,PI-.2);fs(0,11)}}})}
// Große Empfangsbalken
function balkenGross(x,ground,s,n,t=0){for(let i=0;i<5;i++){const u=cl(n-i);rr(x+(i-2.5)*110*s+8*s,ground-(90+i*85)*s,92*s,(90+i*85)*s,18*s);fs('rgba(255,255,255,.25)',12);if(u>0){const h=(90+i*85)*s*u;rr(x+(i-2.5)*110*s+8*s,ground-h,92*s,h,18*s);fs('#4DBB62',12)}}}
// Funkmast mit Gesicht, Ursprung = Boden, funk 0..1 = Wellen
function funkmast(x,ground,s,t,{look=[0,0],mood=0,funk=1,c=RED}={}){at(x,ground,s,0,()=>{if(funk>0)for(let i=0;i<3;i++){const u=(i+cyc(t,0,.9))/3;for(const k of[0,PI]){g.globalAlpha=(1-u)*funk;g.beginPath();g.arc(0,-650,90+u*230,k-.65,k+.65);fs(0,28);g.lineWidth=14;g.strokeStyle=YEL;g.stroke();g.globalAlpha=1}}
 for(let i=0;i<5;i++){const a=lerp(120,46,i/5),b=lerp(120,46,(i+1)/5),Y=-i*110,Z=Y-110;pts([[-a,Y],[b,Z]]);fs(0,13,'#8D87B8');pts([[a,Y],[-b,Z]]);fs(0,13,'#8D87B8')}for(const k of[-1,1]){tube([[k*120,0],[k*46,-550]],20,i2(k,c),9)}for(const k of[-1,1]){rr(k*92-24,-760,48,190,16);fs(WHITE,10)}ell(0,-650,86,86);fs(c,13);eyes(0,-665,33,24,look[0],look[1],blink(t));g.beginPath();if(mood>0){ell(0,-612,17,19);fs(INK,5)}else if(mood<0){g.arc(0,-598,20,PI+.3,-.3);fs(0,9)}else{g.arc(0,-628,23,.2,PI-.2);fs(0,9)}pts([[0,-736],[0,-800]]);fs(0,11)})}
function i2(k,c){return k>0?WHITE:c}
// Deckenlampe, Ursprung = Decke, L = Kabellänge, kaputt 0..1
function lampe(x,y,L,r,{an=1,s=1}={}){at(x,y,s,r,()=>{pts([[0,0],[0,L]]);fs(0,12);if(an){g.globalAlpha=.3;pts([[-90,L+110],[90,L+110],[330,L+700],[-330,L+700]]);g.closePath();g.fillStyle='#FFF3B0';g.fill();g.globalAlpha=1}ell(0,L+122,52,52);if(an)fs('#FFF3B0',10);else{g.beginPath();g.moveTo(-34,L+105);g.lineTo(-40,L+140);g.lineTo(-14,L+122);g.lineTo(2,L+150);g.lineTo(18,L+120);g.lineTo(40,L+144);g.lineTo(34,L+105);g.closePath();fs('#C9D3E6',8)}g.beginPath();g.moveTo(-140,L+118);g.bezierCurveTo(-120,L-20,120,L-20,140,L+118);g.closePath();fs(ORG,12)})}
// Seit 01.01.2027: Skiflug, Vorsätze, Klötzchenspiel.
// flieger: Skispringer in der Luft mit großem Gesicht, fliegt nach rechts, Ursprung = Hüfte. arm 0 = angelegt, 1 = rudert; v = Zittern
function flieger(x,y,s,r=0,t=0,{anzug=RED,ski=YEL,haut=SKIN,look=[.6,.6],mood=0,arm=0}={}){at(x,y,s,r,()=>{const w=Math.sin(t*16)*arm;tube([[-225,118],[215,62],[290,20]],26,'#D98A00',10);tube([[-70,92],[30,0]],50,'#B82F26',10);tube([[-250,150],[215,98],[300,48]],30,ski,11);tube([[-60,118],[0,40],[50,-20]],58,anzug,11);rr(-102,92,84,50,16);fs('#3B3561',10);
 tube([[60,-30],[150,-120]],104,anzug,12);if(arm>0){tube([[150,-140],[70,-215-w*40],[20,-300-w*90]],36,anzug,10);ell(14,-312-w*94,27,27);fs(YEL,9);tube([[165,-95],[255,-30+w*30],[330,-80+w*80]],36,anzug,10);ell(338,-86+w*84,27,27);fs(YEL,9)}else{tube([[150,-150],[55,-95],[-45,-25]],36,anzug,10);ell(-52,-20,26,26);fs(YEL,9)}
 at(232,-205,1,-r*.6,()=>{ell(0,0,104,104);fs(WHITE,12);g.beginPath();g.ellipse(12,16,80,76,0,0,7);fs(haut,9);rr(-82,-92,176,48,22);fs('#8FD6FF',10);eyes(14,4,36,25,look[0],look[1],mood>0?0:blink(t));g.beginPath();if(mood>0){ell(14,56,17+6*mood,22*mood);fs('#7A1F2B',7)}else{g.arc(14,42,22,.2,PI-.2);fs(0,8)}})})}
// Hang mit Kurve h(x) und Tannen davor; tanne = Ursprung Boden
function tanne(x,ground,s,schnee=1){at(x,ground,s,0,()=>{rr(-16,-40,32,44,4);fs('#6B4226',9);for(let i=0;i<3;i++){const y=-36-i*72,b=100-i*24;pts([[-b,y],[0,y-120],[b,y]]);g.closePath();fs('#2F8F5B',10);if(schnee){pts([[-b*.42,y-70],[0,y-120],[b*.42,y-70],[0,y-84]]);g.closePath();fs(WHITE,6)}}})}
// Bein mit Knie-Gesicht von vorn, Ursprung = Fuß
function kniebein(x,ground,s,t,{c=RED,mood=-1,look=[0,-.3],zitter=1}={}){const w=Math.sin(t*31+x)*9*zitter;at(x,ground,s,0,()=>{tube([[w*.2,-760],[w,-430]],150,c,13);tube([[w,-430],[0,-70]],124,c,13);rr(-92,-120,184,120,34);fs('#3B3561',13);ell(w,-420,118,118);fs('#FF7B70',13);eyes(w,-440,42,30,look[0],look[1],0);g.beginPath();if(mood<0){g.moveTo(w-44,-366);for(let i=0;i<6;i++)g.lineTo(w-44+i*18,-366+(i%2?-14:6));fs(0,10)}else{g.arc(w,-390,30,.2,PI-.2);fs(0,10)}for(let i=0;i<3&&mood<0;i++){const v=cyc(t,i*.24,.7);ell(w+(i%2?-1:1)*(140+v*50),-490+v*130,12,18);fs('#8FD6FF',7)}})}
// Hochhaus mit n Stockwerken (je 100 hoch), Ursprung = Boden
function hochhaus(x,ground,s,n,c='#C9B8FF',t=0){at(x,ground,s,0,()=>{for(let i=0;i<Math.ceil(n);i++){const h=cl(n-i)*100;rr(-130,-i*100-h,260,h,4);fs(c,10);if(h>70)for(const k of[-75,0,75]){rr(k-24,-i*100-76,48,52,6);fs((i*3+k+75)%4?YEL:'#4B4390',7)}}rr(-150,-n*100-26,300,30,8);fs('#4B4390',10)})}
// Giraffe, schaut nach rechts, Ursprung = Boden, Scheitel bei etwa -900
function giraffe(x,ground,s,t,{look=[.7,-.2],mood=0}={}){const w=Math.sin(t*3)*12,F='#F6B93B',D='#A85F2E';at(x,ground,s,0,()=>{for(const k of[-150,-95,55,110])tube([[k,-300],[k,-20]],40,F,10),rr(k-28,-36,56,38,10),fs('#6B4226',9);tube([[-190,-370],[-245,-250+w]],14,D,8);g.beginPath();g.moveTo(-200,-300);g.bezierCurveTo(-220,-430,-60,-460,40,-450);g.bezierCurveTo(90,-560,110,-680,120+w,-800);g.lineTo(205+w,-790);g.bezierCurveTo(200,-620,190,-420,150,-300);g.bezierCurveTo(40,-250,-110,-250,-200,-300);g.closePath();fs(F,12);g.save();g.clip();for(const[a,b,q]of[[-130,-350,46],[-40,-390,42],[50,-330,44],[110,-440,38],[-90,-280,30],[130,-540,34],[150,-630,28],[165,-715,24],[10,-290,30]]){g.beginPath();for(let i=0;i<6;i++)g.lineTo(a+q*Math.cos(i*PI/3+a),b+q*Math.sin(i*PI/3+a));g.closePath();fs(D,0)}g.restore();
 at(165+w,-815,1,0,()=>{for(const k of[-34,18]){pts([[k,-60],[k-4,-120]]);fs(0,15,D);ell(k-4,-126,17,17);fs(D,8)}ell(-72,-42,40,18,.4);fs(F,9);g.beginPath();g.moveTo(-60,-50);g.bezierCurveTo(-30,-95,60,-85,85,-30);g.bezierCurveTo(150,-20,165,40,120,55);g.bezierCurveTo(40,75,-60,60,-60,-50);g.closePath();fs(F,11);eyes(14,-28,30,24,look[0],look[1],blink(t));ell(122,2,6,8);g.fillStyle=INK;g.fill();g.beginPath();if(mood>0){ell(92,38,15,13);fs(INK,4)}else{g.arc(88,22,24,.3,PI-.5);fs(0,8)}})})}
// Bett von vorn: erst bett(0), dann Kopf, dann bett(1) = Decke. Ursprung = Boden Mitte
function bett(x,ground,s,vorn,c=BLUE,t=0){at(x,ground,s,0,()=>{if(!vorn){rr(-400,-640,800,640,60);fs('#8A5A34',14);rr(-290,-520,580,260,90);fs(WHITE,12);return}g.beginPath();g.moveTo(-385,0);g.lineTo(-375,-240);g.quadraticCurveTo(-190,-320-6*Math.sin(t*2),0,-290);g.quadraticCurveTo(190,-320+6*Math.sin(t*2),375,-240);g.lineTo(385,0);g.closePath();fs(c,14);g.beginPath();g.moveTo(-376,-225);g.quadraticCurveTo(-190,-305,0,-275);g.quadraticCurveTo(190,-305,376,-225);fs(0,62);g.lineWidth=40;g.strokeStyle=WHITE;g.stroke();for(const[a,b]of[[-250,-120],[-90,-70],[80,-140],[240,-80]])stern(a,b,32,YEL,a,7)})}
// Kopf allein (liegt auf dem Kissen), Ursprung = Mitte
function kopf(x,y,s,t,{haut=SKIN,haar='#6B4226',look=[0,0],mood=0,zu=0,r=0,licht=0}={}){at(x,y,s,r,()=>{ell(0,0,145,150);fs(haut,12);if(licht>0){g.save();ell(0,0,140,145);g.clip();g.globalAlpha=licht*.45;ell(0,120,190,170);g.fillStyle='#8FE0FF';g.fill();g.restore()}g.beginPath();g.moveTo(-150,-10);g.bezierCurveTo(-180,-215,180,-215,150,-10);g.bezierCurveTo(90,-105,-50,-115,-150,-10);g.closePath();fs(haar,11);if(zu)for(const k of[-1,1]){g.beginPath();g.arc(k*55,0,28,.3,PI-.3);fs(0,11)}else eyes(0,0,55,36,look[0],look[1],blink(t));g.beginPath();if(mood>0){ell(0,82,20*mood+6,24*mood);fs('#7A1F2B',8)}else if(mood<0){g.arc(0,106,30,PI+.3,-.3);fs(0,10)}else{g.arc(0,58,34,.25,PI-.25);fs(0,10)}})}
// Wort als sturer Kasten mit Gesicht und verschränkten Armen, Ursprung = Boden
function wort(x,ground,s,txt,c,t,{w=420,mood=-1,look=[0,0],arme=1}={}){if(s<=0)return;at(x,ground,s,Math.sin(t*6+x)*.02,()=>{for(const k of[-1,1]){tube([[k*w*.25,-60],[k*w*.25,-10]],34,c,10);ell(k*w*.25+k*8,-6,42,20);fs(INK,0)}rr(-w/2,-440,w,390,44);fs(c,14);text(txt,0,-345,w>450?118:140,WHITE,{st:22});eyes(0,-225,52,34,look[0],look[1],blink(t));for(const k of[-1,1]){pts(mood<0?[[k*18,-262],[k*92,-285]]:[[k*24,-280],[k*88,-284]]);fs(0,16)}g.beginPath();if(mood<0){g.arc(0,-138,30,PI+.3,-.3);fs(0,11)}else{g.arc(0,-175,34,.2,PI-.2);fs(0,11)}if(arme){tube([[-w/2-6,-170],[-60,-95],[90,-118]],34,c,10);tube([[w/2+6,-170],[60,-92],[-95,-112]],34,c,10)}})}
// Buch mit Gesicht, Ursprung = Mitte, auf 0..1 aufgeklappt
function buch(x,y,s,r,t,{c='#4DBB62',look=[0,0],auf=1}={}){at(x,y,s,r,()=>{const b=lerp(120,230,auf);for(const k of[-1,1]){g.beginPath();g.moveTo(0,-130);g.quadraticCurveTo(k*b*.5,-175,k*b,-140);g.lineTo(k*b,150);g.quadraticCurveTo(k*b*.5,115,0,160);g.closePath();fs(c,13)}eyes(0,-20,58,36,look[0],look[1],blink(t));g.beginPath();g.arc(0,40,36,.1,PI-.1);g.closePath();fs(WHITE,9);pts([[0,-128],[0,-70]]);fs(0,9)})}
// Klötzchen aus Zellen, Z = Liste [Spalte, Reihe], q = Zellgröße; ges = Gesicht in Zelle 0
function klotz(x,y,q,Z,c,{t=0,ges=0,r=0,look=[0,1],mood=0,lw=9}={}){at(x,y,1,r,()=>{for(const[a,b]of Z){rr(a*q-q/2,b*q-q/2,q,q,q*.16);fs(c,lw);g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.roundRect(a*q-q*.34,b*q-q*.34,q*.5,q*.13,q*.06);g.fill()}if(ges){const e=q*.2;eyes(0,0,e,q*.15,look[0],look[1],blink(t+x));g.beginPath();if(mood>0){ell(0,q*.27,q*.09,q*.1);fs(INK,3)}else{g.arc(0,q*.17,q*.12,.2,PI-.2);fs(0,Math.max(4,q*.05))}}})}
const KZ=[[[0,0],[1,0],[0,1]],[[0,0],[0,1],[0,2]],[[0,0],[1,0]],[[0,0],[1,0],[2,0],[1,1],[1,2]],[[0,0],[1,0],[0,1],[1,1],[0,2]]],KC=[RED,YEL,'#4DBB62',BLUE,'#FF9ECF',ORG,'#3FB5C4'];
// Spielgerät von vorn, eigenes Design, Ursprung = Mitte
function gamepad(x,y,s,r,t,{c='#8D87B8',links=0,rechts=0}={}){at(x,y,s,r,()=>{rr(-370,-165,740,330,120);fs(c,15);rr(-95,-95,190,120,24);fs('#4B3F8F',11);for(const k of[-1,1]){rr(k*45-28,-50,56,26,13);fs(WHITE,7)}at(-235,0,1-.06*links,0,()=>{rr(-92,-32,184,64,14);fs(INK,0);rr(-32,-92,64,184,14);fs(INK,0);rr(-84,-24,168,48,10);g.fillStyle='#4B3F8F';g.fill();rr(-24,-84,48,168,10);g.fill()});for(const[a,b,f]of[[185,35,RED],[275,-30,YEL]]){ell(a,b,48,48);fs(f,11)}})}
// Rechenchip als Figur, Ursprung = Mitte
function chip(x,y,s,t,{mood=0,look=[0,0],r=0,c='#2F7F6B',aus=0}={}){at(x,y,s,r,()=>{for(let i=-2;i<3;i++)for(const k of[-1,1]){pts([[k*165,i*62],[k*225,i*62]]);fs(0,30);pts([[k*165,i*62],[k*225,i*62]]);fs(0,13,'#C9D3E6')}rr(-180,-180,360,360,34);fs(aus?'#6A6399':c,14);ell(-130,-130,16,16);fs(YEL,7);if(aus){for(const k of[-1,1]){pts([[k*65-30,-60],[k*65+30,0]]);fs(0,15);pts([[k*65+30,-60],[k*65-30,0]]);fs(0,15)}g.beginPath();g.arc(0,105,38,PI+.3,-.3);fs(0,13)}else{eyes(0,-30,66,44,look[0],look[1],0);g.beginPath();if(mood<0){g.moveTo(-60,80);for(let i=0;i<7;i++)g.lineTo(-60+i*20,80+(i%2?-16:8));fs(0,11)}else{g.arc(0,50,38,.2,PI-.2);fs(0,11)}}})}
// Kopfhörer passend zu kopf() und brust(): gleicher Maßstab, Ursprung = Kopfmitte
function kopfhoerer(x,y,s,r=0,c=BLUE){at(x,y,s,r,()=>{g.beginPath();g.arc(0,-10,172,PI*1.02,-PI*.02);fs(0,44);g.lineWidth=22;g.strokeStyle=c;g.stroke();for(const k of[-1,1]){rr(k*165-34,-50,68,120,30);fs(c,12)}})}
// Seit 02.01.2027: Anzeigetafel mit Gesicht, Käfig, Pechzahl, Katze, Hund, Haar mit Muskel, Auto von der Seite, Speichenrad.
// anzeige: Ursprung = Mitte, 440x330
function anzeige(x,y,s,zahl,c,t,{mood=0,look=[0,0],r=0,zc=WHITE,ges=1}={}){if(s<=0)return;at(x,y,s,r,()=>{for(const k of[-1,1])tube([[k*120,-160],[k*120,-215]],16,'#8D87B8',8);rr(-235,-175,470,350,46);fs(c,15);rr(-195,-140,390,ges?180:280,26);fs('#1F1A3D',9);text(zahl,0,ges?-45:5,ges?165:200,zc);if(ges){eyes(0,88,70,30,look[0],look[1],blink(t));g.beginPath();if(mood>0){ell(0,135,17,18);fs(INK,4)}else if(mood<0){g.arc(0,148,22,PI+.3,-.3);fs(0,9)}else{g.arc(0,110,26,.2,PI-.2);fs(0,9)}}})}
// kaefig: Ursprung = Mitte, b x h
function kaefig(x,y,b,h,r=0){at(x,y,1,r,()=>{for(let i=0;i<5;i++){const q=-b/2+22+i*(b-44)/4+(i==2?0:0);if(i==2)continue;pts([[q,-h/2+20],[q,h/2-20]]);fs(0,34);pts([[q,-h/2+20],[q,h/2-20]]);fs(0,16,'#C9D3E6')}for(const k of[-1,1]){rr(-b/2,k*h/2-26,b,52,18);fs('#8D87B8',12)}})}
// Zahl als kleiner Kobold, Ursprung = Mitte
function pechzahl(x,y,s,z,c,t,{r=0,look=[0,0]}={}){if(s<=0)return;at(x,y,s,r+.08*Math.sin(t*6+x),()=>{for(const k of[-1,1]){pts([[k*38,-92],[k*98,-165],[k*96,-62]]);g.closePath();fs(c,12)}ell(0,0,125,122);fs(c,13);eyes(0,-38,40,27,look[0],look[1],0);for(const k of[-1,1]){pts([[k*14,-74],[k*72,-96]]);fs(0,13)}text(zahl2(z),0,48,88,WHITE,{st:16})})}
const zahl2=z=>''+z;
// Katze sitzend von vorn, puff 0..1 = Fell aufgestellt. Ursprung = Boden
function katze(x,ground,s,t,{puff=0,look=[0,0],mood=0,c=ORG,c2='#FFD9A8'}={}){at(x,ground,s,0,()=>{const F=(cx,cy,a,b,n,l)=>{g.beginPath();for(let i=0;i<=n*2;i++){const q=i*PI/n-PI/2,k=i%2?1:1+l*puff*(1+.12*Math.sin(t*19+i));g.lineTo(cx+Math.cos(q)*a*k*(1+.22*puff),cy+Math.sin(q)*b*k*(1+.16*puff))}g.closePath();fs(c,13)};ell(0,6,190*(1+.3*puff),20);g.fillStyle='rgba(31,26,61,.22)';g.fill();
 const w=Math.sin(t*3)*16*(1-puff),T=[[120,-60],[215+30*puff,-90],[250+40*puff,-210-60*puff],[215+w+30*puff,-330-110*puff]];tube(T,44+62*puff,c,13);if(puff>.3)for(let i=0;i<9;i++){const u=i/8*2.999,j=Math.floor(u),v=u-j,X=lerp(T[j][0],T[j+1][0],v),Y=lerp(T[j][1],T[j+1][1],v);for(const k of[-1,1]){pts([[X+k*48*puff,Y-16],[X+k*92*puff,Y-26],[X+k*48*puff,Y+16]]);g.closePath();fs(c,9)}}
 F(0,-165,140,170,15,.2);ell(0,-120,78,100);fs(c2,0);for(const k of[-1,1]){ell(k*58,-14,52,26);fs(c2,10)}
 const hy=-395-40*puff;for(const k of[-1,1]){pts([[k*45,hy-75],[k*128,hy-195],[k*138,hy-35]]);g.closePath();fs(c,13);pts([[k*78,hy-88],[k*116,hy-150],[k*118,hy-62]]);g.closePath();fs('#F2A68C',0)}
 F(0,hy,142,122,15,.17);ell(0,hy+48,66,44);fs(c2,0);eyes(0,hy-16,58,36,look[0],look[1],mood?0:blink(t));pts([[-13,hy+28],[13,hy+28],[0,hy+43]]);g.closePath();fs('#F2788A',7);for(const k of[-1,1])for(const q of[-8,16]){pts([[k*62,hy+42+q*.4],[k*165,hy+34+q]]);fs(0,6)}g.beginPath();if(mood){ell(0,hy+72,24,20);fs('#7A1F2B',8);for(const k of[-1,1]){pts([[k*15-6,hy+56],[k*15+6,hy+56],[k*15,hy+72]]);g.closePath();fs(WHITE,3)}for(const k of[-1,1]){pts([[k*24,hy-62],[k*88,hy-86]]);fs(0,12)}}else{for(const k of[-1,1]){g.beginPath();g.arc(k*15,hy+48,15,.1,PI-.1);fs(0,7)}}})}
// Hund von vorn, Ursprung = Boden
function hund(x,ground,s,t,{look=[0,0],mood=0,r=0,c='#A9785A'}={}){at(x,ground,s,r,()=>{ell(0,6,150,18);g.fillStyle='rgba(31,26,61,.22)';g.fill();const w=Math.sin(t*14)*26;tube([[90,-120],[170,-190],[185+w,-260]],26,c,11);g.beginPath();g.moveTo(-105,0);g.bezierCurveTo(-140,-170,-90,-270,0,-270);g.bezierCurveTo(90,-270,140,-170,105,0);g.closePath();fs(c,13);ell(0,-90,58,80);fs('#F3DEC4',0);for(const k of[-1,1]){ell(k*62,-12,50,26);fs('#F3DEC4',10)}
 rr(-122,-455,244,210,92);fs(c,13);for(const k of[-1,1]){g.beginPath();g.moveTo(k*85,-440);g.bezierCurveTo(k*190,-450,k*195,-300,k*150,-270);g.bezierCurveTo(k*105,-290,k*110,-370,k*85,-440);g.closePath();fs('#7A4E33',12)}ell(0,-296,76,54);fs('#F3DEC4',10);ell(0,-328,30,21);fs(INK,0);eyes(0,-385,50,31,look[0],look[1],mood?0:blink(t));g.beginPath();if(mood>0){ell(0,-275,24,22);fs('#7A1F2B',8)}else{g.arc(0,-302,28,.2,PI-.2);fs(0,9)}tube([[-88,-246],[88,-246]],22,RED,9);ell(0,-226,18,20);fs(YEL,8)})}
// Haar in der Haut: u 0 = liegt, 1 = steht; Muskel als Figur zieht rechts unten. Ursprung = Hautoberfläche
function haarmuskel(x,y,s,u,t,{look=[-.6,-.7]}={}){at(x,y,s,0,()=>{const a=lerp(-1.05,-.12,u),B=[-20-60*(1-u)*.2,330],L=350;ell(B[0]+6,B[1]+6,58,64);fs('#C2604A',12);pts([[B[0],B[1]],[lerp(-70,-8,u)+20,0],[lerp(-70,-8,u)+20+Math.sin(a)*L,-Math.cos(a)*L]]);fs(0,52);pts([[B[0],B[1]],[lerp(-70,-8,u)+20,0],[lerp(-70,-8,u)+20+Math.sin(a)*L,-Math.cos(a)*L]]);fs(0,28,'#8A5A34');
 const m=[lerp(330,255,u),lerp(95,130,u)],w=u>.05&&u<.99?Math.sin(t*40)*4:0;tube([[B[0]+40,B[1]-25],[m[0]-60,m[1]+75],[m[0]+30,m[1]-40]],lerp(50,92,u),RED,13);at(m[0]-8+w,m[1]+26,1,0,()=>{eyes(0,0,40,29,look[0],look[1],0);g.beginPath();if(u>.05&&u<.99){rr(-30,40,60,26,8);fs(WHITE,8);pts([[0,42],[0,64]]);fs(0,5)}else{g.arc(0,36,24,.2,PI-.2);fs(0,9)}})})}
// Speichenrad mit n Speichen, w = Drehwinkel, rot = eine Speiche markiert
function rad(x,y,R,w,{n=5,rot=0,reif='#3A3268',c='#E6EAF5',ges=0,t=0,look=[0,0],mood=0}={}){at(x,y,R/100,0,()=>{const lw=Math.max(8,1000/R);ell(0,0,100,100);fs(reif,lw);ell(0,0,74,74);fs('#8D87B8',lw*.8);for(let i=0;i<n;i++){const q=w+i*2*PI/n-PI/2;pts([[0,0],[Math.cos(q)*70,Math.sin(q)*70]]);fs(0,24);pts([[0,0],[Math.cos(q)*67,Math.sin(q)*67]]);fs(0,13,rot&&!i?RED:c)}ell(0,0,74,74);fs(0,lw*.8);ell(0,0,ges?40:20,ges?40:20);fs(YEL,lw*.8);if(ges){eyes(0,-7,16,10,look[0],look[1],blink(t));g.beginPath();if(mood>0){ell(0,18,7,8);fs(INK,2)}else{g.arc(0,10,11,.2,PI-.2);fs(0,4)}}})}
// Auto von der Seite, fährt nach rechts, Ursprung = Boden Mitte, w = Radwinkel, fahrer() zeichnet im Fenster
function auto(x,ground,s,w,t,{c=RED,r=0,mood=0,look=[.8,0],n=5,panne=0}={}){at(x,ground,s,0,()=>{ell(0,4,430,24);g.fillStyle='rgba(31,26,61,.25)';g.fill();const b=Math.sin(t*31)*4;at(0,b-10,1,r,()=>{g.beginPath();g.moveTo(-210,-250);g.bezierCurveTo(-190,-410,-120,-430,-20,-430);g.bezierCurveTo(90,-430,150,-370,200,-250);g.closePath();fs(c,14);g.beginPath();g.moveTo(-165,-255);g.bezierCurveTo(-150,-370,-110,-390,-20,-390);g.bezierCurveTo(70,-390,110,-345,150,-255);g.closePath();fs('#BFE6FF',11);
 g.save();g.beginPath();g.rect(-170,-400,330,148);g.clip();kopf(10,-290,.52,t,{look,mood,haar:'#3B2A1E'});g.restore();
 g.beginPath();g.moveTo(-420,-70);g.lineTo(-420,-190);g.quadraticCurveTo(-410,-255,-330,-262);g.lineTo(220,-262);g.bezierCurveTo(330,-255,420,-220,425,-150);g.lineTo(425,-70);g.closePath();fs(c,14);pts([[-405,-150],[415,-150]]);fs(0,20,WHITE);ell(395,-185,25,30);fs('#FFF3B0',10);rr(-430,-215,34,54,10);fs(ORG,9);pts([[-30,-255],[-30,-85]]);fs(0,8)});
 for(const k of[-265,255]){g.beginPath();g.arc(k,-85,112,PI,0);g.closePath();fs(INK,0);rad(k,-92,92,w,{n})}})}

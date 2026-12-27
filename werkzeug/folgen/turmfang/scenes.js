let T,S;
async function setup(){T=await(await fetch('folgen/turmfang/timing.json')).json();S=T.map(x=>x.start);captions(T,[]);
 SC=[{a:0,f:hook},{a:S[2]-.2,f:news},{a:S[3]-.2,f:bauch},{a:S[5]-.2,f:flip},{a:S[6]-.15,f:fang},{a:S[8]-.25,f:halt},{a:S[9]-.15,f:pot},{a:S[10]-.2,f:beine},{a:S[12]-.2,f:ende}]}
function hook(t){bg(BLUE);strahlen('#6A89FF',t);wolke(150+t*9,560,.9);wolke(960-t*8,880,.8);boden(1190,'#3F55C4');
 text('Wie fängt ein Turm',540,215,104,WHITE,{st:24});text('eine Rakete?',540,335,118,YEL,{st:26});
 const u=out(pr(t,-.5,2.6)),y=lerp(470,905,u)+10*Math.sin(t*4),x=lerp(980,540,u);
 turm(540,1188,.8,{t,look:[cl((x-540)/250,-1,1),u<.8?0:.8],mood:t<S[1]?1:0,h:640});
 rakete(x,y,.66,lerp(.55,0,u)+Math.sin(t*3)*.03,{fl:1,t,typ:'schiff',look:[-.5,.6],mood:1});
 turm(540,1188,.8,{t,zu:.35*pop(t,S[1]+.3)*(1+.3*Math.sin(t*7)),vorn:1,h:640});
 for(let i=0;i<6;i++){const v=cyc(t,i*.13,.8);ell(x+(i-2.5)*60*v*1.5,1175-v*20,20+v*32,14+v*22);g.globalAlpha=(1-v)*u;g.fillStyle=WHITE;g.fill();g.globalAlpha=1}
 if(t>S[1]+1.3)text('?',880,560,240,YEL,{s:pop(t,S[1]+1.3),st:34,r:.15})}
function news(t){bg(YEL);strahlen('#FFD15A',t);boden(1190,'#F2A516');const a=S[2],sp=io(pr(t,a+1.2,.7));
 tag('22. Dezember 2026',540,235,74,INK,WHITE,pop(t,a+.25),-.02);
 const v=pr(t,a+2.0,.6),dn=1-(1-v)**2,yy=lerp(780,790,dn);
 const L=lerp(540,290,sp),R=lerp(540,790,sp),dy=(1-sp);
 for(const x of[290,790])if(sp>.6)turm(x,1188,.62*pop(t,a+1.6),{t,h:720,look:[0,.8]});
 rakete(L,lerp(945,890,sp),.62,0,{typ:'unten',t,fl:sp<1?1:.6*(1-v),look:[1,0]});rakete(R,lerp(612,890,sp),.62,0,{t,fl:sp>0&&v<1?1:0,look:[-1,0]});
 for(const x of[290,790])if(sp>.6)turm(x,1188,.62*pop(t,a+1.6),{t,vorn:1,zu:v,h:720,ay:435});
 tag('Unterteil',290,400,58,WHITE,INK,pop(t,a+2.5),-.04);tag('Oberteil',790,400,58,WHITE,INK,pop(t,a+2.85),.04);
 for(const[x,b]of[[290,3.15],[790,3.5]]){const s=pop(t,a+b);if(s>0)at(x+150,1060,s,0,()=>{ell(0,0,68,68);fs('#4DBB62',11);pts([[-30,2],[-8,28],[34,-26]]);fs(0,20,WHITE)})}}
function bauch(t){const a=S[3],u=io(pr(t,a+1.55,1.3)),w=pr(t,S[4]-.1,.5);const c=g.createLinearGradient(0,0,0,1300);const m=(p,q)=>`rgb(${p.map((z,i)=>Math.round(lerp(z,q[i],u))).join()})`;c.addColorStop(0,m([24,18,52],[60,44,120]));c.addColorStop(1,m([42,35,80],[255,140,70]));g.fillStyle=c;g.fillRect(0,0,W,H);
 g.globalAlpha=1-u*.7;sterne(t);g.globalAlpha=1;
 ell(540,lerp(2420,2520,u),1500,1300);fs('#3E8FE0',14);g.save();g.clip();for(const[x,y]of[[180,1240],[620,1330],[950,1280]]){ell(x,y+u*100,190,60,.1);g.fillStyle='#5CC27A';g.fill()}g.restore();
 const X=540+12*Math.sin(t*2),Y=lerp(690,760,u)+(w>0?6*Math.sin(t*50)*(1-w*.3):0),r=lerp(PI*.12,PI/2,io(pr(t,a+1.0,1)))+Math.sin(t*2.5)*.04;
 if(u>.4){g.globalAlpha=pr(u,.4,.6);for(let i=4;i>=1;i--){ell(X,Y+95+i*6,360+i*28,70+i*26);g.fillStyle=['','rgba(255,240,150,.75)','rgba(255,197,46,.55)','rgba(255,122,26,.5)','rgba(239,65,54,.35)'][i];g.fill()}g.globalAlpha=1;
  for(let i=0;i<14;i++){const v=cyc(t,i*.11,.55),x=80+i*71;pts([[x,1220-v*1000],[x,1220-v*1000-150]]);g.globalAlpha=.75*Math.sin(v*PI);fs(0,10,WHITE);g.globalAlpha=1}}
 rakete(X,Y,.95,r,{t,look:[.4,0],mood:u>.5?1:0});
 tag('Aus dem All',540,250,80,WHITE,INK,t<a+1.5?pop(t,a+.3):0,-.03);tag('Bauchklatscher!',540,250,96,YEL,INK,t<S[4]-.1?pop(t,a+2.2):0,-.03);tag('Luft = Bremse',540,250,100,ORG,WHITE,pop(t,S[4]+.35),.02);
 for(const k of[-1,1])arrow(540+k*330,1080,190,PI,WHITE,pop(t,S[4]+.55)*(1+.08*Math.sin(t*12)))}
function flip(t){bg('#8FD6FF');strahlen('#9EDCFF',t);wolke(170,430-60*pr(t,S[5],3),.9);wolke(930,560-70*pr(t,S[5],3),.8);boden(1190,'#3F9BD6');const a=S[5],f=pr(t,a+1.15,.2),r=io(pr(t,a+1.5,1.4));
 turm(815,1188,.58,{t,look:[-1,-.5],h:640,mood:1});turm(815,1188,.58,{t,vorn:1,h:640,zu:0});
 const X=lerp(300,350,r),Y=lerp(520,840,out(pr(t,a-.2,3.2)));
 rakete(X,Y,.8,lerp(PI/2,0,r)-Math.sin(r*PI*2)*.1,{t,fl:f,look:[.6,0],mood:f&&r<1?1:0});
 tag('3 Triebwerke',540,240,92,RED,WHITE,t<a+2.6?pop(t,a+1.3):0,-.03);tag('Aufrecht!',540,240,104,YEL,INK,pop(t,a+2.6),.02);
 for(let i=0;i<3;i++)if(t<a+2.6){const s=pop(t,a+1.3+i*.12);if(s>0)at(420+i*120,385,s,0,()=>{g.beginPath();g.moveTo(0,-50);g.quadraticCurveTo(55,10,0,48);g.quadraticCurveTo(-55,10,0,-50);fs(ORG,9)})}}
function fang(t){const a=S[6],b=S[7];bg(MINT);strahlen('#B7EDD0',t);boden(1190,'#5FB88A');const z=io(pr(t,a+.3,.75)),sq=t>b+.15&&t<b+1.25?Math.sin(pr(t,b+.15,1.1)*PI):0;
 turm(540,1188,1.02,{t,h:640,look:[0,1],mood:sq>.2?1:0});
 at(540,870+(1-z)*8*Math.sin(t*6),[1-.32*sq,1+.12*sq],0,()=>rakete(0,0,.86,0,{t,fl:1-z,mood:sq>.2?-1:0,halt:0,look:[0,sq?-.5:0]}));
 const q=1+.18*sq;at(540,1188,1,0,()=>{turm(0,0,1.02,{t,vorn:1,zu:z*q,h:640,ay:345})});
 tag('Und zu!',540,260,100,YEL,INK,t<b-.1?pop(t,a+.75):0,-.03);
 tag('Quetschen?',540,250,100,WHITE,INK,pop(t,b+.1),-.02);const s=pop(t,b+1.15);if(s>0)at(540,250,s,0,()=>{for(const k of[-1,1]){pts([[-330,k*70],[330,-k*70]]);fs(0,32);pts([[-330,k*70],[330,-k*70]]);fs(0,14,RED)}})}
function halt(t){const a=S[8];bg('#2A2350');strahlen('#322A5E',t);const h=pop(t,a+.75),dn=io(pr(t,a+1.45,.5));
 // Nahaufnahme
 const y=lerp(740,790,dn),k0=1.38;rakete(540,y,k0,0,{t,halt:h,look:[Math.sin(t*2.4),.7]});
 const ly=790-42*k0+30;for(const k of[-1,1])at(540+k*lerp(700,192,io(pr(t,a+.9,.55))),ly+4,1,0,()=>{rr(k>0?-52:-560,0,612,92,20);fs(ORG,12);for(let i=0;i<4;i++){pts([[k*(80+i*110),12],[k*(150+i*110),80]]);fs(0,12,'#D95B00')}});
 for(const k of[-1,1])if(h>0){const v=cyc(t,a+.75,.9);g.beginPath();g.arc(540+k*165,ly-30,60+60*v,0,7);g.globalAlpha=1-v;fs(0,12,YEL);g.globalAlpha=1}
 tag('Haltepunkte',540,195,100,YEL,INK,pop(t,a+1.3),-.02)}
function pot(t){const a=S[9];bg('#FFD9C7');strahlen('#FFE3D5',t);boden(1190,'#E07A5F');
 const u=io(pr(t,a+.75,.5)),l=Math.sin(t*3)*10;
 // links Rakete an Armen, rechts Topf an Händen
 at(lerp(540,280,u),0,1,0,()=>{turm(0,1188,.7,{t,h:720,look:[1,.3]});rakete(0,865+l,.62,0,{t,halt:1,look:[1,0]});at(0,l,1,0,()=>turm(0,1188,.7,{t,vorn:1,zu:1,ay:445,h:720}))});
 const s=pop(t,a+.95);if(s>0)at(815,930+l,s*.86,0,()=>{topf(0,130,.72,{t,look:[-1,0]});for(const k of[-1,1])at(k*166,18,1,0,()=>{tube([[k*42,300],[k*40,60]],62,BLUE);rr(k>0?-34:-46,-14,80,78,26);fs(SKIN,10);for(const q of[-14,10])tube([[q,-2],[q,-26]],17,SKIN,7)})});
 text('=',535,900,150,INK,{s:pop(t,a+1.3)});tag('Gleicher Trick!',540,250,100,YEL,INK,pop(t,a+1.55),-.03)}
function kiste(x,y,s,c,r=0){at(x,y,s,r,()=>{rr(-58,-58,116,116,12);fs(c,10);pts([[-58,0],[58,0]]);fs(0,8);rr(-16,-16,32,32,6);fs(YEL,7)})}
function beine(t){const a=S[10],b=S[11];bg('#C9B8FF');strahlen('#D4C6FF',t);boden(1190,'#7A5AC8');const off=pr(t,a+2.35,.8),up=t>b?1:0;
 const X=540,Y=lerp(880,760,io(pr(t,a+2.5,.6)))+(off>0?8*Math.sin(t*4):0);
 if(off<1)at(0,0,1,0,()=>{rakete(X,Y+ (off>0?0:4*Math.sin(t*20)),.92,0,{t,beine:off>0?0:pop(t,a+1.0),mood:off>0?0:-1,look:[0,off>0?1:.6]})});else rakete(X,Y,.92,0,{t,fl:.8,look:[t>b?-.8:0,.3]});
 if(off>0&&off<1)for(const k of[-1,1])at(X+k*(130+off*420),Y+210-260*off+800*off*off,1,k*off*3,()=>{tube([[0,-70],[k*50,70]],33,'#8D87B8');tube([[k*50-42,85],[k*50+42,85]],28,'#6A6399')});
 tag('schwere Beine',540,250,88,'#6A6399',WHITE,t<a+2.4?pop(t,a+1.4):0,-.02);tag('Beine weg!',540,250,100,RED,WHITE,t<b+.1?pop(t,a+2.4):0,.03);
 tag('mehr Fracht',540,250,104,YEL,INK,pop(t,b+.3),-.03);
 [[MINT,200],[ORG,880],[BLUE,200],['#FF9ECF',880],[MINT,200],[RED,880]].forEach(([c,x],i)=>{const u=pr(t,b+.15+i*.2,.6);if(t>b-.2&&u<1){const e=io(u);kiste(lerp(x,540,e),lerp(1125,Y-30,e)-340*Math.sin(u*PI)*.6,(1-.6*u**3)*pop(t,b-.2,.25),c,u*2)}});
 if(t>b+1.2)at(540,Y+100,pop(t,b+1.1),0,()=>{for(const[i,c]of[[0,MINT],[1,ORG]])kiste(-32+i*1,-10+i*0+(i?58:-4),.42,c)})}
function ende(t){const a=S[12],e=T[12].end;bg(YEL);strahlen('#FFD15A',t);boden(1185,'#F2A516');const m=io(pr(t,a+1.25,.5)),hop=Math.abs(Math.sin((t-a)*5))*40*(1-m*.4);
 rakete(lerp(1300,880,out(pr(t,a+.7,.7))),790+10*Math.sin(t*4),.5,.1,{t,fl:1,look:[-1,.3]});
 topf(lerp(540,300,io(pr(t,a+.7,.5))),1180-hop,lerp(1.25,.78,io(pr(t,a+.7,.5))),{t,happy:1,look:[m>.5?1:0,-.2]});
 const s=pop(t,a+.85);if(s>0)frag(600,1180-202*.72,.72*s,m,{t,happy:m>.6?1:0,look:[0,-.3],r:Math.sin(m*PI)*.15});
 if(m>.5){konfetti(t,a+1.6,540,700);text('WissenForFun',540,230,136,INK,{s:pop(t,a+1.6)});tag('Jeden Tag ein neues Thema',540,350,52,INK,WHITE,pop(t,a+1.95))}else tag('Topf-Trick',540,240,104,WHITE,INK,pop(t,a+.2),-.03)}

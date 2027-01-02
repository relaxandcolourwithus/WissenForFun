let T,S;const P1={haar:'#3B2A1E',shirt:'#3978DC',haut:'#D99A6C'};
async function setup(){T=await(await fetch('folgen/bogey/timing.json')).json();S=T.map(x=>x.start);captions(T,[['hundertneunundsechzig','169'],['hundertsiebzig','170'],['Hundertsiebzig','170'],['sechzig, sechzig','60, 60'],['neunundvierzig.','49.'],['Sieben','7']]);
 SC=[{a:0,f:hook},{a:S[1]-.12,f:rest},{a:S[2]-.15,f:mehr},{a:S[3]-.2,f:doppel},{a:S[4]-.2,f:geht},{a:S[5]-.2,f:nicht},{a:S[6]-.2,f:profi},{a:S[7]-.2,f:ende}]}
const T20=(x,y,R)=>dpos(x,y,R,20,.458);
function splitter(x,y,t,a,c=CREAM){const v=t-a;if(v<0||v>.9)return;for(let i=0;i<12;i++){const q=i*.55,sp=500+(i*97)%420;at(x+Math.cos(q)*sp*v,y+Math.sin(q)*sp*v+900*v*v,1,q+v*9,()=>{pts([[-16,-9],[18,0],[-10,14]]);g.closePath();fs(i%2?c:RED,6)})}}
function hook(t){const h=.3,tr=2.1,f=t>h?Math.exp(-(t-h)*5)*Math.sin((t-h)*55)*26:0,k=pr(t,tr,.18)**2,j=t>tr+.18?Math.exp(-(t-tr-.18)*6)*Math.sin((t-tr)*60)*20:0;bg(t<tr?'#2F7F6B':'#8E2437');strahlen(t<tr?'#388E78':'#9C2C40',t*2);
 at(0,f+j,1,0,()=>{const R=330,x=540+f*.6,y=745,[a,b]=T20(x,y,R);dartscheibe(x,y,R,{hi:t>h?{20:YEL}:{}});
 if(t>h){const u=pr(t,h,.45);if(u<1){g.globalAlpha=1-u;ell(a,b,40+260*u,40+260*u);fs(0,26,WHITE);g.globalAlpha=1}splitter(a,b,t,h)}
 const u=Math.min(1,t/h);dart(lerp(960,a,u),lerp(1180,b,u),lerp(2.3,1.15,u),lerp(-.75,-.1,u)+(t>h?Math.exp(-(t-h)*5)*Math.sin((t-h)*50)*.3:0),RED);
 const jb=t>h&&t<1.45,jy=jb?-Math.abs(Math.sin((t-h)*9))*50:0;if(jb)for(const q of[-1,1]){tube([[540+q*150,1370+jy],[540+q*250,1280+jy],[540+q*265,1120+jy]],56,P1.shirt,12);ell(540+q*265,1095+jy,38,36);fs(P1.haut,11)}
 brust(540,1290+jy,.78,t,{...P1,mund:t<h?.3:jb?.9:t>tr?.7:0,mood:t>tr?-1:0,look:t>tr?[Math.sin(t*9)*.9,0]:[0,-.9]});
 if(t>tr-.05){kaefig(540,lerp(300,1195,k),440,360)}});
 if(t>h&&t<1.5)tag('60 Punkte!',255,560,70,YEL,INK,pop(t,h),-.08);
 text('Perfekter Wurf.',540,190,116,WHITE,{st:26});text('Warum ist das schlecht?',540,310,86,YEL,{st:24})}
function rest(t){const a=S[1],un=a+2.45;bg('#4B3F8F');strahlen('#5749A2',t);const w=t>un?Math.exp(-(t-un)*5)*Math.sin((t-un)*60)*18:0;anzeige(540+w,560,1.55*pop(t,a-.1),'169',RED,t,{mood:t>un?0:-1,look:[0,.8]});
 for(let i=0;i<3;i++){const s=pop(t,a+1.35+i*.16),z=Math.sin(t*34+i)*.05;if(s>0)at(300+i*240,930,1.25*s,z,()=>{dart(0,0,1.15,0,[BLUE,YEL,'#4DBB62'][i]);eyes(0,160,26,19,(1-i)*.5,-.8,0)})}
 tag('mit 3 Pfeilen auf 0?',540,215,80,YEL,INK,pop(t,a),-.03);if(t>un)tag('UNMÖGLICH!',540,930,128,WHITE,RED,lerp(1.9,1,out(pr(t,un,.16))),-.09)}
function mehr(t){const a=S[2],b=a+.95;bg('#3FB5C4');strahlen('#4ABFCD',t);boden(1215,'#2F8F9D');
 const hp=Math.abs(Math.sin(t*7))*46;rr(60,905,430,320,18);fs(YEL,13);text('1',275,1085,190,WHITE,{st:24});rr(590,1090,430,140,18);fs('#8D87B8',13);
 anzeige(275,730-hp,.9*pop(t,a-.1),'170','#4DBB62',t,{look:[.8,.3]});anzeige(805,915,.9*pop(t,a),'169',RED,t,{mood:-1,look:[-.9,-.6]});
 if(t>a+.6){at(275,505-hp,.95*pop(t,a+.6),0,()=>{pts([[-95,0],[-110,-110],[-45,-55],[0,-135],[45,-55],[110,-110],[95,0]]);g.closePath();fs(YEL,12)})}
 tag('1 Punkt mehr ist besser?',540,245,76,WHITE,INK,pop(t,a+.25),-.02);if(t>S[2]+1.95)text('HÄ?',805,620,190,YEL,{st:30,s:pop(t,S[2]+1.95),r:.1+.05*Math.sin(t*12)})}
function ring(x,y,R,f,lw,c,t){g.globalAlpha=.9+.1*Math.sin(t*10);ell(x,y,R*f,R*f);fs(0,lw+14);ell(x,y,R*f,R*f);fs(0,lw,c);g.globalAlpha=1}
function doppel(t){const a=S[3],b=a+1.95,x=540,y=800,k=io(pr(t,b-.1,.45)),R=lerp(450,620,k);bg('#2F7F6B');strahlen('#388E78',t);dartscheibe(x,y,R,{});
 if(t<b)ring(x,y,R,.748,30,YEL,t);else{ring(x,y,R,.075,26,YEL,t)}
 const q=(t-a)*1.5-2.2,dx=x+Math.cos(q)*R*.748,dy=y+Math.sin(q)*R*.748;dart(lerp(dx,x,k),lerp(dy,y,k),lerp(1.35,2,k),-.25+.06*Math.sin(t*20),RED);
 tag(t<b?'Außen: Doppelfeld':'Oder: genau Mitte',540,235,88,YEL,INK,pop(t,t<b?a:b),-.03)}
function geht(t){const a=S[4],H=[a+1.08,a+1.58,a+2.0],x=540,y=830,R=400,n=H.filter(q=>t>q).length,sg=a+2.42;bg('#3978DC');strahlen('#4685E8',t);dartscheibe(x,y,R,{hi:{20:YEL}});const Z=[[...T20(x-14,y,R)],[...T20(x+16,y+4,R)],[x,y]];
 Z.forEach((p,i)=>{const u=pr(t,H[i]-.16,.16);if(u>0)dart(lerp(1000,p[0],u),lerp(1500,p[1],u),1.25,[-.28,.22,0][i],[RED,BLUE,'#4DBB62'][i]);if(t>H[i]){const v=pr(t,H[i],.35);if(v<1){g.globalAlpha=1-v;ell(p[0],p[1],30+170*v,30+170*v);fs(0,20,WHITE);g.globalAlpha=1}}});
 anzeige(540,260,.74*(1+.12*Math.exp(-(t-(H[n-1]||a))*8)),['170','110','50','0'][n],'#4DBB62',t,{ges:0,zc:YEL});
 if(t>sg){konfetti(t,sg,540,760,50,1.2);tag('SIEG!',540,800,190,YEL,INK,pop(t,sg),-.06)}}
function nicht(t){const a=S[5],H=[a+.25,a+.6],x=540,y=830,R=400,n=H.filter(q=>t>q).length,d=a+2.05;bg('#8E2437');strahlen('#9C2C40',t*2);dartscheibe(x,y,R,{hi:{20:YEL},ges:t>d?1:0,look:[Math.sin(t*3)*.5,.4]});const Z=[[...T20(x-14,y,R)],[...T20(x+16,y+4,R)]];
 if(t<d)Z.forEach((p,i)=>{const u=pr(t,H[i]-.16,.16);if(u>0)dart(lerp(1000,p[0],u),lerp(1500,p[1],u),1.25,[-.28,.22][i],[RED,BLUE][i])});
 const z=Math.sin(t*30)*.06;if(t>H[1]+.2){const q=(t-a)*3.1;at(t>d?945:x+Math.cos(q)*300,t>d?1000:y+120+Math.sin(q*1.3)*190,1.5*pop(t,H[1]+.2),z-.1,()=>{dart(0,-90,1.1,0,'#4DBB62');eyes(0,72,27,21,Math.sin(t*8),-.3,0);ell(0,112,9,11);fs(INK,0)})}
 anzeige(540,260,.74*(1+.12*Math.exp(-(t-(H[n-1]||a))*8)),['169','109','49'][n],RED,t,{ges:0,zc:n>1?YEL:WHITE});
 if(t>d)tag('49 gibt es nicht!',540,1250,84,WHITE,RED,pop(t,d),-.03)}
function profi(t){const a=S[6],b=a+1.75;bg('#4B3F8F');strahlen('#5749A2',t);const N=[159,162,163,165,166,168,169],C=[RED,ORG,'#C2452F','#FF9ECF','#8E2437','#3FB5C4',RED],X=[190,890,190,890,190,890,190],Y=[470,590,700,830,930,1070,1160],u=pr(t,b,1.6);
 const px=v=>540+Math.sin(v*PI*3)*130,py=v=>lerp(1420,-60,v);
 N.forEach((z,i)=>pechzahl(X[i],Y[i]+Math.sin(t*4+i)*12,.92*pop(t,a+i*.13),z,C[i],t,{look:t>b?[cl((px(u)-X[i])/200,-1,1),cl((py(u)-Y[i])/200,-1,1)]:[0,0]}));
 if(t>b-.1){const v=.02;const an=Math.atan2(px(u+v)-px(u-v),-(py(u+v)-py(u-v)));if(u<1)for(let i=1;i<7;i++){const w=u-i*.035;if(w>0){ell(px(w),py(w)+170,13-i,13-i);fs(WHITE,5)}}dart(px(u),py(u),1.5,an*.8,YEL)}
 tag(t<b?'7 Pechzahlen':'Bloß vorbei!',540,225,92,YEL,INK,pop(t,t<b?a:b),-.03)}
function ende(t){const a=S[7],m=io(pr(t,a+.6,.4));bg('#5B7CFA');strahlen('#6A89FF',t);g.globalAlpha=.45;dartscheibe(540,820,400,{});g.globalAlpha=1;anzeige(185,1120,.52,'170','#4DBB62',t,{look:[.8,-.4],r:-.08});anzeige(895,1120,.52,'169',RED,t,{mood:-1,look:[-.8,-.4],r:.08});frag(540,1110,1.0,m,{t,look:[Math.sin(t*4)*.6,-.3],happy:m>.6?1:0});konfetti(t,a+.65,540,640);text('WissenForFun',540,205,132,WHITE,{s:pop(t,a+.1),st:26});tag('Dein bester Wurf?',540,345,76,YEL,INK,pop(t,a+.3),-.02)}

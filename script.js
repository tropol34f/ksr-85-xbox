const C=document.getElementById('c'),X=C.getContext('2d'),VW=480,VH=270,SC=30,WW=183*SC,WH=177*SC,CHK=512,PI=Math.PI,MAX=20;
let RNG=Math.random;
const R=(a,b)=>a+RNG()*(b-a),P=a=>a[RNG()*a.length|0],D=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
function pbox(p,lw=0){let a=1e9,b=1e9,c=-1e9,d=-1e9;const u=(x,y)=>{if(x<a)a=x;if(x>c)c=x;if(y<b)b=y;if(y>d)d=y};for(const q of p){switch(q[0]){case 0:case 1:u(q[1],q[2]);break;case 2:u(q[1],q[2]);u(q[3],q[4]);break;case 4:u(q[1]-q[3],q[2]-q[3]);u(q[1]+q[3],q[2]+q[3]);break;case 5:{const r=Math.max(q[3],q[4]);u(q[1]-r,q[2]-r);u(q[1]+r,q[2]+r);break}}}return a>c?[0,0,0,0]:[a-lw,b-lw,c+lw,d+lw]}
function Rec(){this.cmds=[];this.ox=0;this.oy=0;this.stk=[];this.fillStyle='#000';this.strokeStyle='#000';this.lineWidth=1;this.lineCap='butt';this.font='10px monospace';this.textAlign='left';this.p=[]}
Rec.prototype={fillRect(x,y,w,h){x+=this.ox;y+=this.oy;this.cmds.push({k:0,c:this.fillStyle,x,y,w,h,b:[x,y,x+w,y+h]})},beginPath(){this.p=[]},
 moveTo(x,y){this.p.push([0,x+this.ox,y+this.oy])},lineTo(x,y){this.p.push([1,x+this.ox,y+this.oy])},quadraticCurveTo(a,b,x,y){this.p.push([2,a+this.ox,b+this.oy,x+this.ox,y+this.oy])},closePath(){this.p.push([3])},
 arc(x,y,r,a0,a1){this.p.push([4,x+this.ox,y+this.oy,r,a0,a1])},ellipse(x,y,rx,ry,rot,a0,a1){this.p.push([5,x+this.ox,y+this.oy,rx,ry,rot,a0,a1])},
 fill(){this.cmds.push({k:1,c:this.fillStyle,p:this.p.slice(),b:pbox(this.p)})},stroke(){this.cmds.push({k:2,c:this.strokeStyle,lw:this.lineWidth,cap:this.lineCap,p:this.p.slice(),b:pbox(this.p,this.lineWidth)})},
 fillText(s,x,y){x+=this.ox;y+=this.oy;this.cmds.push({k:3,c:this.fillStyle,f:this.font,a:this.textAlign,s,x,y,b:[x-70,y-14,x+70,y+6]})},
 save(){this.stk.push([this.ox,this.oy])},restore(){const q=this.stk.pop();if(q){this.ox=q[0];this.oy=q[1]}},translate(x,y){this.ox+=x;this.oy+=y}};
const G=new Rec(),H=new Rec();

let winter=0,OX=0,OY=0;const obs=[],benches=[],doors=[],lamps=[],pcars=[],kiosks=[],PK=[];let drv=null,jxv=0,jyv=0,pedG=0,pedB=0,PKd=0,BL=[],PED=[],engOsc=null;
const rc=(c,x,y,w,h,g=G)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},r=(c,x,y,w,h)=>rc(c,x,y,w,h,X);
const ob=(x,y,w,h,low)=>{const o={x:x+OX,y:y+OY,w,h,low};obs.push(o);return o};
const tx=(s,x,y,c,f,g=G)=>{g.font=f;g.textAlign='center';g.fillStyle=c;g.fillText(s,x,y)};
function car(g,x,y,L,col,fl,taxi,pol){g.save();g.translate(x,y);if(fl)g.scale(-1,1);
 g.fillStyle='rgba(0,0,0,.3)';g.fillRect(-L/2+4,-4,L,13);
 rc(col,-L/2,-8,L,12,g);rc(col,-L*.22,-14,L*.44,7,g);rc('#2c363c',-L*.19,-13,L*.38,5,g);rc('rgba(255,255,255,.18)',-L/2,-8,L,2,g);if(winter)rc('#e8edf2',-L*.22,-15,L*.44,2,g);
 rc('#e8dfa0',L/2-3,-6,3,3,g);rc('#a33',-L/2,-6,2,3,g);g.fillStyle='#111';
 for(const k of[-L*.3,L*.3]){g.beginPath();g.arc(k,4,3.5,0,7);g.fill()}if(taxi){for(let q=0,xx=-L*.4;xx<L*.3;xx+=3,q++)rc(q%2?'#161616':'#f1ecd8',xx,-3,2,2,g);rc('#2a2a2a',-3,-17,6,3,g);rc('#f3e8b8',-2,-16,4,1,g)}if(pol){rc('#2f5f9a',-L/2,-3,L,3,g);const ph=stars>0?((t*7|0)%2):-1;rc(ph==0?'#ff3030':'#5a1a1a',-6,-18,6,3,g);rc(ph==1?'#3a6aff':'#1a2a5a',0,-18,6,3,g)}g.restore()}
function bld(x,y,w,h,fh,roof,face,n,tall,sl){
 const b=y+h,bt=b+fh,dxs=[];for(let i=0;i<n;i++)dxs.push(x+w/n*(i+.5));
 rc('rgba(0,0,0,.26)',x+w,y+10,14,h+fh-6);rc('rgba(0,0,0,.26)',x+10,bt,w+4,14);
 rc(roof,x,y,w,h);if(winter)rc('rgba(238,243,248,.92)',x,y,w,h);
 rc('rgba(0,0,0,.2)',x,y,w,2);rc('rgba(0,0,0,.14)',x,y,2,h);rc('rgba(255,255,255,.16)',x+w-2,y,2,h);
 for(let i=x+24;i<x+w;i+=24)rc('rgba(0,0,0,.1)',i,y+2,1,h-3);
 for(let i=0;i<4;i++)rc('#5d5a52',x+R(8,w-20),y+R(6,h-14),R(6,10),R(5,8));
 if(sl)tx(sl,x+w/2,y+h/2+5,'rgba(150,50,40,.8)','bold 13px monospace');
 rc(face,x,b,w,fh);rc('rgba(0,0,0,.28)',x,b,w,3);if(winter)rc('#eef2f6',x,b-1,w,2);
 const rows=tall?4:2,cols=Math.floor((w-10)/16),ox=x+(w-cols*16)/2+4,rh=(fh-10)/rows;
 for(let q=0;q<rows;q++)for(let c=0;c<cols;c++){const wx=ox+c*16,wy=b+5+q*rh;
  if((q==rows-1||!tall)&&dxs.some(e=>Math.abs(wx+4-e)<14))continue;
  const l=Math.random()<(winter?.5:.3);rc('#cfc7b0',wx-1,wy-1,10,rh-2);rc(l?'#e0bb62':'#27323c',wx,wy,8,rh-4);
  if(l&&Math.random()<.6)rc('rgba(150,70,60,.6)',wx,wy,4,rh-4);rc(winter?'#f2f5f8':'#8c8570',wx-1,wy+rh-3,10,1)}
 for(let c=2;c<cols;c+=2)rc('rgba(0,0,0,.1)',ox+c*16-4,b+4,1,fh-8);
 for(let i=0;i<5;i++)rc('rgba(70,55,40,.12)',x+R(0,w-20),b+4,R(8,20),fh-8);
 rc('rgba(0,0,0,.3)',x,bt-3,w,3);
 for(let i=0;i<n;i++){const ex=dxs[i];rc('#3b2e26',ex-9,bt-20,18,20);rc('#6d675b',ex-13,bt-24,26,4);if(winter)rc('#eef2f6',ex-13,bt-25,26,2);tx(''+(i+1),ex,bt-10,'#c9bd94','bold 9px monospace');doors.push({x:ex+OX,y:bt+8+OY})}
 mp('b',x,y,w,h+fh);ob(x,y,w,h+fh)}
const bench=(x,y,w=30)=>{rc('#5a3d27',x,y,w,4);rc('#7b5a3a',x,y+4,w,5);rc('#2a2a2a',x+3,y+9,3,2);rc('#2a2a2a',x+w-6,y+9,3,2);benches.push({x:x+OX,y:y+OY,w,h:9,occ:0});ob(x,y,w,9,1)};
const bin=(x,y)=>{rc('#3f5a3f',x,y,14,14);rc('#2f452f',x-1,y-2,16,3);ob(x,y,14,14)};
function kiosk(x,y,lb){const w=56,h=34;rc('rgba(0,0,0,.26)',x+w,y+6,10,h);rc('rgba(0,0,0,.26)',x+6,y+h,w+4,8);
 rc('#6d8b74',x,y+10,w,h-10);rc(winter?'#eef2f6':'#8a8f86',x-2,y,w+4,12);rc('rgba(0,0,0,.25)',x-2,y+11,w+4,2);
 rc('#1f2a2a',x+6,y+16,w-12,10);rc('#d6b25c',x+8,y+18,w-16,6);for(let i=0;i<w-8;i+=8)rc(i%16?'#e8e0c8':'#b03a2e',x+4+i,y+13,8,4);
 rc('#3a4a40',x,y+h-4,w,4);tx(lb,x+w/2,y+9,'#7a2f2a','bold 7px monospace');ob(x,y,w,h);mp('k',x,y,w,h);kiosks.push({x:x+w/2+OX,y:y+h+14+OY})}
const lamp=(x,y)=>{rc('#2a2a28',x-1,y-30,3,32);rc('#3a3a38',x-6,y-32,12,3);lamps.push({x:x+OX,y:y-32+OY});ob(x-2,y-2,4,3)};
const gar=(x,y)=>{rc('rgba(0,0,0,.28)',x+8,y+8,52,36);rc('#6a6a62',x,y,52,38);rc('#4e5a50',x+6,y+14,40,24);for(let i=0;i<5;i++)rc('rgba(0,0,0,.25)',x+6,y+18+i*5,40,1);ob(x,y,52,38)};
function tree(x,y){G.fillStyle='rgba(0,0,0,.25)';G.beginPath();G.ellipse(x+14,y+4,18,7,0,0,7);G.fill();rc('#4a3a2a',x-3,y-8,6,10);ob(x-4,y-3,8,6);
 if(winter){H.strokeStyle='#4a3a2a';H.lineCap='round';H.lineWidth=3;H.beginPath();H.moveTo(x,y-6);H.lineTo(x,y-24);H.stroke();
  for(const[dx,dy]of[[-15,-18],[15,-18],[-9,-26],[9,-26],[0,-30],[-18,-6],[18,-6]]){H.lineWidth=1.5;H.beginPath();H.moveTo(x,y-22);H.lineTo(x+dx*.5,y-22+dy*.5);H.lineTo(x+dx,y-22+dy);H.stroke();H.fillStyle='#f2f6fa';H.beginPath();H.arc(x+dx,y-22+dy,2.5,0,7);H.fill()}}
 else{H.fillStyle='#3e4d30';H.beginPath();H.arc(x,y-20,13,0,7);H.fill();
  for(let i=0;i<6;i++){H.fillStyle=P(['#4a5a38','#55663f','#3e4d30']);H.beginPath();H.arc(x+R(-11,11),y-26+R(-8,6),R(10,15),0,7);H.fill()}}}
function spruce(x,y){G.fillStyle='rgba(0,0,0,.25)';G.beginPath();G.ellipse(x+16,y+4,20,7,0,0,7);G.fill();rc('#3e2f22',x-2,y-6,4,8);ob(x-4,y-3,8,6);
 const gc=winter?['#2a4434','#355241','#41624e','#4a7058']:['#1b4026','#255233','#2f6340','#3a7549'];
 for(let i=0;i<4;i++){const yb=y-6-i*9,hw=13-i*2.8,ap=yb-16;H.fillStyle=gc[i];H.beginPath();H.moveTo(x,ap);H.lineTo(x+hw,yb);H.lineTo(x-hw,yb);H.closePath();H.fill();
  H.fillStyle='rgba(0,0,0,.18)';H.beginPath();H.moveTo(x,ap);H.lineTo(x+hw,yb);H.lineTo(x+hw*.2,yb);H.closePath();H.fill();
  if(winter){H.fillStyle='rgba(240,245,250,.9)';H.beginPath();H.moveTo(x,ap);H.lineTo(x+hw*.5,ap+(yb-ap)*.5);H.lineTo(x-hw*.5,ap+(yb-ap)*.5);H.closePath();H.fill();H.beginPath();H.ellipse(x-hw*.8,yb-1,hw*.22,2,0,0,7);H.ellipse(x+hw*.8,yb-1,hw*.22,2,0,0,7);H.fill()}}}
function fence(x,y,w,v){if(v){rc('#4a4236',x,y,4,60);ob(x,y,4,60)}else{rc('#6a5f4c',x,y,w,5);rc('#3a3226',x,y-6,3,12);rc('#3a3226',x+w-3,y-6,3,12);ob(x,y,w,5)}}
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let MAPR=[];const mp=(t,x,y,w,h)=>MAPR.push([t,x,y,w,h]);
const FM=mk(Math.round(WW*2/SC),Math.round(WH*2/SC));
const ROOFS=['#8d897c','#868276','#8a8579','#858a80','#807f78','#7b7d78'],FACES=['#a79f86','#a29a84','#aaa088','#a39b83','#9a957f','#9d9884'],SLOG=['МИР ТРУД МАЙ','СЛАВА ТРУДУ','МИРУ МИР','ТРУД','ВПЕРЁД','ЗА ПЯТИЛЕТКУ','НАШ ДВОР','ПРОГРЕСС'];
const SHOPN=['ПРОДУКТЫ','ГАСТРОНОМ','МОЛОКО','ХЛЕБ','ОВОЩИ','УНИВЕРМАГ','КНИГИ','АПТЕКА'],KIOSKN=['КИОСК','ГАЗВОДА','СОЮЗПЕЧАТЬ','ТАБАК','МОРОЖЕНОЕ'];
const PKM=[{n:'ВАЗ-2101',L:46},{n:'ВАЗ-2106',L:47},{n:'Москвич-412',L:48},{n:'ЗАЗ-968',L:40}],PKC=['#8f3b2c','#b9ae88','#47685f','#a8641f','#3d5a80','#cfc8b0','#6a6a62','#7a3a3a'];
// ---------- road network (single street type + one wide avenue)
const THIN={hw:50,as:32,ln:[16]},WIDE={hw:93,as:75,ln:[26,58]},RURAL={hw:26,as:20,ln:[10]};
const VX=[750,1140,1560,2340,2760,3210,3960,4320,4740,590],HY=[509,660,990,1320,1650,1980,2340,2640,2970,3300,3630,3960,4290,4620];
const VSEG={750:[[0,4620]],1140:[[0,4620]],1560:[[0,2340],[2970,4620]],2340:[[0,4620]],2760:[[0,4620]],3210:[[660,4620]],3960:[[0,4290]],4320:[[0,4290]],4740:[[0,4290]],590:[[660,4600]]};
const HSEG={509:[[750,3960],[4320,WW]],660:[[750,3960],[4320,WW]],990:[[0,3960],[4320,WW]],1320:[[750,3960],[4320,WW]],1650:[[750,3960],[4320,WW]],1980:[[750,3960],[4320,WW]],2340:[[0,3960],[4320,WW]],2640:[[750,1140],[2340,3960],[4320,WW]],2970:[[750,3960],[4320,WW]],3300:[[0,WW]],3630:[[750,3960],[4320,WW]],3960:[[750,3960],[4320,WW]],4290:[[0,3960],[4320,WW]],4620:[[750,3630]]};
const VL=VX.map(x=>({o:'v',c:x,w:x==590?RURAL:THIN,segs:VSEG[x],ix:[]})),HL=HY.map(y=>({o:'h',c:y,w:y==3300?WIDE:y==509?RURAL:THIN,segs:HSEG[y],ix:[]})),ISECT=[];
(function(){const cov=(L,p)=>L.segs.some(([a,b])=>p>=a-1&&p<=b+1);for(const V of VL)for(const Hh of HL)if(cov(Hh,V.c)&&cov(V,Hh.c)){const I={x:V.c,y:Hh.c,v:V,h:Hh};ISECT.push(I);V.ix.push(I);Hh.ix.push(I)}})();
const inSeg=(L,p,m=0)=>L.segs.some(([a,b])=>p>=a-m&&p<=b+m);
const zone=(L,pos)=>L.ix.some(I=>{const K=L.o=='v'?I.h:I.v,ip=L.o=='v'?I.y:I.x;return Math.abs(pos-ip)<K.w.as+10});
function groundRect(a,t){const[x,y,w,h]=a,g=t=='grass',base=g?(winter?'#d2d9df':'#667a4a'):(winter?'#bcc2c8':'#7a6d55');rc(base,x,y,w,h);
 const pal=g?(winter?['#c2cad2','#e8edf2']:['#5a6e40','#728552','#62784a']):(winter?['#aab1b8','#cdd2d6','#9ca3aa']:['#6d604a','#8a7c62','#665a44']);
 for(let i=0,n=Math.round(w*h/460);i<n;i++)rc(P(pal),x+R(0,w-4),y+R(0,h-3),R(2,5),2)}
function drawWater(){const sand=winter?'#dfe3e6':'#b9a878',wc=winter?['#93a9b7','#8aa1b0','#8199a9','#7a93a3']:['#527f8f','#4a7686','#426e7e','#3b6676'];
 rc(sand,4006,0,268,4370);rc(sand,0,4676,WW,40);rc(sand,3646,4346,WW-3646,30);
 rc(wc[0],4020,0,240,4370);const sh=(WH-4700)/4;wc.forEach((c,i)=>rc(c,0,4700+i*sh,WW,sh+1));rc(wc[1],3660,4370,WW-3660,330);
 rc('rgba(255,255,255,.4)',4020,0,2,4370);rc('rgba(255,255,255,.4)',4258,0,2,4370);rc('rgba(255,255,255,.4)',0,4700,WW,2);rc('rgba(255,255,255,.4)',3660,4370,WW-3660,2);
 G.lineWidth=1;const wv=(x0,y0,w,h,n)=>{for(let i=0;i<n;i++){const x=R(x0,x0+w),y=R(y0+6,y0+h-6);G.strokeStyle='rgba(255,255,255,.14)';G.beginPath();G.moveTo(x,y);G.quadraticCurveTo(x+8,y-3,x+16,y);G.stroke()}};
 wv(4020,0,240,4370,300);wv(0,4700,WW,WH-4700,420);wv(3660,4370,WW-3660,330,120);
 mp('w',4020,0,240,4370);mp('w',0,4700,WW,WH-4700);mp('w',3660,4370,WW-3660,330);
 ob(4020,0,240,3207);ob(4020,3393,240,977);ob(0,4700,WW,WH-4700);ob(3660,4370,WW-3660,330)}
function drawRoads(){const sw=winter?'#b4b9bf':'#9b9587',as=winter?'#3e4146':'#46484b',st=winter?'#cfd4d8':'#d8d4c4';
 for(const L of VL)for(const[a,b]of L.segs)rc(sw,L.c-L.w.hw,a,L.w.hw*2,b-a);
 for(const L of HL)for(const[a,b]of L.segs)rc(sw,a,L.c-L.w.hw,b-a,L.w.hw*2);
 for(const L of VL)for(const[a,b]of L.segs)rc(as,L.c-L.w.as,a,L.w.as*2,b-a);
 for(const L of HL)for(const[a,b]of L.segs)rc(as,a,L.c-L.w.as,b-a,L.w.as*2);
 for(const L of VL)for(const[a,b]of L.segs){mp('r',L.c-L.w.hw,a,L.w.hw*2,b-a);for(let y=a+8;y<b;y+=44)if(!zone(L,y)){if(L.w==WIDE||L.w==RURAL){}else rc('#b5ae78',L.c-1,y,3,24)}
  for(let y=a;y<b;y+=52){rc('rgba(0,0,0,.12)',L.c-L.w.hw,y,L.w.hw-L.w.as,1);rc('rgba(0,0,0,.12)',L.c+L.w.as,y,L.w.hw-L.w.as,1)}}
 for(const L of HL)for(const[a,b]of L.segs){mp('r',a,L.c-L.w.hw,b-a,L.w.hw*2);
  if(L.w==WIDE){rc('#9b9587',a,L.c-5,b-a,10);for(let x=a+8;x<b;x+=44)if(!zone(L,x)){rc(st,x,L.c-45,24,3);rc(st,x,L.c+43,24,3)}}
  else if(L.w!=RURAL)for(let x=a+8;x<b;x+=44)if(!zone(L,x))rc('#b5ae78',x,L.c-1,24,3);
  for(let x=a;x<b;x+=52){rc('rgba(0,0,0,.12)',x,L.c-L.w.hw,1,L.w.hw-L.w.as);rc('rgba(0,0,0,.12)',x,L.c+L.w.as,1,L.w.hw-L.w.as)}}
 for(const I of ISECT){if(I.h.w==RURAL||I.v.w==RURAL)continue;if(I.h.w==WIDE||RNG()<.4){for(let i=0;i<8;i++){rc(st,I.x-I.v.w.as+3+i*(I.v.w.as*2-6)/8,I.y-I.h.w.as-34,6,28);}}
  if(I.h.w==WIDE)for(let i=0;i<8;i++)rc(st,I.x-I.v.w.as-38,I.y-I.h.w.as+4+i*(I.h.w.as*2-8)/8,28,6)}
 for(let i=0;i<1200;i++){const L=RNG()<.5?P(VL):P(HL),sg=P(L.segs),t=R(sg[0],sg[1]),o=R(-L.w.as+6,L.w.as-6);G.fillStyle='rgba(20,20,20,.15)';G.beginPath();if(L.o=='v')G.ellipse(L.c+o,t,R(2,6),R(8,24),0,0,7);else G.ellipse(t,L.c+o,R(8,24),R(2,6),0,0,7);G.fill()}
 // bridge over the river (the avenue only)
 rc('#2a2a28',4000,3207,280,4);rc('#2a2a28',4000,3389,280,4);for(let x=4000;x<4280;x+=14){rc('#2a2a28',x,3203,2,8);rc('#2a2a28',x,3386,2,8)}
 rc('rgba(0,0,0,.25)',4020,3211,2,178);rc('rgba(0,0,0,.25)',4258,3211,2,178);ob(4000,3205,280,4);ob(4000,3389,280,4);mp('r',4000,3207,280,186)}
function lawn(x,y,w,h){rc(winter?'#d2d9df':'#667a4a',x,y,w,h);for(let i=0;i<w*h/90;i++)rc(P(winter?['#c2cad2','#e8edf2']:['#5a6e40','#728552','#62784a']),x+R(1,w-3),y+R(1,h-2),2,2)}
function lampsAlong(){const VL_=VL.filter(L=>L.w!=RURAL),HL_=HL.filter(L=>L.w!=RURAL);for(const L of VL_)for(const[a,b]of L.segs)for(let t=a+160,k=0;t<b-100;t+=330,k++){if(zone(L,t))continue;const o=(k%2?-1:1)*(L.w.as+9);lamp(L.c+o,t)}
 for(const L of HL_)for(const[a,b]of L.segs)for(let t=a+160,k=0;t<b-100;t+=330,k++){if(zone(L,t)||(t>3990&&t<4290&&L.c==3300))continue;const o=(k%2?-1:1)*(L.w.as+9);lamp(t,L.c+o)}}
function swing(x,y){rc('#6a5a4a',x,y,3,26);rc('#6a5a4a',x+60,y,3,26);rc('#6a5a4a',x,y,63,3);rc('#8a3a2a',x+14,y+22,10,3);rc('#8a3a2a',x+36,y+22,10,3);ob(x,y+24,63,6)}
function sandbox(x,y){rc(winter?'#d3d6d9':'#c2ad7a',x,y,54,34);rc('rgba(0,0,0,.14)',x,y,54,1);rc('rgba(0,0,0,.14)',x,y,1,34);rc('rgba(255,255,255,.12)',x,y+33,54,1);rc('rgba(255,255,255,.12)',x+53,y,1,34);for(let i=0;i<30;i++)rc(winter?'#c3c8cc':P(['#b39d6a','#d2bf8c','#a89462']),x+R(2,50),y+R(2,30),2,1)}
function fountain(cx,cy){G.fillStyle='rgba(0,0,0,.25)';G.beginPath();G.ellipse(cx+4,cy+5,30,22,0,0,7);G.fill();G.fillStyle='#8a8a84';G.beginPath();G.ellipse(cx,cy,28,20,0,0,7);G.fill();G.fillStyle=winter?'#9bb4c4':'#4e7a8a';G.beginPath();G.ellipse(cx,cy,23,16,0,0,7);G.fill();rc('#b9b9b0',cx-3,cy-9,6,14);G.fillStyle='rgba(255,255,255,.5)';G.beginPath();G.ellipse(cx,cy-10,5,3,0,0,7);G.fill();ob(cx-26,cy-18,52,36)}
function flowers(x,y,w,h){rc(winter?'#c8ced2':'#4a3a28',x,y,w,h);for(let i=0;i<w*h/30;i++)rc(winter?'#e8edf2':P(['#c0392b','#e0b43a','#d070a0','#e8e0d0']),x+R(1,w-3),y+R(1,h-3),2,2)}
const fits=(u,x,y,w,h,m)=>u.every(r=>!(x<r[0]+r[2]+m&&x+w+m>r[0]&&y<r[1]+r[3]+m&&y+h+m>r[1]));
function spot(a,u,w,h,mg=8,tr=50){for(let i=0;i<tr;i++){const x=R(a[0]+mg,a[0]+a[2]-w-mg),y=R(a[1]+mg,a[1]+a[3]-h-mg);if(fits(u,x,y,w,h,mg)){u.push([x,y,w,h]);return[x,y]}}return null}
function parkCar(a,u,mm){const m0=mm||P(PKM),L=m0.L,W=m0.W||Math.round(L*.42);for(let t=0;t<30;t++){const side=t%4,hor=side<2;let x,y,w2,h2,ang;
  if(hor){w2=L;h2=W;x=R(a[0]+6,a[0]+a[2]-L-6);y=side==0?a[1]+4:a[1]+a[3]-W-4;ang=RNG()<.5?0:PI}else{w2=W;h2=L;x=side==2?a[0]+4:a[0]+a[2]-W-4;y=R(a[1]+6,a[1]+a[3]-L-6);ang=RNG()<.5?PI/2:-PI/2}
  const cxx=x+w2/2,cyy=y+h2/2,ax=Math.cos(ang),ay=Math.sin(ang),fe=(sg)=>{const qx=cxx+sg*ax*(L/2+26),qy=cyy+sg*ay*(L/2+26);return fits(u,qx-5,qy-5,10,10,0)};
  if(fits(u,x,y,w2,h2,4)&&(fe(1)||fe(-1))){u.push([x,y,w2,h2]);const o=ob(x,y,w2,h2);PK.push({n:m0.n,x:x+w2/2,y:y+h2/2,m:mm||{n:m0.n,L,c:P(PKC)},a:ang,ob:[o],ab:0,hx:Math.cos(ang),hy:Math.sin(ang),v:0,id:0});return true}}return false}
function props(a,u,o){o=o||{};
 if(RNG()<.75){const s=spot(a,u,66,34);if(s)swing(s[0],s[1]);const b=spot(a,u,54,34);if(b)sandbox(b[0],b[1])}
 for(let i=0,n=2+(RNG()*3|0);i<n;i++){const s=spot(a,u,30,10,6);if(s)bench(s[0],s[1])}
 for(let i=0,n=1+(RNG()*2|0);i<n;i++){const s=spot(a,u,14,14,6);if(s)bin(s[0],s[1])}
 for(let i=0,n=3+(RNG()*4|0);i<n;i++){const s=spot(a,u,24,30,6);if(s)(RNG()<.65?tree:spruce)(s[0]+12,s[1]+27)}
 if(RNG()<.4){const s=spot(a,u,208,40,8);if(s)for(let i=0;i<4;i++)gar(s[0]+i*52,s[1])}
 if(RNG()<.38){const s=spot(a,u,60,40,8);if(s)kiosk(s[0],s[1],P(KIOSKN))}
 for(let i=0,n=o.cars||(2+(RNG()*4|0));i<n;i++)parkCar(a,u,o.car)}
const RESERVED=[[1909,3330,22,660]];
function resBlock(a){const[x0,y0,w,h]=a,u=[],roof=P(ROOFS),face=P(FACES),gr=RNG()<.45;groundRect(a,gr?'grass':'dirt');
 for(const r of RESERVED)if(r[0]>x0&&r[0]<x0+w&&r[1]<y0+h&&r[1]+r[3]>y0){u.push([r[0]-8,r[1],r[2]+16,r[3]]);rc('#46484b',r[0],Math.max(r[1],y0),r[2],Math.min(r[1]+r[3],y0+h)-Math.max(r[1],y0))}
 const B=(x,y,bw,bh,fh,n,tall,sl)=>{if(!fits(u,x,y,bw,bh+fh,0)&&u.length>0)return;bld(x,y,bw,bh,fh,roof,face,n,tall,sl);u.push([x-6,y-4,bw+18,bh+fh+16])},sl=()=>RNG()<.35?P(SLOG):'',nd=bw=>Math.max(2,Math.floor(bw/66));
 if(w<520){const t=P(['stack','L','small','stack','single']);
  if(t=='stack'&&h>=200){const bw=Math.min(w-24,Math.round(R(170,230))),bx=x0+Math.round((w-bw)/2);B(bx,y0+8,bw,40,26,nd(bw),0,sl());B(bx,y0+h-74,bw,40,26,nd(bw),0,sl())}
  else if(t=='L'&&h>=180){const bw=w-100;B(x0+8,y0+8,bw,40,26,nd(bw),0,sl());B(x0+w-78,y0+8,70,h-42,26,1,0,'')}
  else if(t=='small'){const bw=Math.min(104,w/2-16);for(let i=0;i<4;i++)B(x0+10+(i%2)*(w/2-4),y0+10+(i>>1)*(h/2-4),bw,26,22,1,0,'')}
  else{const bw=Math.min(w-30,230);B(x0+Math.round((w-bw)/2),y0+Math.round((h-66)/2)-20,bw,40,26,nd(bw),0,sl())}}
 else{const t=P(['row3','row2x2','U']),bw3=Math.min(210,(w-48)/3),n3=3;
  if(t=='row3'||h<190){for(let i=0;i<n3;i++)B(x0+12+i*(bw3+12)+(w-48-bw3*3)/2,y0+8,bw3,40,26,nd(bw3),0,sl());if(h>=190)for(let i=0;i<n3;i++)B(x0+12+i*(bw3+12)+(w-48-bw3*3)/2,y0+h-74,bw3,40,26,nd(bw3),0,sl())}
  else if(t=='row2x2'){const bw=Math.min(280,(w-36)/2);for(let r=0;r<2;r++)for(let i=0;i<2;i++)B(x0+12+i*(bw+12)+(w-36-bw*2)/2,r?y0+h-74:y0+8,bw,40,26,nd(bw),0,sl())}
  else{B(x0+8,y0+8,w-16,40,26,nd(w-16),0,sl());B(x0+8,y0+8+66,64,h-8-66-8,26,1,0,'');B(x0+w-72,y0+8+66,64,h-8-66-8,26,1,0,'')}}
 props(a,u);if(!gr)for(let i=0,n=2+(RNG()*3|0);i<n;i++){const s=spot(a,u,R(60,110),R(28,44),10,25);if(s)lawn(s[0],s[1],u[u.length-1][2],u[u.length-1][3])}}
function shopBlock(a){const[x0,y0,w,h]=a,u=[];groundRect(a,'dirt');const nm=()=>P(SHOPN),k=Math.min(3,Math.floor((w-30)/160)||1);
 for(let i=0;i<k;i++){const sx=x0+14+i*(Math.min(160,(w-28)/k)+4),bw=Math.min(150,(w-28)/k-8);bld(sx,y0+10,bw,34,24,'#7b6e5f','#b0a58a',1,0,'');rc('#2d5c45',sx+10,y0+10+36,bw-20,14);tx(nm(),sx+bw/2,y0+10+47,'#e8e0c0','bold 10px monospace');u.push([sx-6,y0+6,bw+18,84]);mp('s',sx,y0+10,bw,58)}
 for(let i=0;i<Math.min(4,Math.floor(w/90));i++){if(fits(u,x0+14+i*70,y0+h-50,56,34,2)){kiosk(x0+14+i*70,y0+h-50,P(KIOSKN));u.push([x0+14+i*70,y0+h-50,56,34])}}
 if(RNG()<.7)parkCar(a,u,P(TRK));props(a,u,{cars:4+(RNG()*3|0)})}
let HOSP={x:1950,y:1832};
function hospBlock(a){const[x0,y0,w,h]=a,u=[],cx=x0+w/2;HOSP={x:cx,y:y0+12+52+34+34};groundRect(a,'grass');
 bld(cx-170,y0+12,340,52,34,'#8a8a82','#b9b49a',4,0,'БОЛЬНИЦА');rc('#c0392b',cx+120,y0+26,10,36);rc('#c0392b',cx+107,y0+39,36,10);rc('#f2f0e6',cx-9,y0+12+52+4,18,18);rc('#c0392b',cx-2,y0+12+52+6,4,14);rc('#c0392b',cx-7,y0+12+52+11,14,4);u.push([cx-176,y0+8,352,106]);mp('c',cx-9,y0+60,18,18);
 bld(x0+16,y0+112,160,40,26,'#8a8a82','#b9b49a',2,0,'');u.push([x0+10,y0+108,172,82]);bld(x0+w-176,y0+112,160,40,26,'#8a8a82','#b9b49a',2,0,'');u.push([x0+w-182,y0+108,172,82]);
 for(let i=0;i<3;i++)parkCar(a,u,RAF);props(a,u,{cars:2})}
function sqBlock(a){const[x0,y0,w,h]=a,u=[],cx=x0+w/2,cy=y0+h/2;groundRect(a,'grass');const pc=winter?'#c0c6cc':'#a89f88';rc(pc,cx-9,y0,18,h);rc(pc,x0,cy-9,w,18);u.push([cx-12,y0,24,h],[x0,cy-12,w,24]);fountain(cx,cy);u.push([cx-34,cy-26,68,52]);
 for(const[dx,dy]of[[-60,-26],[40,-26],[-60,18],[40,18]])bench(cx+dx,cy+dy);flowers(x0+14,y0+14,50,26);u.push([x0+10,y0+10,58,34]);flowers(x0+w-64,y0+h-40,50,26);u.push([x0+w-68,y0+h-44,58,34]);
 for(let i=0,n=8+(RNG()*5|0);i<n;i++){const s=spot(a,u,26,30,4);if(s)(RNG()<.7?tree:spruce)(s[0]+13,s[1]+28)};mp('p',x0,y0,w,h)}
function parkBlock(a){const[x0,y0,w,h]=a,u=[],cx=x0+w/2,cy=y0+h/2;groundRect(a,'grass');const pc=winter?'#c0c6cc':'#a89f88';
 const P_=(x,y,ww,hh)=>{rc(pc,x,y,ww,hh);u.push([x,y,ww,hh])};P_(x0+26,y0+26,w-52,22);P_(x0+26,y0+h-48,w-52,22);P_(x0+26,y0+26,22,h-52);P_(x0+w-48,y0+26,22,h-52);P_(x0,cy-11,w,22);P_(cx-11,y0,22,h);
 const lk=(px,py,rx,ry)=>{G.fillStyle=winter?'#b4ccd8':'#4e7a8a';G.beginPath();G.ellipse(px,py,rx,ry,0,0,7);G.fill();G.fillStyle='rgba(255,255,255,.12)';G.beginPath();G.ellipse(px-rx*.3,py-ry*.3,rx*.35,ry*.25,0,0,7);G.fill();ob(px-rx*.8,py-ry*.6,rx*1.6,ry*1.2);u.push([px-rx-8,py-ry-8,rx*2+16,ry*2+16])};
 lk(x0+w*.27,y0+h*.3,95,52);lk(x0+w*.72,y0+h*.73,70,40);
 fountain(cx,cy-0);u.push([cx-40,cy-30,80,60]);flowers(cx+60,cy-50,70,30);u.push([cx+56,cy-54,78,38]);flowers(cx-130,cy+24,70,30);u.push([cx-134,cy+20,78,38]);
 bld(x0+w*.6,y0+60,170,36,24,'#7b6e5f','#b0a58a',2,0,'ЭСТРАДА');u.push([x0+w*.6-6,y0+56,182,100]);
 for(let i=0;i<3;i++){const s=spot(a,u,70,34,10);if(s)swing(s[0],s[1])}for(let i=0;i<2;i++){const s=spot(a,u,54,34,10);if(s)sandbox(s[0],s[1])}
 for(const[kx,ky]of[[x0+60,y0+60],[x0+w-120,y0+h-90],[cx+30,y0+h-96]]){if(fits(u,kx,ky,56,34,4)){kiosk(kx,ky,'МОРОЖЕНОЕ');u.push([kx,ky,56,34])}}
 for(let x=x0+60;x<x0+w-90;x+=90){bench(x,cy-34);bench(x+40,cy+16)}for(let y=y0+60;y<y0+h-90;y+=90){bench(cx-40,y);bench(cx+10,y+40)}
 for(let x=x0+60;x<x0+w-40;x+=170){lamp(x,y0+36);lamp(x+85,y0+h-14)}
 for(let i=0,n=300;i<n;i++){const s=spot(a,u,26,30,3,18);if(s){(RNG()<.55?tree:spruce)(s[0]+13,s[1]+28)}}
 mp('p',x0,y0,w,h)}
function hutRow(x,y,v){hut(x,y,v);mp('h',x,y,44,44)}
function hut(x,y,v){const w=44,h=24,fh=20,rf=['#7a4a32','#5a5a58','#6a3a2a','#4a5a42'][v%4],fc=['#b8a67a','#a8b090','#c0a888','#9aa8b0'][v%4];
 rc('rgba(0,0,0,.26)',x+w,y+8,12,h+fh-4);rc('rgba(0,0,0,.26)',x+8,y+h+fh,w+4,10);
 rc(rf,x-3,y,w+6,h);rc('rgba(0,0,0,.2)',x-3,y+h/2-1,w+6,2);rc('rgba(255,255,255,.12)',x-3,y,w+6,3);if(winter)rc('rgba(238,243,248,.92)',x-3,y,w+6,h);
 rc('#6a5a50',x+w-14,y-5,6,9);rc(fc,x,y+h,w,fh);rc('rgba(0,0,0,.28)',x,y+h,w,3);
 rc('#cfc7b0',x+5,y+h+4,11,10);rc(v%2?'#e0bb62':'#27323c',x+6,y+h+5,9,8);rc('#4a3a2a',x+w-16,y+h+5,10,15);rc('rgba(0,0,0,.3)',x,y+h+fh-2,w,2);
 rc('#6a5f4c',x-12,y+h+fh+8,w+24,2);for(let i=0;i<=8;i++)rc('#5a4f3c',x-12+i*7,y+h+fh+5,2,8);
 for(let i=0;i<3;i++)rc(winter?'#c7ccd0':'#4a3a28',x+2,y+h+fh+17+i*5,w-4,3);ob(x,y,w,h+fh)}
function onRoad(x,y,m){for(const L of VL)if(Math.abs(x-L.c)<L.w.hw+m&&L.segs.some(([a,b])=>y>=a-m&&y<=b+m))return true;for(const L of HL)if(Math.abs(y-L.c)<L.w.hw+m&&L.segs.some(([a,b])=>x>=a-m&&x<=b+m))return true;return false}
function ruralStrips(){
 let k=0;for(const[a,b]of[[780,3930],[4350,WW-30]])for(let x=a;x<b;x+=92,k++){for(const yy of[402,536])if(!onRoad(x+22,yy+38,30)){hutRow(x,yy,k+(yy>450?2:0));if(RNG()<.35)tree(x+74,yy+44)}}
 let k2=0;for(let y=720;y<4560;y+=98,k2++)for(const xx of[478,640])if(!onRoad(xx+22,y+38,30))hutRow(xx,y,k2+(xx>500?1:0))}
function forestTrees(){const rn=rng(99);
 for(let gx=20;gx<WW;gx+=66)for(let gy=20;gy<4660;gy+=58){if(rn()<.22)continue;const x=gx+(rn()-.5)*34,y=gy+(rn()-.5)*30;
  if(y>370&&y<650)continue;if(y>=650&&x>=470)continue;if(x>3975&&x<4345)continue;if(y>=640&&x<470&&y>4650)continue;if(onRoad(x,y,34))continue;(rn()<.58?spruce:tree)(x,y)}
 for(let i=0;i<340;i++){const x=R(10,WW-10),y=R(14,4650);if((y<370||(y>650&&x<470))&&!(x>3975&&x<4345)&&!onRoad(x,y,20)){G.fillStyle=P(winter?['#9aa8a0','#b4c0b8']:['#34452a','#2c3a24','#3e5230']);for(let k=0;k<3;k++){G.beginPath();G.arc(x+R(-6,6),y+R(-3,3),R(4,8),0,7);G.fill()}}}
 for(let i=0;i<26;i++){const x=R(40,WW-40),y=R(30,340),l=R(26,46);if(!(x>3975&&x<4345)&&!onRoad(x,y,30)){rc('#5a4630',x,y,l,5);rc('#6e5a40',x,y,l,2)}}}
function yacht(x,y){G.fillStyle='rgba(0,0,0,.25)';G.beginPath();G.ellipse(x+4,y+6,40,10,0,0,7);G.fill();G.fillStyle='#7a4a32';G.beginPath();G.ellipse(x,y,38,9,0,0,7);G.fill();G.fillStyle='#b9a070';G.beginPath();G.ellipse(x,y,30,6,0,0,7);G.fill();rc('#4a3a28',x-1,y-44,3,46);G.fillStyle='#ece8dc';G.beginPath();G.moveTo(x+3,y-42);G.lineTo(x+3,y-4);G.lineTo(x+30,y-4);G.closePath();G.fill();G.fillStyle='#d8d4c4';G.beginPath();G.moveTo(x-3,y-38);G.lineTo(x-3,y-4);G.lineTo(x-22,y-4);G.closePath();G.fill()}
function promenade(){rc('#2a2a28',750,4672,2880,3,G);for(let x=750;x<3630;x+=36)rc('#2a2a28',x,4666,2,9);for(let x=4320;x<WW;x+=36)rc('#2a2a28',x,4336,2,8);rc('#2a2a28',4320,4342,WW-4320,3);
 for(const x of[900,1300,1700,2100,2500,2900,3300])bench(x,4656);for(const x of[4500,4900,5300])bench(x,4325);yacht(1290,4770);yacht(2650,4800);yacht(4800,4520)}
function plaza(){const cx=1725,cy=3630,w=210,pc=winter?'#aeb2b6':'#8a8478';rc(pc,cx-w/2,cy-w/2,w,w);for(let i=0;i<=14;i++){rc('rgba(0,0,0,.14)',cx-w/2+i*15,cy-w/2,1,w);rc('rgba(0,0,0,.14)',cx-w/2,cy-w/2+i*15,w,1)}
 rc('#6a6a62',cx-w/2-3,cy-w/2-3,w+6,3);rc('#6a6a62',cx-w/2-3,cy+w/2,w+6,3);
 for(const[dx,dy]of[[-90,-90],[70,-90],[-90,70],[70,70]]){rc('#5a5a54',cx+dx,cy+dy,20,20);rc('#8a8a82',cx+dx+3,cy+dy+3,14,14);ob(cx+dx,cy+dy,20,20)}
 for(const[dx,dy]of[[-60,-96],[40,-96],[-60,88],[40,88]])bench(cx+dx,cy+dy);mp('r',cx-w/2,cy-w/2,w,w)}
function genWorld(){
 drawWater();drawRoads();
 const park=[1190,2390,1100,530];
 CX_.forEach(([xl,xr],ci)=>CY_.forEach(([yt,yb],ri)=>{
  if(yt==4290&&xl>=4320)return;if(xl>=1140&&xr<=2340&&yt>=2340&&yb<=2970)return;
  let xr2=xr;if(yt==4290&&xr==3960)xr2=3630;
  const x0=xl+50,x1=xr2>=WW?xr2-14:(xr2==3630?xr2-20:xr2-50),y0=yt+(yt==3300?93:50),y1=yb-(yb==3300?93:50);if(x1-x0<80||y1-y0<80)return;
  const a=[x0,y0,x1-x0,y1-y0];mp('g',a[0],a[1],a[2],a[3]);
  if(xl==1560&&yt==1650)return hospBlock(a);
  const key=(ci*7+ri*13)%17;
  if(a[2]<=450&&key%5==2)return sqBlock(a);
  if(key%5==4||(a[2]>600&&key%3==1&&ri%2==0))return shopBlock(a);
  resBlock(a)}));
 groundRect(park,'grass');parkBlock(park);mp('g',park[0],park[1],park[2],park[3]);plaza();
 lampsAlong();ruralStrips();forestTrees();promenade()}
const CX_=[[750,1140],[1140,1560],[1560,2340],[2340,2760],[2760,3210],[3210,3960],[4320,4740],[4740,WW]],CY_=[[660,990],[990,1320],[1320,1650],[1650,1980],[1980,2340],[2340,2640],[2640,2970],[2970,3300],[3300,3630],[3630,3960],[3960,4290],[4290,4620]];

function replay(ctx,cmds,x0,y0){for(const c of cmds){switch(c.k){case 0:ctx.fillStyle=c.c;ctx.fillRect(c.x-x0,c.y-y0,c.w,c.h);break;
 case 1:case 2:{ctx.beginPath();for(const q of c.p){switch(q[0]){case 0:ctx.moveTo(q[1]-x0,q[2]-y0);break;case 1:ctx.lineTo(q[1]-x0,q[2]-y0);break;case 2:ctx.quadraticCurveTo(q[1]-x0,q[2]-y0,q[3]-x0,q[4]-y0);break;case 3:ctx.closePath();break;case 4:ctx.arc(q[1]-x0,q[2]-y0,q[3],q[4],q[5]);break;case 5:ctx.ellipse(q[1]-x0,q[2]-y0,q[3],q[4],q[5],q[6],q[7]);break}}
  if(c.k==1){ctx.fillStyle=c.c;ctx.fill()}else{ctx.strokeStyle=c.c;ctx.lineWidth=c.lw;ctx.lineCap=c.cap;ctx.stroke()}break}
 case 3:ctx.font=c.f;ctx.textAlign=c.a;ctx.fillStyle=c.c;ctx.fillText(c.s,c.x-x0,c.y-y0);break}}}
let GB=new Map(),HB=new Map();const GC=new Map(),HC=new Map();
function indexRec(rec,B){B.clear();const mx=Math.floor(WW/CHK),my=Math.floor(WH/CHK);for(const c of rec.cmds){const b=c.b,x0=Math.max(0,Math.floor(b[0]/CHK)),x1=Math.min(mx,Math.floor(b[2]/CHK)),y0=Math.max(0,Math.floor(b[1]/CHK)),y1=Math.min(my,Math.floor(b[3]/CHK));
 for(let gx=x0;gx<=x1;gx++)for(let gy=y0;gy<=y1;gy++){const k=gx+','+gy;let a=B.get(k);if(!a)B.set(k,a=[]);a.push(c)}}}
function chunk(M,B,cx,cy,ground){const k=cx+','+cy;let c=M.get(k);if(c){M.delete(k);M.set(k,c);return c}
 c=mk(CHK,CHK);const g=c.getContext('2d');
 if(ground){g.fillStyle=winter?'#cfd7de':'#445437';g.fillRect(0,0,CHK,CHK);const rn=rng(cx*7919+cy*104729+(winter?1:0)),pal=winter?['#bcc6ce','#dde3e8','#aeb8c0','#e9eef2']:['#3b4a2f','#4f6040','#566a44','#3a4630'];for(let i=0;i<1300;i++){g.fillStyle=pal[rn()*4|0];g.fillRect(rn()*CHK,rn()*CHK,2+rn()*4,1+rn()*2)}}
 const a=B.get(k);if(a)replay(g,a,cx*CHK,cy*CHK);M.set(k,c);if(M.size>32)M.delete(M.keys().next().value);return c}
const cG=(x,y)=>chunk(GC,GB,x,y,1),cH=(x,y)=>chunk(HC,HB,x,y,0);
function drawWorldG(cx,cy){const x0=Math.max(0,Math.floor(cx/CHK)),x1=Math.min(Math.floor(WW/CHK),Math.floor((cx+VW-1)/CHK)),y0=Math.max(0,Math.floor(cy/CHK)),y1=Math.min(Math.floor(WH/CHK),Math.floor((cy+VH-1)/CHK));for(let gy=y0;gy<=y1;gy++)for(let gx=x0;gx<=x1;gx++)X.drawImage(cG(gx,gy),gx*CHK-cx,gy*CHK-cy)}
function drawWorldH(cx,cy){const x0=Math.max(0,Math.floor(cx/CHK)),x1=Math.min(Math.floor(WW/CHK),Math.floor((cx+VW-1)/CHK)),y0=Math.max(0,Math.floor(cy/CHK)),y1=Math.min(Math.floor(WH/CHK),Math.floor((cy+VH-1)/CHK));for(let gy=y0;gy<=y1;gy++)for(let gx=x0;gx<=x1;gx++)X.drawImage(cH(gx,gy),gx*CHK,gy*CHK)}
function prefetch(){const gx=Math.floor((cam.x+VW/2)/CHK),gy=Math.floor((cam.y+VH/2)/CHK);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const x=gx+dx,y=gy+dy;if(x<0||y<0||x>Math.floor(WW/CHK)||y>Math.floor(WH/CHK))continue;if(!GC.has(x+','+y)){cG(x,y);return}if(!HC.has(x+','+y)){cH(x,y);return}}}
let fmDirty=1;const FLBL=[['ПАРК',1740,2640],['БОЛЬНИЦА',1950,1690],['ПЛОЩАДЬ',1725,3545],['РЕКА',4140,1250],['МОРЕ',2700,5020],['ЛЕС',420,230],['ПРОСПЕКТ',3000,3235]];
function buildFullMap(){const S=.2;FM.width=Math.round(WW*S);FM.height=Math.round(WH*S);const g=FM.getContext('2d');g.fillStyle='#16201a';g.fillRect(0,0,FM.width,FM.height);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
 for(let gy=0;gy<=Math.floor(WH/CHK);gy++)for(let gx=0;gx<=Math.floor(WW/CHK);gx++){const a=new Map(),b=new Map(),x=gx*CHK*S,y=gy*CHK*S,w=CHK*S+1;g.drawImage(chunk(a,GB,gx,gy,1),x,y,w,w);g.globalAlpha=.7;g.drawImage(chunk(b,HB,gx,gy,0),x,y,w,w);g.globalAlpha=1}
 g.fillStyle='rgba(0,0,0,.16)';g.fillRect(0,0,FM.width,FM.height);fmDirty=0}
function build(){obs.length=benches.length=doors.length=lamps.length=pcars.length=kiosks.length=PK.length=0;G.cmds.length=0;H.cmds.length=0;G.ox=G.oy=H.ox=H.oy=0;G.stk.length=H.stk.length=0;OX=OY=0;MAPR=[];GC.clear();HC.clear();
 RNG=rng(20261126);genWorld();RNG=Math.random;indexRec(G,GB);indexRec(H,HB);fmDirty=1;buildGrid()}
function drawRadar(){const rs=88,ws=440,sc=rs/ws,mx=6,my=6,wx=p.x-ws/2,wy=p.y-ws/2;
 X.save();X.beginPath();X.rect(mx,my,rs,rs);X.clip();X.fillStyle='#16201a';X.fillRect(mx,my,rs,rs);
 const x0=Math.max(0,Math.floor(wx/CHK)),x1=Math.min(Math.floor(WW/CHK),Math.floor((wx+ws)/CHK)),y0=Math.max(0,Math.floor(wy/CHK)),y1=Math.min(Math.floor(WH/CHK),Math.floor((wy+ws)/CHK));
 for(let gy=y0;gy<=y1;gy++)for(let gx=x0;gx<=x1;gx++){const dx=mx+(gx*CHK-wx)*sc,dy=my+(gy*CHK-wy)*sc;X.drawImage(cG(gx,gy),dx,dy,CHK*sc,CHK*sc);X.globalAlpha=.7;X.drawImage(cH(gx,gy),dx,dy,CHK*sc,CHK*sc);X.globalAlpha=1}
 X.fillStyle='rgba(0,0,0,.16)';X.fillRect(mx,my,rs,rs);
 for(const n of npcs)if(n.st!='down'&&Math.abs(n.x-p.x)<ws/2&&Math.abs(n.y-p.y)<ws/2)r(n.Y.mil?'#4a7bd0':'#9a9a8a',mx+(n.x-wx)*sc-.5,my+(n.y-wy)*sc-.5,n.Y.mil?2:1.5,n.Y.mil?2:1.5);
 for(const q of kiosks)if(Math.abs(q.x-p.x)<ws/2&&Math.abs(q.y-p.y)<ws/2)r('#d6b25c',mx+(q.x-wx)*sc-1,my+(q.y-wy)*sc-1,2,2);
 const a=drv?drv.a:p.f,px=mx+rs/2,py=my+rs/2;X.fillStyle='#fff';X.beginPath();X.moveTo(px+Math.cos(a)*4.5,py+Math.sin(a)*4.5);X.lineTo(px+Math.cos(a+2.5)*3.4,py+Math.sin(a+2.5)*3.4);X.lineTo(px+Math.cos(a-2.5)*3.4,py+Math.sin(a-2.5)*3.4);X.closePath();X.fill();X.strokeStyle='#000';X.lineWidth=.8;X.stroke();
 X.restore();X.strokeStyle='#000';X.lineWidth=1;X.strokeRect(mx,my,rs,rs)}
let fmTimer=0;const mapOpen=()=>document.getElementById('fm').style.display=='flex';
function fmDraw(){if(fmDirty)buildFullMap();const c=document.getElementById('fmc'),g=c.getContext('2d');if(c.width!=FM.width){c.width=FM.width;c.height=FM.height}g.drawImage(FM,0,0);const k=c.width/WW,bl=(Date.now()/350|0)%2;
 g.font='bold 14px monospace';g.textAlign='center';g.lineJoin='round';for(const[l_,x,y]of FLBL){g.lineWidth=4;g.strokeStyle='rgba(0,0,0,.75)';g.strokeText(l_,x*k,y*k);g.fillStyle='#e8e0c0';g.fillText(l_,x*k,y*k)}
 g.fillStyle='#d6b25c';for(const q of kiosks)g.fillRect(q.x*k-1.5,q.y*k-1.5,3,3);
 g.fillStyle='#c0392b';g.fillRect(HOSP.x*k-5,HOSP.y*k-1.5,10,3);g.fillRect(HOSP.x*k-1.5,HOSP.y*k-5,3,10);
 for(const n of npcs)if(n.Y.mil&&n.st!='down'){g.fillStyle='#4a7bd0';g.fillRect(n.x*k-2,n.y*k-2,4,4)}
 for(const q of cars)if(q.pol){g.fillStyle=bl?'#3a6aff':'#ff3030';g.fillRect(q.x*k-3,q.y*k-3,6,6)}
 const a=drv?drv.a:p.f,px=p.x*k,py=p.y*k,sz=drv?9:7;g.fillStyle=bl?'#fff':'#e8e0c0';g.beginPath();g.moveTo(px+Math.cos(a)*sz,py+Math.sin(a)*sz);g.lineTo(px+Math.cos(a+2.5)*sz*.75,py+Math.sin(a+2.5)*sz*.75);g.lineTo(px+Math.cos(a-2.5)*sz*.75,py+Math.sin(a-2.5)*sz*.75);g.closePath();g.fill();g.lineWidth=1.5;g.strokeStyle='#000';g.stroke()}
function openMap(){if(over||arr||mapOpen())return;pz=1;for(const k in keys)keys[k]=0;mh=0;fmDraw();document.getElementById('fm').style.display='flex';fmTimer=setInterval(fmDraw,350)}
function closeMap(){document.getElementById('fm').style.display='none';clearInterval(fmTimer);pz=0}

const NT=[{n:'прохожий',hp:30,sp:42,c:['#6d7078','#34343a'],h:'#3a2c22',w:5,a:.05},{n:'парень',hp:40,sp:52,c:['#4b6288','#2a2a30'],h:'#5a4026',w:3,a:.35},{n:'рабочий',hp:50,sp:40,c:['#8b7b3c','#27384e'],h:'#2a2a2a',w:3,a:.2,hat:'cap'},{n:'пенсионер',hp:25,sp:26,c:['#7d6350','#44403c'],h:'#bdbdb5',w:3,a:.04,hat:'ush'},{n:'подросток',hp:28,sp:62,c:['#b4703c','#3b4156'],h:'#8a6a30',w:3,a:.25},{n:'хулиган',hp:55,sp:58,c:['#8e3030','#1f1f22'],h:'#111',w:2,a:1,hat:'cap'},{n:'милиционер',hp:60,sp:50,c:['#4f5f78','#2a3140'],h:'#2a2a2a',w:0,a:0,hat:'mil',mil:1}];
const WT={'прохожий':'#55606e','парень':'#2f4a6a','рабочий':'#5a5a3a','пенсионер':'#5e4a3c','подросток':'#a04030','хулиган':'#3a3a3e','милиционер':'#58606c'},WHT={'прохожий':'#3a3a40','парень':'#222','рабочий':'#4a3a2a','пенсионер':'#6a5a4a','подросток':'#8a3a2a','хулиган':'#1a1a1a','милиционер':'#4a4f58'};
const FL=Array.from({length:70},()=>({x:R(0,480),y:R(0,270),v:R(.4,1.1),s:R(1,2),p:R(0,6)}));
const CM=[{n:'ГАЗ-24 Такси',L:52,c:'#d9a82a',taxi:1},{n:'ВАЗ-2101',L:46,c:'#a04030'},{n:'ВАЗ-2106',L:47,c:'#c9c0a0'},{n:'Москвич-412',L:48,c:'#47685f'},{n:'ЗАЗ-968',L:40,c:'#b0702a'}];
let cid=0;
const inInter=c=>c.L&&c.L.ix.some(I=>Math.abs(I.x-c.x)<90&&Math.abs(I.y-c.y)<90);
const carHalf=c=>c.m.L/2+4;
function carPos(c,t,v){if(c.turn){const T=c.turn,u=T.t+v*.65*t/T.len;if(u<1){const w=1-u;return[w*w*T.p0[0]+2*w*u*T.p1[0]+u*u*T.p2[0],w*w*T.p0[1]+2*w*u*T.p1[1]+u*u*T.p2[1]]}const rest=(u-1)*T.len/.65;return[T.p2[0]+T.h2[0]*rest,T.p2[1]+T.h2[1]*rest]}return[c.x+c.hx*v*t,c.y+c.hy*v*t]}
function carConflict(c,d){for(let t=.1;t<=1.3;t+=.1){const a=carPos(c,t,c.sp),b=carPos(d,t,d.v);if(Math.hypot(a[0]-b[0],a[1]-b[1])<28)return true}return false}
function carBlocked(c){c.pb=0;if(c.free>0)return false;
 if(!(c.pi>0)){const h0=carHalf(c),lp=Math.max(22,c.v*.22+12),wd=(c.m.W||c.m.L*.42)/2+7;
  for(const n of PED){const dx=n.x-c.x,dy=n.y-c.y;if(Math.abs(dx)>140||Math.abs(dy)>140)continue;const al=dx*c.hx+dy*c.hy,la=Math.abs(-dx*c.hy+dy*c.hx);
   if(al>3&&al<h0+lp&&la<wd){if(!c.pr)c.pr=new WeakMap();if(!c.pr.has(n)){c.pr.set(n,Math.random()<(c.att||.8));if(c.pr.get(n)&&Math.random()<.35&&D(c,p)<400)tone(c.m.bus?190:400,c.m.bus?190:400,.2,.04,'square')}if(c.pr.get(n)){c.pb=1;return true}}}}const look=Math.max(30,c.v*.45+26),half=carHalf(c);
 for(const d of BL){if(d===c)continue;const dx=d.x-c.x,dy=d.y-c.y,al=dx*c.hx+dy*c.hy,la=Math.abs(-dx*c.hy+dy*c.hx);
  if(!(c.gh>0)&&c.id>d.id&&(inInter(c)||inInter(d)||Math.hypot(dx,dy)<120)&&(Math.hypot(dx,dy)<22||(d.hx*c.hx+d.hy*c.hy<.7&&carConflict(c,d))))return true;
  if(al>3&&al<half+look+carHalf(d)*.6&&la<20){const dot=d.hx*c.hx+d.hy*c.hy;if(dot>.5)return true;if(!(c.gh>0)&&c.id>d.id&&carConflict(c,d))return true}}return false}
function rr(g,x,y,w,h,r,c){g.fillStyle=c;g.beginPath();g.moveTo(x+r,y);g.lineTo(x+w-r,y);g.quadraticCurveTo(x+w,y,x+w,y+r);g.lineTo(x+w,y+h-r);g.quadraticCurveTo(x+w,y+h,x+w-r,y+h);g.lineTo(x+r,y+h);g.quadraticCurveTo(x,y+h,x,y+h-r);g.lineTo(x,y+r);g.quadraticCurveTo(x,y,x+r,y);g.closePath();g.fill()}
function carTop(g,x,y,m,ang){const L=m.L,W=m.W||Math.round(L*.42),h=W/2,l=L/2,sn=winter?'rgba(236,241,246,.78)':0;
 g.save();g.translate(Math.round(x)+3,Math.round(y)+4);g.rotate(ang);rr(g,-l,-h,L,W,4,'rgba(0,0,0,.3)');g.restore();
 g.save();g.translate(Math.round(x),Math.round(y));g.rotate(ang);
 g.fillStyle='#101010';for(const px of[-l*.58,l*.5])for(const sy of[-1,1])g.fillRect(Math.round(px-2.5),sy>0?h-1:-h-1,5,2);
 rr(g,-l,-h,L,W,4,'rgba(0,0,0,.5)');rr(g,-l+1,-h+1,L-2,W-2,3.2,m.c);
 rr(g,-l+3,-h+2,L-6,2,1,'rgba(255,255,255,.16)');rr(g,-l+3,h-4,L-6,2,1,'rgba(0,0,0,.14)');
 rr(g,l*.34,-h+2.5,l*.56,W-5,2,'rgba(255,255,255,.1)');
 if(sn){rr(g,-l+2,-h+2,l*.3,W-4,2,sn);rr(g,l*.4,-h+3,l*.44,W-6,2,sn)}
 const cx0=-l*.46,cw=l*.78;rr(g,cx0,-h+2,cw,W-4,2.4,m.c);rr(g,cx0,-h+2,cw,W-4,2.4,'rgba(255,255,255,.22)');
 rr(g,cx0+cw-l*.2,-h+3,l*.17,W-6,1.2,'#2b353b');rr(g,cx0+1,-h+3,l*.13,W-6,1.2,'#2b353b');
 rr(g,cx0+cw-l*.2,-h+3,l*.17,2,1,'rgba(255,255,255,.18)');
 if(sn)rr(g,cx0+l*.17,-h+2.5,cw-l*.4,W-5,1.5,sn);
 g.fillStyle='#ecd98a';g.fillRect(Math.round(l-2),Math.round(-h+2),2,3);g.fillRect(Math.round(l-2),Math.round(h-5),2,3);
 g.fillStyle='#b02a2a';g.fillRect(Math.round(-l),Math.round(-h+2),2,3);g.fillRect(Math.round(-l),Math.round(h-5),2,3);
 g.fillStyle='#1b1b1b';g.fillRect(Math.round(l*.14),Math.round(-h-1),2,2);g.fillRect(Math.round(l*.14),Math.round(h-1),2,2);
 if(m.n=='ЗАЗ-968'){g.fillStyle='rgba(0,0,0,.35)';for(let q=0;q<3;q++)g.fillRect(Math.round(-l+3+q*2),Math.round(-h+4),1,Math.round(W-8))}
 if(m.n=='ВАЗ-2106'){g.fillStyle='rgba(220,220,210,.5)';g.fillRect(Math.round(l-1),Math.round(-h+2),1,Math.round(W-4));g.fillRect(Math.round(-l+1),Math.round(-h+2),1,Math.round(W-4))}
 if(m.taxi){const a=cx0+l*.22,e=cx0+cw-l*.22;for(let q=0,xx=a;xx<e;xx+=2,q++){g.fillStyle=q%2?'#161616':'#f1ecd8';g.fillRect(Math.round(xx),Math.round(-h+3),2,2);g.fillStyle=q%2?'#f1ecd8':'#161616';g.fillRect(Math.round(xx),Math.round(h-5),2,2)}
  g.fillStyle='#2a2a2a';g.fillRect(Math.round((a+e)/2-3),-4,6,8);g.fillStyle='#f3e8b8';g.fillRect(Math.round((a+e)/2-2),-3,4,6)}
 if(m.pol){rr(g,-l+3,-h+2.5,L-6,2,1,'#2f5f9a');rr(g,-l+3,h-4.5,L-6,2,1,'#2f5f9a');const ph=stars>0?((t*7|0)%2):-1;g.fillStyle=ph==0?'#ff3030':'#5a1a1a';g.fillRect(Math.round(cx0+cw*.35),-5,3,4);g.fillStyle=ph==1?'#3a6aff':'#1a2a5a';g.fillRect(Math.round(cx0+cw*.35),1,3,4)}
 g.restore()}
const RAF={n:'РАФ-2203',L:56,W:23,c:'#e8e4d8',c2:'#c0392b',bus:1,van:1};
const POL={n:'ГАЗ-24 Милиция',L:52,c:'#d8c24a',pol:1};
const TRK=[{n:'ГАЗ-53',L:64,W:24,c:'#3a6a8a',c2:'#8a6a3a',truck:1,cab:.25},{n:'ЗИЛ-130',L:72,W:26,c:'#8a4a3a',c2:'#6a7a5a',truck:1,cab:.23},{n:'КамАЗ',L:84,W:27,c:'#c0a030',c2:'#4a5a6a',truck:1,cab:.21,cabover:1}];
const BUS=[RAF,{n:'ЛиАЗ-677',L:86,W:26,c:'#b5542b',c2:'#d8cfa8',bus:1},{n:'ПАЗ-672',L:66,W:22,c:'#3f6a9c',c2:'#d8d4c4',bus:1},{n:'ЛАЗ-695',L:76,W:24,c:'#7a8a3c',c2:'#d8cfa8',bus:1}];
function bus(g,x,y,m,fl){const L=m.L,l=L/2;g.save();g.translate(Math.round(x),Math.round(y));if(fl)g.scale(-1,1);
 g.fillStyle='rgba(0,0,0,.3)';g.fillRect(-l+4,-4,L,15);
 rc(m.c,-l,-12,L,18,g);rc(m.c2,-l,0,L,4,g);rc('rgba(0,0,0,.25)',-l,-12,L,1,g);
 rc(m.c,-l,-19,L,7,g);rc('rgba(255,255,255,.2)',-l,-19,L,7,g);if(winter)rc('rgba(236,241,246,.8)',-l+2,-18,L-4,5,g);
 for(let i=0;i<3;i++)rc('rgba(0,0,0,.2)',Math.round(-l*.6+i*L*.3),-17,6,3,g);
 const n=Math.floor((L-26)/11);for(let i=0;i<n;i++)rc('#2c363c',Math.round(-l+5+i*11),-10,8,7,g);
 rc('#232b30',Math.round(l-19),-11,7,15,g);rc('rgba(255,255,255,.22)',Math.round(l-16),-11,1,15,g);
 rc('#232b30',Math.round(-l*.1),-11,7,15,g);rc('rgba(255,255,255,.22)',Math.round(-l*.1+3),-11,1,15,g);
 rc('#2c363c',Math.round(l-10),-10,8,8,g);rc('#e8d8a0',Math.round(l-9),-17,6,2,g);
 rc('#e8dfa0',Math.round(l-2),0,2,3,g);rc('#a33',-l,-2,2,4,g);g.fillStyle='#111';
 for(const k of[-L*.3,L*.32]){g.beginPath();g.arc(Math.round(k),6,4.5,0,7);g.fill()}g.restore()}
function busTop(g,x,y,m,ang){const L=m.L,W=m.W,h=W/2,l=L/2;
 g.save();g.translate(Math.round(x)+3,Math.round(y)+4);g.rotate(ang);rr(g,-l,-h,L,W,4,'rgba(0,0,0,.3)');g.restore();
 g.save();g.translate(Math.round(x),Math.round(y));g.rotate(ang);
 g.fillStyle='#101010';for(const px of[-l*.5,l*.42])for(const sy of[-1,1])g.fillRect(Math.round(px-3),sy>0?h-1:-h-1,6,2);
 rr(g,-l,-h,L,W,4,'rgba(0,0,0,.5)');rr(g,-l+1,-h+1,L-2,W-2,3.2,m.c);
 rr(g,-l+2,-h+1,L-4,2,1,m.c2);rr(g,-l+2,h-3,L-4,2,1,m.c2);
 rr(g,-l+5,-h+4,L-14,W-8,2,'rgba(255,255,255,.2)');if(winter)rr(g,-l+6,-h+5,L-16,W-10,2,'rgba(236,241,246,.8)');
 g.fillStyle='rgba(0,0,0,.2)';for(let i=0;i<3;i++)g.fillRect(Math.round(-l*.55+i*L*.28),Math.round(-h+W*.34),6,Math.round(W*.32));
 rr(g,l-7,-h+2.5,4,W-5,1.2,'#2b353b');rr(g,-l+2.5,-h+3,3,W-6,1,'#2b353b');
 g.fillStyle='#ecd98a';g.fillRect(Math.round(l-2),Math.round(-h+2),2,3);g.fillRect(Math.round(l-2),Math.round(h-5),2,3);
 g.fillStyle='#b02a2a';g.fillRect(Math.round(-l),Math.round(-h+2),2,3);g.fillRect(Math.round(-l),Math.round(h-5),2,3);
 g.fillStyle='rgba(0,0,0,.3)';g.fillRect(Math.round(l*.12),Math.round(-h+2),1,W-4);g.fillRect(Math.round(-l*.1),Math.round(-h+2),1,W-4);
 g.restore()}
function truck(g,x,y,m,fl){const L=m.L,l=L/2,co=!!m.cabover,cw=Math.round(L*(co?.19:.14)),hd=co?0:Math.round(L*.17),bl=L-cw-hd,bx=-l,cx=bx+bl,hx=cx+cw,ch=co?19:16;
 g.save();g.translate(Math.round(x),Math.round(y));if(fl)g.scale(-1,1);
 g.fillStyle='rgba(0,0,0,.3)';g.fillRect(-l+4,-3,L,14);
 rc('#222',bx+1,2,L-2,3,g);                                              // frame
 rc('#6b5634',bx+1,-13,bl-2,4,g);                                       // far board (inside of the bed)
 rc(m.c2,bx,-9,bl,11,g);rc('rgba(255,255,255,.16)',bx,-9,bl,1,g);       // near side board
 for(let q=-6;q<1;q+=4)rc('rgba(0,0,0,.18)',bx,q,bl,1,g);               // planks
 for(let k=bx+3;k<bx+bl-2;k+=11)rc('rgba(0,0,0,.3)',k,-9,2,11,g);       // stakes
 rc('rgba(0,0,0,.35)',bx,-9,1,11,g);rc('rgba(0,0,0,.35)',bx+bl-1,-9,1,11,g);
 rc(m.c,cx,-ch+3,cw,ch+0,g);rc('rgba(255,255,255,.2)',cx,-ch+3,cw,2,g);rc('rgba(0,0,0,.25)',cx,-ch+3,1,ch,g);  // cab
 rc('#2c363c',cx+3,-ch+6,cw-6,co?7:6,g);rc('rgba(255,255,255,.18)',cx+3,-ch+6,cw-6,1,g);rc('rgba(0,0,0,.28)',cx+cw/2,-ch+13,1,8,g);rc('#222',cx+cw/2+2,-ch+14,3,1,g);
 if(hd){rc(m.c,hx,-7,hd,10,g);rc('rgba(255,255,255,.22)',hx,-7,hd,2,g);rc('rgba(0,0,0,.2)',hx+hd/2,-5,1,6,g);rc('#2a2a2a',l-2,-5,2,7,g);rc('#e8dfa0',l-3,-3,3,3,g);rc('#8a8a82',l-1,2,3,2,g)}
 else{rc('#2a2a2a',l-2,-3,2,6,g);rc('#e8dfa0',l-3,-6,3,3,g)}
 rc('#a33',bx,-2,2,3,g);
 for(const k of[-L*.34,-L*.2,l-hd-cw*.45-(co?0:2)]){g.fillStyle='#111';g.beginPath();g.arc(Math.round(k),6,5,0,7);g.fill();g.fillStyle='#555';g.beginPath();g.arc(Math.round(k),6,2,0,7);g.fill()}
 if(winter)rc('rgba(236,241,246,.85)',bx+1,-14,bl-2,2,g);g.restore()}
function truckTop(g,x,y,m,ang){const L=m.L,W=m.W,h=W/2,l=L/2,cw=L*(m.cab||.32),bl=L-cw;g.save();g.translate(Math.round(x),Math.round(y));g.rotate(ang);
 g.fillStyle='rgba(0,0,0,.28)';g.fillRect(-l+3,-h+3,L,W);g.fillStyle='#101010';for(const px of[-l*.5,l*.45])for(const sy of[-1,1])g.fillRect(Math.round(px-3),sy>0?h-1:-h-1,6,2);
 rr(g,-l,-h,L,W,3,'rgba(0,0,0,.5)');rr(g,-l+1,-h+1,bl-1,W-2,2,m.c2);rr(g,-l+3,-h+3,bl-5,W-6,1.5,'rgba(255,255,255,.14)');
 for(let i=1;i*9<bl-4;i++){g.fillStyle='rgba(0,0,0,.18)';g.fillRect(Math.round(-l+3+i*9),Math.round(-h+3),1,Math.round(W-6))}
 rr(g,-l+bl+1,-h+1,cw-2,W-2,3,m.c);rr(g,-l+bl+3,-h+3,cw*.5,W-6,2,'rgba(255,255,255,.2)');rr(g,l-7,-h+3,4,W-6,1,'#2b353b');
 g.fillStyle='#e8dfa0';g.fillRect(Math.round(l-2),Math.round(-h+2),2,3);g.fillRect(Math.round(l-2),Math.round(h-5),2,3);g.fillStyle='#a33';g.fillRect(Math.round(-l),Math.round(-h+2),2,3);g.fillRect(Math.round(-l),Math.round(h-5),2,3);
 if(winter)rr(g,-l+3,-h+3,bl-5,W-6,1.5,'rgba(236,241,246,.75)');g.restore()}
function drawVeh(x,y,m,a){const hz=Math.abs(Math.cos(a))>=Math.abs(Math.sin(a));
 if(m.pol&&stars>0){const ph=(t*7|0)%2;X.fillStyle=ph?'rgba(60,100,255,.15)':'rgba(255,50,50,.15)';X.beginPath();X.arc(x,y,40,0,7);X.fill()}
 if(m.truck){if(hz)truck(X,x,y,m,Math.cos(a)<0);else truckTop(X,x,y,m,a)}
 else if(m.bus){if(hz)bus(X,x,y,m,Math.cos(a)<0);else busTop(X,x,y,m,a)}
 else if(hz)car(X,x,y,m.L,m.c,Math.cos(a)<0,m.taxi,m.pol);else carTop(X,x,y,m,a)}
function drawCar(c){drawVeh(c.x,c.y,c.m,Math.atan2(c.hy,c.hx))}
let polT=0;
function crewNPCs(c,st){const a=c.a!==undefined?c.a:Math.atan2(c.hy,c.hx),W=c.m.W||19,out=[];for(let k=0;k<2;k++){const sd=k?1:-1,x=c.x-Math.sin(a)*sd*(W/2+12),y=c.y+Math.cos(a)*sd*(W/2+12),Y=NT[6],bk=blocked(x,y,6,0);const q_={x:bk?c.x:x,y:bk?c.y:y,Y,hp:Y.hp,mh:Y.hp,st,tm:25,tg:0,tx:x,ty:y,f:0,ph:0,hurt:0,say:'Стоять! Милиция!',sayT:2,bar:0,cd:0,atk:0,kx:-Math.sin(a)*sd*160,ky:Math.cos(a)*sd*160,agr:0,brave:0,stun:.3,sc:0,mv:0,stk:0,rr:R(70,140),spd:R(.85,1),sj:R(-.3,.3),mr:Math.random(),sk:Math.random(),fem:false};npcs.push(q_);out.push(q_)}return out}
function polReturn(dt){if(stars<=0||over)return;
 for(let i=PK.length-1;i>=0;i--){const k=PK[i];if(!k.crew)continue;const al=k.crew.filter(n=>n.st!='down'&&npcs.includes(n));if(!al.length){k.crew=null;continue}
  if(!al.some(n=>n.st=='tocar')){const need=drv?200:650;if(al.every(n=>D(n,p)>need&&D(n,k)<1100)){for(const n of al){if(n.b){n.b.occ=0;n.b=0}n.st='tocar';n.tk=k;n.tm=70;n.say='В машину!';n.sayT=1.6;n.tg=0}}}
  else if(al.every(n=>n.st=='tocar'&&D(n,k)<66)){
   for(const n of al){const j=npcs.indexOf(n);if(j>=0)npcs.splice(j,1)}
   PK.splice(i,1);for(const o of k.ob){const j=obs.indexOf(o);if(j>=0)obs.splice(j,1)}buildGrid();PKd=1;
   const c=k.pc;c.v=0;c.stp=0;c.turn=null;c.last=null;c.crew=al.length;c.sp=R(150,190);c.x=k.x;c.y=k.y;cars.push(c);tone(700,950,.3,.04,'sawtooth')}}}
function parkAs(c,cr){const a=Math.atan2(c.hy,c.hx),segs=carSegs({x:c.x,y:c.y,a,m:c.m});for(const o of segs)obs.push(o);buildGrid();PKd=1;PK.push({n:c.m.n,x:c.x,y:c.y,m:c.m,a,ob:segs,ab:1,own:0,t0:t,hx:Math.cos(a),hy:Math.sin(a),v:0,id:0,pc:c,crew:cr})}
function spawnCar(pol){const o=[];
 for(const L of VL)if(Math.abs(L.c-p.x)<650)for(const d of[1,-1]){const pos=p.y-d*R(320,480);if(inSeg(L,pos,0))o.push({L,hx:0,hy:d,pos})}
 for(const L of HL)if(Math.abs(L.c-p.y)<650)for(const e of[1,-1]){const pos=p.x-e*R(420,620);if(inSeg(L,pos,0))o.push({L,hx:e,hy:0,pos})}
 if(!o.length)return;const c=P(o),rr_=Math.random(),m=pol?POL:rr_<.18?P(BUS):rr_<.3?P(TRK):P(CM),L=c.L,lo=P(L.w.ln),x=L.o=='h'?c.pos:L.c-c.hy*lo,y=L.o=='h'?L.c+c.hx*lo:c.pos;
 if(x<-60||x>WW+60||y<-60||y>WH+60)return;
 for(const q of cars)if((q.hx==c.hx&&q.hy==c.hy&&Math.abs(q.x-x)<120&&Math.abs(q.y-y)<120)||Math.hypot(q.x-x,q.y-y)<(q.m.L+m.L)/2+30)return;
 const sp=pol?R(150,190):m.truck?R(80,115):m.bus?R(85,125):R(110,170);cars.push({x,y,hx:c.hx,hy:c.hy,v:sp,sp,id:++cid,m,turn:null,last:null,att:pol?.97:R(.55,.97),L,lo,pol:pol?1:0,crew:pol?2:0});if(pol){tone(700,950,.35,.05,'sawtooth');tone(950,700,.35,.05,'sawtooth',.35)}if(Math.random()<.4)tone(m.bus?200:420,m.bus?200:420,.3,.04,'square')}
function stepCar(c,dt){if(!c.sp)c.sp=c.v;if(!c.id)c.id=++cid;
 c.gh=(c.gh||0)-dt;c.free=(c.free||0)-dt;c.pi=(c.pi||0)-dt;c.st=c.v<5?(c.st||0)+dt:0;if(c.st>8){c.free=3;c.st=0}const bl=carBlocked(c);c.bt=bl?(c.bt||0)+dt:0;if(c.bt>3.5){c.gh=3;c.bt=0}c.v=bl?Math.max(0,c.v-(c.pb?300:520)*dt):(c.stp?Math.max(0,c.v-380*dt):Math.min(c.sp,c.v+170*dt));c.pbt=c.pb?(c.pbt||0)+dt:0;if(c.pbt>4){c.pi=3;c.pbt=0}
 if(c.turn){const T=c.turn;T.t+=c.v*.65*dt/T.len;if(T.t>=1){c.x=T.p2[0];c.y=T.p2[1];c.hx=T.h2[0];c.hy=T.h2[1];c.turn=null;c.last=T.key;c.L=T.K;c.lo=T.lo2}
  else{const t=T.t,u=1-t;c.x=u*u*T.p0[0]+2*u*t*T.p1[0]+t*t*T.p2[0];c.y=u*u*T.p0[1]+2*u*t*T.p1[1]+t*t*T.p2[1];const tx=2*u*(T.p1[0]-T.p0[0])+2*t*(T.p2[0]-T.p1[0]),ty=2*u*(T.p1[1]-T.p0[1])+2*t*(T.p2[1]-T.p1[1]),l=Math.hypot(tx,ty)||1;c.hx=tx/l;c.hy=ty/l}return}
 c.x+=c.hx*c.v*dt;c.y+=c.hy*c.v*dt;const L=c.L;if(!L)return;
 for(const I of L.ix){if(c.last===I)continue;const K=L.o=='v'?I.h:I.v,half=K.w.as+8,hz=L.o=='h',
   along=hz?(c.x-I.x)*c.hx:(c.y-I.y)*c.hy,lane=hz?Math.abs(c.y-(L.c+c.hx*c.lo)):Math.abs(c.x-(L.c-c.hy*c.lo));
  if(lane<4&&along>-(half+14)&&along<-half){
   const rp=h=>[-h[1],h[0]],h1=[c.hx,c.hy],hr=rp(h1),hl=[h1[1],-h1[0]],pos=hz?I.x:I.y,dl=hz?c.hx:c.hy,kp=hz?I.y:I.x,opts=[],okT=h=>inSeg(K,kp+(K.o=='h'?h[0]:h[1])*70);
   if(inSeg(L,pos+dl*70))opts.push(h1);if(okT(hr))opts.push(hr);if(okT(hl))opts.push(hl);
   let h2=h1;if(!(opts.includes(h1)&&Math.random()<.55)){const tn=opts.filter(h=>h!==h1);if(tn.length)h2=P(tn)}
   if(c.pol&&c.crew&&stars>0&&opts.length>1){let bd=1e18;for(const h of opts){const dx=p.x-(I.x+h[0]*160),dy=p.y-(I.y+h[1]*160),dd=dx*dx+dy*dy;if(dd<bd){bd=dd;h2=h}}}
   if(h2===h1){c.last=I;continue}
   const r1=rp(h1),r2=rp(h2),lo2=P(K.w.ln),d1=K.w.as+4,d2=L.w.as+4;
   const p0=[I.x-h1[0]*d1+r1[0]*c.lo,I.y-h1[1]*d1+r1[1]*c.lo],p2=[I.x+h2[0]*d2+r2[0]*lo2,I.y+h2[1]*d2+r2[1]*lo2],p1=[I.x+r1[0]*c.lo+r2[0]*lo2,I.y+r1[1]*c.lo+r2[1]*lo2];
   c.turn={t:0,p0,p1,p2,h2,key:I,K,lo2,len:(Math.hypot(p1[0]-p0[0],p1[1]-p0[1])+Math.hypot(p2[0]-p1[0],p2[1]-p1[1]))*.9};c.x=p0[0];c.y=p0[1];return}}}
function vehDist(px,py,x,y,a,m){const dx=px-x,dy=py-y,c=Math.cos(a),s=Math.sin(a),lx=dx*c+dy*s,ly=-dx*s+dy*c,W=m.W||Math.round(m.L*.42);return Math.hypot(Math.max(Math.abs(lx)-m.L/2,0),Math.max(Math.abs(ly)-W/2,0))}
function nearCar(){if(over||arr||drv)return null;let b=null,bd=22;for(const c of cars){const d=vehDist(p.x,p.y,c.x,c.y,Math.atan2(c.hy,c.hx),c.m);if(d<bd){bd=d;b=c}}for(const q of PK){const d=vehDist(p.x,p.y,q.x,q.y,q.a,q.m);if(d<bd){bd=d;b=q}}return b}
function engStart(){if(!AC||engOsc)return;engOsc=AC.createOscillator();const g=AC.createGain(),f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=520;engOsc.type='sawtooth';engOsc.frequency.value=45;g.gain.value=.045;engOsc.connect(f);f.connect(g);g.connect(AC.destination);engOsc.start()}
function engStop(){if(engOsc){try{engOsc.stop()}catch(e){}engOsc=null}}
const VMAX=m=>m.truck?150:m.bus?170:m.taxi?250:m.pol?260:230,ACC=m=>m.truck?90:m.bus?110:m.pol?220:190;
function okAt(x,y,a,m){const r=Math.max(6,(m.W||m.L*.42)/2-3);for(const o of[-.34,0,.34])if(blocked(x+Math.cos(a)*m.L*o,y+Math.sin(a)*m.L*o,r,0))return false;return true}
function crash(sp){if(sp>90&&!(drv.ct>0)){drv.ct=.5;hitP(Math.min(20,(sp-90)*.14),drv.a+PI);shake=.2;nz(220,.3,.55)}}
function driveStep(dt){const d=drv,m=d.m,k=keys,W=m.W||Math.round(m.L*.42);d.ct=(d.ct||0)-dt;
 let st=((k.KeyD||k.ArrowRight)?1:0)-((k.KeyA||k.ArrowLeft)?1:0),tgt=null;if(jid!==null&&Math.hypot(jxv,jyv)>.28)tgt=Math.atan2(jyv,jxv)+(d.v<-3?PI:0);
 const gas=k.KeyW||k.ArrowUp||pedG,brk=k.KeyS||k.ArrowDown||k.Space||pedB,vm=VMAX(m);
 if(brk)d.v+=(d.v>8?-420:-130)*dt;else if(gas)d.v+=(d.v<-1?420:ACC(m)*(1-Math.max(0,d.v)/vm*.85))*dt;else d.v*=Math.max(0,1-.8*dt);
 d.v=Math.max(-55,Math.min(vm,d.v));
 const sf=Math.min(1,Math.abs(d.v)/60),oa=d.a,wm=2.4*sf*(1-.35*Math.abs(d.v)/vm);if(tgt!==null){let df=tgt-d.a;df=Math.atan2(Math.sin(df),Math.cos(df));d.a+=Math.max(-wm,Math.min(wm,df*6))*dt}else d.a+=st*wm*(d.v<0?-1:1)*dt;if(!okAt(d.x,d.y,d.a,m))d.a=oa;
 const nx=d.x+Math.cos(d.a)*d.v*dt,ny=d.y+Math.sin(d.a)*d.v*dt;
 if(okAt(nx,ny,d.a,m)){d.x=nx;d.y=ny}else{const sp=Math.abs(d.v);if(okAt(nx,d.y,d.a,m))d.x=nx;else if(okAt(d.x,ny,d.a,m))d.y=ny;crash(sp);d.v*=-.2}
 const c0=Math.cos(d.a),s0=Math.sin(d.a);
 for(const n of npcs){if(n.st=='down')continue;const dx=n.x-d.x,dy=n.y-d.y,lx=dx*c0+dy*s0,ly=-dx*s0+dy*c0;
  if(Math.abs(lx)<m.L/2+3&&Math.abs(ly)<W/2+4){if(Math.abs(d.v)>35){if((n.cc||0)<=0){n.cc=1.2;hurtN(n,Math.min(95,Math.abs(d.v)*.42),Math.atan2(dy,dx));const sg=d.v<0?-1:1;n.kx=c0*sg*220;n.ky=s0*sg*220;d.v*=.93;shake=.12}}else move(n,(dx>0?1:-1)*20*dt,(dy>0?1:-1)*20*dt,6,0)}}
 for(const c of cars){const dx=c.x-d.x,dy=c.y-d.y,lx=dx*c0+dy*s0,ly=-dx*s0+dy*c0;if(Math.abs(lx)<(c.m.L+m.L)/2*.8&&Math.abs(ly)<((c.m.W||c.m.L*.42)+W)/2){const l=Math.hypot(dx,dy)||1;d.x-=dx/l*3;d.y-=dy/l*3;crash(Math.abs(d.v)*.8);d.v*=.6;c.v=Math.max(0,c.v*.4)}}
 d.hx=Math.cos(d.a);d.hy=Math.sin(d.a);p.x=d.x;p.y=d.y;
 if(engOsc)engOsc.frequency.value=40+Math.abs(d.v)*.5+(gas?12:0)}
function enterExit(){if(over||arr)return false;if(drv){exitCar();return true}const c=nearCar();if(!c)return false;enterCar(c);return true}
function enterCar(c){const isT=cars.includes(c),a=isT?Math.atan2(c.hy,c.hx):c.a,m=c.m,W=m.W||Math.round(m.L*.42);let wit=false;
 if(isT){cars.splice(cars.indexOf(c),1);const side=Math.random()<.5?1:-1,dx=-Math.sin(a)*side,dy=Math.cos(a)*side,Y=P(NT.slice(0,5)),px=c.x+dx*(W/2+10),py=c.y+dy*(W/2+10);
  npcs.push({x:blocked(px,py,6,0)?c.x:px,y:blocked(px,py,6,0)?c.y:py,Y,hp:Y.hp*.8,mh:Y.hp,st:'flee',tm:6,tx:px,ty:py,f:0,ph:0,hurt:.25,say:'Моя машина!',sayT:2.2,bar:3,cd:0,atk:0,kx:dx*240,ky:dy*240,agr:0,brave:0,stun:.6,sc:0,mv:0,stk:0,rr:100,spd:1,sj:0,mr:Math.random(),sk:Math.random(),fem:Math.random()<.35});wit=true}
 else{PK.splice(PK.indexOf(c),1);for(const o of c.ob){const i=obs.indexOf(o);if(i>=0)obs.splice(i,1)}buildGrid();PKd=1;wit=npcs.some(q=>q.st!='down'&&D(q,c)<(q.Y.mil?420:280))}
 const was=!!c.own;drv={x:c.x,y:c.y,a,v:isT?c.v:0,m,hx:Math.cos(a),hy:Math.sin(a),id:0,ct:0,own:1};p.x=c.x;p.y=c.y;p.z=0;p.vz=0;p.w=0;bp.className='';
 keys.KeyA=keys.KeyD=keys.KeyW=keys.KeyS=keys.ShiftLeft=0;document.body.classList.add('drv');engStart();
 if(!was){shout(p,320);setStars(2)}if(isT&&c.pol&&c.crew){npcs.pop();crewNPCs({x:c.x,y:c.y,a,m},'shoot');setStars(3);say('Угон милицейской машины!')}tone(300,180,.12,.1,'square')}
function carSegs(d){const a=d.a,m=d.m,W=m.W||Math.round(m.L*.42),ca=Math.cos(a),sa=Math.sin(a),segs=[];for(let q=0;q<3;q++){const off=m.L*(q-1)/3,cx=d.x+ca*off,cy=d.y+sa*off,aw=(Math.abs(ca)*m.L/3+Math.abs(sa)*W)*.9,ah=(Math.abs(sa)*m.L/3+Math.abs(ca)*W)*.9;segs.push({x:cx-aw/2,y:cy-ah/2,w:aw,h:ah})}return segs}
function abandonCar(){const d=drv,segs=carSegs(d),a=d.a;for(const o of segs)obs.push(o);buildGrid();PKd=1;PK.push({n:d.m.n,x:d.x,y:d.y,m:d.m,a,ob:segs,ab:1,own:1,t0:t,hx:Math.cos(a),hy:Math.sin(a),v:0,id:0});
 drv=null;document.body.classList.remove('drv');engStop();keys.KeyA=keys.KeyD=keys.KeyW=keys.KeyS=0;pedG=pedB=0;p.mv=0;p.z=0;p.vz=0}
function exitCar(){const d=drv;if(Math.abs(d.v)>45){say('Остановите машину');return}
 const a=d.a,m=d.m,W=m.W||Math.round(m.L*.42),ca=Math.cos(a),sa=Math.sin(a),segs=carSegs(d);
 const clear=(x,y)=>!blocked(x,y,6,0)&&segs.every(o=>x+7<o.x||x-7>o.x+o.w||y+7<o.y||y-7>o.y+o.h);
 let ok=false;
 for(let dist=W/2+12;dist<=W/2+90&&!ok;dist+=8)for(const sd of[1,-1])for(const k of[0,.3,-.3,.5,-.5]){const x=d.x-sa*sd*dist+ca*m.L*k,y=d.y+ca*sd*dist+sa*m.L*k;if(!ok&&clear(x,y)){p.x=x;p.y=y;ok=true}}
 if(!ok){say('Нет места, чтобы выйти');return}
 abandonCar()}
function deadScreen(){r('rgba(0,0,0,.74)',0,0,VW,VH);tx('БЕЗ СОЗНАНИЯ',VW/2,VH/2-8,'#c9a84a','bold 26px monospace',X);tx('Вас доставят в больницу',VW/2,VH/2+14,'#bdb59a','12px monospace',X)}
function respawn(){if(over!=1)return;if(drv)abandonCar();over=0;document.body.classList.remove('dead');
 let x=HOSP.x,y=HOSP.y;if(blocked(x,y,6,0)){const f=freeCell(x,y);x=f[0]*CS+CS/2;y=f[1]*CS+CS/2}
 p.x=x;p.y=y;p.z=0;p.vz=0;p.hp=100;p.inv=2.5;p.hurt=0;p.w=0;bp.className='';p.f=1.57;stars=0;esc=0;pk=0;sv=0;sdT=0;arr=0;reinfT=0;bul.length=0;
 for(const m of npcs)if(m.Y.mil&&(m.st=='shoot'||m.st=='catch'))newWalk(m);for(const k in keys)keys[k]=0;pedG=pedB=0;mh=0;cam.x=p.x-VW/2;cam.y=p.y-VH/2;say('Вас привезли в больницу')}
const blocked=(x,y,q,z)=>{if(x<q||y<q||x>WW-q||y>WH-q)return 1;const a=Math.floor((x-q)/OBC),b=Math.floor((x+q)/OBC),c=Math.floor((y-q)/OBC),d=Math.floor((y+q)/OBC);for(let i=a;i<=b;i++)for(let j=c;j<=d;j++){const l=OBH.get(i*4096+j);if(l)for(const o of l){if(o.low&&z>5)continue;if(x+q>o.x&&x-q<o.x+o.w&&y+q>o.y&&y-q<o.y+o.h)return 1}}return 0};
const move=(e,dx,dy,q,z)=>{if(!blocked(e.x+dx,e.y,q,z))e.x+=dx;if(!blocked(e.x,e.y+dy,q,z))e.y+=dy};
let AC,NB;
function aud(){if(AC)return;AC=new(window.AudioContext||window.webkitAudioContext)();NB=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const s=AC.createBufferSource();s.buffer=NB;s.loop=true;const f=AC.createBiquadFilter();f.frequency.value=320;const g=AC.createGain();g.gain.value=.06;s.connect(f);f.connect(g);g.connect(AC.destination);s.start()}
function nz(fr,du,v,ty='lowpass'){if(!AC)return;const s=AC.createBufferSource();s.buffer=NB;const f=AC.createBiquadFilter();f.type=ty;f.frequency.value=fr;const g=AC.createGain(),n=AC.currentTime;g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+du);s.connect(f);f.connect(g);g.connect(AC.destination);s.start(0,Math.random());s.stop(n+du)}
function tone(a,b,du,v,ty='sine',dl=0){if(!AC)return;const o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime+dl;o.type=ty;o.frequency.setValueAtTime(a,n);o.frequency.linearRampToValueAtTime(b,n+du);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+du);o.connect(g);g.connect(AC.destination);o.start(n);o.stop(n+du)}
const keys={},M={x:480,y:270};let p,npcs,cars,t,over,cam,spT,carT,birdT,kills,coins=[],nk=0,note={s:'',t:0},bul=[],stars=0,esc=0,pk=0,sv=0,arr=0,reinfT=0,shake=0,on=0,pz=0,fT=6,sd=0,sdT=0;
const BUMP=['Эй, осторожнее!','Куда прёшь?!','Ну ты даёшь...'],ANG=['Ты чё, а?','Иди сюда!','Щас получишь!'],FLEE=['Помогите!','Милиция!','Ой-ой!'];
function reset(){document.body.classList.remove('dead');stains.length=bparts.length=0;polT=0;if(drv){drv=null;engStop();document.body.classList.remove('drv')}if(PKd){PKd=0;build()}pedG=pedB=0;p={x:950,y:2160,z:0,vz:0,hp:100,f:1.57,punch:0,hurt:0,ph:0,mv:0,inv:0,cd:0,st:0,fl:0,w:0,ammo:12,rl:0,money:5};bul=[];coins=[];note.t=0;sdT=0;stars=0;esc=0;pk=0;sv=0;arr=0;reinfT=0;document.getElementById('am').style.display='none';bp.className='';C.style.cursor='crosshair';npcs=[];cars=[];t=0;over=0;kills=0;spT=0;carT=2;birdT=3;cam={x:p.x-VW/2,y:p.y-VH/2};benches.forEach(b=>b.occ=0);for(let i=0;i<10;i++)spawn(1);spawn(1,1);spawn(1,1);for(let i=0;i<16;i++)spawnCar()}
const offs=o=>Math.abs(o.x-cam.x-VW/2)>VW/2+30||Math.abs(o.y-cam.y-VH/2)>VH/2+30;
const gone=n=>{const d=D(n,p);if(n.Y.mil&&stars>0&&n.st!='down')return n.dead||d>1600;return n.dead||d>900||(d>620&&Math.abs(n.x-cam.x-VW/2)>VW/2+40||d>620&&Math.abs(n.y-cam.y-VH/2)>VH/2+40)};
function spawn(init,mil){if(npcs.filter(m=>m.st!='down').length>=MAX&&!mil)return;
 for(let i=0;i<30;i++){const ag=R(0,6.28),rd=init?R(120,450):R(250,520),x=p.x+Math.cos(ag)*rd,y=p.y+Math.sin(ag)*rd,off=Math.abs(x-cam.x-VW/2)>VW/2+30||Math.abs(y-cam.y-VH/2)>VH/2+30;
  if((!init&&!off)||D({x,y},p)>(init?450:mil?550:900)||D({x,y},p)<120||blocked(x,y,8,0))continue;
  let q=R(0,19),ti=0;for(;ti<5&&(q-=NT[ti].w)>0;ti++);const Y=mil?NT[6]:Math.random()<.14&&!stars&&npcs.filter(m=>m.Y.mil).length<3?NT[6]:NT[ti];
  const n={x,y,Y,hp:Y.hp,mh:Y.hp,st:'walk',tm:0,tx:x,ty:y,f:R(0,6.28),ph:0,hurt:0,say:'',sayT:0,bar:0,cd:0,atk:0,kx:0,ky:0,agr:Math.random()<Y.a,brave:Math.random()<(Y.n=='пенсионер'?.1:Y.n=='рабочий'||Y.n=='парень'?.45:.25),stun:0,sc:0,mv:0,stk:0,rr:R(70,140),spd:R(.85,1),sj:R(-.3,.3),mr:Math.random(),sk:Math.random(),fem:(Y.n=='прохожий'||Y.n=='подросток'||Y.n=='пенсионер')&&Math.random()<.4};if(n.fem){n.agr=0;n.brave=0}
  const u=Math.random();
  if(u<.18){const b=benches.find(b=>!b.occ&&D(b,p)<520&&(init||offs(b)));if(b){b.occ=1;n.b=b;n.x=b.x+b.w/2;n.y=b.y+b.h+1;n.st='sit';n.tm=R(10,25)}else newWalk(n)}
  else if(u<.33){const nd=doors.filter(d=>D(d,p)<520&&(init||offs(d)));if(nd.length){const d=P(nd);n.x=d.x+R(-14,14);n.y=d.y+R(0,6);if(blocked(n.x,n.y,6,0)){n.x=x;n.y=y;newWalk(n)}else{n.st='idle';n.tm=R(8,20)}}else newWalk(n)}
  else newWalk(n);
  npcs.push(n);return}}
function newWalk(n){n.st='walk';n.tg=0;for(let i=0;i<9;i++){const a=R(0,6.28),d=R(60,260),x=n.x+Math.cos(a)*d,y=n.y+Math.sin(a)*d;if(!blocked(x,y,8,0)){n.tx=x;n.ty=y;return}}n.tx=n.x;n.ty=n.y}
function go(n,tx,ty,sp,dt){const dx=tx-n.x,dy=ty-n.y,l=Math.hypot(dx,dy);if(l<5)return 1;const ox=n.x,oy=n.y;n.f=Math.atan2(dy,dx);move(n,dx/l*sp*dt,dy/l*sp*dt,6,0);n.ph+=dt*sp*.22;n.mv=1;
 if(Math.hypot(n.x-ox,n.y-oy)<sp*dt*.3){n.stk+=dt;if(n.stk>.6){n.stk=0;return 2}}else n.stk=0;return 0}
function hitP(dm,a,nl){if(p.inv>0||over)return;p.hp-=dm;if(!drv)blood(p.x,p.y-10,a,Math.min(11,3+Math.round(dm/5)));if(nl&&p.hp<10)p.hp=10;p.hurt=.3;p.inv=.6;try{navigator.vibrate(40)}catch(e){}padRumble(140,.7,.4);shake=.2;move(p,Math.cos(a)*10,Math.sin(a)*10,6,p.z);nz(300,.15,.4);tone(110,50,.15,.25,'square');if(p.hp<=0){p.hp=0;over=1;engStop();if(!drv)pool(p);document.body.classList.add('dead')}}
function setStars(n){if(n<=stars)return;stars=n;esc=0;if(n>=4)reinfT=7;say('★'.repeat(n)+' РОЗЫСК: '+n);tone(600,300,.25,.12,'square')}
function clearStars(msg){stars=0;esc=0;pk=0;sv=0;reinfT=0;for(const m of npcs)if(m.Y.mil&&(m.st=='shoot'||m.st=='catch')&&!m.tg)newWalk(m);if(msg)say(msg)}
function fine(){if(p.money<10){say('Нет 10 рублей на штраф — вас задерживают');openArrest();return}p.money-=10;clearStars('Штраф 10 руб. Розыск снят');nz(800,.3,.3)}
function openArrest(){if(arr||over)return;arr=1;for(const k in keys)keys[k]=0;mh=0;jr();document.getElementById('am').style.display='flex'}
function arrestAct(r){document.getElementById('am').style.display='none';arr=0;if(r){setStars(3);p.inv=1.5;for(const m of npcs)if(m.Y.mil&&D(m,p)<60){const a=Math.atan2(m.y-p.y,m.x-p.x);m.kx=Math.cos(a)*200;m.ky=Math.sin(a)*200;m.stun=.4}say('Вы сопротивляетесь! Милиция стреляет на поражение')}else over=2}
const bparts=[],stains=[];
function blood(x,y,a,n){for(let i=0;i<n;i++){const an=a+R(-.9,.9),sp=R(40,130);bparts.push({x,y,vx:Math.cos(an)*sp,vy:Math.sin(an)*sp,l:R(.2,.45),s:R(1,2.4)})}if(bparts.length>160)bparts.splice(0,bparts.length-160)}
function pool(n){stains.push({x:n.x,y:n.y+2,r:R(8,12),a:.85,t:t});for(let i=0;i<3;i++)stains.push({x:n.x+R(-10,10),y:n.y+R(-6,8),r:R(2,5),a:.8,t:t})}
function hurtN(n,dm,a,g){blood(n.x,n.y-10,a,Math.min(11,3+Math.round(dm/5)));const sdf=!n.prov&&(n.att>0||(n.st=='chase'&&n.agr));
 if(!sdf){n.prov=1;const kl=n.hp-dm<=0;if(n.Y.mil)setStars(g?5:3);else if(g){if(!n.vic){n.vic=1;sv++}setStars(sv>=3?5:4)}else if(kl){pk++;setStars(pk>=2?3:2)}else setStars(1)}
 for(const q of npcs)if(q!=n&&!q.Y.mil&&q.st!='down'&&q.sc<=0&&D(q,n)<220&&Math.random()<.5){q.sc=4;q.say=P(['Драка!','Милиция!','Хулиганьё!']);q.sayT=2}
 if(Math.random()<.3)drop(n,0);n.hp-=dm;n.hurt=.25;n.stun=.3;n.bar=3.5;n.kx=Math.cos(a)*220;n.ky=Math.sin(a)*220;nz(400,.15,.45);tone(140,60,.12,.3,'square');shake=.1;
 if(n.b){n.b.occ=0;n.b=0;n.y+=9}
 if(n.hp<=0){n.st='down';n.tm=30;pool(n);kills++;n.say='';drop(n,1)}else if(n.Y.mil){n.st='shoot';n.tg=0;n.tm=15;n.say='Стоять! Милиция!';n.sayT=2}else if(n.agr||n.brave){n.st='chase';n.tm=10;n.say=P(ANG);n.sayT=1.8}else{n.st='flee';n.tm=R(3,5);n.say=P(FLEE);n.sayT=1.8}}
function shout(n,r=220){for(const q of npcs)if(q!=n&&!q.Y.mil&&q.st!='down'&&q.st!='fight'&&q.sc<=0&&D(q,n)<r&&Math.random()<.6){q.sc=4;q.say=P(['Драка!','Милиция!','Хулиганьё!','Прекратите!']);q.sayT=2}}
function hurtF(q,dm,a){blood(q.x,q.y-10,a,Math.min(9,3+Math.round(dm/5)));shout(q);q.hp-=dm;q.hurt=.25;q.stun=.15;q.bar=3;q.kx=Math.cos(a)*120;q.ky=Math.sin(a)*120;nz(450,.1,.25);if(q.hp<=0){q.st='down';q.tm=30;pool(q);q.say='';q.ft=0;drop(q,1)}}
function startFight(){const c=npcs.filter(n=>!n.Y.mil&&!n.fem&&(n.st=='walk'||n.st=='idle')&&D(n,p)<420);if(c.length<2)return;
 const a=P(c),b=c.find(q=>q!=a&&D(q,a)<260);if(!b)return;
 for(const[x,y]of[[a,b],[b,a]]){if(x.b){x.b.occ=0;x.b=0;x.y+=9}x.st='fight';x.ft=y;x.tm=R(7,12);x.cd=0;x.say=P(['Ах ты!','Ну давай!','Ты чё?!']);x.sayT=1.8}shout(a,300)}
function drop(n,big){const k=big?1+(Math.random()<.5):1;for(let i=0;i<k;i++)coins.push({x:n.x+R(-12,12),y:n.y+R(-6,8),v:Math.floor(big?(n.Y.mil?R(3,7):n.Y.n=='хулиган'?R(2,6):R(1,4)):1),t:40})}
const say=s=>{note.s=s;note.t=2.2};
function buy(i){if(!on||over||!nk)return;const it=[['газировка',2,20],['сухарики',3,30]][i];
 if(p.money<it[1]){say('Не хватает рублей!');return}if(p.hp>=100){say('Здоровье и так полное');return}
 p.money-=it[1];p.hp=Math.min(100,p.hp+it[2]);say('+'+it[2]+' HP: '+it[0]);
 if(i)for(let k=0;k<4;k++)setTimeout(()=>nz(1500,.05,.2,'bandpass'),k*70);else nz(3000,.5,.2,'highpass')}
function hurtM(q,dm,a){blood(q.x,q.y-10,a,Math.min(11,3+Math.round(dm/5)));q.hp-=dm;q.hurt=.25;q.stun=.3;q.bar=3.5;q.kx=Math.cos(a)*200;q.ky=Math.sin(a)*200;q.crim=0;if(q.b){q.b.occ=0;q.b=0;q.y+=9}if(q.hp<=0){q.st='down';q.tm=30;pool(q);q.say='';drop(q,1)}else{q.st='flee';q.tm=R(3,5);q.say='Ай!';q.sayT=1.5}}
function punch(){if(!on||over||p.cd>0)return;p.cd=.36;p.punch=.28;if(tm){let b=null,bd=100;for(const n of npcs)if(n.st!='down'){const d=D(n,p);if(d<bd){bd=d;b=n}}if(b)p.f=Math.atan2(b.y-p.y,b.x-p.x)}else p.f=Math.atan2(M.y+cam.y-(p.y-14),M.x+cam.x-p.x);nz(700,.1,.25);
 const hx=p.x+Math.cos(p.f)*20,hy=p.y+Math.sin(p.f)*20;for(const n of npcs)if(n.st!='down'&&Math.hypot(n.x-hx,n.y-hy)<22)hurtN(n,R(10,15),p.f)}
function aim(rg,def){let b=null,bd=rg;for(const n of npcs)if(n.st!='down'){const d=D(n,p)-(n.st=='shoot'?40:0);if(d<bd){bd=d;b=n}}return b?Math.atan2(b.y-p.y,b.x-p.x):def}
function shoot(){if(!on||over||p.cd>0||p.rl>0||p.ammo<=0)return;
 p.f=tm?aim(300,p.f):Math.atan2(M.y+cam.y-(p.y-14),M.x+cam.x-p.x);p.ammo--;p.cd=.28;p.fl=.08;shake=.07;
 const a=p.f+R(-.03,.03);bul.push({x:p.x+Math.cos(a)*12,y:p.y+Math.sin(a)*12,vx:Math.cos(a)*480,vy:Math.sin(a)*480,l:.7,m:0});
 nz(1800,.18,.6,'bandpass');tone(220,40,.12,.25,'sawtooth');setStars(3);
 for(const n of npcs)if(!n.Y.mil&&n.st!='down'&&n.st!='flee'&&D(n,p)<260){n.st='flee';n.tm=R(4,6);n.say='Стреляют!';n.sayT=1.8;if(n.b){n.b.occ=0;n.b=0;n.y+=9}}
 if(p.ammo<=0)p.rl=1.4}
const SK={s:[{n:'Спортивный костюм',c:['#2f4f8f','#202228'],str:'#e8e8e8',hair:'#4a3420'},{n:'Рабочий',c:['#7a7a45','#2b2f3a'],hair:'#2a2a2a',hat:'cap',jc:'#44474c'},{n:'Красный костюм',c:['#a8322e','#26324a'],str:'#f0f0f0',hair:'#8c6d45'}],
 w:[{n:'Коричневая шинель',c:['#6b4a2e','#202228'],hair:'#4a3420',hat:'ush',hc:'#14141a',coat:1},{n:'Чёрная шинель',c:['#1b1b1e','#202228'],hair:'#4a3420',hat:'cap',coat:1},{n:'Синий пуховик',c:['#2f5f9a','#202228'],hair:'#4a3420',jk:9,hat:'knit',hc:'#2f5fa8',hc2:'#c0392b'}]};
let skS=0,skW=0;try{const j=JSON.parse(localStorage.getItem('k85sk')||'{}');skS=(j.s|0)%3;skW=(j.w|0)%3}catch(e){}
const curSkin=()=>SK[winter?'w':'s'][winter?skW:skS],PV=document.getElementById('skp').getContext('2d');
function skinPrev(){X.save();X.fillStyle='#34342e';X.fillRect(200,80,80,80);person(240,140,{...curSkin(),f:1.57,ph:0,mv:0,z:0,hurt:0,punch:0,gun:0});X.restore();PV.imageSmoothingEnabled=false;PV.drawImage(C,220,108,40,40,0,0,80,80)}
function skinUI(){const i=winter?skW:skS;document.getElementById('skn').textContent=(winter?'Зимний':'Летний')+' скин '+(i+1)+'/3: '+curSkin().n;if(pz)skinPrev()}
function skin(d){const i=((winter?skW:skS)+d+3)%3;if(winter)skW=i;else skS=i;try{localStorage.setItem('k85sk',JSON.stringify({s:skS,w:skW}))}catch(e){}skinUI()}
let noiseOn=true;try{noiseOn=localStorage.getItem('k85noise')!=='0'}catch(e){}
function nzUI(){document.getElementById('nzb').textContent='Эффект ряби: '+(noiseOn?'вкл':'выкл')}
function togNoise(){noiseOn=!noiseOn;try{localStorage.setItem('k85noise',noiseOn?'1':'0')}catch(e){}nzUI()}
function menu(v){if(!on&&v)return;pz=v?1:0;document.getElementById('pm').style.display=v?'flex':'none';if(v){for(const k in keys)keys[k]=0;mh=0;jr();skinUI();nzUI()}}
function setW(v){winter=v?1:0;build();document.getElementById('wb').textContent=winter?'Сменить на лето':'Сменить на зиму';for(const n of npcs)if(n.b){const b=benches.find(q=>q.x==n.b.x&&q.y==n.b.y);if(b){b.occ=1;n.b=b}}skinUI()}
const act=()=>drv?0:p.w?shoot():punch();
function drawGun(){if(over)return;const ws=npcs.filter(q=>q.st!='down'&&D(q,p)<(q.Y.mil?420:280));
 for(const q of ws)if(!q.Y.mil&&q.st!='fight'){if(q.b){q.b.occ=0;q.b=0;q.y+=9}q.st='flee';q.tm=R(4,6);q.say=P(['У него пистолет!','Пистолет!','Оружие!']);q.sayT=2}
 setStars(3)}
function sw(w){if(drv||p.w==w)return;p.w=w;p.rl=0;bp.className=w?'g':'';C.style.cursor=w?'none':'crosshair';nz(2000,.04,.15,'bandpass');if(w==1)drawGun()}
const CS=16,GW=Math.ceil(WW/CS),GH=Math.ceil(WH/CS),GN=GW*GH,NG=new Uint8Array(GN),Gs=new Float32Array(GN),Fs=new Float32Array(GN),Pr=new Int32Array(GN),St=new Int32Array(GN),Cl=new Int32Array(GN);let stamp=0;
const NGH=new Uint8Array(GN);
const OBC=128;let OBH=new Map();
function buildGrid(){OBH=new Map();for(const o of obs){const a=Math.floor(o.x/OBC),b=Math.floor((o.x+o.w)/OBC),c=Math.floor(o.y/OBC),d=Math.floor((o.y+o.h)/OBC);for(let i=a;i<=b;i++)for(let j=c;j<=d;j++){const k=i*4096+j;let l=OBH.get(k);if(!l)OBH.set(k,l=[]);l.push(o)}}NG.fill(0);NGH.fill(0);for(const o of obs){if(o.low)continue;const x0=Math.max(0,Math.floor((o.x-3)/CS)),x1=Math.min(GW-1,Math.floor((o.x+o.w+3)/CS)),y0=Math.max(0,Math.floor((o.y-3)/CS)),y1=Math.min(GH-1,Math.floor((o.y+o.h+3)/CS));for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)NGH[y*GW+x]=1}for(const o of obs){const x0=Math.max(0,Math.floor((o.x-9)/CS)),x1=Math.min(GW-1,Math.floor((o.x+o.w+9)/CS)),y0=Math.max(0,Math.floor((o.y-9)/CS)),y1=Math.min(GH-1,Math.floor((o.y+o.h+9)/CS));for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)NG[y*GW+x]=1}}
const cl_=(v,a,b)=>v<a?a:v>b?b:v;
function los(x0,y0,x1,y1){const n=Math.ceil(Math.hypot(x1-x0,y1-y0)/8);for(let i=1;i<n;i++){const t=i/n,cx=cl_((x0+(x1-x0)*t)/CS|0,0,GW-1),cy=cl_((y0+(y1-y0)*t)/CS|0,0,GH-1);if(NG[cy*GW+cx])return false}return true}
function losB(x0,y0,x1,y1){const n=Math.ceil(Math.hypot(x1-x0,y1-y0)/8);for(let i=1;i<n;i++){const t=i/n,cx=cl_((x0+(x1-x0)*t)/CS|0,0,GW-1),cy=cl_((y0+(y1-y0)*t)/CS|0,0,GH-1);if(NGH[cy*GW+cx])return false}return true}
function freeCell(x,y){const cx=cl_(x/CS|0,0,GW-1),cy=cl_(y/CS|0,0,GH-1);if(!NG[cy*GW+cx])return[cx,cy];for(let r=1;r<=8;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){if(Math.max(Math.abs(dx),Math.abs(dy))!=r)continue;const nx=cx+dx,ny=cy+dy;if(nx>=0&&ny>=0&&nx<GW&&ny<GH&&!NG[ny*GW+nx])return[nx,ny]}return[cx,cy]}
function astar(x0,y0,x1,y1){const[sx,sy]=freeCell(x0,y0),[gx,gy]=freeCell(x1,y1);stamp++;const hp=[];
 const push=i=>{hp.push(i);let k=hp.length-1;while(k>0){const q=(k-1)>>1;if(Fs[hp[q]]<=Fs[hp[k]])break;[hp[q],hp[k]]=[hp[k],hp[q]];k=q}};
 const pop=()=>{const t=hp[0],l=hp.pop();if(hp.length){hp[0]=l;let k=0;for(;;){const a=2*k+1,b=a+1;let m=k;if(a<hp.length&&Fs[hp[a]]<Fs[hp[m]])m=a;if(b<hp.length&&Fs[hp[b]]<Fs[hp[m]])m=b;if(m==k)break;[hp[m],hp[k]]=[hp[k],hp[m]];k=m}}return t};
 const hh=(x,y)=>{const dx=Math.abs(x-gx),dy=Math.abs(y-gy);return dx+dy-.586*Math.min(dx,dy)};
 const s=sy*GW+sx,g=gy*GW+gx;St[s]=stamp;Gs[s]=0;Fs[s]=hh(sx,sy);Pr[s]=-1;push(s);let it=0,bst=s,bh=hh(sx,sy);
 while(hp.length&&it++<4500){const c=pop();if(Cl[c]==stamp)continue;Cl[c]=stamp;{const h2=hh(c%GW,c/GW|0);if(h2<bh){bh=h2;bst=c}}if(c==g)break;const cx=c%GW,cy=c/GW|0;
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const nx=cx+dx,ny=cy+dy;if(nx<0||ny<0||nx>=GW||ny>=GH)continue;const ni=ny*GW+nx;if(NG[ni]||Cl[ni]==stamp)continue;if(dx&&dy&&(NG[cy*GW+nx]||NG[ny*GW+cx]))continue;
   const ng=Gs[c]+(dx&&dy?1.414:1);if(St[ni]!=stamp||ng<Gs[ni]){St[ni]=stamp;Gs[ni]=ng;Fs[ni]=ng+hh(nx,ny);Pr[ni]=c;push(ni)}}}
 const ge=Cl[g]==stamp?g:bst;const pts=[];for(let c=ge;c!=-1;c=Pr[c])pts.push([(c%GW)*CS+CS/2,(c/GW|0)*CS+CS/2]);pts.reverse();
 const out=[];let cur=[x0,y0],i=0;while(i<pts.length){let j=pts.length-1;while(j>i&&!los(cur[0],cur[1],pts[j][0],pts[j][1]))j--;out.push(pts[j]);cur=pts[j];i=j+1}return out}
function nav(n,tx,ty,sp,dt){if(los(n.x,n.y,tx,ty)){n.pa=0;return go(n,tx,ty,sp,dt)}
 n.pt=(n.pt||0)-dt;if(!n.pa||n.pt<=0||n.stk>.3||(n.pg&&Math.hypot(n.pg[0]-tx,n.pg[1]-ty)>70)){n.pt=R(.5,.9);n.pg=[tx,ty];n.pa=astar(n.x,n.y,tx,ty);n.pi=0;n.stk=0}
 if(n.pa&&n.pa.length){let w=n.pa[n.pi];if(Math.hypot(w[0]-n.x,w[1]-n.y)<10&&n.pi<n.pa.length-1){n.pi++;w=n.pa[n.pi]}return go(n,w[0],w[1],sp,dt)}
 return go(n,tx,ty,sp,dt)}
function slot(n){const P=npcs.filter(q=>q.Y.mil&&(q.st=='shoot'||q.st=='catch')&&!q.tg),m=P.length||1,i=Math.max(0,P.indexOf(n)),ang=t*.12+PI*2*i/m+(n.sj||0),rr=stars<=2?14:(n.rr||130);let gx=p.x+Math.cos(ang)*rr,gy=p.y+Math.sin(ang)*rr;if(NG[cl_(gy/CS|0,0,GH-1)*GW+cl_(gx/CS|0,0,GW-1)]){const f=freeCell(gx,gy);gx=f[0]*CS+CS/2;gy=f[1]*CS+CS/2}return[gx,gy]}
function updN(n,dt){const d=D(n,p);n.mv=0;n.hurt-=dt;n.sayT-=dt;n.bar-=dt;n.cd-=dt;n.sc-=dt;n.stun-=dt;n.fl=(n.fl||0)-dt;n.crim=(n.crim||0)-dt;n.cc=(n.cc||0)-dt;n.att=(n.att||0)-dt;
 if(n.kx||n.ky){move(n,n.kx*dt,n.ky*dt,6,0);const k=Math.pow(.0005,dt);n.kx*=k;n.ky*=k;if(Math.abs(n.kx)+Math.abs(n.ky)<8)n.kx=n.ky=0}
 if(n.stun>0)return;
 if(n.Y.mil&&n.st!='down'&&!over&&stars>0){const ra=stars>=4?1200:stars>=3?900:700;
  if(n.st!='shoot'&&n.st!='catch'&&n.st!='tocar'&&d<ra){if(n.b){n.b.occ=0;n.b=0;n.y+=9}n.st=stars==1?'catch':'shoot';n.tg=0;n.tm=25;n.say=stars==1?'Гражданин, стойте!':'Стоять! Милиция!';n.sayT=2}
  else if(n.st=='catch'&&stars>=2)n.st='shoot';else if(n.st=='shoot'&&!n.tg&&stars==1)n.st='catch'}
 if(n.Y.mil&&n.st!='down'&&n.st!='shoot'&&n.st!='catch'&&!stars&&!over){const c=npcs.find(q=>!q.Y.mil&&q.crim>0&&q.st!='down'&&D(q,n)<520);if(c){if(n.b){n.b.occ=0;n.b=0;n.y+=9}n.st='shoot';n.tg=c;n.tm=12;n.say='Прекратить!';n.sayT=2}}
 switch(n.st){
 case'down':n.tm-=dt;if(n.tm<=0)n.dead=1;break;
 case'idle':n.tm-=dt;if(n.tm<0)newWalk(n);break;
 case'sit':n.tm-=dt;if(n.tm<0){n.b.occ=0;n.b=0;n.y+=9;newWalk(n)}break;
 case'walk':{const q=go(n,n.tx,n.ty,n.Y.sp,dt);if(q){if(Math.random()<.35){n.st='idle';n.tm=R(2,7)}else newWalk(n)}
  if(n.agr&&d<170&&!over){n.st='chase';n.tm=12;n.say=P(ANG);n.sayT=1.8}break}
 case'chase':n.tm-=dt;if(n.atk>0){n.atk-=dt;if(n.atk<.12&&!n.hd){n.hd=1;if(d<34&&!drv)hitP(R(5,8),Math.atan2(p.y-n.y,p.x-n.x))}}
  else{n.f=Math.atan2(p.y-n.y,p.x-n.x);if(d>22)go(n,p.x,p.y,n.Y.sp*1.35,dt);else if(n.cd<=0&&!over&&!drv){n.atk=.38;n.hd=0;n.cd=1.2;n.crim=12;n.att=12}}
  if(n.tm<=0||d>320||over)newWalk(n);break;
 case'fight':{n.tm-=dt;const T=n.ft;if(!T||T.st=='down'||T.dead||n.tm<=0||T.st!='fight'){newWalk(n);break}
  n.f=Math.atan2(T.y-n.y,T.x-n.x);
  if(n.atk>0){n.atk-=dt;if(n.atk<.12&&!n.hd){n.hd=1;if(D(n,T)<34)hurtF(T,R(4,7),n.f)}}
  else if(D(n,T)>22)go(n,T.x,T.y,n.Y.sp*1.2,dt);else if(n.cd<=0){n.atk=.38;n.hd=0;n.cd=R(.8,1.3);n.crim=12}break}
 case'catch':{n.tm-=dt;n.f=Math.atan2(p.y-n.y,p.x-n.x);{const g=slot(n);nav(n,g[0],g[1],118*(n.spd||1),dt)}if(d<22&&!over&&!arr&&stars==1)fine();if(stars==0||n.tm<=0)newWalk(n);break}
 case'shoot':{n.tm-=dt;if(n.tg&&stars>0&&d<500)n.tg=0;const T=n.tg||p,e=D(n,T),pl=!n.tg,cl=pl&&stars==2;n.f=Math.atan2(T.y-n.y,T.x-n.x);
  const sp=n.Y.sp*(pl?1.5+.14*stars:1.4)*(n.spd||1);
  if(pl){const g=slot(n);if(Math.hypot(g[0]-n.x,g[1]-n.y)>(cl?10:14))nav(n,g[0],g[1],sp,dt)}else if(e>150)nav(n,T.x,T.y,sp,dt);else if(e<80){move(n,-Math.cos(n.f)*n.Y.sp*dt,-Math.sin(n.f)*n.Y.sp*dt,6,0);n.mv=1;n.ph+=dt*8}
  n.f=Math.atan2(T.y-n.y,T.x-n.x);
  if(cl&&e<26&&!arr&&!over)openArrest();
  if(n.cd<=0&&!over&&e<260&&losB(n.x,n.y,T.x,T.y)){n.cd=R(.7,1.2)/(stars>=5?1.5:stars>=4?1.25:1);n.fl=.12;const air=pl&&stars==2&&p.hp<=10.01,a=air?-PI/2+R(-.4,.4):n.f+R(-.09,.09);if(air&&n.sayT<=0){n.say='Предупредительный!';n.sayT=1.5}bul.push({x:n.x+Math.cos(a)*12,y:n.y+Math.sin(a)*12,vx:Math.cos(a)*440,vy:Math.sin(a)*440,l:air?.5:.9,m:1,t:n.tg,nl:stars<3?1:0,air:air?1:0});nz(1500,.15,.35,'bandpass');tone(180,40,.1,.15,'sawtooth')}
  if(n.tg?(n.tm<=0||n.tg.st=='down'||n.tg.dead||n.tg.st=='flee'||!(n.tg.crim>0)):(n.tm<=0||over||stars==0))newWalk(n);break}
 case'tocar':{n.tm-=dt;const k=n.tk;if(!k||!PK.includes(k)||stars==0||n.tm<=0){n.tk=0;newWalk(n);break}if(d<(drv?110:280)){n.tk=0;n.tg=0;n.st=stars==1?'catch':'shoot';n.tm=25;break}nav(n,k.x,k.y,n.Y.sp*1.6,dt);break}
 case'flee':n.tm-=dt;{const a=Math.atan2(n.y-p.y,n.x-p.x);n.f=a;move(n,Math.cos(a)*n.Y.sp*1.5*dt,Math.sin(a)*n.Y.sp*1.5*dt,6,0);n.ph+=dt*14;n.mv=1}if(n.tm<=0)newWalk(n);break}
 if(d<15&&n.sc<=0&&(n.st=='walk'||n.st=='idle')){n.sc=5;n.say=P(BUMP);n.sayT=1.8;if(n.agr){n.st='chase';n.tm=10}}}
function upd(dt){if(over||arr)return;t+=dt;reinfT-=dt;p.fl-=dt;if(npcs.some(q=>!q.Y.mil&&q.st!='down'&&(q.att>0||q.st=='chase'&&q.agr)&&!q.prov&&D(q,p)<400))sdT=12;else sdT-=dt;sd=sdT>0;if(mh)act();note.t-=dt;fT-=dt;if(fT<=0){fT=R(5,10);if(Math.random()<.4)startFight()}polReturn(dt);for(let i=PK.length-1;i>=0;i--){const q=PK[i];if(q.ab&&t-q.t0>90&&Math.hypot(q.x-p.x,q.y-p.y)>500&&!(q.crew&&q.crew.some(n=>n.st!='down'&&npcs.includes(n)))){for(const o of q.ob){const j=obs.indexOf(o);if(j>=0)obs.splice(j,1)}PK.splice(i,1);buildGrid()}}
 {const bn=drv||nearCar()?'flex':'none';if(be.style.display!=bn)be.style.display=bn;const bt=drv?'Выйти':'Сесть';if(be.textContent!=bt)be.textContent=bt}
 nk=kiosks.find(q=>D(q,p)<55)||0;const kd=nk?'flex':'none';if(kb.style.display!=kd)kb.style.display=kd;for(let i=coins.length-1;i>=0;i--){const c=coins[i];c.t-=dt;if(c.t<=0){coins.splice(i,1);continue}if(D(c,p)<14&&p.z<10){p.money+=c.v;say('+'+c.v+' руб.');tone(900,1500,.1,.08);coins.splice(i,1)}}if(p.rl>0){p.rl-=dt;if(p.rl<=0)p.ammo=12}
 const k=keys;let dx=((k.KeyD||k.ArrowRight)?1:0)-((k.KeyA||k.ArrowLeft)?1:0),dy=((k.KeyS||k.ArrowDown)?1:0)-((k.KeyW||k.ArrowUp)?1:0),l=Math.hypot(dx,dy);
 p.cd-=dt;p.inv-=dt;p.punch-=dt;p.hurt-=dt;if(drv)driveStep(dt);else if(p.z<=5&&blocked(p.x,p.y,5,0)){const f=freeCell(p.x,p.y);p.x=f[0]*CS+CS/2;p.y=f[1]*CS+CS/2}const run=k.ShiftLeft||k.ShiftRight,sp=(run?136:84)*(p.hurt>0?.4:1);p.mv=l>0&&!drv;
 if(p.mv){dx/=l;dy/=l;move(p,dx*sp*dt,dy*sp*dt,6,p.z);if(p.punch<=0&&!(p.w&&!tm))p.f=Math.atan2(dy,dx);p.ph+=dt*(run?15:10);const s=Math.sin(p.ph)>0;if(s!=p.st&&p.z==0){p.st=s;nz(1100,.05,.1,'bandpass')}}
 if(!drv&&p.w&&!tm)p.f=Math.atan2(M.y+cam.y-(p.y-14),M.x+cam.x-p.x);if(!drv&&k.Space&&p.z==0){p.vz=190;p.z=.01;tone(200,320,.1,.05)}
 if(p.z>0){p.vz-=620*dt;p.z+=p.vz*dt;if(p.z<=5.5){if(blocked(p.x,p.y,6,0)){p.z=6.2;p.vz=0}else if(p.z<=0){p.z=0;p.vz=0}}}
 for(let i=bul.length-1;i>=0;i--){const b=bul[i];b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;let h=b.l<=0||blocked(b.x,b.y,1,6);
  if(!h){if(b.m){if(b.t){if(b.t.st!='down'&&Math.hypot(b.x-b.t.x,b.y-b.t.y)<11){hurtM(b.t,25,Math.atan2(b.vy,b.vx));h=1}}else if(!b.air&&Math.hypot(b.x-p.x,b.y-p.y)<(drv?drv.m.L*.3:11)&&p.z<14){hitP(R(7,10)*(drv?.2:1),Math.atan2(b.vy,b.vx),b.nl);h=1}}else for(const n of npcs)if(n.st!='down'&&Math.hypot(b.x-n.x,b.y-n.y)<9){hurtN(n,25,Math.atan2(b.vy,b.vx),1);h=1;break}}
  if(h)bul.splice(i,1)}
 for(const n of npcs)updN(n,dt);
 for(let i=npcs.length-1;i>=0;i--)if(gone(npcs[i])){if(npcs[i].b)npcs[i].b.occ=0;npcs.splice(i,1)}
 if((spT-=dt)<=0){spT=.5;spawn();if(npcs.length<MAX*.6)spawn();const ma=npcs.filter(m=>m.Y.mil&&m.st!='down').length,mg=stars>=5?10:stars>=4?5:0;if(!stars&&ma<2)spawn(0,1);else if(ma<mg){spawn(0,1);if((reinfT>0||mg-ma>3)&&ma+1<mg)spawn(0,1)}}
 if(stars>0){let md=1e9;for(const m of npcs)if(m.Y.mil&&m.st!='down')md=Math.min(md,D(m,p));for(const c of cars)if(c.pol&&c.crew)md=Math.min(md,D(c,p));if(md>600)esc+=dt;else esc=0;if(esc>=6)clearStars('Вы оторвались от погони. Розыск снят')}
 BL=cars.concat(drv?[drv]:[],PK.filter(q=>q.ab));PED=npcs.filter(n=>n.st!='down'&&n.st!='sit');if(!drv)PED.push(p);
 if((carT-=dt)<=0){carT=R(.5,1.4);if(cars.length<22)spawnCar();polT-=1;if(stars>0&&polT<=0&&cars.filter(q=>q.pol&&q.crew).length<(stars>=5?3:stars>=3?2:1)){spawnCar(1);polT=5}}
 for(let i=bparts.length-1;i>=0;i--){const q=bparts[i];q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=.92;q.vy*=.92;q.l-=dt;if(q.l<=0){if(Math.random()<.7)stains.push({x:q.x,y:q.y+8,r:q.s*1.4,a:.8,t:t});bparts.splice(i,1)}}
 if(p.hp<30&&p.hp>0&&!drv&&Math.random()<dt*2.2)stains.push({x:p.x+R(-3,3),y:p.y+R(0,3),r:R(1.2,2.2),a:.8,t:t});
 while(stains.length>260||(stains.length&&t-stains[0].t>70))stains.shift();
 for(let i=cars.length-1;i>=0;i--){const c=cars[i];stepCar(c,dt);if(c.pol&&c.crew&&stars>0&&c.L&&!c.turn){const L=c.L,pos=L.o=='h'?c.x:c.y,hd=L.o=='h'?c.hx:c.hy,sg=L.segs.find(([a,b])=>pos>=a-70&&pos<=b+70);if(sg&&((pos<sg[0]+30&&hd<0)||(pos>sg[1]-30&&hd>0))){c.hx=-c.hx;c.hy=-c.hy;if(L.o=='h')c.y=2*L.c-c.y;else c.x=2*L.c-c.x;c.last=null}}if(c.pol&&c.crew&&stars>0){const dd=D(c,p);if(dd<230)c.stp=1;if(c.stp&&c.v<6&&!c.turn){parkAs(c,crewNPCs(c,stars==1?'catch':'shoot'));cars.splice(i,1);continue}}if(!c.L||!inSeg(c.L,c.L.o=='h'?c.x:c.y,70)||(D(c,p)>1200&&!(c.pol&&c.crew&&stars>0&&D(c,p)<3000))){cars.splice(i,1);continue}
  const vert=Math.abs(c.hy)>Math.abs(c.hx),hw=vert?(c.m.W||Math.round(c.m.L*.42))/2+4:c.m.L/2+4,hh=vert?c.m.L/2+4:(c.m.W||22)/2,ang=Math.atan2(c.hy,c.hx);
  if(!drv&&Math.abs(p.x-c.x)<hw&&Math.abs(p.y-c.y)<hh&&p.z<8)hitP(10,ang);
  for(const n of npcs)if(n.st!='down'&&n.cc<=0&&Math.abs(n.x-c.x)<hw&&Math.abs(n.y-c.y)<hh){n.cc=1.2;hurtM(n,R(25,40)*((c.m.bus||c.m.truck)?1.5:1),ang)}
  if(D(c,p)<400&&!c.s){c.s=1;tone(70,60,1.5,.1,'sawtooth')}}
 if((birdT-=dt)<=0){birdT=R(4,9);for(let i=0;i<3;i++)tone(P([3000,3400,3800]),P([4200,3600]),.08,.03,'sine',i*.14)}
 const lk=drv?Math.min(70,Math.abs(drv.v)*.3)*(drv.v<0?-1:1):0,lx_=drv?Math.cos(drv.a)*lk:0,ly_=drv?Math.sin(drv.a)*lk:0;cam.x+=(p.x+lx_-VW/2-cam.x)*Math.min(1,dt*6);cam.y+=(p.y+ly_-VH/2-cam.y)*Math.min(1,dt*6);cam.x=Math.max(0,Math.min(WW-VW,cam.x));cam.y=Math.max(0,Math.min(WH-VH,cam.y));shake=Math.max(0,shake-dt)}
const NS={'прохожий':[['#6d7078','#34343a'],['#7a6a58','#2f3436'],['#5f7a6a','#3a3d44'],['#8a6f6f','#34343a'],['#6a7a8a','#2c2f36'],['#8b8660','#3b3a36']],'парень':[['#4b6288','#2a2a30'],['#5a7a4a','#2a2a30'],['#8a4a4a','#26262c'],['#4a4a58','#2a2a30'],['#7a6a3a','#2a2a30']],'рабочий':[['#8b7b3c','#27384e'],['#4a5a6a','#27384e'],['#6a6a4a','#2a2f3a'],['#7a5a3a','#27384e']],'пенсионер':[['#7d6350','#44403c'],['#5f6a58','#3a3a38'],['#6a6a6a','#38383a'],['#7a5a5a','#44403c']],'подросток':[['#b4703c','#3b4156'],['#4a8a9a','#3b3b50'],['#9a4a7a','#34364a'],['#8a9a3a','#3b4156'],['#c0603a','#2f3446']],'хулиган':[['#8e3030','#1f1f22'],['#2a2a2e','#1f1f22'],['#4a3a3a','#1a1a1e'],['#3a4a3a','#1f1f22']]};
const NW={'прохожий':['#55606e','#6a5a4a','#4a5a50','#70505a','#3e4a5e'],'парень':['#2f4a6a','#3a5a3a','#6a3a3a','#3a3a44'],'рабочий':['#5a5a3a','#3a4658','#4a3a2a'],'пенсионер':['#5e4a3c','#4a5048','#585858','#5a3c3c'],'подросток':['#a04030','#2f7a8a','#7a3a6a','#7a8a2a','#c0602a'],'хулиган':['#3a3a3e','#6a2a2a','#2a2a2e','#3e4a3a']};
const HAIRS=['#3a2c22','#5a4026','#8a6a30','#2a2a2a','#a07a45','#6a3a22'],HATC=['#3a3a40','#4a3a2a','#6a2a2a','#2f4a6a','#3a4a3a','#6a5a4a','#222','#8a3a3a','#c9c2a8'];
function npcLook(n){const Y=n.Y,k=n.sk||0,rd=i=>{const v=Math.sin(k*1e4+i*127.1)*43758.5;return v-Math.floor(v)},old=Y.n=='пенсионер',fem=!!n.fem;
 const hair=old?'#bdbdb5':HAIRS[Math.floor(rd(2)*HAIRS.length)],pal=NS[Y.n]||[Y.c],pr=pal[Math.floor(rd(1)*pal.length)],hc=HATC[Math.floor(rd(6)*HATC.length)],hc2=HATC[Math.floor(rd(7)*HATC.length)];
 if(!winter){const o={c:[pr[0],pr[1]],hair,hat:Y.hat,fem};if(fem){o.skirt=pr[1];if(old){o.hat='scarf';o.hc=hc}else o.hat=0}else if(!Y.hat&&rd(3)<.25){o.hat='cap';o.hc=hc}return o}
 const jc=NW[Y.n]||['#55606e'],top=jc[Math.floor(rd(1)*jc.length)],ht=rd(4),o={c:[top,pr[1]],hair,fem,hc,hc2};
 o.hat=ht<.4?'ush':ht<.7?'beanie':ht<.85?'knit':'ush';if(fem&&old&&ht<.5)o.hat='scarf';
 o.coat=fem?rd(5)<.6:(old||rd(5)<.15);o.jk=!o.coat;return o}
function milLook(n){const i=Math.floor((n.mr||0)*(winter?3:2));if(!winter)return i?{c:[NT[6].c[1],NT[6].c[1]]}:{};return i==0?{}:i==1?{c:['#4b4d51','#2a3140'],hc:'#3b3c3f'}:{c:['#4b4d51','#2a3140'],hat:'mil',hc:'#2f3032',star:false}}
function person(x,y,o){const z=o.z||0,f=o.f,cx=Math.cos(f),cy=Math.sin(f),h=o.hurt>0,top=h?'#d9453b':o.c[0],jt=o.jc?(h?'#d9453b':o.jc):'',at=jt||top,bot=o.c[1],sk=h?'#e0584a':'#d6a587';
 X.fillStyle='rgba(0,0,0,.3)';X.beginPath();X.ellipse(x,y,7,3,0,0,7);X.fill();
 if(o.down){r(top,x-9,y-8,12,8);r(bot,x+3,y-7,8,6);r(sk,x-13,y-9,6,6);r(o.hair,x-13,y-9,6,2);return}
 const y0=y-z,s=Math.sin(o.ph)*3*(o.mv?1:0),v=Math.abs(cx)>Math.abs(cy),lh=o.sit?3:8;
 if(v){r(bot,x-4+s,y0-lh,3,lh);r(bot,x+1-s,y0-lh,3,lh);r('#1d1b19',x-4+s,y0-2,4,2);r('#1d1b19',x+1-s,y0-2,4,2)}
 else{r(bot,x-4,y0-lh+s*.5,3,lh);r(bot,x+1,y0-lh-s*.5,3,lh);r('#1d1b19',x-4,y0-2+s*.5,3,2);r('#1d1b19',x+1,y0-2-s*.5,3,2)}
 const by=y0-17+(o.sit?3:0);r(top,x-5,by,10,10);if(jt){r(jt,x-6,by,12,10);r('rgba(0,0,0,.25)',x-6,by+9,12,1);r(top,x-2,by,4,1)}if(o.skirt&&!o.coat&&!o.jk)r(o.skirt,x-6,by+9,12,6);if(o.coat){r(top,x-6,by+9,12,6);r('#2a1a10',x-5,by+6,10,1)}else if(o.jk){const jh=o.jk>1?o.jk:11;r(top,x-6,by,12,jh);r('rgba(0,0,0,.25)',x-6,by+jh-1,12,1)}if(o.str)r(o.str,x-5,by+5,10,1);
 if(o.punch>0){const e=o.punch>.14?(.28-o.punch)/.14:o.punch/.14,ax=x+cx*(6+10*e),ay=y0-14+cy*(6+10*e);X.strokeStyle=at;X.lineWidth=3;X.beginPath();X.moveTo(x,y0-14);X.lineTo(ax,ay);X.stroke();r(sk,ax-2,ay-2,4,4);r(at,x+(cx>0?-7:5),y0-16,2,7)}
 else if(o.gun){const ax=x+cx*10,ay=y0-13+cy*10;X.strokeStyle=at;X.lineWidth=3;X.beginPath();X.moveTo(x,y0-14);X.lineTo(ax,ay);X.stroke();r(sk,ax-1,ay-1,3,3);r('#1a1a1a',ax+(cx>0?0:-4),ay-2,5,3);r(at,x+(cx>0?-7:5),y0-16,2,7);if(o.fl>0)r('#ffd35a',ax+cx*6-2,ay+cy*6-2,5,5)}else{r(at,x-7,by-1+s*.4,2,8);r(at,x+5,by-1-s*.4,2,8);r(sk,x-7,by+7+s*.4,2,2);r(sk,x+5,by+7-s*.4,2,2)}
 const hy=by-8;r(sk,x-4,hy,8,8);r(o.hair,x-4,hy,8,cy<-.7?7:3);if(o.fem){if(cy<-.7)r(o.hair,x-4,hy,8,11);else{r(o.hair,x-5,hy,2,9);r(o.hair,x+3,hy,2,9)}}
 if(cy>-.7){if(v)r('#222',x+cx*2,hy+4,1,1);else{r('#222',x-2,hy+4,1,1);r('#222',x+1,hy+4,1,1)}}
 if(o.hat=='cap'){r('#3b3b3b',x-5,hy-2,10,3);r('#2a2a2a',x+(cx>0?1:-5),hy+1,5,1)}else if(o.hat=='mil'){r(o.hc||'#3f4d63',x-6,hy-4,12,3);r('#a02a2a',x-5,hy-1,10,1);r('#222',x-5,hy,10,1)}else if(o.hat=='beanie'){const hb=o.hc||'#3a3a40';[[-4,3],[-3,4],[-2,5],[-1,5],[0,5],[1,5]].forEach(([dy,hw])=>r(hb,x-hw,hy+dy,hw*2,1));r('rgba(0,0,0,.18)',x-5,hy+1,10,1)}else if(o.hat=='scarf'){const hs=o.hc||'#8a3a3a';r(hs,x-5,hy-2,10,4);r(hs,x-5,hy+1,2,6);r(hs,x+3,hy+1,2,6)}else if(o.hat=='knit'){const wt='#ece8dc';[[-4,3,o.hc||'#2f5fa8'],[-3,4,o.hc||'#2f5fa8'],[-2,5,wt],[-1,5,o.hc||'#2f5fa8'],[0,5,o.hc2||'#c0392b'],[1,5,wt]].forEach(([dy,hw,c])=>r(c,x-hw,hy+dy,hw*2,1));r('rgba(0,0,0,.18)',x-5,hy+1,10,1)}else if(o.hat=='ush'){const hc=o.hc||'#5a4a3a';r(hc,x-5,hy-3,10,5);r(hc,x-5,hy,2,4);r(hc,x+3,hy,2,4);if(o.star&&cy>-.7)r('#c0392b',v?x+(cx>0?2:-3):x-1,hy-2,2,2)}}
function draw(){const cx=cam.x+(shake?R(-3,3):0)|0,cy=cam.y+(shake?R(-3,3):0)|0;
 drawWorldG(cx,cy);prefetch();X.save();X.translate(-cx,-cy);
 for(let i=0;i<500;i++){const gx=(i*173+Math.floor(i*7.7))%WW,gy=(i*331)%WH;if(gx>cx-20&&gx<cx+VW&&gy>cy-5&&gy<cy+VH&&((gx>4020&&gx<4260&&gy<4370)||gy>4700||(gx>3660&&gy>4370))){X.fillStyle='rgba(255,255,255,'+(.12+.14*Math.sin(t*2+i))+')';X.fillRect(gx+Math.sin(t+i)*5,gy,10,1)}}
 for(const q of stains){const age=t-q.t,al=q.a*(age<40?1:Math.max(0,1-(age-40)/30));if(al<=0||q.x<cx-20||q.x>cx+VW+20||q.y<cy-20||q.y>cy+VH+20)continue;X.fillStyle='rgba('+(winter?'125,10,14':'105,8,10')+','+al+')';X.beginPath();X.ellipse(q.x,q.y,q.r,q.r*.7,0,0,7);X.fill()}
 const dr=[];for(const n of npcs)dr.push([n.y,()=>{const Y=n.Y;X.globalAlpha=n.st=='down'?Math.max(0,Math.min(1,n.tm/3)):1;person(n.x,n.y,{c:winter?[WT[Y.n],Y.c[1]]:Y.c,hair:Y.h,hat:winter?'ush':Y.hat,hc:winter?WHT[Y.n]:0,coat:winter&&Y.mil,jk:winter&&!Y.mil,star:winter&&Y.mil,...(Y.mil?milLook(n):npcLook(n)),f:n.f,ph:n.ph,mv:n.mv,hurt:n.hurt,down:n.st=='down',sit:n.st=='sit',punch:n.atk>0?Math.min(.28,n.atk*.74):0,gun:n.st=='shoot',fl:n.fl});X.globalAlpha=1;
  if(n.bar>0&&n.st!='down'){r('#000',n.x-11,n.y-37,22,4);r(n.hp/n.mh>.4?'#6aa84f':'#c0392b',n.x-10,n.y-36,20*Math.max(0,n.hp/n.mh),2)}
  if(n.sayT>0){X.font='10px monospace';X.textAlign='center';X.lineWidth=3;X.strokeStyle='#000';X.strokeText(n.say,n.x,n.y-42);X.fillStyle='#f0e8c8';X.fillText(n.say,n.x,n.y-42)}}]);
 for(const c of cars)dr.push([c.y,()=>drawCar(c)]);
 for(const c of coins)dr.push([c.y,()=>{if(c.t<5&&((c.t*6|0)%2))return;const bo=Math.sin(t*5+c.x)*1.5;X.fillStyle='rgba(0,0,0,.3)';X.beginPath();X.ellipse(c.x,c.y,3,1.5,0,0,7);X.fill();X.fillStyle='#e0b43a';X.beginPath();X.arc(c.x,c.y-4+bo,c.v>2?4:3,0,7);X.fill();r('#fff2b0',c.x-1,c.y-6+bo,1,1)}]);
 for(const b of bul)dr.push([b.y,()=>r('#fff2b0',b.x-2,b.y-15,4,3)]);
 for(const q of PK)if(Math.abs(q.x-cam.x-VW/2)<VW/2+90&&Math.abs(q.y-cam.y-VH/2)<VH/2+90)dr.push([q.y,()=>drawVeh(q.x,q.y,q.m,q.a)]);
 if(drv)dr.push([drv.y,()=>drawVeh(drv.x,drv.y,drv.m,drv.a)]);
 if(!drv)dr.push([p.y,()=>person(p.x,p.y,{...curSkin(),f:p.f,ph:p.ph,mv:p.mv&&p.z==0,z:p.z,hurt:p.hurt,punch:p.w?0:p.punch,gun:p.w,fl:p.fl})]);
 dr.sort((a,b)=>a[0]-b[0]).forEach(d=>d[1]());
 for(const q of bparts){X.fillStyle='#a01212';X.fillRect(q.x,q.y,q.s,q.s)}
 X.globalAlpha=.94;drawWorldH(cx,cy);X.globalAlpha=1;
 for(const c of PK)if(!drv&&Math.hypot(c.x-p.x,c.y-p.y)<90){X.font='bold 10px monospace';X.textAlign='center';X.lineWidth=3;X.strokeStyle='#000';X.strokeText(c.n,c.x,c.y-20);X.fillStyle='#e8dfa0';X.fillText(c.n,c.x,c.y-20)}
 X.restore();
 X.globalCompositeOperation='multiply';X.fillStyle=winter?'#aab6c6':'#bdb3a2';X.fillRect(0,0,VW,VH);X.globalCompositeOperation='lighter';
 for(const l of lamps){const sx=l.x-cx,sy=l.y-cy;if(sx<-100||sx>VW+100||sy<-100||sy>VH+100)continue;const g=X.createRadialGradient(sx,sy,2,sx,sy,100);g.addColorStop(0,'rgba(255,190,100,.28)');g.addColorStop(1,'rgba(255,190,100,0)');X.fillStyle=g;X.fillRect(sx-100,sy-100,200,200)}
 X.globalCompositeOperation='source-over';X.drawImage(VG,0,0);
 if(p.hurt>0){const f=Math.min(1,p.hurt/.3);X.globalAlpha=f*.9;X.drawImage(RV,0,0);X.globalAlpha=1;X.fillStyle='rgba(170,10,10,'+(.16*f)+')';X.fillRect(0,0,VW,VH)}
 if(winter){X.fillStyle='rgba(255,255,255,.85)';for(const f of FL){f.y+=f.v;f.x+=Math.sin(f.y*.05+f.p)*.4;if(f.y>VH){f.y=-3;f.x=R(0,VW)}X.fillRect(f.x,f.y,f.s,f.s)}}
 if(noiseOn){X.save();X.translate(R(0,128)|0,R(0,128)|0);X.globalAlpha=.09;X.fillStyle=NP;X.fillRect(-128,-128,VW+128,VH+128);X.restore();
 if(Math.random()<.05)rc('rgba(255,255,230,.1)',R(0,VW),0,1,VH,X)}
 if(over==1){deadScreen();return}
 drawRadar()
 r('#000',100,10,164,18);r('#3a1d1a',102,12,160,14);r(p.hp>35?'#8fae4a':'#c0392b',102,12,160*p.hp/100,14);tx('ЗДОРОВЬЕ',182,23,'#fff','bold 11px monospace',X);
 X.textAlign='left';X.font='bold 10px monospace';{let sx=100;for(const[a_,c_]of[['₽ '+p.money,'#e8c860'],drv?[drv.m.n+' '+Math.round(Math.abs(drv.v)*.2)+' км/ч','#9fd0ff']:[p.w?'ПМ '+(p.rl>0?'перезаряд.':p.ammo+'/12'):'Кулаки','#e8dfc0'],['Убито: '+kills,'#c9a8a0']]){X.fillStyle=c_;X.fillText(a_,sx,42);sx+=X.measureText(a_).width+14}}X.font='11px monospace';
 X.fillStyle='rgba(232,223,192,.6)';X.fillText(winter?'Зима 1985, микрорайон':'Лето 1985, микрорайон',10,VH-10);
 
 if(p.w&&!tm&&!over){X.strokeStyle='rgba(224,90,74,.9)';X.lineWidth=1;X.beginPath();X.arc(M.x,M.y,5,0,7);X.moveTo(M.x-9,M.y);X.lineTo(M.x-3,M.y);X.moveTo(M.x+3,M.y);X.lineTo(M.x+9,M.y);X.moveTo(M.x,M.y-9);X.lineTo(M.x,M.y-3);X.moveTo(M.x,M.y+3);X.lineTo(M.x,M.y+9);X.stroke()}
 
 if(!drv){const nc=nearCar();if(nc)tx((tm?'Сесть в ':'F — сесть: ')+(nc.m.n||''),VW/2,VH-34,'#9fd0ff','bold 11px monospace',X)}else tx(tm?'Стик — направление, педали справа':'F — выйти   W/S — газ, тормоз   A/D — руль',VW/2,VH-34,'#9fd0ff','bold 11px monospace',X);
 if(nk)tx('E — газировка 2р (+20)   C — сухарики 3р (+30)',VW/2,VH-20,'#e8dfc0','bold 11px monospace',X);
 if(note.t>0){X.globalAlpha=Math.min(1,note.t);tx(note.s,VW/2,VH-44,'#ffe9a0','bold 11px monospace',X);X.globalAlpha=1}
 if(stars>0){const bl=esc>0&&((t*4|0)%2);for(let i=0;i<5;i++){const cx=107+i*17,cy=58;X.fillStyle=i<stars?(bl?'rgba(224,60,50,.3)':'#e03c32'):'rgba(255,255,255,.16)';X.beginPath();for(let k=0;k<10;k++){const r_=k%2?3.2:7.5,an=-PI/2+k*PI/5;X.lineTo(cx+Math.cos(an)*r_,cy+Math.sin(an)*r_)}X.closePath();X.fill();X.strokeStyle='rgba(0,0,0,.6)';X.lineWidth=1;X.stroke()}}
 if(over){r('rgba(0,0,0,.7)',0,0,VW,VH);tx(over==2?'АРЕСТОВАН':'ВЫ ПОТЕРЯЛИ СОЗНАНИЕ',VW/2,250,'#c9a84a','bold 28px monospace',X);tx('Нажмите R, чтобы начать заново',VW/2,285,'#e8dfc0','14px monospace',X)}}
const VG=mk(VW,VH),NP0=mk(128,128),RV=mk(VW,VH);
{const g=RV.getContext('2d'),q=g.createRadialGradient(VW/2,VH/2,VH*.25,VW/2,VH/2,VW*.62);q.addColorStop(0,'rgba(190,20,20,0)');q.addColorStop(1,'rgba(190,20,20,.8)');g.fillStyle=q;g.fillRect(0,0,VW,VH)}
{const g=VG.getContext('2d'),q=g.createRadialGradient(VW/2,VH/2,100,VW/2,VH/2,300);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(0,0,0,.65)');g.fillStyle=q;g.fillRect(0,0,VW,VH);
 const n=NP0.getContext('2d'),im=n.createImageData(128,128);for(let i=0;i<im.data.length;i+=4){const v=Math.random()*255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255}n.putImageData(im,0,0)}
const NP=X.createPattern(NP0,'repeat');
addEventListener('keydown',e=>{keys[e.code]=1;if(e.code=='Space')e.preventDefault();if(e.code=='KeyR'&&on){reset();menu(0)}if((e.code=='KeyP'||e.code=='Escape')&&on){if(mapOpen())closeMap();else menu(!pz)}if(e.code=='Enter'&&over==1)respawn();if(e.code=='KeyM'&&on){if(mapOpen())closeMap();else openMap()}if(e.code=='KeyT'&&on)setW(!winter);if(on){if(e.code=='KeyQ')sw(p.w^1);if(e.code=='Digit1')sw(0);if(e.code=='Digit2')sw(1);if(e.code=='KeyF'){if(!enterExit()&&p.w&&p.ammo<12&&p.rl<=0)p.rl=1.2}if(e.code=='KeyE')buy(0);if(e.code=='KeyC')buy(1)}});addEventListener('keyup',e=>keys[e.code]=0);
const padS={b:[],k:{},act:0,at:0,fi:-1,sd:0,su:0};
function padKey(code,v){v=!!v;if(!!padS.k[code]===v)return;padS.k[code]=v;dispatchEvent(new KeyboardEvent(v?'keydown':'keyup',{code}))}
function padTap(code){dispatchEvent(new KeyboardEvent('keydown',{code}));dispatchEvent(new KeyboardEvent('keyup',{code}))}
function padRumble(d,sm,wm){try{for(const q of navigator.getGamepads())if(q&&q.connected&&q.vibrationActuator)q.vibrationActuator.playEffect('dual-rumble',{duration:d,strongMagnitude:sm,weakMagnitude:wm})}catch(e){}}
function padPoll(){const gp=navigator.getGamepads?[...navigator.getGamepads()].find(q=>q&&q.connected):null;
 if(!gp){if(padS.act){padS.act=0;for(const c in padS.k)padKey(c,false);if(padS.at){padS.at=0;mh=0}}return}
 const B=i=>gp.buttons[i]?gp.buttons[i].pressed:false,V=i=>gp.buttons[i]?gp.buttons[i].value:0,ax=gp.axes[0]||0,ay=gp.axes[1]||0;
 const pr=i=>{const n=B(i),o=padS.b[i];padS.b[i]=n;return n&&!o};
 const prs=[0,1,2,3,4,5,8,9,12,13].map(i=>pr(i)),[pA,pB,pX,pY,pLB,pRB,pBack,pStart,pUp,pDn]=prs;
 if(!padS.act&&(pA||pB||pX||pY||pStart||Math.abs(ax)>.5||Math.abs(ay)>.5)){padS.act=1}
 if(!padS.act)return;tm=1;
 const ovl=document.getElementById('ov');
 if(ovl){if(pA||pStart)ovl.click();return}
 if(over==1){if(pA||pStart)respawn();return}
 if(mapOpen()){if(pA||pB||pBack||pStart)closeMap();return}
 if(pz){const bs=[...document.querySelectorAll('#pm button')].filter(b=>b.offsetParent);const dn=pDn||(ay>.6&&!padS.sd),up=pUp||(ay<-.6&&!padS.su);padS.sd=ay>.6;padS.su=ay<-.6;
  if(bs.length){if(dn)padS.fi=Math.min(bs.length-1,padS.fi+1);if(up)padS.fi=Math.max(0,padS.fi-1);if(padS.fi<0)padS.fi=0;if(dn||up)bs[padS.fi].focus();if(pA)bs[padS.fi].click()}
  if(pB||pStart){menu(0);padS.fi=-1}return}
 if(pStart){menu(1);return}
 if(pBack)openMap();
 const dr=!!drv;
 padKey('KeyA',ax<-.3||B(14));padKey('KeyD',ax>.3||B(15));padKey('KeyW',ay<-.3||B(12)||(dr&&V(7)>.2));padKey('KeyS',ay>.3||B(13)||(dr&&V(6)>.2));
 padKey('ShiftLeft',(!dr&&V(6)>.3)||B(10));padKey('Space',B(0));
 const at=!dr&&(V(7)>.3||B(2));if(at!==!!padS.at){padS.at=at?1:0;mh=at?1:0}
 if(pY)padTap('KeyF');if(pB)padTap('KeyQ');if(pLB)padTap('KeyE');if(pRB)padTap('KeyC')}
addEventListener('gamepadconnected',()=>{try{say('Геймпад подключён')}catch(e){}});

C.addEventListener('mousedown',e=>{if(e.button==0){if(pz){pz=0;return}mh=1;act()}});C.addEventListener('mousemove',e=>{M.x=e.offsetX*VW/C.clientWidth;M.y=e.offsetY*VH/C.clientHeight});C.addEventListener('contextmenu',e=>e.preventDefault());addEventListener('mouseup',()=>mh=0);addEventListener('blur',()=>{if(!tm&&on)menu(1);for(const k in keys)keys[k]=0;mh=0});document.addEventListener('visibilitychange',()=>{if(document.hidden&&on)menu(1)});addEventListener('wheel',()=>{if(on)sw(p.w^1)},{passive:true});
document.getElementById('ov').onclick=function(){this.remove();on=1;aud();try{document.documentElement.requestFullscreen().catch(()=>{})}catch(e){}try{screen.orientation.lock('landscape').catch(()=>{})}catch(e){}};
let tm=0,jid=null,mh=0;const JS=document.getElementById('js'),JK=document.getElementById('jk');
function jm(e){const b=JS.getBoundingClientRect(),m=b.width/2;let dx=e.clientX-b.left-m,dy=e.clientY-b.top-m;const l=Math.hypot(dx,dy);if(l>m){dx*=m/l;dy*=m/l}JK.style.transform='translate('+dx+'px,'+dy+'px)';const h=m*.3;jxv=dx/m;jyv=dy/m;if(!drv){keys.KeyA=dx<-h;keys.KeyD=dx>h;keys.KeyW=dy<-h;keys.KeyS=dy>h;keys.ShiftLeft=l>m*.95}}
function jr(){jxv=jyv=0;jid=null;JK.style.transform='';keys.KeyA=keys.KeyD=keys.KeyW=keys.KeyS=keys.ShiftLeft=0}
const JZ=document.getElementById('jz');
JZ.onpointerdown=e=>{e.preventDefault();pz=0;tm=1;jid=e.pointerId;JZ.setPointerCapture(jid);JS.style.left=(e.clientX-65)+'px';JS.style.top=(e.clientY-65)+'px';JS.style.bottom='auto';JS.style.opacity=1;jm(e)};
JZ.onpointermove=e=>{if(e.pointerId==jid)jm(e)};JZ.onpointerup=JZ.onpointercancel=()=>{jr();JS.style.opacity=.5};
const bp=document.getElementById('bp'),bj=document.getElementById('bj');
bp.onpointerdown=e=>{e.preventDefault();tm=1;mh=1;act()};bp.onpointerup=bp.onpointercancel=()=>mh=0;bj.onpointerdown=e=>{e.preventDefault();tm=1;keys.Space=1};bj.onpointerup=bj.onpointercancel=()=>keys.Space=0;
const bw=document.getElementById('bw');bw.onpointerdown=e=>{e.preventDefault();tm=1;sw(p.w^1)};
const be=document.getElementById('be'),pgb=document.getElementById('pg'),pkb=document.getElementById('pbk');be.onpointerdown=e=>{e.preventDefault();tm=1;enterExit()};pgb.onpointerdown=e=>{e.preventDefault();tm=1;pedG=1};pgb.onpointerup=pgb.onpointercancel=pgb.onpointerleave=()=>pedG=0;pkb.onpointerdown=e=>{e.preventDefault();tm=1;pedB=1};pkb.onpointerup=pkb.onpointercancel=pkb.onpointerleave=()=>pedB=0;
const kb=document.getElementById('kb');document.getElementById('kg').onpointerdown=e=>{e.preventDefault();tm=1;buy(0)};document.getElementById('ks').onpointerdown=e=>{e.preventDefault();tm=1;buy(1)};
function fitBtns(){const b=C.getBoundingClientRect(),k=b.width/VW,s=document.getElementById('pb').style,z=Math.max(26,18*k);s.left=(b.right-6*k-z)+'px';s.top=(b.top+6*k)+'px';s.right='auto';s.width=z+'px';s.height=z+'px';s.padding='0';s.fontSize=Math.max(10,9*k)+'px'}
function fitMM(){const b=C.getBoundingClientRect(),k=b.width/VW,s_=document.getElementById('mmb').style;s_.left=(b.left+6*k)+'px';s_.top=(b.top+6*k)+'px';s_.width=(88*k)+'px';s_.height=(88*k)+'px'}
addEventListener('resize',()=>{fitBtns();fitMM()});fitBtns();fitMM();
build();reset();let last=performance.now();
(function loop(n){const dt=Math.min(.05,(n-last)/1000);last=n;padPoll();if(on&&!pz)upd(dt);draw();requestAnimationFrame(loop)})(last);

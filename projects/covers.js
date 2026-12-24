/* Live project covers: each cover is redrawn as a moving glyph / dot picture in the site palette.
   globe spins, birds flap and dodge the cursor, the ASCII bouquet sways and sheds hearts,
   the camel walks across the Rann and its dots part around the cursor, the chocolate loses a bite where you hover.
   The still PNG stays underneath as a fallback. */
(()=>{
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const P={paper:'#e8edf1',white:'#f8fafc',mist:'#c6d8e6',sky:'#83cae2',deep:'#2a72a3',ink:'#14243a',mint:'#14d6b0',mintl:'#8ff3dc',coral:'#f97279',dcoral:'#e8505b',blush:'#f6b8b9'};
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>{const A=hx(P[a]),B=hx(P[b]);return`rgb(${A.map((v,i)=>Math.round(v*(1-t)+B[i]*t)).join(',')})`};
const W=1600,H=1000,TAU=Math.PI*2;
const hash=(i,j)=>{let h=(i*374761393+j*668265263)|0;h=(h^(h>>>13))*1274126177|0;return((h^(h>>>16))>>>0)/4294967296};
/* glyphs */
const plus=(g,x,y,s,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x-s,y);g.lineTo(x+s,y);g.moveTo(x,y-s);g.lineTo(x,y+s);g.stroke()};
const ring=(g,x,y,r,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(x,y,r,0,TAU);g.stroke()};
const dot=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill()};
const sq=(g,x,y,s,c)=>{g.fillStyle=c;g.fillRect(x-s,y-s,2*s,2*s)};
const hatch=(g,x,y,s,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(const k of[-1,0,1]){g.moveTo(x+k*s*.62,y-s);g.lineTo(x+k*s*.62,y+s)}g.stroke()};
const wash=g=>{for(const[x,y,r,c,a]of[[1350,120,900,'mint',.22],[200,980,800,'coral',.16],[60,40,600,'white',.7]]){const gr=g.createRadialGradient(x,y,0,x,y,r),A=hx(P[c]);gr.addColorStop(0,`rgba(${A},${a})`);gr.addColorStop(1,`rgba(${A},0)`);g.fillStyle=gr;g.fillRect(0,0,W,H)}};
/* small offscreen grid for shape masks */
function grid(gw,gh){const o=document.createElement('canvas');o.width=gw;o.height=gh;const q=o.getContext('2d',{willReadFrequently:true});
  return{q,gw,gh,read(){const d=q.getImageData(0,0,gw,gh).data,m=new Uint8Array(gw*gh);for(let i=0;i<gw*gh;i++)m[i]=d[i*4+3]>115?1:0;return m},clear(){q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,gw,gh)}}}
function erode(m,gw,gh){const o=new Uint8Array(gw*gh);for(let y=1;y<gh-1;y++)for(let x=1;x<gw-1;x++){const i=y*gw+x;o[i]=m[i]&m[i-1]&m[i+1]&m[i-gw]&m[i+gw]}return o}

/* ---------- 1. globe ---------- */
const LAND=(()=>{const b=atob('AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAMAAAAAAAAAAAAAAAAAAAAAAAAAA8AdAAAAAAAAAAAAAAAAAAAAAAAAAPsB/D8AAAAAAAAAAAAAAAAAAAAAAAD+P97/AAAAAAAAAAAAAAAAAAAAAAAA+P/9/y8CAAAAQAAAAAAAAAAAAAAAAEDfz///PwAAAAACABAAAAAAAAAAAAAA9j7///8BAAAAhgCAAwAAAAAAAAAAAOD/+f//BwDAAwACABgAAAAAAAAAAAAA/g///38AQDoAAACABwAAAAAAAAAAAMJ5/P//BwB8AAAAAOABAAAAAAAAAABA4ff//z8AAAoAAAAACAAAAAAAAAAAMKA+9P//AwCwAQAAAAABAAAAAAAAAPAA+8P//x8AAAAAAAQAOAAAAAAAAACA3coAgP//BwAAAAA4ANgfAAgAAAAAAEDe+wHw/78AAAAAYADw/wHgDQAAAADAAQAAAP//BQAAAAADAP8PAAAAAAAAAHyA9gPg/zcAAAAAEBD+v88BAQAAAADAvSxvAP7/AwAAAICA3f//HxwAAAAEAMgP8x/A/z8AAAAAEHz////7HwAM8A8A/HPcB/7/AQCADwDE/f////8fAMD/7z/3x3yA/w8AAP8Hipv//////98H/P//r/9PD/wPAADw/+n/9f///////0H/////X/DDfyAAgP/b/+///////////v/////FB/gAPgB4vv7/////////f4b/////B6KAD4AA4Pf///////////8D/P///z/AAfAAAICf//////////+/D+Bv////AXwABAAA+JP/////////PwwAwAD//z/AHwAAAAQd/v///////wcwAAAC4P//D/wDAABAoPn///////8/gAMABAD4///v/wAAAAum/////////wE4AAAAAP7///4fAACw+f////////9/gAAAAADg////fwEAAOz//////////xcAAAAAAPz/z/84AADA//////////9/AAAAAACA///3XwAAAPD/L5///////wMAAAAAAPz/fzkAAAAAX37w/P////8fAQAAAACA////AAAAAB+Qfx7/////PwgAAAAAAPj//wMAAADwAdj/8f///4+BAAAAAAAA//9/AAAAAOADgP//////EQYAAAAAAMD//wEAAADwPwD8/////x8EAAAAAAAA8H8MAAAAAP//////////AwAAAAAAAID/gAEAAAD8///7+f///x8AAAAAAAAAoA8AAAAA4P//f3/B////AgAAAAAEAADwGAYAAAD////3P+CPPwAAAAAAAAAAAPwAAAAA4P////wAPvADAgAAAAAAAAAAeAAAAAD////fAcABfCAAAAAAAAAAAAAEAwAA4P///ycAGEAHCAAAAAAAAAAAAP8HAAD8////AwACBIAAAAAAAAAAAADA/wcAAAD+/x8AAKDAAAAAAAAAAAAAAP7/AAAAwP9/AAAAjG8AAAAAAAAAAADw/z8AAAD8/wEAAIBxAwYAAAAAAAAAAP//fwAAgP8PAAAAAADASwAAAAAAAADg//8HAAD4/wEAAAAACEgAAAAAAAAAAPz/PwAAgP8fAgAAAAAcAAAAAAAAAACA//8BAAD4/zEAAAAA+DEAAAAAAAAAAMD/HwAAgP+HAQAAAMD/AwAAAAAAAAAA/P8AAADwPxwAAADA//8AAAAAAAAAAOD/AAAAAP+BAAAAAPz/HwAAAAAAAAAA/g8AAADgHwAAAADA//8DAAAAAAAAAOB/AAAAAPwAAAAAAPj/HwAAAAAAAAAAfgMAAADAAAAAAADAAfwAAAAAAAAAAPAPAAAAAAAAAAAAAACADwABAAAAAAAAPwAAAAAAAAAAAAAAAAAAEAAAAAAAAPAAAAAAAAAAAAAAAAAABIAAAAAAAACADwAAAAAAAAAAAAAAAAAAAwAAAAAAAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAACAAAAAAAAAAAAAAAAAADAMAAAAAAAAAAAAAAAAAAAAAAAAAAAABQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA'),a=new Uint8Array(180*90);for(let k=0;k<a.length;k++)a[k]=(b.charCodeAt(k>>3)>>(k&7))&1;return a})();
const isLand=(lat,lon)=>{const j=Math.min(89,Math.max(0,Math.floor((89-lat)/2+.5))),i=((Math.floor((lon+179)/2+.5))%180+180)%180;return LAND[j*180+i]};
function globe(){const cell=24,cx=W/2,cy=H/2-14,R=17.5*cell,lat0=22*Math.PI/180,L=[-.6,-.55,.58],ln=Math.hypot(...L);L.forEach((v,i)=>L[i]=v/ln);
  let lon0=40*Math.PI/180,spin=.09;const paint=new Map();
  return{bg:P.paper,draw(g,t,dt,mx,my){
    const near=Math.hypot(mx-cx,my-cy)<R*1.1;spin+=((near?(mx-cx)/R*.45:.09)-spin)*Math.min(1,dt*2.5);lon0+=spin*dt;
    if(near)for(let k=0;k<3;k++){const a=Math.random()*TAU,r=Math.random()*70;paint.set(Math.round((mx+Math.cos(a)*r)/cell)+','+Math.round((my+Math.sin(a)*r)/cell),1)}
    for(const[k,v]of paint){const n=v-dt*.55;if(n<=0)paint.delete(k);else paint.set(k,n)}
    for(let gy=Math.floor((cy-R)/cell)-1;gy<=Math.ceil((cy+R)/cell)+1;gy++)for(let gx=Math.floor((cx-R)/cell)-1;gx<=Math.ceil((cx+R)/cell)+1;gx++){
      const x=gx*cell+cell/2,y=gy*cell+cell/2,dx=(x-cx)/R,dy=(y-cy)/R,r2=dx*dx+dy*dy;if(r2>1)continue;
      const dz=Math.sqrt(1-r2),sh=Math.max(0,dx*L[0]+dy*L[1]+dz*L[2]),X=dx,Y=-dy,Z=dz;
      const lat=Math.asin(Y*Math.cos(lat0)+Z*Math.sin(lat0)),lon=lon0+Math.atan2(X,Z*Math.cos(lat0)-Y*Math.sin(lat0));
      const la=lat*180/Math.PI,lo=((lon*180/Math.PI+180)%360+360)%360-180,land=isLand(la,lo),pv=paint.get(gx+','+gy);
      if(pv){dot(g,x,y,cell*.36*Math.min(1,pv*1.6+.3),pv>.5?P.coral:P.blush);continue}
      if(land&&la>48)dot(g,x,y,cell*.36,sh>.45?P.coral:P.blush);
      else if(land&&sh>.62){sq(g,x,y,cell*.42,mix('mintl','paper',.3));plus(g,x,y,cell*.36,P.deep,2.4)}
      else if(land){sq(g,x,y,cell*.42,mix('mint','paper',.2));hatch(g,x,y,cell*.36,mix('mint','ink',.5),1.6)}
      else if(sh<.3||r2>.8)ring(g,x,y,cell*.3,mix('deep','paper',.25),1.6);
      else plus(g,x,y,cell*.3,mix('sky','deep',.25+.5*(1-sh)),1.5)}
    for(let k=-5;k<=5;k++){const ph=(k+t*3)%11;dot(g,cx+k*cell,cy+R+cell*2.2,cell*.34*(.75+.25*Math.sin(ph)),P.coral)}
  }}}

/* ---------- 2. birds ---------- */
function bird(q,x,y,s,flip,f,rot){q.save();q.translate(x,y);q.rotate(rot);q.scale(s*flip,s);q.beginPath();
  q.ellipse(0,0,21,7,-.04,0,TAU);q.fill();q.beginPath();q.arc(20,-3,7,0,TAU);q.fill();q.beginPath();
  q.moveTo(26,-4.5);q.lineTo(34,-2);q.lineTo(26,.5);q.closePath();q.fill();q.beginPath();                                   /* beak */
  q.moveTo(-16,-3.5);q.lineTo(-46,-13);q.lineTo(-30,0);q.lineTo(-47,11);q.lineTo(-16,4);    /* forked tail */
  q.fill();
  for(const[sx,len]of[[10,52],[16,40]]){const tx=sx-32,ty=-len*f;q.beginPath();q.moveTo(sx+2,-4);
    q.quadraticCurveTo(sx-2,ty*.62,tx,ty);q.quadraticCurveTo(sx-17,ty*.36,sx-18,-1);q.closePath();q.fill()}
  q.restore()}
function birds(){const cell=11,gw=146,gh=91,G=grid(gw,gh);const B=[{x:94,y:36,s:.72,fl:1,ph:0,ox:0,oy:0,r:-.06},{x:48,y:64,s:.58,fl:1,ph:1.7,ox:0,oy:0,r:-.28}];
  return{bg:P.paper,draw(g,t,dt,mx,my){G.clear();G.q.fillStyle='#000';const cx=mx/cell,cy=my/cell;
    for(const b of B){const d=Math.hypot(cx-b.x-b.ox,cy-b.y-b.oy),scare=Math.max(0,1-d/22);
      b.ph+=dt*(3.2+8*scare);const tx=scare?(b.x+b.ox-cx)/d*14*scare:0,ty=scare?(b.y+b.oy-cy)/d*11*scare:0;
      b.ox+=(tx+Math.sin(t*.4+b.fl)*4-b.ox)*Math.min(1,dt*2);b.oy+=(ty+Math.sin(t*.9+b.ph*.1)*2-b.oy)*Math.min(1,dt*2);
      bird(G.q,b.x+b.ox,b.y+b.oy,b.s,b.fl,.3+.7*Math.sin(b.ph),b.r)}
    const m=G.read(),e=erode(m,gw,gh),e2=erode(e,gw,gh);
    for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){const i=y*gw+x;if(!m[i])continue;const X=x*cell+cell/2,Y=y*cell+cell/2,h=hash(x,y);
      if(!e[i])dot(g,X,Y,cell*.42,h<.45?P.dcoral:P.coral);
      else if(!e2[i])dot(g,X,Y,cell*.4,h<.5?P.coral:mix('coral','paper',.35));
      else{sq(g,X,Y,cell*.46,h<.15?mix('deep','ink',.3):P.deep);if(h<.72)plus(g,X,Y,cell*.36,h<.5?P.mintl:P.white,1.5);else dot(g,X,Y,cell*.15,P.mintl)}}
    for(const[x,y,c]of[[38,14,'mint'],[92,68,'coral'],[97,70,'deep'],[124,22,'mint']])sq(g,x*cell+5.5,y*cell+5.5,cell*.32*(.6+.4*Math.sin(t*2+x)),P[c]);
  }}}

/* ---------- 2b. dinosaur (Indroda's dinosaur park) ---------- */
function dinoShape(q,t){q.lineCap='round';q.lineJoin='round';const E=(x,y,rx,ry,r=0)=>{q.beginPath();q.ellipse(x,y,rx,ry,r,0,TAU);q.fill()},
  Cv=(w,a,c,b)=>{q.lineWidth=w;q.beginPath();q.moveTo(...a);q.quadraticCurveTo(...c,...b);q.stroke()},Lg=(w,a,b)=>{q.lineWidth=w;q.beginPath();q.moveTo(...a);q.lineTo(...b);q.stroke()};
  const bob=Math.sin(t*2*TAU)*.5,nk=Math.sin(t*TAU+.8)*1.6,tl=Math.sin(t*TAU*.8)*3;
  q.save();q.translate(0,bob);
  E(40,35,21,11.5);E(27,35,10.5,10.5);E(53,34,9.5,10.5);
  /* long neck rising to a small head */
  Cv(9,[55,30],[66,26],[70,16+nk*.5]);Cv(6.5,[70,16+nk*.5],[72,9+nk*.8],[73,5+nk]);E(78,4.5+nk,6.4,3.4,.1);
  /* tapering tail */
  Cv(8,[20,33],[8,40+tl*.3],[0,41+tl*.6]);Cv(4,[0,41+tl*.6],[-8,42+tl],[-14,38+tl*1.2]);q.lineWidth=1.6;q.beginPath();q.moveTo(-14,38+tl*1.2);q.lineTo(-19,35+tl*1.3);q.stroke();
  q.restore();
  /* four pillar legs, walking */
  const leg=(x,ph)=>{const s=Math.sin(t*TAU+ph),lift=Math.max(0,Math.cos(t*TAU+ph))*2.2,fx=x+s*2.6;Lg(6.4,[x,42+bob],[fx,62-lift]);E(fx+1,63-lift,4,1.4)};
  leg(29,0);leg(51,Math.PI);leg(35,Math.PI);leg(57,0)}
function dino(){const cell=13,gw=124,gh=78,G=grid(gw,gh),sc=11/cell,ox=(gw-101*sc)/2+19*sc,oy=(gh-60*sc)/2-1*sc;const off=new Float32Array(gw*gh*2);let ground=0;
  return{bg:P.paper,draw(g,t,dt,mx,my){G.clear();G.q.fillStyle=G.q.strokeStyle='#000';G.q.setTransform(sc,0,0,sc,ox,oy);dinoShape(G.q,t*.45);
    const m=G.read(),fy=Math.round(oy+64*sc)+1;ground+=dt*6;
    for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){const i=y*gw+x;let col=null,r=cell*.44,cross=false;
      if(m[i]){const above=y>0&&m[i-gw],below=y+1<gh&&m[i+gw],h=hash(x,y);
        if(!above)col=(x%2)?P.coral:P.dcoral;                                  /* ridge of plates along the back */
        else if(!below||(y+2<gh&&!m[i+2*gw]))col=h<.5?P.sky:mix('sky','paper',.3); /* pale belly and feet */
        else if(h<.13){col=P.mint;cross=true}                                    /* mint scale crosses */
        else col=h<.75?P.deep:mix('deep','ink',.3)}
      else if(y>=fy&&y<fy+4){const h=hash(Math.floor(x+ground),y);if(h<[.8,.5,.28,.12][y-fy]){col=h<.45?P.mint:h<.75?mix('mint','paper',.35):P.sky;r=cell*.28}}
      if(!col)continue;
      let X=x*cell+cell/2,Y=y*cell+cell/2;const dx=X-mx,dy=Y-my,d=Math.hypot(dx,dy),push=d<110?(1-d/110)**2*34:0,k=i*2;
      off[k]+=((push?dx/d*push:0)-off[k])*Math.min(1,dt*9);off[k+1]+=((push?dy/d*push:0)-off[k+1])*Math.min(1,dt*9);
      X+=off[k];Y+=off[k+1];if(cross)plus(g,X,Y,cell*.38,col,2);else dot(g,X,Y,r,col)}
  }}}

/* ---------- 3. bouquet (ASCII) ---------- */
function scene(q){q.lineCap='round';
  const stem=(x0,y0,cx,cy,x1,y1)=>{q.beginPath();q.moveTo(x0,y0);q.quadraticCurveTo(cx,cy,x1,y1);q.strokeStyle=mix('mint','ink',.25);q.lineWidth=2.6;q.stroke()};
  stem(200,160,198,110,200,66);stem(196,160,170,120,146,104);stem(204,160,232,122,256,104);stem(198,160,184,130,172,128);stem(202,160,218,132,230,130);
  const leaf=(x,y,a,s,c)=>{q.save();q.translate(x,y);q.rotate(a);q.scale(s,s);q.beginPath();q.moveTo(0,26);q.bezierCurveTo(-16,8,-10,-18,0,-30);q.bezierCurveTo(10,-18,16,8,0,26);q.fillStyle=c;q.fill();q.restore()};
  leaf(160,140,-1.05,1.15,P.mint);leaf(242,140,1.05,1.15,mix('mint','ink',.2));leaf(182,148,-.45,.8,mix('mint','ink',.12));
  const flower=(x,y,r,c1,c2,n=5)=>{for(let k=0;k<n;k++){const a=k/n*TAU-Math.PI/2;q.save();q.translate(x+Math.cos(a)*r*.5,y+Math.sin(a)*r*.5);q.rotate(a+Math.PI/2);q.beginPath();q.ellipse(0,0,r*.42,r*.58,0,0,TAU);q.fillStyle=k%2?c1:c2;q.fill();q.restore()}
    q.beginPath();q.arc(x,y,r*.3,0,TAU);q.fillStyle=P.ink;q.fill();q.beginPath();q.arc(x,y,r*.14,0,TAU);q.fillStyle=P.coral;q.fill()};
  flower(200,64,36,P.coral,P.dcoral);flower(146,104,25,P.deep,mix('deep','sky',.35));flower(256,104,25,P.dcoral,P.coral);
  for(const[x,y]of[[172,128],[230,130]]){q.beginPath();q.ellipse(x,y,6,9,0,0,TAU);q.fillStyle=P.coral;q.fill()}
  q.beginPath();q.moveTo(162,150);q.lineTo(238,150);q.lineTo(210,236);q.lineTo(190,236);q.closePath();q.fillStyle=mix('sky','deep',.35);q.fill();
  q.beginPath();q.moveTo(162,150);q.lineTo(200,162);q.lineTo(238,150);q.strokeStyle=P.deep;q.lineWidth=2;q.stroke();
  q.fillStyle=P.dcoral;q.fillRect(186,190,28,7);for(const sg of[-1,1]){q.beginPath();q.moveTo(200,193);q.quadraticCurveTo(200+sg*20,178,200+sg*22,196);q.closePath();q.fill();q.beginPath();q.moveTo(200,195);q.lineTo(200+sg*12,222);q.lineWidth=3;q.strokeStyle=P.dcoral;q.stroke()}}
function bouquet(){const cell=13,gw=124,gh=77,SP=[];let acc=0,ang=.5,spin=.75;
  /* a puffy 3D heart: sampled as a solid, rotated about its vertical axis, z-buffered onto the dot grid and lit from the top left */
  const R=120,o=document.createElement('canvas');o.width=o.height=R;const q=o.getContext('2d');q.translate(R/2,R*.27);q.scale(R/64,R/64);q.beginPath();q.moveTo(0,8);
  q.bezierCurveTo(0,4,-4,-6,-14,-6);q.bezierCurveTo(-28,-6,-30,10,-24,18);q.bezierCurveTo(-18,26,-6,32,0,40);q.bezierCurveTo(6,32,18,26,24,18);q.bezierCurveTo(30,10,28,-6,14,-6);q.bezierCurveTo(4,-6,0,4,0,8);q.closePath();q.fill();
  const D=q.getImageData(0,0,R,R).data,M=new Uint8Array(R*R),dist=new Float32Array(R*R);for(let i=0;i<R*R;i++){M[i]=D[i*4+3]>128?1:0;dist[i]=M[i]?1e9:0}
  for(let p=0;p<2;p++)for(let y=1;y<R-1;y++)for(let x=1;x<R-1;x++){const yy=p?R-1-y:y,xx=p?R-1-x:x,i=yy*R+xx;if(!M[i])continue;const s1=p?1:-1;
    dist[i]=Math.min(dist[i],dist[i+s1]+1,dist[i+s1*R]+1,dist[i+s1*R+s1]+1.414,dist[i+s1*R-s1]+1.414)}
  let mx_=0;for(const v of dist)if(v<1e8&&v>mx_)mx_=v;const k=66/R,T=12;   /* cells per sample, half-thickness in cells */
  const H=new Float32Array(R*R);for(let i=0;i<R*R;i++)H[i]=M[i]?T*(.38+.62*Math.sqrt(Math.min(1,dist[i]/mx_))):0;
  const PT=[];for(let y=1;y<R-1;y++)for(let x=1;x<R-1;x++){const i=y*R+x;if(!M[i])continue;const gx=(H[i+1]-H[i-1])/(2*k),gy=(H[i+R]-H[i-R])/(2*k);
    PT.push([(x-R/2)*k,(y-R*.52)*k,H[i],-gx,-gy,0]);
    /* rim: fill the side wall between front and back so the heart stays solid when seen edge-on */
    if(M[i-1]&&M[i+1]&&M[i-R]&&M[i+R])continue;const gl=Math.hypot(gx,gy)||1;for(let z=-H[i]+.8;z<H[i];z+=.8)PT.push([(x-R/2)*k,(y-R*.52)*k,z,-gx/gl,-gy/gl,1])}
  const L=[-.45,-.6,.66],ZB=new Float32Array(gw*gh),SH=new Float32Array(gw*gh);
  return{bg:P.paper,draw(g,t,dt,mx,my){const over=mx>0&&Math.hypot(mx-W/2,my-H/2)<360;spin+=((over?(mx-W/2)/360*2.2:.75)-spin)*Math.min(1,dt*2.5);ang+=spin*dt;
    const c=Math.cos(ang),s=Math.sin(ang),cx=gw/2,cy=gh/2;ZB.fill(-1e9);
    for(const[u,v,h,nx,ny,w]of PT)for(const side of(w?[1]:[1,-1])){const z=h*side,X=u*c+z*s,Z=-u*s+z*c,ix=Math.round(cx+X),iy=Math.round(cy+v);if(ix<0||iy<0||ix>=gw||iy>=gh)continue;const j=iy*gw+ix;
      if(Z>ZB[j]){ZB[j]=Z;let n0=w?nx:nx*side,n2=w?0:side;const l=Math.hypot(n0,ny,n2),Nx=(n0*c+n2*s)/l,Ny=ny/l,Nz=(-n0*s+n2*c)/l;SH[j]=Math.max(0,Nx*L[0]+Ny*L[1]+Nz*L[2])}}
    for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){const j=y*gw+x;if(ZB[j]<-1e8)continue;const X=x*cell+cell/2,Y=y*cell+cell/2,l=SH[j],d=Math.hypot(X-mx,Y-my),near=d<90?1-d/90:0,h=hash(x,y);
      const col=near>.5?P.deep:l>.97&&h<.25?mix('blush','white',.5):l>.84?P.blush:l>.6?P.coral:l>.3?P.dcoral:mix('dcoral','ink',.3);dot(g,X,Y,cell*.44*(1+near*.2),col)}
    acc+=dt*(over?7:2.6);while(acc>1){acc--;const a=Math.random()*TAU;SP.push({x:W/2+Math.cos(a)*220,y:H/2+Math.sin(a)*170,v:26+Math.random()*34,a:1,p:Math.random()*TAU,k:Math.random()<.6?'dot':'plus',c:['coral','dcoral','deep','mint'][Math.floor(Math.random()*4)]})}
    for(let i=SP.length-1;i>=0;i--){const f=SP[i];f.y-=f.v*dt;f.a-=dt*.35;f.p+=dt*2;if(f.a<=0){SP.splice(i,1);continue}g.globalAlpha=Math.min(1,f.a*1.4);
      const X=f.x+Math.sin(f.p)*10;if(f.k==='dot')dot(g,X,f.y,cell*.3,P[f.c]);else plus(g,X,f.y,cell*.3,P[f.c],1.6)}
    g.globalAlpha=1}}}

/* ---------- 4. camel (ShapeMap dots) ---------- */
function camelShape(q,t){q.lineCap='round';q.lineJoin='round';const E=(x,y,rx,ry,r=0)=>{q.beginPath();q.ellipse(x,y,rx,ry,r,0,TAU);q.fill()},
  Lg=(w,...p)=>{q.lineWidth=w;q.beginPath();q.moveTo(...p[0]);for(const v of p.slice(1))q.lineTo(...v);q.stroke()},
  Cv=(w,a,c,b)=>{q.lineWidth=w;q.beginPath();q.moveTo(...a);q.quadraticCurveTo(...c,...b);q.stroke()};
  const bob=Math.sin(t*2*TAU)*.5;q.save();q.translate(0,bob);
  /* dromedary: high body on long legs, one tall hump, U-shaped neck, long head */
  E(44,30,20,8.6);E(41,22,12.5,11,-.05);E(27,29.5,8,8.6);E(59,30.5,7,8);
  const nk=Math.sin(t*TAU*2+.6)*.9;
  Cv(7.5,[61,27],[70,40],[76,30+nk*.4]);Cv(5.8,[76,30+nk*.4],[80,22+nk],[82,16+nk]);
  E(87.5,15+nk,7.2,3.4,.12);E(93.5,16.8+nk,2.6,2.3);E(83.2,11.6+nk,1,1.8,-.4);
  q.lineWidth=1.4;q.beginPath();q.moveTo(19.5,27);q.quadraticCurveTo(16,32,17,40);q.stroke();
  q.restore();
  /* pacing gait: legs on the same side move together; knobbly knees, padded feet */
  const leg=(hx,hy,ph,w)=>{const sw=Math.sin(t*TAU+ph),a=sw*.22,kx=hx+Math.sin(a)*17,ky=hy+Math.cos(a)*17,lift=Math.max(0,Math.cos(t*TAU+ph)),b=a-lift*.5,fx=kx+Math.sin(b)*15,fy=ky+Math.cos(b)*15-lift*1.5;
    Lg(w,[hx,hy],[kx,ky]);E(kx,ky,1.9,1.9);Lg(2.3,[kx,ky],[fx,fy]);E(fx+1.2,fy+.8,3,1.3)};
  leg(58,37+bob,0,3.4);leg(28,36+bob,0,4.6);leg(63,37+bob,Math.PI,3.4);leg(33,37+bob,Math.PI,4.6)}
function camel(){const cell=13,gw=124,gh=78,G=grid(gw,gh),sc=11/cell,ox=(gw-82*sc)/2-14*sc,oy=(gh-62*sc)/2-9*sc;const off=new Float32Array(gw*gh*2);let ground=0;
  return{bg:P.paper,draw(g,t,dt,mx,my){{const sx=Math.round(350/cell),sy=Math.round(140/cell),R=4.6+.25*Math.sin(t*1.6);
      for(let y=sy-8;y<=sy+8;y++)for(let x=sx-8;x<=sx+8;x++){const d=Math.hypot(x-sx,y-sy),h=hash(x+300,y);
        if(d<=R)dot(g,x*cell+cell/2,y*cell+cell/2,cell*.44,d<R-2.2?(h<.6?P.coral:P.dcoral):(h<.55?mix('coral','paper',.3):P.blush));
        else if(d<=R+2.4&&h<.5-(d-R)*.18)dot(g,x*cell+cell/2,y*cell+cell/2,cell*.26,h<.25?P.coral:P.blush)}}G.clear();G.q.fillStyle=G.q.strokeStyle='#000';G.q.setTransform(sc,0,0,sc,ox,oy);camelShape(G.q,t*.5);
    const m=G.read();let ymin=gh,ymax=0;for(let i=0;i<m.length;i++)if(m[i]){const y=(i/gw)|0;if(y<ymin)ymin=y;if(y>ymax)ymax=y}
    const fy=Math.round(oy+71*sc)+1;ground+=dt*6.5;
    for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){const i=y*gw+x;let col=null,r=cell*.44,inner=false;
      if(m[i]){const tt=(y-ymin)/Math.max(1,ymax-ymin),below=y+1<gh&&m[i+gw],above=y>0&&m[i-gw],h=hash(x,y);
        if(!above)col=h<.5?P.blush:mix('coral','paper',.2);
        else if(!below||(tt>.62&&h<.3))col=h<.5?P.dcoral:mix('dcoral','ink',.2);
        else{col=h<.82?P.coral:P.dcoral;inner=true}}
      else if(y>=fy&&y<fy+4){const h=hash(Math.floor(x+ground),y);if(h<[.8,.5,.28,.12][y-fy]){col=h<.4?mix('sky','deep',.25):h<.7?P.sky:P.mint;r=cell*.28}}
      if(!col)continue;
      let X=x*cell+cell/2,Y=y*cell+cell/2;const dx=X-mx,dy=Y-my,d=Math.hypot(dx,dy),push=d<110?(1-d/110)**2*34:0,k=i*2;
      off[k]+=((push?dx/d*push:0)-off[k])*Math.min(1,dt*9);off[k+1]+=((push?dy/d*push:0)-off[k+1])*Math.min(1,dt*9);
      X+=off[k];Y+=off[k+1];dot(g,X,Y,r,col);if(inner&&hash(y,x)<.5)dot(g,X,Y,cell*.13,P.blush)}
  }}}

/* ---------- 5. chocolate (dots sampled from the still) ---------- */
function chocolate(img){const cell=13,gw=124,gh=77;let C=null,L=null,CH=[];const eaten=new Uint8Array(gw*gh),fall=[];
  const o=document.createElement('canvas');o.width=W;o.height=H;const q=o.getContext('2d',{willReadFrequently:true});
  const load=()=>{try{q.drawImage(img,0,0,W,H);const d=q.getImageData(0,0,W,H).data;C=[];L=[];const bg=hx(P.paper);
    for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){const k=(Math.min(H-1,Math.round(y*cell+6.5))*W+Math.min(W-1,Math.round(x*cell+6.5)))*4,rgb=[d[k],d[k+1],d[k+2]],lum=.3*rgb[0]+.59*rgb[1]+.11*rgb[2];
      const bgish=Math.abs(rgb[0]-bg[0])+Math.abs(rgb[1]-bg[1])+Math.abs(rgb[2]-bg[2])<40;C.push(bgish?null:`rgb(${rgb})`);L.push(!bgish&&rgb[0]<190&&lum<170)}
    CH=[];L.forEach((v,i)=>{if(v)CH.push(i)})}catch(e){C=null}};
  if(img.complete&&img.naturalWidth)load();else img.addEventListener('load',load,{once:true});
  const U=[.94,-.34],V=[.34,.94];let next=1.2,cool=0,reset=-1,grow=1;
  const bite=(cx,cy)=>{let n=0;for(const[k,r]of[[-1,46],[0,60],[1,46]]){const bx=cx+V[0]*k*36,by=cy+V[1]*k*36;
      for(const i of CH){if(eaten[i])continue;const x=(i%gw)*cell+6.5,y=((i/gw)|0)*cell+6.5;if((x-bx)**2+(y-by)**2<r*r){eaten[i]=1;n++;if(Math.random()<.4)fall.push({x,y,vx:(Math.random()-.3)*160,vy:-80-Math.random()*120,c:C[i],a:1})}}}
      /* tidy the bite: no lone dots left sticking out of the edge */
      for(let pass=0;pass<2;pass++)for(const i of CH){if(eaten[i])continue;let m=0;for(const j of[i-1,i+1,i-gw,i+gw])if(L[j]&&!eaten[j])m++;if(m<2){eaten[i]=1;n++}}
      return n};
  const left=()=>{let n=0;for(const i of CH)if(!eaten[i])n++;return n};
  return{bg:P.paper,draw(g,t,dt,mx,my){if(!C)return;const bob=Math.sin(t*1.4)*5,tilt=Math.sin(t*.9)*.008;
    /* autonomous bites from the open end, and bites wherever the cursor rests on the chocolate */
    if(reset<0){next-=dt;cool-=dt;
      if(next<=0){let best=-1e9,pick=[];for(const i of CH){if(eaten[i])continue;const p=((i%gw)*U[0]+((i/gw)|0)*U[1]);if(p>best+1.5){best=p;pick=[i]}else if(p>best-1.5)pick.push(i)}
        if(pick.length){const i=pick[Math.floor(Math.random()*pick.length)];bite((i%gw)*cell+6.5+U[0]*30,((i/gw)|0)*cell+6.5+U[1]*30)}next=1.5+Math.random()*.6}
      if(mx>0&&cool<=0){const gx=Math.round((mx-6.5)/cell),gy=Math.round((my-bob-6.5)/cell),i=gy*gw+gx;if(gx>=0&&gy>=0&&gx<gw&&gy<gh&&L[i]&&!eaten[i]){bite(mx,my-bob);cool=.45;next=Math.max(next,1)}}
      if(left()<CH.length*.28){reset=1.4}}
    else{reset-=dt;if(reset<=0){eaten.fill(0);grow=0;reset=-1;next=1.6}}
    grow=Math.min(1,grow+dt*1.6);
    g.save();g.translate(W/2,H/2+bob);g.rotate(tilt);g.translate(-W/2,-H/2);
    for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){const i=y*gw+x,c=C[i];if(!c||eaten[i])continue;
      const edge=L[i]&&(eaten[i-1]||eaten[i+1]||eaten[i-gw]||eaten[i+gw]);
      if(L[i]&&grow<1)g.globalAlpha=grow;dot(g,x*cell+6.5,y*cell+6.5,cell*.46*(L[i]?(.5+.5*grow):1),edge?mix('dcoral','ink',.12):c);g.globalAlpha=1}
    g.restore();
    for(let k=fall.length-1;k>=0;k--){const f=fall[k];f.vy+=900*dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.a-=dt*.8;if(f.a<=0||f.y>H+20){fall.splice(k,1);continue}g.globalAlpha=f.a;dot(g,f.x,f.y,cell*.4,f.c)}
    g.globalAlpha=1}}}

/* ---------- Fibonacci index on each cover: 0 1 1 2 3 ---------- */
const FONT={0:['01110','10001','10001','10001','10001','10001','01110'],1:['00100','01100','00100','00100','00100','00100','01110'],2:['01110','10001','00001','00010','00100','01000','11111'],3:['11110','00001','00001','01110','00001','00001','11110']};
const FIB={balief:0,belong:1,tourist:1,'living-events':2,loca:3};
function numeral(g,n,t,hov){const c=26,x0=78,y0=74,F=FONT[n];
  for(let j=-1;j<=7;j++)for(let i=-1;i<=5;i++){const X=x0+i*c,Y=y0+j*c,on=j>=0&&j<7&&i>=0&&i<5&&F[j][i]==='1';
    if(on)dot(g,X,Y,c*.43*(hov?1.06:1),hov?P.coral:P.deep);else plus(g,X,Y,c*.18,mix('deep','paper',.6),1.3)}}

/* ---------- runner ---------- */
const MAKE={balief:globe,belong:bouquet,tourist:dino,'living-events':camel,loca:chocolate};const items=[];
document.querySelectorAll('.cv-in img').forEach(img=>{const m=(img.getAttribute('src')||'').match(/(balief|belong|tourist|living-events|loca)-cover/);if(!m)return;
  const cv=document.createElement('canvas');cv.className='cv-anim';cv.setAttribute('aria-hidden','true');img.after(cv);
  const it={img,on:0,cv,g:cv.getContext('2d'),sc:MAKE[m[1]](img),n:FIB[m[1]],mx:-1e4,my:-1e4,vis:false,w:0,h:0};items.push(it);
  const host=img.closest('.cv')||cv.parentNode;
  host.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();it.mx=(e.clientX-r.left)/r.width*W;it.my=(e.clientY-r.top)/r.height*H});
  host.addEventListener('pointerleave',()=>{it.mx=it.my=-1e4})});
if(!items.length)return;
const io=new IntersectionObserver(es=>{for(const e of es){const it=items.find(i=>i.cv===e.target);if(it)it.vis=e.isIntersecting}kick()},{rootMargin:'120px'});items.forEach(i=>io.observe(i.cv));
let raf=0,last=0;const T0=performance.now();
function frame(now){raf=0;const dt=Math.min(.05,(now-(last||now))/1000);last=now;let any=false;
  for(const it of items){if(!it.vis)continue;any=true;const dpr=Math.min(2,devicePixelRatio||1),w=Math.round(it.cv.clientWidth*dpr),h=Math.round(it.cv.clientHeight*dpr);
    if(w!==it.w||h!==it.h){it.cv.width=it.w=w;it.cv.height=it.h=h}if(!w||!h)continue;
    const s=Math.max(w/W,h/H),g=it.g;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h);if(!it.on){it.on=1;it.img.style.visibility='hidden'}g.setTransform(s,0,0,s,(w-W*s)/2,(h-H*s)/2);
    it.sc.draw(g,(now-T0)/1000,dt,it.mx,it.my)}
  if(any&&!document.hidden)raf=requestAnimationFrame(frame);else last=0}
function kick(){if(!raf&&!document.hidden)raf=requestAnimationFrame(frame)}
document.addEventListener('visibilitychange',kick);
})();

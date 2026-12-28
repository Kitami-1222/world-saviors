// レア度5のホログラム。宝石のカット面ごしに見たように、面ごとに虹色が切りかわる。
// drawHolo(ctx, w, h, tx, ty, k)  tx,ty は傾き(-1〜1)、k は強さ(1.05で使う)。下地は透明
const HOLO=(()=>{
  const C=[416,520], rnd=(s=>()=>((s=Math.imul(s^s>>>15,2246822519)^Math.imul(s^s>>>13,3266489917))>>>0)/4294967296)(20261229), R=[],F=[];
  const ring=(n,o,a,b)=>Array.from({length:n},(_,k)=>{const t=(k+o)/n*Math.PI*2-Math.PI/2;return[C[0]+a*Math.cos(t),C[1]+b*Math.sin(t)]});
  const A=ring(8,.5,214,330),B=ring(8,0,330,520),D=ring(16,.5,490,800),E=ring(16,0,800,1330);
  const tri=(p,q,r,z)=>F.push({p:[p,q,r],z});
  for(let k=0;k<8;k++){const k1=(k+1)%8; tri(A[k],A[k1],B[k1],0); tri(B[k],B[k1],A[k],1);
    const d0=D[2*k],d1=D[2*k+1],dm=D[(2*k+15)%16]; tri(B[k],B[k1],d1,2); tri(B[k],d0,d1,3); tri(B[k],dm,d0,2); }
  for(let k=0;k<16;k++){tri(D[k],D[(k+1)%16],E[(k+1)%16],4); tri(E[k],E[(k+1)%16],D[k],5);}
  for(const f of F){const[x,y]=[0,1].map(i=>(f.p[0][i]+f.p[1][i]+f.p[2][i])/3); f.c=[x,y]; const a=Math.atan2(y-C[1],x-C[0])+(rnd()-.5)*.9; f.n=[Math.cos(a),Math.sin(a)]; f.h=rnd()*.35+a/6.283*2; f.g=rnd();
    f.L=Math.max(...f.p.map(q=>Math.hypot(q[0]-x,q[1]-y)));}
  const dust=Array.from({length:190},()=>({x:rnd()*832,y:rnd()*1568,r:1.2+rnd()*2.6,g:rnd()*6.283,h:rnd()}));
  return{F,dust,C};
})();
function drawHolo(c,w,h,tx=0,ty=0,k=1){
  const s=w/832; c.setTransform(s,0,0,s,0,0); c.clearRect(0,0,832,1568); const hsl=(t,l,a)=>`hsla(${((t%1)+1)%1*360},96%,${l}%,${a})`;
  for(const f of HOLO.F){
    const d=f.n[0]*tx+f.n[1]*ty, gl=Math.pow(.5+.5*Math.cos((d*1.15+f.g)*6.283),2.1), hue=f.h+d*.55, [x,y]=f.c, r=f.L;
    const g=c.createLinearGradient(x-f.n[0]*r,y-f.n[1]*r,x+f.n[0]*r,y+f.n[1]*r), a=k*(.06+.43*gl);
    g.addColorStop(0,hsl(hue,54,a*.5)); g.addColorStop(.5,hsl(hue+.16,60,a)); g.addColorStop(1,hsl(hue+.34,56,a*.7));
    c.fillStyle=g; c.beginPath(); c.moveTo(...f.p[0]); c.lineTo(...f.p[1]); c.lineTo(...f.p[2]); c.closePath(); c.fill();
    c.strokeStyle=`rgba(255,255,255,${k*(.08+.42*gl)})`; c.lineWidth=1.6; c.stroke();
  }
  const m=((tx*.6+ty*.4)+1)*.5, x=-760+m*1980, b=c.createLinearGradient(x,0,x+420,300); // ななめに走る光の帯
  [[0,0],[.3,.10],[.46,.30],[.5,.46],[.54,.30],[.7,.10],[1,0]].forEach(([p,a],i)=>b.addColorStop(p,i==3?`rgba(255,255,255,${a*k})`:hsl(p*1.1+.45,74,a*k)));
  c.fillStyle=b; c.fillRect(0,0,832,1568);
  for(const q of HOLO.dust){const a=Math.pow(Math.max(0,Math.sin(q.g+tx*7+ty*5)),6)*k; if(a<.05)continue; c.fillStyle=hsl(q.h,88,a*.95); c.beginPath(); c.moveTo(q.x,q.y-q.r*2.4); c.lineTo(q.x+q.r*.6,q.y); c.lineTo(q.x,q.y+q.r*2.4); c.lineTo(q.x-q.r*.6,q.y); c.closePath(); c.fill(); c.beginPath(); c.moveTo(q.x-q.r*2.4,q.y); c.lineTo(q.x,q.y+q.r*.6); c.lineTo(q.x+q.r*2.4,q.y); c.lineTo(q.x,q.y-q.r*.6); c.closePath(); c.fill();}
  // 主役のいる中央は、絵がよく見えるように弱める
  c.globalCompositeOperation='destination-out'; c.save(); c.translate(416,560); c.scale(1,1.75);
  const v=c.createRadialGradient(0,0,0,0,0,330); v.addColorStop(0,'rgba(0,0,0,.52)'); v.addColorStop(.55,'rgba(0,0,0,.40)'); v.addColorStop(1,'rgba(0,0,0,0)');
  c.fillStyle=v; c.beginPath(); c.arc(0,0,330,0,6.284); c.fill(); c.restore();
  // 顔が来る、上のまん中も弱める
  c.save(); c.translate(416,215); c.scale(1,1.15); const u=c.createRadialGradient(0,0,0,0,0,235); u.addColorStop(0,'rgba(0,0,0,.66)'); u.addColorStop(.6,'rgba(0,0,0,.52)'); u.addColorStop(1,'rgba(0,0,0,0)');
  c.fillStyle=u; c.beginPath(); c.arc(0,0,235,0,6.284); c.fill(); c.restore();
  // 名前の欄と数字の石の上は弱める
  c.fillStyle='rgba(0,0,0,.80)';
  for(const p of [[[19,1233],[51,1169],[781,1169],[813,1233],[781,1297],[51,1297]],[[46,1366],[157,1325],[268,1366],[268,1515],[253,1530],[61,1530],[46,1515]],[[306,1342],[321,1327],[511,1327],[526,1342],[526,1484],[416,1531],[306,1484]],[[564,1342],[579,1327],[736,1327],[785,1428],[736,1530],[579,1530],[564,1515]]]){c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.fill();}
  c.fillStyle='rgba(0,0,0,.42)'; c.beginPath(); c.rect(0,0,832,1568); [[52,30],[780,30],[802,52],[802,1136],[780,1158],[52,1158],[30,1136],[30,52]].reverse().forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q)); c.closePath(); c.fill('evenodd');
  c.globalCompositeOperation='source-over';
}
if (typeof window !== 'undefined') window.drawHolo = drawHolo;

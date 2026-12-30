// レア度6（切り札）の光。ダイヤモンドのカット面が水色と白に光り、面のきわにだけ虹が出る。ふちでは星形のきらめきがまたたく。
// drawHolo6(ctx, w, h, tx, ty, k)  使い方は holo.js の drawHolo と同じ。tx,ty は傾き(-1〜1)、k は強さ(1.05で使う)。下地は透明
const HOLO6=(()=>{
  const C=[416,470], rnd=(s=>()=>((s=Math.imul(s^s>>>15,2246822519)^Math.imul(s^s>>>13,3266489917))>>>0)/4294967296)(60261229), F=[];
  const ring=(n,o,a,b)=>Array.from({length:n},(_,k)=>{const t=(k+o)/n*Math.PI*2-Math.PI/2;return[C[0]+a*Math.cos(t),C[1]+b*Math.sin(t)]});
  // 真上から見たブリリアントカットと同じ並び。まん中の八角形、星形の面、ひし形の面、外まわりの細い面
  const A=ring(8,.5,196,300),B=ring(8,0,318,500),D=ring(16,.5,470,760),E=ring(32,0,900,1500), tri=(p,q,r,z)=>F.push({p:[p,q,r],z});
  for(let k=0;k<8;k++){const k1=(k+1)%8; tri(A[k],A[k1],B[k1],0); const d0=D[2*k],d1=D[2*k+1],dm=D[(2*k+15)%16]; tri(A[k],B[k],B[k1],1); tri(B[k],d0,d1,2); tri(B[k],dm,d0,2); tri(B[k],B[k1],d1,3);}
  for(let k=0;k<16;k++){const e=2*k+1; tri(D[k],E[e],E[(e+1)%32],4); tri(D[k],E[(e+1)%32],D[(k+1)%16],5); tri(D[(k+1)%16],E[(e+1)%32],E[(e+2)%32],4);}
  for(const f of F){const[x,y]=[0,1].map(i=>(f.p[0][i]+f.p[1][i]+f.p[2][i])/3); f.c=[x,y]; const a=Math.atan2(y-C[1],x-C[0])+(rnd()-.5)*1.1; f.n=[Math.cos(a),Math.sin(a)]; f.g=rnd(); f.h=rnd(); f.L=Math.max(...f.p.map(q=>Math.hypot(q[0]-x,q[1]-y)));}
  const dust=Array.from({length:150},()=>({x:rnd()*832,y:rnd()*1568,r:1.1+rnd()*2.4,g:rnd()*6.283}));
  // きらめきの場所：ふちと、名前の欄の角。[x, y, 長さ, ずれ]
  const star=[[44,58,210,.35],[790,176,130,2.6],[24,498,120,4.4],[806,676,180,1.05],[28,930,130,3.3],[800,1128,150,5.2],[640,26,110,3.9],[236,24,90,5.8],[808,1318,110,.7],[30,1470,170,2.7],[410,1548,110,4.9],[776,1536,150,1.8]].map(([x,y,l,g])=>({x,y,l,g}));
  return{F,dust,star};
})();
function drawHolo6(c,w,h,tx=0,ty=0,k=1){
  const s=w/832; c.setTransform(s,0,0,s,0,0); c.globalCompositeOperation='source-over'; c.clearRect(0,0,832,1568);
  const ice=(t,l,a)=>`hsla(${192+16*Math.sin(t*6.283)},94%,${l}%,${a})`, fire=(t,l,a)=>`hsla(${((t%1)+1)%1*360},92%,${l}%,${a})`;
  for(const f of HOLO6.F){
    const d=f.n[0]*tx+f.n[1]*ty, gl=Math.pow(.5+.5*Math.cos((d*1.3+f.g)*6.283),3.6), [x,y]=f.c, r=f.L, a=k*(.03+.60*gl);
    const g=c.createLinearGradient(x-f.n[0]*r,y-f.n[1]*r,x+f.n[0]*r,y+f.n[1]*r);
    const u=f.h+d*.9; g.addColorStop(0,ice(f.h,62,a*.55)); g.addColorStop(.34,ice(f.h+.2,80,a*.78)); g.addColorStop(.52,`rgba(255,255,255,${a})`); g.addColorStop(.64,fire(u,72,a*.95)); g.addColorStop(.78,fire(u+.22,64,a)); g.addColorStop(.90,fire(u+.46,62,a*.95)); g.addColorStop(1,fire(u+.68,66,a*.85));
    c.fillStyle=g; c.beginPath(); c.moveTo(...f.p[0]); c.lineTo(...f.p[1]); c.lineTo(...f.p[2]); c.closePath(); c.fill();
    c.strokeStyle=`rgba(232,251,255,${k*(.13+.62*gl)})`; c.lineWidth=2.2; c.stroke();
  }
  const m=((tx*.6+ty*.4)+1)*.5, x0=-760+m*1980, b=c.createLinearGradient(x0,0,x0+380,270); // ななめに走る、白い光の帯
  [[0,0],[.34,.08],[.47,.34],[.5,.58],[.53,.34],[.66,.08],[1,0]].forEach(([p,a],i)=>b.addColorStop(p,i===3?`rgba(255,255,255,${a*k})`:ice(p,86,a*k))); c.fillStyle=b; c.fillRect(0,0,832,1568);
  for(const q of HOLO6.dust){const a=Math.pow(Math.max(0,Math.sin(q.g+tx*7+ty*5)),6)*k; if(a<.05)continue; c.fillStyle=`rgba(236,251,255,${Math.min(1,a)})`; for(const[u,v]of[[.6,2.6],[2.6,.6]]){c.beginPath();c.moveTo(q.x,q.y-q.r*v);c.lineTo(q.x+q.r*u,q.y);c.lineTo(q.x,q.y+q.r*v);c.lineTo(q.x-q.r*u,q.y);c.closePath();c.fill();}}
  // 主役のいる中央、顔が来る上のまん中、文字と数字の上は弱める（場所は holo.js と同じ）
  c.globalCompositeOperation='destination-out';
  for(const[cx,cy,sy,R,a0,a1]of[[416,560,1.75,330,.60,.46],[416,215,1.15,235,.66,.52]]){c.save();c.translate(cx,cy);c.scale(1,sy);const v=c.createRadialGradient(0,0,0,0,0,R);v.addColorStop(0,`rgba(0,0,0,${a0})`);v.addColorStop(.58,`rgba(0,0,0,${a1})`);v.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=v;c.beginPath();c.arc(0,0,R,0,6.284);c.fill();c.restore();}
  c.fillStyle='rgba(0,0,0,.84)';
  for(const p of [[[19,1233],[51,1169],[781,1169],[813,1233],[781,1297],[51,1297]],[[46,1366],[157,1325],[268,1366],[268,1515],[253,1530],[61,1530],[46,1515]],[[306,1342],[321,1327],[511,1327],[526,1342],[526,1484],[416,1531],[306,1484]],[[564,1342],[579,1327],[736,1327],[785,1428],[736,1530],[579,1530],[564,1515]]]){c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.fill();}
  c.fillStyle='rgba(0,0,0,.50)'; c.beginPath(); c.rect(0,0,832,1568); [[52,30],[780,30],[802,52],[802,1136],[780,1158],[52,1158],[30,1136],[30,52]].reverse().forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q)); c.closePath(); c.fill('evenodd');
  c.globalCompositeOperation='source-over';
  // ふちの、星形のきらめき
  for(const q of HOLO6.star){
    const a=Math.pow(Math.max(0,Math.sin(q.g+tx*4.2+ty*3.1)),1.7)*Math.min(1,k); if(a<.04)continue; const l=q.l*(.55+.45*a);
    const g=c.createRadialGradient(q.x,q.y,0,q.x,q.y,l*.62); g.addColorStop(0,`rgba(255,255,255,${a*.95})`); g.addColorStop(.14,`rgba(214,248,255,${a*.62})`); g.addColorStop(.42,`rgba(126,220,255,${a*.24})`); g.addColorStop(1,'rgba(120,216,255,0)'); c.fillStyle=g; c.beginPath(); c.arc(q.x,q.y,l*.62,0,6.284); c.fill();
    c.fillStyle=`rgba(255,255,255,${a})`; for(const[u,v]of[[.05,1],[1,.05],[.13,.13]]){c.beginPath();c.moveTo(q.x,q.y-l*v);c.quadraticCurveTo(q.x,q.y,q.x+l*u,q.y);c.quadraticCurveTo(q.x,q.y,q.x,q.y+l*v);c.quadraticCurveTo(q.x,q.y,q.x-l*u,q.y);c.quadraticCurveTo(q.x,q.y,q.x,q.y-l*v);c.closePath();c.fill();}
  }
}
if (typeof window !== 'undefined') window.drawHolo6 = drawHolo6;

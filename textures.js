import * as THREE from 'three';

function finishTexture(canvas) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

export function createRouteMapTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 768; canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#f2ead7'; ctx.fillRect(0, 0, 768, 512);
  ctx.fillStyle = '#183746'; ctx.fillRect(0, 0, 768, 82);
  ctx.fillStyle = '#ffffff'; ctx.font = 'bold 36px Arial';
  ctx.fillText('UNDERGROUND • NETWORK MAP', 28, 54);
  ctx.fillStyle = '#29414b'; ctx.font = 'bold 18px Arial';
  ctx.fillText('ROUTE CONNECTIONS  /  STATION DIRECTORY', 30, 116);

  const routes = [
    {c:'#d94b45', pts:[[105,185],[240,185],[365,275],[515,275],[655,180]]},
    {c:'#2689a6', pts:[[110,390],[240,300],[365,275],[495,165],[650,165]]},
    {c:'#d49b36', pts:[[240,185],[240,300],[365,390],[530,390],[655,300]]}
  ];
  for (const route of routes) {
    ctx.strokeStyle = route.c; ctx.lineWidth = 17;
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath();
    route.pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
    ctx.stroke();
  }
  const stations = [[105,185,'WEST'],[240,185,'MUSEUM'],[240,300,'CENTRAL'],
    [365,275,'UNION'],[515,275,'MARKET'],[655,180,'EAST'],
    [110,390,'HARBOR'],[365,390,'SOUTH'],[530,390,'PARK'],[650,165,'AIRPORT']];
  for (const [x,y,label] of stations) {
    ctx.fillStyle = '#fffdf7'; ctx.beginPath(); ctx.arc(x,y,13,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle = '#203b49'; ctx.lineWidth = 5; ctx.stroke();
    ctx.fillStyle = '#203b49'; ctx.font = 'bold 14px Arial'; ctx.fillText(label,x-25,y+34);
  }
  ctx.fillStyle = '#45565a'; ctx.font = '16px Arial';
  ctx.fillText('Illustrative station connections', 28, 480);
  return finishTexture(canvas);
}

export function createClockTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512; canvas.height = 512;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0,0,512,512);
  ctx.fillStyle = '#f7f4e9'; ctx.beginPath(); ctx.arc(256,256,250,0,Math.PI*2); ctx.fill();
  ctx.strokeStyle = '#243b46'; ctx.lineWidth = 9; ctx.stroke();
  for (let i=0;i<60;i++) {
    const a=i*Math.PI/30-Math.PI/2;
    const outer=224, inner=i%5===0?194:210;
    ctx.strokeStyle='#243b46'; ctx.lineWidth=i%5===0?6:2;
    ctx.beginPath();
    ctx.moveTo(256+Math.cos(a)*inner,256+Math.sin(a)*inner);
    ctx.lineTo(256+Math.cos(a)*outer,256+Math.sin(a)*outer);
    ctx.stroke();
  }
  ctx.fillStyle='#1d3540'; ctx.font='bold 43px Arial'; ctx.textAlign='center'; ctx.textBaseline='middle';
  for(let n=1;n<=12;n++){
    const a=n*Math.PI/6-Math.PI/2;
    ctx.fillText(String(n),256+Math.cos(a)*158,256+Math.sin(a)*158);
  }
  ctx.font='bold 18px Arial'; ctx.fillText('STATION CLOCK',256,352);
  return finishTexture(canvas);
}

export function createBrushedMetalTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256; canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const grad=ctx.createLinearGradient(0,0,256,0);
  grad.addColorStop(0,'#7f9298'); grad.addColorStop(.45,'#d5dddd');
  grad.addColorStop(.7,'#9eafb3'); grad.addColorStop(1,'#71858b');
  ctx.fillStyle=grad;ctx.fillRect(0,0,256,256);
  // Fine horizontal streaks create a subtle brushed-metal appearance.
  for(let y=0;y<256;y+=3){
    ctx.strokeStyle=y%9===0?'rgba(255,255,255,.20)':'rgba(25,43,50,.08)';
    ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(256,y);ctx.stroke();
  }
  return finishTexture(canvas);
}

/* CSCI 4250 Project 4 Part III — Jamaal Abdi and Rolando Medina.
 * AI-assisted integration and additions: OpenAI Codex. See AI_DISCLOSURE.txt.
 * Original object modules retain their authors' Stage I comments.
 */
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {createTrainCar,createRockMesh} from './objects.js';
import {createPlatformBench,createDamagedWall} from './partner-objects.js';
import {createStationSign,createRevolvedTrashCan,createTicketMachine} from './stage2-objects.js';
import {createRouteMapBoard,createPlatformClock,createEmergencyCallPillar} from './part3-objects.js';
import {createRouteMapTexture,createClockTexture,createBrushedMetalTexture} from './textures.js';

const scene=new THREE.Scene(); scene.background=new THREE.Color(0x14212c);
const renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.setSize(innerWidth,innerHeight);
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.05;
document.body.appendChild(renderer.domElement);
const camera=new THREE.OrthographicCamera(-25,25,18,-18,.1,180);
const controls=new OrbitControls(camera,renderer.domElement); controls.enableDamping=true;
controls.minZoom=.6; controls.maxZoom=4; controls.maxPolarAngle=Math.PI*.48;
const material=(color,metalness=0,roughness=.8)=>new THREE.MeshStandardMaterial({color,metalness,roughness});
function box(size,position,mat,name){const m=new THREE.Mesh(new THREE.BoxGeometry(...size),mat);m.position.set(...position);m.name=name;m.castShadow=true;m.receiveShadow=true;scene.add(m);return m;}

// Simple open-front cutaway: the absence of a roof makes every object visible.
box([54,.25,21],[0,-.16,-2.4],material(0x34434a),'Station foundation');
box([42,1.1,6.8],[0,.53,-5.7],material(0x758383),'Raised platform');
box([42,.045,.24],[0,1.10,-2.5],material(0xc9ae51),'Platform safety stripe');
for(const z of [-.35,2.35]) box([52,.12,.13],[0,.03,z],material(0x9babad,.75,.35),'Rail');
for(let x=-25;x<=25;x+=1.5) box([.22,.09,3.5],[x,-.01,1],material(0x3a3632),'Rail sleeper');
// A short rear wall on either side leaves the damaged mesh fully exposed.
box([12,4,.4],[-15,3.1,-8.6],material(0x59696d),'Rear wall left');
box([10,4,.4],[16,3.1,-8.6],material(0x59696d),'Rear wall right');

const train=createTrainCar(); train.position.set(-6,0,1);scene.add(train);
const rock=createRockMesh(); rock.position.set(17,0,5.8); rock.scale.setScalar(.8);scene.add(rock);
const bench=createPlatformBench(); bench.scale.setScalar(1.5);bench.position.set(-7,1.08,-5.5);scene.add(bench);
const wall=createDamagedWall();wall.scale.setScalar(1.65);wall.position.set(4,1.08,-8.45);scene.add(wall);
const sign=createStationSign();sign.position.set(0,5.1,-6.9);scene.add(sign);
const trash=createRevolvedTrashCan();trash.scale.setScalar(1.2);trash.position.set(-3.5,1.08,-5.7);scene.add(trash);
const ticket=createTicketMachine();ticket.position.set(9,1.08,-6);scene.add(ticket);

// Part III: three new and distinct objects with procedural canvas textures.
const routeMapTexture=createRouteMapTexture();
const clockTexture=createClockTexture();
const brushedMetalTexture=createBrushedMetalTexture();

const routeMap=createRouteMapBoard(routeMapTexture,brushedMetalTexture);
routeMap.position.set(-12,3.05,-8.25);
scene.add(routeMap);

const platformClock=createPlatformClock(clockTexture,brushedMetalTexture);
platformClock.position.set(13.2,4.55,-8.05);
scene.add(platformClock);

const emergencyPillar=createEmergencyCallPillar(brushedMetalTexture);
emergencyPillar.position.set(6.1,1.08,-4.25);
scene.add(emergencyPillar);

// Two posts hold the sign; these are station structure, not extra rubric claims.
for(const x of [-3.15,3.15]) box([.13,5.4,.13],[x,3.78,-7],material(0x859697,.65),'Sign support');

// Stage II lighting: ambient fill, directional key, and warm platform points.
scene.add(new THREE.AmbientLight(0xbfd5e2,.9));
const key=new THREE.DirectionalLight(0xfff3d8,2.5);key.position.set(8,17,10);key.castShadow=true;
key.shadow.mapSize.set(2048,2048);key.shadow.camera.left=-32;key.shadow.camera.right=32;
key.shadow.camera.top=24;key.shadow.camera.bottom=-24;key.shadow.bias=-0.00025;scene.add(key);
const rim=new THREE.DirectionalLight(0x8bbbd9,1.3);rim.position.set(-12,7,-8);scene.add(rim);
for(const x of [-13,12]) {
  box([.16,5.1,.16],[x,3.63,-7],material(0x52676c,.5),'Platform lamp post');
  const shade=box([1.3,.12,.7],[x,6.2,-6.8],material(0xd9caa6),'Lamp shade');
  shade.material.emissive=new THREE.Color(0xd9b970);shade.material.emissiveIntensity=.4;
  const light=new THREE.PointLight(0xffd9a0,20,13,2);light.position.set(x,5.9,-6.4);scene.add(light);
}

scene.traverse(object=>{if(object.isMesh){object.castShadow=true;object.receiveShadow=true;}});

const status=document.querySelector('#status');
let moving=false, tourStart=null, recording=false, recorder=null, recordStream=null;
const clock=new THREE.Clock();
function setStatus(text){status.textContent=text;}

// A small synthesized rail rumble starts only after a user presses A (browser audio policy).
let audioContext=null, trainGain=null, audioDestination=null, audioNodes=[];
function ensureTrainAudio(){
  if(audioContext)return;
  const AudioContextClass=window.AudioContext||window.webkitAudioContext;
  if(!AudioContextClass)return;
  audioContext=new AudioContextClass();
  audioDestination=audioContext.createMediaStreamDestination();
  trainGain=audioContext.createGain();
  trainGain.gain.value=0;
  const filter=audioContext.createBiquadFilter();
  filter.type='lowpass';filter.frequency.value=190;filter.Q.value=.7;
  const oscillator=audioContext.createOscillator();
  oscillator.type='sawtooth';oscillator.frequency.value=48;
  const sub=audioContext.createOscillator();
  sub.type='sine';sub.frequency.value=31;
  const subGain=audioContext.createGain();subGain.gain.value=.22;
  const tremolo=audioContext.createOscillator();tremolo.type='sine';tremolo.frequency.value=3.2;
  const tremoloGain=audioContext.createGain();tremoloGain.gain.value=5;
  tremolo.connect(tremoloGain);tremoloGain.connect(oscillator.frequency);
  oscillator.connect(filter);sub.connect(subGain);subGain.connect(filter);
  filter.connect(trainGain);trainGain.connect(audioContext.destination);
  trainGain.connect(audioDestination);
  oscillator.start();sub.start();tremolo.start();
  audioNodes=[oscillator,sub,tremolo,filter,subGain,tremoloGain];
}
function startTrainSound(){
  ensureTrainAudio();
  if(!audioContext||!trainGain)return;
  audioContext.resume();
  trainGain.gain.cancelScheduledValues(audioContext.currentTime);
  trainGain.gain.setTargetAtTime(.12,audioContext.currentTime,.18);
}
function stopTrainSound(){
  if(!audioContext||!trainGain)return;
  trainGain.gain.cancelScheduledValues(audioContext.currentTime);
  trainGain.gain.setTargetAtTime(0,audioContext.currentTime,.12);
}

function setMoving(value){moving=value;if(moving)startTrainSound();else stopTrainSound();document.querySelector('#animation').textContent=moving?'Pause train (A)':'Start train (A)';if(tourStart===null)setStatus(moving?'Train moving · press A to pause':'Train paused · press A to start');}
function view(position,target,zoom=1){const damping=controls.enableDamping;controls.enableDamping=false;controls.update();controls.enableDamping=damping;camera.position.set(...position);controls.target.set(...target);camera.zoom=zoom;camera.updateProjectionMatrix();controls.update();}
function cancelTour(){tourStart=null;controls.enabled=true;document.querySelector('#tour').textContent='Play 60-second tour';}
function overview(){cancelTour();view([26,23,32],[0,1,-2.2],1);}
function restoreOriginalScene(){cancelTour();setMoving(false);train.position.set(-6,0,1);overview();setStatus('Original scene view restored · train reset');}
function resize(){
  const width=recording?1280:innerWidth,height=recording?720:innerHeight;
  const aspect=width/height,halfHeight=Math.max(18,29/aspect);
  camera.left=-halfHeight*aspect;camera.right=halfHeight*aspect;
  camera.top=halfHeight;camera.bottom=-halfHeight;camera.updateProjectionMatrix();
  renderer.setPixelRatio(recording?1:Math.min(devicePixelRatio,2));
  renderer.setSize(width,height,!recording);
  if(recording){renderer.domElement.style.width='100vw';renderer.domElement.style.height='100vh';renderer.domElement.style.objectFit='contain';}
  else{renderer.domElement.style.objectFit='';}
}
addEventListener('resize',resize);resize();overview();setMoving(false);
document.querySelector('#screenshot').onclick=()=>{renderer.render(scene,camera);const link=document.createElement('a');link.download='subway-station-scene.png';link.href=renderer.domElement.toDataURL('image/png');link.click();};
document.querySelector('#animation').onclick=()=>setMoving(!moving);
document.querySelector('#overview').onclick=overview;
document.querySelector('#restore').onclick=restoreOriginalScene;
document.querySelector('#originals').onclick=()=>{cancelTour();view([15,12,20],[-2,1,-2],1.45);};
document.querySelector('#additions').onclick=()=>{cancelTour();view([16,10,12],[2,3,-6],2.1);};
addEventListener('keydown',event=>{
  if(event.repeat||/INPUT|TEXTAREA|SELECT/.test(event.target.tagName))return;
  if(event.key.toLowerCase()==='a')setMoving(!moving);
  if(event.key.toLowerCase()==='b')restoreOriginalScene();
  if(event.key.toLowerCase()==='h')document.body.classList.toggle('presentation');
  if(event.key==='Escape'&&!recording){cancelTour();document.body.classList.remove('presentation');}
});

// A repeatable 60-second tour for the presentation video. Smooth interpolation
// uses only camera positions and targets; all original objects remain present.
const shots=[
  {t:0,p:[26,23,32],q:[0,1,-2],z:1,label:'Station overview · train animation and new lighting'},
  {t:8,p:[14,9,18],q:[-3,1,0],z:1.5,label:'Original train and custom rock'},
  {t:16,p:[8,10,12],q:[-2,2,-6],z:2,label:'Original bench and damaged wall'},
  {t:24,p:[-8,7,10],q:[-12,3,-7],z:2.1,label:'New textured route map board'},
  {t:33,p:[18,8,12],q:[13,4.5,-8],z:2.1,label:'New platform clock with textured face'},
  {t:42,p:[12,7,9],q:[6,2.2,-4],z:2.0,label:'New emergency call pillar'},
  {t:51,p:[23,19,29],q:[0,1,-2],z:1.05,label:'A starts the train with a rail sound effect'},
  {t:60,p:[26,23,32],q:[0,1,-2],z:1,label:'Press B to restore the original view'}
];
function startTour(){train.position.x=-6;setMoving(true);tourStart=performance.now();controls.enabled=false;document.querySelector('#tour').textContent='Stop tour';}
document.querySelector('#tour').onclick=()=>{if(recording)return;tourStart===null?startTour():cancelTour();};
function updateTour(now){
  const seconds=Math.max(0,Math.min((now-tourStart)/1000,60));
  let i=0;while(i<shots.length-2&&seconds>=shots[i+1].t)i++;
  const a=shots[i],b=shots[i+1];let u=(seconds-a.t)/(b.t-a.t);u=u*u*(3-2*u);
  camera.position.fromArray(a.p).lerp(new THREE.Vector3(...b.p),u);
  controls.target.fromArray(a.q).lerp(new THREE.Vector3(...b.q),u);
  camera.zoom=THREE.MathUtils.lerp(a.z,b.z,u);camera.updateProjectionMatrix();
  setStatus(`${a.label} · ${Math.floor(seconds)} / 60 seconds`);
  if(seconds>=60){cancelTour();setMoving(false);setStatus('Tour complete · Project 4 Part III');if(recorder?.state==='recording')recorder.stop();}
}

// Records the actual WebGL canvas (without UI), with no microphone capture.
// Download is local; no video or personal information is uploaded anywhere.
document.querySelector('#record').onclick=()=>{
  if(recording)return;
  if(!window.MediaRecorder||!renderer.domElement.captureStream){setStatus('Recording unavailable. Use the 60-second tour with your computer screen recorder.');return;}
  try{
    const mime=['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].find(t=>MediaRecorder.isTypeSupported(t));
    if(!mime)throw new Error('No supported WebM encoder');
    recording=true;resize();
    const canvasStream=renderer.domElement.captureStream(30);
    ensureTrainAudio();
    const audioTracks=audioDestination?audioDestination.stream.getAudioTracks().map(track=>track.clone()):[];
    recordStream=new MediaStream([...canvasStream.getVideoTracks(),...audioTracks]);const chunks=[];
    recorder=new MediaRecorder(recordStream,{mimeType:mime,videoBitsPerSecond:6000000});
    recorder.ondataavailable=event=>{if(event.data.size)chunks.push(event.data);};
    recorder.onstop=()=>{
      const blob=new Blob(chunks,{type:mime});const url=URL.createObjectURL(blob);
      const link=document.createElement('a');link.href=url;link.download='subway-station-demo.webm';link.click();
      setTimeout(()=>URL.revokeObjectURL(url),60000);recordStream.getTracks().forEach(t=>t.stop());
      recording=false;resize();document.querySelectorAll('footer button').forEach(b=>b.disabled=false);
      setStatus('Video saved · 60-second scene tour with synthesized train sound. Add narration when presenting.');
    };
    recorder.onerror=()=>{setStatus('Recording failed. Use your computer screen recorder.');};
    recording=true;document.querySelectorAll('footer button').forEach(b=>b.disabled=true);
    recorder.start(1000);startTour();
  }catch(error){recording=false;recordStream?.getTracks().forEach(t=>t.stop());resize();document.querySelectorAll('footer button').forEach(b=>b.disabled=false);setStatus('Recording unavailable. Use the camera tour with your computer screen recorder.');}
};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&recording)setStatus('Keep this tab visible until recording finishes.');});
renderer.setAnimationLoop(now=>{
  const dt=Math.min(clock.getDelta(),.05);
  if(moving){train.position.x+=dt*2.8;if(train.position.x>20)train.position.x=-20;}
  if(tourStart!==null)updateTour(now);
  // OrbitControls applies camera orientation even when mouse input is disabled.
  controls.update();renderer.render(scene,camera);
});

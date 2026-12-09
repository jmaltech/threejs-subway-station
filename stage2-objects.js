/* Stage II additions — AI-assisted with OpenAI Codex. See AI_DISCLOSURE.txt.
 * Geometry is separate from the viewer. All origins are near the base.
 */
import * as THREE from 'three';

const surface = (color, metalness = 0, roughness = .7) =>
  new THREE.MeshStandardMaterial({color, metalness, roughness});

function box(parent, size, position, material) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
  mesh.position.set(...position); parent.add(mesh); return mesh;
}

// An explicitly drawn, notched XY outline gains depth along Z.
// ExtrudeGeometry, rather than a box, is the required extrusion technique.
export function createStationSign() {
  const group = new THREE.Group(); group.name = 'Stage2_ExtrudedStationSign';
  const shape = new THREE.Shape();
  shape.moveTo(-3, .25); shape.lineTo(-2.65, 0); shape.lineTo(2.65, 0);
  shape.lineTo(3, .25); shape.lineTo(2.8, .65); shape.lineTo(3, 1.05);
  shape.lineTo(2.65, 1.3); shape.lineTo(-2.65, 1.3);
  shape.lineTo(-3, 1.05); shape.lineTo(-2.8, .65); shape.closePath();
  const board = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, {
    depth:.18, bevelEnabled:false, steps:1
  }), surface(0x17546b, .25));
  board.name = 'Notched outline extruded through depth'; group.add(board);
  const white = surface(0xe5e9df);
  // A large geometric M marks the station without image textures or fonts.
  const strokes = [
    [[-.55,.26,.24],[.09,.78,.07],0], [[.55,.26,.24],[.09,.78,.07],0],
    [[-.27,.69,.24],[.09,.68,.07],.87], [[.27,.69,.24],[.09,.68,.07],-.87]
  ];
  for (const [position, size, rotation] of strokes) {
    const s = box(group, size, position, white);
    // Vertical strokes are centered higher than their base coordinate.
    if (rotation === 0) s.position.y = .65;
    s.rotation.z = rotation;
  }
  box(group,[1.35,.07,.07],[-1.85,.65,.24],white);
  box(group,[1.35,.07,.07],[1.85,.65,.24],white);
  return group;
}

// Revolve an r/y profile around the Y axis. The profile turns inward at
// the rim, creating a hollow opening, and returns to the interior floor.
export function createRevolvedTrashCan() {
  const group = new THREE.Group(); group.name = 'Stage2_RevolvedTrashCan';
  const profile = [
    [0,0],[.40,0],[.44,.08],[.46,.98],[.51,1.02],[.51,1.10],
    [.43,1.10],[.41,1.02],[.37,.12],[0,.12]
  ].map(([r,y]) => new THREE.Vector2(r,y));
  const can = new THREE.Mesh(new THREE.LatheGeometry(profile,48),surface(0x829494,.6,.35));
  can.name = 'LatheGeometry hollow can'; group.add(can);
  const band = new THREE.Mesh(new THREE.TorusGeometry(.462,.025,8,48),surface(0x263c46));
  band.rotation.x = Math.PI/2; band.position.y = .74; group.add(band);
  return group;
}

// Additional object of choice: a simple platform ticket machine.
export function createTicketMachine() {
  const group = new THREE.Group(); group.name = 'Stage2_TicketMachine';
  const blue=surface(0x29647c,.3), dark=surface(0x172f3e), silver=surface(0xb8c3c2,.6);
  box(group,[1.2,1.9,.65],[0,.95,0],blue);
  box(group,[1.35,.15,.8],[0,.075,0],dark);
  box(group,[.95,.74,.05],[0,1.35,.35],dark);
  const screen=surface(0x79bdbb,.15);
  box(group,[.77,.54,.06],[0,1.35,.39],screen);
  // Geometric menu lines keep the display intentionally basic for Stage II.
  for (const y of [1.23,1.35,1.47]) box(group,[.49,.025,.01],[-.04,y,.427],dark);
  box(group,[.54,.11,.06],[0,.48,.36],dark);
  box(group,[.20,.045,.07],[.32,.87,.36],silver);
  for (const x of [-.30,-.08,.14]) {
    const button=new THREE.Mesh(new THREE.CylinderGeometry(.055,.055,.05,12),silver);
    button.rotation.x=Math.PI/2; button.position.set(x,.86,.38);group.add(button);
  }
  return group;
}

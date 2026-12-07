// Writes a simple placeholder "community building" .glb (boxes only) so the page works before the real Blender export is dropped in.
const fs = require('fs');
const mats = {
  wall:[0.96,0.93,0.86], roof:[0.72,0.33,0.22], door:[0.04,0.36,0.37], win:[0.62,0.82,0.86],
  ground:[0.55,0.74,0.5], path:[0.86,0.83,0.77], trunk:[0.42,0.3,0.2], leaf:[0.3,0.58,0.36], bench:[0.96,0.77,0.26]
};
const matNames = Object.keys(mats);
const boxes = []; // [mat, cx,cy,cz, sx,sy,sz]
const B = (m,cx,cy,cz,sx,sy,sz)=>boxes.push([m,cx,cy,cz,sx,sy,sz]);
B('ground',0,-0.05,0,14,0.1,12);
B('path',0,0.01,4.2,1.6,0.04,3.6);
B('wall',0,1.5,0,8,3,5);          // main hall
B('wall',-5,1.1,0.8,3,2.2,3.4);   // cafe wing
B('roof',0,3.15,0,8.6,0.3,5.6);
B('roof',-5,2.3,0.8,3.6,0.25,4);
B('door',0,1.0,2.52,1.4,2,0.08);
B('win',-2.6,1.6,2.52,1.4,1.2,0.08); B('win',2.6,1.6,2.52,1.4,1.2,0.08);
B('win',-5,1.2,2.52,1.8,1.1,0.08);
B('trunk',4.8,0.6,3.4,0.3,1.2,0.3); B('leaf',4.8,1.9,3.4,1.6,1.6,1.6);
B('trunk',-2.8,0.5,4.6,0.25,1,0.25); B('leaf',-2.8,1.5,4.6,1.2,1.3,1.2);
B('bench',2.2,0.35,3.8,1.2,0.12,0.4); B('bench',2.2,0.6,3.6,1.2,0.35,0.08);
const cube = (cx,cy,cz,sx,sy,sz)=>{
  const P=[],N=[],I=[]; const f=[[[1,0,0],[0,1,0],[0,0,1]],[[-1,0,0],[0,1,0],[0,0,-1]],[[0,1,0],[0,0,1],[1,0,0]],[[0,-1,0],[0,0,-1],[1,0,0]],[[0,0,1],[0,1,0],[-1,0,0]],[[0,0,-1],[0,1,0],[1,0,0]]];
  // simple explicit faces
  const faces=[
    {n:[0,0,1],v:[[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]]},{n:[0,0,-1],v:[[1,-1,-1],[-1,-1,-1],[-1,1,-1],[1,1,-1]]},
    {n:[1,0,0],v:[[1,-1,1],[1,-1,-1],[1,1,-1],[1,1,1]]},{n:[-1,0,0],v:[[-1,-1,-1],[-1,-1,1],[-1,1,1],[-1,1,-1]]},
    {n:[0,1,0],v:[[-1,1,1],[1,1,1],[1,1,-1],[-1,1,-1]]},{n:[0,-1,0],v:[[-1,-1,-1],[1,-1,-1],[1,-1,1],[-1,-1,1]]}];
  faces.forEach((F,i)=>{F.v.forEach(v=>{P.push(cx+v[0]*sx/2,cy+v[1]*sy/2,cz+v[2]*sz/2);N.push(...F.n);}); const o=i*4; I.push(o,o+1,o+2,o,o+2,o+3);});
  return {P,N,I};
};
const chunks=[], bufViews=[], accessors=[], prims=[];
let off=0;
const add=(arr,Type,target)=>{ const b=Buffer.from(new Type(arr).buffer); const pad=(4-b.length%4)%4; chunks.push(b,Buffer.alloc(pad)); bufViews.push({buffer:0,byteOffset:off,byteLength:b.length,target}); off+=b.length+pad; return bufViews.length-1; };
boxes.forEach(([m,...r])=>{
  const c=cube(...r); const pv=add(c.P,Float32Array,34962), nv=add(c.N,Float32Array,34962), iv=add(c.I,Uint16Array,34963);
  const xs=c.P.filter((_,i)=>i%3===0), ys=c.P.filter((_,i)=>i%3===1), zs=c.P.filter((_,i)=>i%3===2);
  accessors.push({bufferView:pv,componentType:5126,count:24,type:'VEC3',min:[Math.min(...xs),Math.min(...ys),Math.min(...zs)],max:[Math.max(...xs),Math.max(...ys),Math.max(...zs)]});
  accessors.push({bufferView:nv,componentType:5126,count:24,type:'VEC3'});
  accessors.push({bufferView:iv,componentType:5123,count:36,type:'SCALAR'});
  const a=accessors.length-3; prims.push({attributes:{POSITION:a,NORMAL:a+1},indices:a+2,material:matNames.indexOf(m)});
});
const gltf={asset:{version:'2.0',generator:'Thrive Together placeholder'},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0,name:'CommunityBuilding'}],
  meshes:[{primitives:prims}],materials:matNames.map(n=>({name:n,pbrMetallicRoughness:{baseColorFactor:[...mats[n],1],metallicFactor:0,roughnessFactor:0.9}})),
  accessors,bufferViews:bufViews,buffers:[{byteLength:off}]};
let json=Buffer.from(JSON.stringify(gltf)); json=Buffer.concat([json,Buffer.alloc((4-json.length%4)%4,0x20)]);
const bin=Buffer.concat(chunks);
const total=12+8+json.length+8+bin.length; const h=Buffer.alloc(12); h.write('glTF',0); h.writeUInt32LE(2,4); h.writeUInt32LE(total,8);
const jh=Buffer.alloc(8); jh.writeUInt32LE(json.length,0); jh.write('JSON',4); const bh=Buffer.alloc(8); bh.writeUInt32LE(bin.length,0); bh.write('BIN\0',4);
fs.writeFileSync('site/models/community-building.glb',Buffer.concat([h,jh,json,bh,bin])); console.log('glb bytes',total);

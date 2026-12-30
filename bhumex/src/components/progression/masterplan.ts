import {landmark} from './landmark'
import {access,crosses,highway,motor,utilityYard,waterTower,type Footprint,type Road} from './campus'
import {architecture,office,sports} from './buildings'
import {grove,meadow,soil} from './vegetation'
import {ShapeUtils,Vector2} from 'three'
import type {Mesh} from './engine'
import type {Part} from './scene'
import {woodland,developed,type Layers} from './scene'
import {sites,type Point,type Parcel} from './sites'
type Color=[number,number,number]
type V=[number,number,number]
const colors={grass:[151,181,105] as Color,earth:[122,86,57] as Color,edge:[255,187,87] as Color}
const shade=(c:Color,k:number)=>c.map(n=>Math.min(255,Math.round(n*k))) as Color
const inside=(p:Point,poly:Point[])=>{let yes=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const [x,y]=poly[i],[a,b]=poly[j];if((y>p[1])!==(b>p[1])&&p[0]<(a-x)*(p[1]-y)/(b-y)+x)yes=!yes}return yes}
const distanceSq=(p:Point,a:Point,b:Point)=>{
 const dx=b[0]-a[0],dz=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dz)/(dx*dx+dz*dz||1)))
 return (p[0]-a[0]-t*dx)**2+(p[1]-a[1]-t*dz)**2
}
const dist=(p:Point,a:Point,b:Point)=>Math.sqrt(distanceSq(p,a,b))
const edgeDist=(p:Point,poly:Point[])=>{
 let best=Infinity
 for(let i=0,j=poly.length-1;i<poly.length;j=i++)best=Math.min(best,distanceSq(p,poly[i],poly[j]))
 return Math.sqrt(best)
}
const bounds=(poly:Point[])=>[Math.min(...poly.map(p=>p[0])),Math.min(...poly.map(p=>p[1])),Math.max(...poly.map(p=>p[0])),Math.max(...poly.map(p=>p[1]))]
export const center=(poly:Point[]):Point=>{let [a,b,c,d]=bounds(poly);let best:Point=[(a+c)/2,(b+d)/2],score=-1;for(let x=a+5;x<c;x+=10)for(let z=b+5;z<d;z+=10)if(inside([x,z],poly)){const v=edgeDist([x,z],poly);if(v>score){score=v;best=[x,z]}}return best}
class Builder{
 p:number[]=[];rgb:number[]=[];i:number[]=[]
 face(v:V[],c:Color){const n=this.p.length/3;for(const a of v){this.p.push(...a);this.rgb.push(...c)}for(let j=1;j<v.length-1;j++)this.i.push(n,n+j,n+j+1)}
 poly(poly:Point[],y:number,c:Color){const v=poly.map(([x,z])=>new Vector2(x,z));for(const f of ShapeUtils.triangulateShape(v,[]))this.face(f.map(i=>[poly[i][0],y,poly[i][1]] as V),c)}
 strip(a:Point,b:Point,w:number,y:number,c:Color){const l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l<.01)return;const dx=-(b[1]-a[1])*w/(2*l),dz=(b[0]-a[0])*w/(2*l);this.face([[a[0]+dx,y,a[1]+dz],[b[0]+dx,y,b[1]+dz],[b[0]-dx,y,b[1]-dz],[a[0]-dx,y,a[1]-dz]],c)}
 box(x:number,z:number,w:number,d:number,y:number,h:number,c:Color){const a=x-w/2,b=x+w/2,e=z-d/2,f=z+d/2,t=y+h;this.face([[a,t,e],[b,t,e],[b,t,f],[a,t,f]],c);this.face([[a,y,e],[b,y,e],[b,t,e],[a,t,e]],shade(c,.75));this.face([[b,y,e],[b,y,f],[b,t,f],[b,t,e]],shade(c,.85));this.face([[b,y,f],[a,y,f],[a,t,f],[b,t,f]],shade(c,.62));this.face([[a,y,f],[a,y,e],[a,t,e],[a,t,f]],shade(c,.79))}
 slab(poly:Point[],c:Color,seed?:number){
  if(seed!==undefined){
   const original=poly.map(([x,z])=>new Vector2(x,z))
   const triangles=ShapeUtils.triangulateShape(original,[]).map(t=>t.map(i=>poly[i]))
   meadow(this,triangles,bounds(poly),c,seed)
  }else this.poly(poly,0,c)
  soil(this,poly,c)
 }
 mesh():Mesh{return {position:new Float32Array(this.p),rgb:new Uint8Array(this.rgb),indices:new Uint32Array(this.i)}}
}
const part=(b:Builder,parcel?:number):Part=>({parcel,mesh:b.mesh(),visible:true,offset:[0,0,0],scale:[1,1,1],yaw:0})
// The entrance courts face south. Keep their surveyed clearances and dimensions
// explicit so the focal point is the same in plan, orbit and parcel views.
const centres = [
  {parcel:2,x:1016,z:443,w:165,d:100},
  {parcel:5,x:477,z:662,w:114,d:86},
  {parcel:1,x:482,z:360,w:134,d:82},
  {parcel:2,x:716,z:484,w:165,d:100},
]
const overlaps=(a:Footprint,b:Footprint,gap:number)=>
  Math.abs(a.x-b.x)<(a.w+b.w)*.5+gap && Math.abs(a.z-b.z)<(a.d+b.d)*.5+gap
const intersects=(f:Footprint,ring:Point[],gap:number)=>{
  for(let i=0,j=ring.length-1;i<ring.length;j=i++)if(crosses(f,ring[j],ring[i],gap))return true
  return false
}

export function createMasterplan(siteIndex:number){
 const site=sites[siteIndex],selected=site.plots
 const develop=selected.filter(p=>p.kind==='build'),exceptions=site.plots.filter(p=>p.kind!=='build')
 const ground=new Builder(),boundary=new Builder(),trees=new Builder()
 const origins:Point[]=[],clearings:{part:Part,distance:number}[]=[]
 const roads=new Builder(),lanes=new Builder()
 const buildings:Part[]=[],traffic:{p:Part,a:Point,b:Point,t:number,speed:number,lane:number,size:number}[]=[]
 const hub={...centres[siteIndex],height:0}
 const school=siteIndex===1,commercial=siteIndex===2,tech=siteIndex===3
 const segments=[...site.roads,...site.proposed].flatMap((line,i)=>line.slice(1).map((b,k)=>({
   a:line[k],b,width:tech&&i===2?11:site.roadWidth,surveyed:i<site.roads.length
 })))
 const roadNear=(p:Point,extra=0)=>segments.some(({a,b,width})=>distanceSq(p,a,b)<(width*.5+extra)**2)
 // Filter by bounds before testing the detailed survey rings.
 const reserves=exceptions.map(q=>({ring:q.outline,box:bounds(q.outline)}))
 const protectedAt=(p:Point,margin=0)=>reserves.some(({ring,box})=>
   p[0]>=box[0]-margin && p[0]<=box[2]+margin && p[1]>=box[1]-margin && p[1]<=box[3]+margin &&
   (inside(p,ring)||edgeDist(p,ring)<margin))
 // Check complete pad edges. Testing sampled points alone can miss thin reserves.
 const fits=(f:Footprint,q:Parcel)=>{
   const p:Point=[f.x,f.z]
   return inside(p,q.outline) && !intersects(f,q.outline,4.2) &&
     !segments.some(({a,b,width})=>crosses(f,a,b,width*.5+5)) &&
     !reserves.some(({ring,box})=>
       f.x+f.w/2+5>=box[0] && f.x-f.w/2-5<=box[2] && f.z+f.d/2+5>=box[1] && f.z-f.d/2-5<=box[3] &&
       (inside(p,ring)||intersects(f,ring,5)))
 }
 const treeFit:V[]=[]
 const treeCount={landscaped:0,undeveloped:0}
 let count=0
 for(const q of selected){
  const col:Color=q.kind==='private'?[172,126,121]:q.kind==='water'?[71,152,189]:q.kind==='reserve'?[163,151,91]:shade(colors.grass,.96+(q.id%3)*.035)
  const seed=(siteIndex+1)*1511+q.id*337
  ground.slab(q.outline,col,q.kind==='build'?seed:undefined)
  for(let i=0;i<q.outline.length;i++)boundary.strip(q.outline[i],q.outline[(i+1)%q.outline.length],1.4,.2,colors.edge)
  if(q.kind!=='build')continue
  const extent=bounds(q.outline),[x0,z0,x1,z1]=extent
  const stepX=commercial?48:school?58:tech?110:87,stepZ=commercial?43:school?56:tech?88:70
  const cols=Math.max(1,Math.round((x1-x0)/stepX)),rows=Math.max(1,Math.round((z1-z0)/stepZ))
  const dx=(x1-x0)/cols,dz=(z1-z0)/rows
  const occupied:Footprint[]=[]
  const register=(b:Builder,f:Footprint,field=false)=>{
    buildings.push(part(b,q.id))
    origins.push([f.x,f.z])
    occupied.push({x:f.x,z:f.z,w:f.w+7,d:f.d+7})
    if(!field)count++
  }
  const central=q.id===hub.parcel
  if(central){
    if(!fits(hub,q))throw new Error('Central building overlaps a protected site feature in '+site.name)
    const b=new Builder()
    landmark(b,hub.x,hub.z,hub.w,hub.d,siteIndex)
    for(let i=1;i<b.p.length;i+=3)hub.height=Math.max(hub.height,b.p[i])
    register(b,hub)
  }
  if(siteIndex===0&&q.id===1) {
    // The slim north-west spur is clear of the regular workshop grid.
    const tower={x:624,z:351,w:32,d:26}
    if(fits(tower,q)){
      const b=new Builder()
      waterTower(b,tower.x,tower.z)
      register(b,tower)
    }
  }
  let utility=false
  const free=(f:Footprint)=>!occupied.some(o=>overlaps(f,o,3)) && fits(f,q)
  const place=(f:Footprint,ix:number,iz:number)=>{
    const {x,z,w,d}=f,b=new Builder()
    const k=ix+iz*3+q.id*5
    const field=school&&(q.id===4||q.id===7)&&(ix+iz)%3===0
    const energyZone=siteIndex===0?q.id===4:tech?q.id===3:commercial&&q.id===2
    if(field)sports(b,x,z,w,d)
    else if(energyZone&&!utility&&w>=27&&d>=21){
      // A dedicated utilities strip next to a production hall.
      const u=w*.32
      architecture(b,x-u*.5,z,w-u-2,d,false,k)
      utilityYard(b,x+(w-u)*.5,z,u,d)
      utility=true
    }else if(!school&&(tech?k%5<2:commercial?k%5<2:k%4===1))office(b,x,z,w,d,k)
    else architecture(b,x,z,w,d,school||(tech&&k%7===0),k)
    register(b,f,field)
  }
  for(let iz=0;iz<rows;iz++)for(let ix=0;ix<cols;ix++){
   const f={x:x0+(ix+.5)*dx,z:z0+(iz+.5)*dz,w:dx*(tech ? .705:.735),d:dz*(tech ? .61:.651)}
   while(f.w>=17&&f.d>=14){
     if(free(f)){place(f,ix,iz);break}
     f.w*=.84;f.d*=.84
   }
  }
  // Fit smaller workshops around the FMB exclusions and the landmark wings.
  if(commercial||central){
   const sizes=commercial?[[42,26],[28,20]]:tech?[[54,37],[36,25]]:[[42,27],[32,22]]
   for(const [w,d] of sizes)for(let z=z0+d/2+5;z<z1-d/2;z+=10)for(let x=x0+w/2+5;x<x1-w/2;x+=10){
     const f={x,z,w,d}
     if(!free(f))continue
     place(f,Math.floor(x/10),Math.floor(z/10))
   }
  }
  if(!commercial){
    access(lanes,occupied,extent,cols,rows,tech?9:school?4.6:6.5,
      (p,r)=>inside(p,q.outline) && (edgeDist(p,q.outline)>r||roadNear(p,r+1)) && !protectedAt(p,r+1),
      central?hub:undefined)
  }
  const wild=new Builder()
  const forest=grove({
   outline:q.outline,extent,base:col,seed,scale:tech?1.12:Math.max(.79,site.roadWidth/16.5),
   permanent:trees,wild,pads:occupied,
   clear:(p,r)=>inside(p,q.outline)&&edgeDist(p,q.outline)>r&&!roadNear(p,r)&&!protectedAt(p,r)
  })
  if(wild.i.length)clearings.push({part:part(wild),distance:Math.hypot((x0+x1)/2-hub.x,(z0+z1)/2-hub.z)})
  treeCount.landscaped+=forest.retained
  treeCount.undeveloped+=forest.total
  treeFit.push(...forest.fit)
 }
 // Exclusions stay visible and unbuilt through every change of camera.
 for(const q of exceptions){
   const c:Color=q.kind==='water'?[64,150,185]:q.kind==='private'?[174,126,121]:q.id===3?[85,100,191]:[4,5,6,7,8,13,14,15].includes(q.id)?[71,168,90]:[198,179,81]
   ground.poly(q.outline,.16,c)
   for(let i=0;i<q.outline.length;i++)boundary.strip(q.outline[i],q.outline[(i+1)%q.outline.length],1,.24,shade(c,1.3))
 }
 const sections:Road[]=[]
 const fleet:Color[]=[[239,231,207],[211,110,71],[95,164,180],[214,161,66],[211,225,226]]
 for(const {a,b,width,surveyed} of segments){
   const length=Math.hypot(b[0]-a[0],b[1]-a[1]),steps=Math.max(1,Math.ceil(length/2.8))
   let start:Point|undefined,last:Point|undefined
   function flush(){
     if(!start||!last)return
     const l=Math.hypot(last[0]-start[0],last[1]-start[1])
     if(l<2.6)return
     sections.push({a:start,b:last,width})
     ground.strip(start,last,width,-.1,colors.earth)
     if(l<25)return
     const n=Math.max(1,Math.floor(l/94))
     for(let i=0;i<n;i++){
       const v=new Builder(),k=traffic.length
       const kind=school&&k%3===0?'bus':school||k%3===1?'car':'truck'
       motor(v,kind,kind==='bus'?[239,174,58]:fleet[k%fleet.length])
       traffic.push({p:part(v),a:start,b:last,t:(i*.61+.13+k*.17)%1,
         speed:(kind==='car'?23:17)/l,lane:width*.208,size:Math.min(1.39,width*.083)})
     }
   }
   for(let k=0;k<=steps;k++){
     const t=k/steps,p:Point=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]
     const reach=surveyed?(commercial?14:tech?27:55):0
     const allowed=!protectedAt(p,width*.5-.001)&&develop.some(q=>inside(p,q.outline)||(reach>0&&edgeDist(p,q.outline)<reach))
     if(allowed){start??=p;last=p}else{flush();start=last=undefined}
   }
   flush()
 }
 highway(roads,sections)
 const g=part(ground),r=part(roads),edge=part(boundary),tree=part(trees),paths=part(lanes)
 const parts=[g,r,edge,paths,tree,...clearings.map(c=>c.part),...buildings,...traffic.map(t=>t.p)].filter(p=>p.mesh.indices.length)
 // Fit to the static silhouette. Vehicle coordinates are local to their mesh.
 g.mesh.fitPosition=new Float32Array([g,r,...buildings].flatMap(p=>Array.from(p.mesh.position)).concat(treeFit.flat()))
 // A single clock drives every stage, including labels. Rendering can stop
 // completely in the wooded view. All positions and buffers stay allocated.
 type ProgressionState='idle'|'preparing'|'constructing'|'activatingVehicles'|'completed'|'resetting'
 let layers=woodland, growth=0, progress=1, resetProgress=1, state:ProgressionState='idle'
 let from:Layers|undefined
 const duration=6.0
 const resetDuration=1.8
 const distances=origins.map(([x,z])=>Math.hypot(x-hub.x,z-hub.z))
 const radius=Math.max(1,...distances)
 const ease=(t:number)=>{
   const x=Math.max(0,Math.min(1,t))
   return x*x*(3-2*x)
 }
 const easeOut=(t:number)=>{
   const x=Math.max(0,Math.min(1,t))
   return 1-(1-x)*(1-x)
 }
 function stateForProgress(p:number):ProgressionState{
   if(p<2/6)return 'preparing'
   if(p<4.5/6)return 'constructing'
   if(p<1)return 'activatingVehicles'
   return 'completed'
 }
 function setLayers(next:Layers){
   // A manual change overrides the animation immediately. Focus and camera
   // events can reapply the same object and must leave the clock running.
   if(next===layers)return
   if(from||state==='resetting'){
     from=undefined;progress=1;resetProgress=1;growth=next.building?1:0
     state=next.trees&&next.boundary&&next.building&&next.vehicles&&next.labels?'completed':'idle'
   }
   if(!layers.building&&next.building)growth=0
   layers=next
 }
 function play(){
   if(from&&state!=='resetting')return
   from=layers.trees&&layers.boundary&&layers.building&&layers.vehicles&&layers.labels?woodland:layers
   layers=developed
   progress=0
   resetProgress=1
   growth=1
   state='preparing'
 }
 function reset(){
   if(state==='resetting')return
   from=undefined
   layers=woodland
   resetProgress=0
   progress=1
   growth=0
   state='resetting'
 }
 function update(dt:number){
   if(state==='resetting'){
     resetProgress=Math.min(1,resetProgress+dt/resetDuration)
     const rPhase=(a:number,b:number)=>ease((resetProgress-a)/(b-a))
     const inv=1-rPhase(0,1)
     // 0.0-0.3: stop & shrink vehicles, fade labels
     const trafficFade=1-rPhase(0,.3)
     traffic.forEach(v=>{
       const dir=v.t<.5?1:-1,t=v.t<.5?v.t*2:2-v.t*2,dx=v.b[0]-v.a[0],dz=v.b[1]-v.a[1],l=Math.hypot(dx,dz)
       const size=Math.min(1,t*l/8,(1-t)*l/8)*v.size*trafficFade
       v.p.visible=size>0.001
       v.p.scale=[size,size,size]
       v.p.offset=[v.a[0]+dx*t-dz/l*v.lane*dir,.39,v.a[1]+dz*t+dx/l*v.lane*dir]
       v.p.yaw=-Math.atan2(dz,dx)+(dir<0?Math.PI:0)
     })
     // 0.1-0.75: retract buildings back into the ground
     buildings.forEach((p,i)=>{
       const delay=.05+.2*(1-distances[i]/radius)
       const h=1-rPhase(delay,delay+.45)
       p.visible=h>0.005
       p.scale[1]=Math.max(.001,h)
       p.offset[1]=-.35*(1-h)
     })
     // 0.35-0.95: restore cleared trees
     for(const {part:p,distance} of clearings){
       const delay=.35+.2*(distance/radius)
       const keep=rPhase(delay,delay+.4)
       p.visible=keep>0.005
       p.scale[1]=Math.max(.001,keep)
       p.offset[1]=-.28*(1-keep)
     }
     // 0.5-1.0: retract boundaries and internal lanes
     const edgeAmt=1-rPhase(.5,.95)
     const laneAmt=1-rPhase(.2,.7)
     const nEdge=edge.mesh.indices.length
     edge.drawCount=edgeAmt>=1?nEdge:Math.floor(nEdge*edgeAmt/6)*6
     edge.visible=edge.drawCount>0
     const nPaths=paths.mesh.indices.length
     paths.drawCount=laneAmt>=1?nPaths:Math.floor(nPaths*laneAmt/6)*6
     paths.visible=paths.drawCount>0
     tree.visible=true
     tree.scale[1]=1
     if(resetProgress>=1){
       state='idle'
       progress=1
       return false
     }
     return inv>=0
   }

   if(from){
     progress=Math.min(1,progress+dt/duration)
     state=stateForProgress(progress)
     if(progress>=1){from=undefined;state='completed'}
   }
   if(!layers.building)growth=0
   else growth=Math.min(1,growth+dt*.5)
   const phase=(a:number,b:number)=>ease((progress-a)/(b-a))
   const phaseOut=(a:number,b:number)=>easeOut((progress-a)/(b-a))
   function reveal(p:Part,amount:number){
     // The strips for lot edges and lanes consist of two triangles each.
     const n=p.mesh.indices.length
     p.drawCount=amount>=1?n:Math.floor(n*amount/6)*6
     p.visible=p.drawCount>0
   }
   // 0-1s (0..0.167): boundary reveal; 1-2s (0.167..0.333): site preparation & lanes
   reveal(edge,!layers.boundary?0:from&&!from.boundary?phase(0,1/6):1)
   reveal(paths,!layers.building?0:from&&!from.building?phase(1/6,2/6):1)
   tree.visible=layers.trees
   tree.scale[1]=from&&!from.trees?phase(0,1/6):1
   // Only the trees on development pads recede (1-2s). The streets, woodland
   // buffers, private holding and water retain their original positions.
   for(const {part:p,distance} of clearings){
     const delay=1/6+.06*distance/radius
     const keep=from&&from.trees&&!from.building?1-phase(delay,delay+.10):layers.building?0:1
     p.visible=layers.trees&&keep>0.005
     p.scale[1]=Math.max(.001,keep)
     p.offset[1]=-.28*(1-keep)
   }
   // 2-4.5s (0.333..0.750): central landmark first, then staggered surrounding buildings
   buildings.forEach((p,i)=>{
     const isLandmark=distances[i]===0
     const delay=isLandmark ? 2/6 : 2.3/6 + (1.2/6)*(distances[i]/radius)
     const span=isLandmark ? 1.2/6 : 1.0/6
     const h=from&&!from.building?phaseOut(delay,delay+span):
       easeOut((growth-i/Math.max(1,buildings.length)*.35)/.65)
     p.visible=layers.building&&h>0.005
     p.scale[1]=Math.max(.001,h)
     p.offset[1]=-.35*(1-h)
   })
   // 4.5-5.5s (0.750..0.917): vehicle activation & continuous road-following
   const trafficScale=from&&!from.vehicles?phase(4.5/6,5.5/6):1
   traffic.forEach(v=>{
     if(layers.vehicles&&trafficScale>0)v.t=(v.t+dt*v.speed)%1
     const dir=v.t<.5?1:-1,t=v.t<.5?v.t*2:2-v.t*2,dx=v.b[0]-v.a[0],dz=v.b[1]-v.a[1],l=Math.hypot(dx,dz)
     const size=Math.min(1,t*l/8,(1-t)*l/8)*v.size*trafficScale
     v.p.visible=layers.vehicles&&size>0.001
     v.p.scale=[size,size,size]
     v.p.offset=[v.a[0]+dx*t-dz/l*v.lane*dir,.39,v.a[1]+dz*t+dx/l*v.lane*dir]
     v.p.yaw=-Math.atan2(dz,dx)+(dir<0?Math.PI:0)
   })
   return !!from || state==='resetting' || (layers.building&&growth<1) || (layers.vehicles&&traffic.length>0)
 }
 return {parts,update,setLayers,play,reset,count,selected,treeCount,hub,
   get state(){return state},
   get progress(){return state==='resetting'?1-resetProgress:progress},
   get labelOpacity(){
     if(state==='resetting')return Math.max(0,1-ease(resetProgress/.35))
     return from&&!from.labels?ease((progress-5.5/6)/(0.5/6)):1
   }
 }
}

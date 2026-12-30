import {Box3,Ray,Vector3} from 'three'
import type {Frame,View} from './engine'
import type {Part} from './scene'
import type {Site,Point} from './sites'
import type {Camera} from './scene'

function contains([x,z]:Point, ring:Point[]){
 let inside=false
 for(let i=0,j=ring.length-1;i<ring.length;j=i++){
  const [ax,az]=ring[i], [bx,bz]=ring[j]
  if((az>z)!==(bz>z) && x<ax+(bx-ax)*(z-az)/(bz-az))inside=!inside
 }
 return inside
}

export const defaultAngles = [
 {yaw:28,tilt:35}, {yaw:30,tilt:41}, {yaw:22,tilt:36}, {yaw:-24,tilt:39}
]
export function preset(index:number,mode:Camera):View{
 if(mode==='Top view')return {yaw:0,tilt:90,zoom:1}
 if(mode==='Road view')return {yaw:[-9,-13,-8,11][index],tilt:14,zoom:1}
 return {...defaultAngles[index],zoom:1}
}

// Keep picking independent of WebGL. The same ray works with the CPU fallback.
// Parcel footprints are evaluated last, so clicking a roof at a low camera angle
// picks the building's parcel even when its projected roof covers another lot.
export function interaction(site:Site,parts:Part[]){
 const buildings=parts.filter(p=>p.parcel).map(part=>({
  part,box:new Box3().setFromArray(part.mesh.position)
 }))
 const raised=new Box3(),ray=new Ray(),a=new Vector3(),b=new Vector3(),c=new Vector3(),hit=new Vector3()
 const rings=site.plots.slice().reverse()
 const fits=new Map<number,Float32Array>()
 function pick(frame:Frame,x:number,y:number){
  const [gx,gz]=frame.atHeight(x,y,0),[tx,tz]=frame.atHeight(x,y,200)
  ray.origin.set(tx,200,tz)
  ray.direction.set(gx-tx,-200,gz-tz).normalize()
  let owner=0,highest=0
  for(const {box,part} of buildings){
   if(!part.visible)continue
   const sy=part.scale[1]
   raised.copy(box)
   raised.max.y*=sy
   raised.min.y*=sy
   if(raised.max.y<=highest||!ray.intersectsBox(raised))continue
   const {position,indices}=part.mesh
   for(let j=0;j<indices.length;j+=3){
    a.fromArray(position,3*indices[j]); a.y*=sy
    b.fromArray(position,3*indices[j+1]); b.y*=sy
    c.fromArray(position,3*indices[j+2]); c.y*=sy
    if(ray.intersectTriangle(a,b,c,false,hit)&&hit.y>highest){
     highest=hit.y
     owner=part.parcel!
    }
   }
  }
  return owner||rings.find(p=>contains([gx,gz],p.outline))?.id||0
 }
 function fit(id:number){
  if(!fits.has(id)){
   const p=site.plots.find(q=>q.id===id)!
   const points=p.outline.flatMap(([x,z])=>[x,0,z,x,p.kind==='build'?13:0,z])
   for(const {box,part} of buildings){
    if(part.parcel!==id)continue
    for(const x of [box.min.x,box.max.x])for(const z of [box.min.z,box.max.z]){
     points.push(x,box.max.y,z)
    }
   }
   fits.set(id,new Float32Array(points))
  }
  return fits.get(id)!
 }
 function view(index:number,mode:Camera,id:number,orientation?:Frame):View{
  const v=preset(index,mode)
  if(orientation){v.yaw=orientation.yaw;v.tilt=orientation.tilt}
  if(id){v.fit=fit(id);v.zoom=.775}
  return v
 }
 return {pick,view}
}

// Coordinates are in CSS pixels so the same path can be used for the viewer
// and high-DPI PNG compositing without putting text on the map.
export function outlinePath(frame:Frame,outline:Point[]){
 return outline.map(([x,z],j)=>{
  const p=frame.project(x,.48,z)
  return (j?'L':'M')+p.x.toFixed(2)+' '+p.y.toFixed(2)
 }).join('')+'Z'
}

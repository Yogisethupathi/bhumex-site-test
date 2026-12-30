// Shared site furniture and street details, in plan units.
import type {Point} from './sites'

type RGB = [number,number,number]
type Vertex = [number,number,number]
interface Builder {
  face(v:Vertex[],c:RGB):void
  box(x:number,z:number,w:number,d:number,y:number,h:number,c:RGB):void
  strip(a:Point,b:Point,w:number,y:number,c:RGB):void
}
export type Footprint = {x:number,z:number,w:number,d:number}
export type Road = {a:Point,b:Point,width:number}
const white:RGB=[240,240,218], asphalt:RGB=[57,66,73], curb:RGB=[189,192,176]
const red:RGB=[205,75,53], steel:RGB=[131,154,163], ink:RGB=[49,70,86]

/** Test a complete segment against the footprint, including recessed boundary corners. */
export function crosses(box:Footprint,a:Point,b:Point,margin:number) {
  const dx=b[0]-a[0],dz=b[1]-a[1]
  const cx=box.x-a[0],cz=box.z-a[1],w=box.w/2+margin,d=box.d/2+margin
  if(Math.max(cx,cx-dx)<-w || Math.min(cx,cx-dx)>w ||
     Math.max(cz,cz-dz)<-d || Math.min(cz,cz-dz)>d) return false
  return Math.abs(cx*dz-cz*dx) <= w*Math.abs(dz)+d*Math.abs(dx)
}

export function highway(builder:Builder,sections:Road[]) {
  for(const {a,b,width:w} of sections) {
    // The footways stop at the asphalt of intersecting streets.
    builder.strip(a,b,w,.255,curb)
    builder.strip(a,b,.89*w,.275,ink)
    builder.strip(a,b,w*.852,.31,asphalt)
  }
  for(const road of sections) {
    const {a,b,width:w}=road
    const len=Math.hypot(b[0]-a[0],b[1]-a[1]), dx=(b[0]-a[0])/len,dz=(b[1]-a[1])/len
    const at=(d:number,off=0):Point=>[a[0]+dx*d-dz*off,a[1]+dz*d+dx*off]
    const junctions:{pos:number,r:number}[]=[]
    for(const other of sections) {
      const vx=other.b[0]-other.a[0],vz=other.b[1]-other.a[1]
      const det=dx*vz-dz*vx
      if(Math.abs(det)<.38*Math.hypot(vx,vz))continue
      const x=other.a[0]-a[0],z=other.a[1]-a[1]
      const t=(x*vz-z*vx)/det,u=(x*dz-z*dx)/det
      if(t<-1||t>len+1||u<-.01||u>1.01)continue
      const r=.48*other.width
      junctions.push({pos:t,r})
      // Short zebra crossings on every approach.
      for(const dir of [-1,1]) {
        const start=t+dir*(r+.12*w),end=start+dir*.18*w
        if(end<0 || end>len)continue
        for(let j=-3;j<=3;j++){
          builder.strip(at(start,j*w*.098),at(end,j*w*.098),w*.05,.362,white)
        }
      }
    }
    if(len>190&&junctions.length===0) {
      // Mid-block pedestrian crossings on long, uninterrupted roads.
      for(let j=-3;j<=3;j++)builder.strip(at(len*.5,j*w*.098),at(len*.5+w*.22,j*w*.098),w*.05,.362,white)
      junctions.push({pos:len*.5+w*.11,r:w*.19})
    }
    junctions.sort((a,b)=>a.pos-b.pos)
    let last=0
    for(const {pos,r} of [...junctions,{pos:len,r:0}]){
      if(pos-r>last){
        for(const side of [-1,1]) {
          const off=side*w*.38
          builder.strip(at(last,off),at(pos-r,off),w*.022,.337,[214,215,193])
        }
        const step=Math.max(7,w*.68)
        for(let t=last+step*.6;t<pos-r-step*.68;t+=step){
          builder.strip(at(t),at(t+step*.49),Math.max(.36,w*.032),.352,white)
        }
      }
      last=Math.max(last,pos+r)
    }
  }
}

// Low-contrast parcel access lanes below the permanent road surface. The same
// rectangles are used as tree setbacks while the development layer is visible.
export function access(builder:Builder,pads:Footprint[],extent:number[],cols:number,rows:number,
  width:number,clear:(p:Point,r:number)=>boolean,hub?:Footprint) {
  const [x0,z0,x1,z1]=extent,dx=(x1-x0)/cols,dz=(z1-z0)/rows
  const lanes:Footprint[]=[]
  function line(vertical:boolean,position:number,lo:number,hi:number,w:number,min:number,entry=false) {
    const at=(t:number):Point=>vertical?[position,t]:[t,position]
    const n=Math.max(1,Math.ceil((hi-lo)/2.1))
    let first=-1
    for(let i=0;i<=n+1;i++) {
      const t=lo+(hi-lo)*i/n,p=at(t)
      const open=i<=n&&clear(p,w/2+.4)&&!pads.some(o=>
        !(entry&&hub&&o.x===hub.x&&o.z===hub.z)&&
        Math.abs(p[0]-o.x)<o.w/2-2+w*.5 && Math.abs(p[1]-o.z)<o.d/2-2+w*.5)
      if(open){if(first<0)first=t;continue}
      if(first<0)continue
      const end=t-(hi-lo)/n
      if(end-first>=min) {
        const a=at(first),b=at(end)
        builder.strip(a,b,w,.079,curb)
        builder.strip(a,b,w*.76,.095,[109,119,117])
        lanes.push({x:(a[0]+b[0])*.5,z:(a[1]+b[1])*.5,w:vertical?w:end-first,d:vertical?end-first:w})
      }
      first=-1
    }
  }
  // Orthogonal service lanes use the open strips between rows of pads.
  for(let j=1;j<rows;j++)line(false,z0+j*dz,x0,x1,width,dx*.83)
  for(let i=1;i<cols;i+=2)line(true,x0+dx*i,z0,z1,width,dz*.85)
  if(hub) {
    const z=hub.z+hub.d/2+width*.84
    line(false,z,x0,x1,width,8)
    line(true,hub.x,hub.z+hub.d*.49,z1,width*1.25,3,true)
  }
  pads.push(...lanes)
}

// Radial faceting is baked into the geometry, so both renderers light it identically.
function drum(b:Builder,x:number,z:number,y:number,r:number,h:number,c:RGB,top=r) {
  const ring=(radius:number,level:number)=>Array.from({length:10},(_,i):Vertex=>
    [x+Math.cos(i*Math.PI/5)*radius,level,z+Math.sin(i*Math.PI/5)*radius])
  const lower=ring(r,y),upper=ring(top,y+h)
  for(let i=0;i<10;i++){
    const j=(i+1)%10,light=.79-.18*Math.cos((i+.5)*Math.PI/5-.66)
    b.face([lower[i],lower[j],upper[j],upper[i]],c.map(k=>Math.round(k*light)) as RGB)
  }
  b.face(upper,c)
}

export function utilityYard(b:Builder,x:number,z:number,w:number,d:number) {
  const radius=Math.min(w*.22,d*.118)
  b.box(x,z,w,d,.12,.3,[148,158,156])
  for (const s of [-1,1]) {
    const u=x+s*w*.235,v=z-d*.24
    const height=Math.min(51,d*.89+12)
    drum(b,u,v,.42,radius*.68,3.4,steel)
    drum(b,u,v,3.82,radius*.51,height*.6,[201,208,204],radius*.4)
    for(let i=0;i<5;i++)drum(b,u,v,3.82+height*(.6+.08*i),radius*.4,height*.08,i%2?white:red)
    drum(b,u,v,3.82+height,radius*.32,.05,ink)
    const tankZ=z+d*.18
    drum(b,u,tankZ,.42,radius,12,white)
    drum(b,u,tankZ,12.42,radius*1.02,.52,steel)
    drum(b,u,tankZ,12.94,radius,1.76,[223,230,222],radius*.34)
    drum(b,u,tankZ,14.7,radius*.33,.56,ink)
  }
  b.box(x,z,w*.88,.97,5,.95,steel)
}

export function waterTower(b:Builder,x:number,z:number){
  b.box(x,z,24,22,.18,.42,[164,170,155])
  for(const a of [-1,1])for(const c of [-1,1]) {
    b.box(x+a*5,z+c*5,1.6,1.6,.6,26,steel)
    for(const h of [7,15,23]){
      b.box(x,z+c*5,11.4,.88,h,.75,white)
      b.box(x+a*5,z,.88,11.4,h,.75,white)
    }
  }
  drum(b,x,z,26,6.9,3.8,white,10.1)
  drum(b,x,z,29.8,10.1,5.5,white)
  drum(b,x,z,35.3,10.2,1.6,[56,108,145])
  drum(b,x,z,36.9,10.1,3.2,white,7.5)
  drum(b,x,z,40.1,7.5,2.4,[226,234,232],2.3)
  drum(b,x,z,42.5,2.3,1.1,steel)
}

export function motor(b:Builder,kind:'truck'|'car'|'bus',color:RGB) {
  const car=kind==='car',bus=kind==='bus',len=car?6.2:11.5
  b.box(0,0,len,3,.36,.82,ink)
  if(car){
    b.box(0,0,len,3.05,.77,.94,color)
    b.box(-.26,0,3.48,2.78,1.7,.87,ink)
    b.box(-.26,0,3.36,2.75,2.57,.22,color)
  }else if(bus) {
    b.box(0,0,len,3.22,1.12,1.56,color)
    b.box(0,0,len,3.18,2.68,1.24,ink)
    for(let i=-5;i<6;i+=2)b.box(i,0,.21,3.22,2.68,1.24,color)
    b.box(0,0,len,3.22,3.92,.32,color)
  }else{
    b.box(-1.8,0,7.9,3.22,1.14,3.5,color)
    b.box(4.14,0,3.08,3.19,1.13,1.66,white)
    b.box(4.05,0,3.06,3.15,2.79,1.01,ink)
    b.box(4.05,0,3.06,3.18,3.8,.24,white)
  }
  for(const side of [-1,1]){
    for(const u of [-1,1])b.box(u*len*.32,side*1.51,1.34,.39,.04,1.36,[35,38,41])
    b.box(len*.5,side*.98,.1,.63,1,.3,[250,224,160])
  }
}

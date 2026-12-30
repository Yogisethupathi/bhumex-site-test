import type { Point } from './sites'

type Color = [number, number, number]
type Vertex = [number, number, number]
type Surface = { face: (points: Vertex[], tint: Color) => void }
type Footprint = { x: number, z: number, w: number, d: number }
const tau = 2 * Math.PI

// Each parcel owns a random stream so the exact same trees appear in both views.
function sequence(seed: number) {
  let state = seed >>> 0
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    return state / 4294967296
  }
}
function tone(c: Color, light: number): Color {
  return [Math.round(c[0] * light), Math.round(c[1] * light), Math.round(c[2] * light)]
}

// Clip the original land triangles to fields, leaving all survey edges intact.
function clip(poly: Point[], axis: 0|1, value: number, side: number) {
  const out: Point[] = []
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length]
    const u = (a[axis] - value) * side, v = (b[axis] - value) * side
    if (u >= 0) out.push(a)
    if ((u > 0 && v < 0) || (u < 0 && v > 0)) {
      const t = u / (u - v)
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t])
    }
  }
  return out
}

export function meadow(surface: Surface, triangles: Point[][], extent: number[], base: Color, seed: number) {
  const rnd = sequence(seed * 19 + 500)
  const [west, north, east, south] = extent
  for (let z = north; z < south;) {
    const row = z + 28 + 36 * rnd()
    const rowPolys = triangles.map(tri => clip(clip(tri, 1, z, 1), 1, row, -1)).filter(p => p.length > 2)
    for (let x = west; x < east;) {
      const right = x + 40 + 57 * rnd()
      const color = tone(base, .945 + rnd() * .114)
      const cut = rnd() < .22
      for (const poly of rowPolys) {
        const patch = clip(clip(poly, 0, x, 1), 0, right, -1)
        if (patch.length < 3) continue
        surface.face(patch.map(([u, v]) => [u, 0, v]), color)
        if (cut) {
          for (let stripe = x + 2; stripe < right - 3; stripe += 5) {
            const band = clip(clip(patch, 0, stripe, 1), 0, stripe + 1.8, -1)
            if (band.length >= 3) surface.face(band.map(([u, v]) => [u, .012, v]), tone(color, 1.044))
          }
        }
      }
      x = right
    }
    z = row
  }
}

export function soil(surface: Surface, outline: Point[], color: Color) {
  // A narrow sod lip and two contrasting strata make the cutaway read from low angles.
  const levels = [0, -1.6, -3.2, -8.5, -9.6, -13]
  const palette: Color[] = [tone(color,.69), [130,91,56], [164,118,76], [184,135,88], [111,74,49]]
  for (let i = 0; i < outline.length; i++) {
    const [x,z] = outline[i], [u,v] = outline[(i+1) % outline.length]
    const brightness = .87 + .12 * ((v-z) - .65 * (u-x)) / Math.max(1, Math.hypot(v-z, u-x))
    for (let k = 0; k < palette.length; k++) {
      const top = levels[k], low = levels[k+1]
      surface.face([[x,low,z],[u,low,v],[u,top,v],[x,top,z]], tone(palette[k], brightness))
    }
  }
}

const leafy: Color[] = [[71,133,73],[89,151,77],[48,120,80],[110,164,76],[78,145,89],[127,172,75]]
const conifers: Color[] = [[39,109,81],[36,97,74],[54,124,79],[43,116,92]]
type Tree = { x: number, z: number, radius: number, height: number, angle: number, pine: boolean, tint: Color }

// A pair of low faceted shadows grounds the geometry without a shadow-map pass.
function drawTree(surface: Surface, tree: Tree, base: Color, longShadow: boolean) {
  const {x,z,radius:r,height:h,angle:a,pine,tint} = tree
  const ring = (n: number, radius: number, y: number, angle: number) =>
    Array.from({length:n}, (_,i):Vertex => {
      const theta = angle + i * tau / n
      return [x + radius * Math.cos(theta), y, z + radius * Math.sin(theta)]
    })
  const offset = longShadow ? .7 : .21
  const shadow = ring(7, r * .89, .031, a)
  for (const v of shadow) {
    v[0] += offset * r
    v[2] += offset * r * .77
  }
  surface.face(shadow, tone(base, .725))
  surface.face(ring(6, r * .50, .048, a), tone(base,.56))

  const trunk = ring(4, r*.15, 0, a), stem = ring(4, r*.118, h*.5, a)
  for (let i = 0; i < 4; i++) {
    const j = (i+1) % 4
    surface.face([trunk[i],trunk[j],stem[j],stem[i]], i % 2 ? [100,72,47] : [83,60,37])
  }
  const light = (i: number,n: number) => -Math.cos(a + (i+.5)*tau/n - .65)
  if (pine) {
    const lower = ring(6, r, h*.21, a)
    const upper = ring(6, r*.754, h*.45, a)
    for (let i=0;i<6;i++) {
      const j = (i+1)%6, lit = light(i,6)
      surface.face([lower[i],lower[j],[x,h*.84,z]],tone(tint,.86+.255*lit))
      surface.face([upper[i],upper[j],[x,h,z]],tone(tint,1.075+.255*lit))
    }
  } else {
    // Two staggered pentagons form a twelve-vertex crown with flat-shaded facets.
    const lower = ring(5, r*.96, h*.43, a)
    const upper = ring(5, r*.82, h*.81, a + Math.PI/5)
    for(let i=0;i<5;i++) {
      const j = (i+1)%5
      const lit = light(i,5), sideLit = -Math.cos(a+(i+1)*tau/5-.65)
      surface.face([[x,h*.244,z],lower[i],lower[j]],tone(tint,.61+.10*lit))
      surface.face([lower[i],lower[j],upper[i]],tone(tint,.84+.195*lit))
      surface.face([lower[j],upper[i],upper[j]],tone(tint,.942+.19*sideLit))
      surface.face([upper[i],upper[j],[x+r*.13,h,z-r*.12]],tone(tint,1.154+.113*sideLit))
    }
  }
}

export type Planting = {
  outline: Point[], extent: number[], base: Color, seed: number, scale: number,
  permanent: Surface, wild: Surface, pads: Footprint[],
  clear: (point: Point, radius: number) => boolean
}

export function grove({outline,extent,base,seed,scale,permanent,wild,pads,clear}: Planting) {
  const rnd=sequence(seed)
  const [x0,z0,x1,z1]=extent
  const points:Tree[]=[]
  let retained=0
  const bucket = new Map<number,Tree[]>()
  const cell = 14 * scale
  const add = (x:number,z:number,perimeter=false) => {
    const pine = rnd()<.285
    const radius = scale*(pine ? .83 : 1)*(3.55+2.92*rnd())
    const height = radius*(pine?3.4+rnd()*.85:2.16+rnd()*.47)
    const palette = pine?conifers:leafy
    const tint = palette[Math.floor(rnd()*palette.length)]
    const angle = rnd()*tau
    if (!clear([x,z],radius+1)) return
    const col=Math.floor(x/cell), row=Math.floor(z/cell)
    for(let i=col-1;i<=col+1;i++)for(let j=row-1;j<=row+1;j++){
      const group = bucket.get(i*8192+j)
      if(group?.some(q=>(q.x-x)**2+(q.z-z)**2<((q.radius+radius)*.96)**2))return
    }
    const key=col*8192+row
    const tree={x,z,radius,height,angle,pine,tint}
    if(!bucket.has(key))bucket.set(key,[])
    bucket.get(key)!.push(tree)
    points.push(tree)
    const keep = !pads.some(p => Math.abs(x-p.x)<p.w*.5+radius && Math.abs(z-p.z)<p.d*.5+radius)
    const long = !perimeter && clear([x,z],radius*1.87)
    drawTree(keep?permanent:wild,tree,base,long)
    if (keep) retained++
  }
  // Follow each boundary on its inward normal. Alternate sides work for either winding.
  let winding=0
  for(let i=0;i<outline.length;i++){
    const a=outline[i], b=outline[(i+1)%outline.length]
    winding+=a[0]*b[1]-b[0]*a[1]
  }
  for(let i=0;i<outline.length;i++) {
    const [x,z]=outline[i], [u,v]=outline[(i+1)%outline.length]
    const len=Math.hypot(u-x,v-z)
    const dx=(u-x)/len,dz=(v-z)/len
    for(let d=(6+rnd()*4)*scale;d<len-3;d+=(11+rnd()*6)*scale){
      const inset=Math.sign(winding)*(7.6+rnd()*3.2)*scale
      if(rnd()>.12)add(x+dx*d-dz*inset,z+dz*d+dx*inset,true)
    }
  }
  // Group trees around seeded centres, with open clearings between groves.
  const area=(x1-x0)*(z1-z0)/(scale*scale)
  for(let i=0;i<area/1760;i++){
    const x=x0+rnd()*(x1-x0), z=z0+rnd()*(z1-z0)
    const n=4+Math.floor(rnd()*6)
    for(let j=0;j<n;j++){
      const angle=rnd()*tau, d=j===0?0:(6+Math.sqrt(rnd())*20)*scale
      add(x+d*Math.cos(angle),z+d*Math.sin(angle))
    }
  }
  for(let i=0;i<area/1950;i++)add(x0+rnd()*(x1-x0),z0+rnd()*(z1-z0))
  return {retained,total:points.length,fit:points.map(t=>[t.x,t.height,t.z] as Vertex)}
}

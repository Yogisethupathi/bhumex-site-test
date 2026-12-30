// All geometry stays inside the clear rectangle passed by the parcel packer,
// including the 2.5-unit allowance around its perimeter for paving and shadows.
type Color = [number, number, number]
type Vertex = [number, number, number]
type Point = [number, number]
interface Builder {
  face(points: Vertex[], color: Color): void
  box(x: number, z: number, w: number, d: number, y: number, h: number, color: Color): void
  strip(a: Point, b: Point, width: number, y: number, color: Color): void
}
const porcelain: Color = [239, 240, 226]
const navy: Color = [36, 67, 81]
const shadow: Color = [93, 110, 70]
const stone: Color = [173, 183, 176]
const copper: Color = [227, 138, 73]
const blueGlass: Color = [64, 115, 136]
const shade = (c: Color, factor: number) => c.map(v => Math.min(255, Math.round(v * factor))) as Color

// The same building remains on a parcel when switching between detail and overview.
function variant(x: number, z: number) {
  const a = Math.imul(Math.round(x * 32), 73856093) ^ Math.imul(Math.round(z * 32), 19349663)
  return Math.abs(a ^ (a >>> 13))
}
function pad(b: Builder, x: number, z: number, w: number, d: number) {
  const l = x - w / 2, r = x + w / 2, n = z - d / 2, s = z + d / 2
  b.face([[l, .12, n], [r, .12, n], [r + 2.4, .12, n + 1.9],
    [r + 2.4, .12, s + 2.4], [l + 2.3, .12, s + 2.4], [l, .12, s]], shadow)
  b.box(x, z, w + 1, d + 1, .15, .19, [190, 191, 174])
  b.box(x, z, w, d, .34, .08, [148, 157, 151])
}
function facade(b: Builder, x: number, z: number, w: number, y: number, h: number, color: Color, side = false) {
  if (side) b.face([[x, y, z-w/2], [x, y, z+w/2], [x, y+h, z+w/2], [x, y+h, z-w/2]], color)
  else b.face([[x-w/2, y, z], [x+w/2, y, z], [x+w/2, y+h, z], [x-w/2, y+h, z]], color)
}
function airUnit(b: Builder, x: number, z: number, y: number, size: number) {
  b.box(x + size*.14, z + size*.14, size*1.2, size, y+.04, .13, [100, 118, 122])
  b.box(x, z, size*1.2, size, y+.15, size*.43, [212, 220, 216])
  b.box(x, z, size*.78, size*.69, y+.17+size*.43, .09, [77, 99, 111])
}
function plant(b: Builder, x: number, z: number, w: number, d: number, k: number) {
  const roofColors: Color[] = [[104, 163, 182],[74, 151, 161],[126, 167, 184],[78, 133, 163],[146, 180, 186]]
  const roof = roofColors[k % roofColors.length]
  const accent = k%3 === 1 ? copper : shade(roof, .68)
  const width = w*.92, depth = d*.78, cz = z - d*.061
  const l = x - width/2, r = x + width/2, back = cz - depth/2, front = cz + depth/2
  const h = Math.max(6.3, Math.min(19, depth * (.35 + (k % 4)*.042)))
  const eave = .42 + h
  b.box(x, cz, width, depth, .42, h, [219, 225, 219])
  b.box(x, cz, width+.18, depth+.18, .43, h*.15, [119, 142, 149])
  b.box(x, cz, width+.31, depth+.31, eave-.8, .7, accent)
  // Folded metal pitched roofs. The roof panels follow the slope exactly.
  const bays = width > 43 ? (k%2 === 0 ? 2 : 3) : width > 27 && k%2 ? 2 : 1
  const bay = width / bays
  const rise = Math.min(4.3, bay*.16)
  for (let j = 0; j < bays; j++) {
    const left = l+j*bay, ridge = left+bay/2, right = left+bay
    for (const zz of [front, back]) {
      b.face([[left,eave,zz], [ridge,eave+rise,zz], [right,eave,zz]],
        zz===front ? [157, 173, 175] : [182, 198, 196])
    }
    for (const sign of [-1,1]) {
      const panel = (u1:number, u2:number, v1:number, v2:number, lift:number, col:Color) => {
        const corner = (u:number, v:number):Vertex => [ridge+u*sign*bay/2,eave+rise*(1-u)+lift,back+v*depth]
        b.face([corner(u1,v1),corner(u2,v1),corner(u2,v2),corner(u1,v2)],col)
      }
      panel(0,1,-.008,1.008,0,shade(roof,sign<0 ? 1.06:.78))
      if (k%3 === 0 && sign === 1) {
        for (let i=0;i<4;i++) {
          panel(.15,.84,.08+i*.213,.278+i*.213,.09,[44,83,114])
          panel(.488,.507,.08+i*.213,.278+i*.213,.115,[125,171,187])
        }
      } else {
        for (const u of [.24,.71]) panel(u,u+.05,.01,.99,.05,shade(roof,sign<0?1.13:.9))
        for (const v of [.16,.46,.76]) panel(.29,.65,v,v+.095,.07,[194,226,224])
      }
    }
    b.box(ridge,cz,.46,depth*1.01,eave+rise-.04,.18,[216,229,218])
  }
  // A loading apron with roll-up doors, headers and painted dock markings.
  const docks = Math.min(5, Math.max(2, Math.floor(width/11)))
  const pitch = width/docks, dockWidth = Math.min(7,pitch*.62), dockHeight = Math.min(6.1,h*.62)
  for (let j=0; j<docks; j++) {
    const tx=l+(j+.5)*pitch
    facade(b,tx,front+.16,dockWidth+.8,.44,dockHeight+.45,navy)
    facade(b,tx,front+.19,dockWidth-.4,.45,dockHeight-.2,[103,132,143])
    facade(b,tx,front+.22,dockWidth-.6,dockHeight*.65,.56,[50,79,95])
    b.box(tx,front+.39,dockWidth+1,1.2,dockHeight+.84,.41,accent)
    for (const side of [-1,1]) b.strip([tx+side*dockWidth*.6,front+.2],[tx+side*dockWidth*.6,z+d/2-.35],.25,.46,[248,214,131])
  }
  for (const side of [l-.03,r+.03]) {
    facade(b,side,cz,depth*.86,h*.57,h*.21,navy,true)
    for (const pair of [-1,0,1]) facade(b,side+(side < x ? -.04:.04),cz+pair*depth*.28,depth*.245,h*.62,h*.12,blueGlass,true)
  }
  // Raised exhaust stack on some production sheds, with a safety band and rim.
  if (k%5===0 && width>24) {
    const sx=l+bay*.18, sz=back+depth*.21, sy=eave+rise
    b.box(sx,sz,2.2,2.2,eave-.1,rise+7,[198,211,203])
    b.box(sx,sz,2.3,2.3,sy+4.5,1,copper)
    b.box(sx,sz,2.48,2.48,sy+6.7,.43,navy)
  }
}
function academy(b: Builder, x: number, z: number, w: number, d: number, k: number) {
  const walls: Color[] = [[249,227,188],[245,218,166],[250,237,210]]
  const colors: Color[] = [[197,99,64],[225,148,80],[48,132,138]]
  const accent = colors[k%3]
  const floors = d>22 ? 2+(k%2) : 2
  const storey = 5.1
  const wing = (cx:number,cz:number,width:number,depth:number,n:number) => {
    const roof=.42+storey*n
    b.box(cx,cz,width,depth,.42,n*storey,walls[k%3])
    b.box(cx,cz,width+.48,depth+.48,roof-.6,.72,porcelain)
    b.box(cx,cz,width-.72,depth-.72,roof+.12,.18,[184,178,153])
    for (const side of [-1,1]) {
      for (let level=0;level<n;level++) {
        const y=level*storey+1.87
        const count=Math.max(2,Math.floor(width/5)), step=width/count
        for (let j=0;j<count;j++) {
          const tx = cx-width/2+step*(j+.5)
          facade(b,tx,cz+side*(depth/2+.04),step*.64,y,2.43,navy)
          facade(b,tx,cz+side*(depth/2+.07),step*.53,y+.12,1.65,blueGlass)
        }
        facade(b,cx+side*(width/2+.04),cz,depth*.75,y,2.15,blueGlass,true)
      }
    }
  }
  const spine = d*.42, sideWidth = w*.24
  const mainZ=z-d*.21
  wing(x,mainZ,w*.9,spine,floors)
  for (const sign of [-1,1]) {
    const length = sign>0 && k%2 ? d*.24:d*.39
    wing(x+sign*(w*.45-sideWidth/2), z+length/2+.01,sideWidth,length,floors-1)
  }
  b.box(x,z+d*.19,w*.39,d*.38,.43,.17,[222,208,179])
  b.box(x,z+.1,w*.24,1.45,.44,floors*storey+.6,accent)
  b.box(x,z+1,w*.16,1.05,.45,3.8,navy)
  b.box(x,z+1.4,w*.32,3.4,4.15,.52,porcelain)
  const top=.42+floors*storey+.38
  b.box(x+w*.14,mainZ,w*.32,spine*.57,top,1.8,accent)
  b.box(x+w*.14,mainZ,w*.33,spine*.59,top+1.74,.29,shade(accent,1.15))
  airUnit(b,x-w*.28,mainZ,top,Math.min(3.4,d*.14))
}
export function architecture(b:Builder,x:number,z:number,w:number,d:number,school:boolean,_n:number) {
  pad(b,x,z,w,d)
  const k=variant(x,z)
  if (school) academy(b,x,z,w,d,k)
  else plant(b,x,z,w,d,k)
}

export function office(b:Builder,x:number,z:number,w:number,d:number,_n:number) {
  const k=variant(x,z)
  const faces:Color[]=[[70,129,153],[71,152,158],[64,113,144]]
  const glass=faces[k%3], width=w*.76, depth=d*.73
  const floors=4+k%3, top=3.8+floors*4.7
  pad(b,x,z,w,d)
  b.box(x,z,w*.91,d*.89,.42,3.21,[152,169,171])
  b.box(x,z,w*.94,d*.92,3.63,.42,porcelain)
  b.box(x,z,width,depth,3.8,top-3.8,glass)
  for (let j=0;j<floors;j++) {
    const y=3.8+j*4.7
    b.box(x,z,width+.53,depth+.53,y,.9,[225,230,218])
    for (const side of [-1,1]) {
      facade(b,x,z+side*(depth/2+.03),width-.75,y+.93,.86,shade(glass,.48))
      facade(b,x+side*(width/2+.03),z,depth-.75,y+.93,.86,shade(glass,.61),true)
    }
  }
  b.box(x+width*.29,z,width*.135,depth+1.13,3.78,top-1.58,k%2?copper:porcelain)
  b.box(x,z,width+1.05,depth+1.05,top,1.19,porcelain)
  b.box(x,z,width-1.2,depth-1.2,top+1.19,.25,[158,174,175])
  b.box(x+width*.21,z,width*.32,depth*.45,top+1.44,2.7,[221,225,213])
  for (const v of [-.21,.21]) airUnit(b,x-width*.22,z+depth*v,top+1.44,Math.min(width*.22,depth*.30))
  b.box(x,z+d*.448,w*.28,.4,.44,2.85,navy)
  b.box(x,z+d*.45,w*.37,d*.18,3.19,.45,[231,177,102])
}

export function sports(b:Builder,x:number,z:number,w:number,d:number) {
  const paint:Color = [247,249,225]
  const clay:Color = [188,97,69]
  const L=w*.405, W=d*.39, t=Math.min(.47,W*.065)
  const line=(a:number,c:number,e:number,f:number)=>b.strip([x+a,z+c],[x+e,z+f],t,.55,paint)
  b.box(x,z,w,d,.16,.19,clay)
  b.box(x,z,w*.88,d*.865,.35,.06,[48,119,73])
  const bands=10
  for(let i=0;i<bands;i++) {
    b.box(x-L+L*2*(i+.5)/bands,z,2*L/bands,W*2,.41,.05,i%2?[67,151,87]:[70,161,92])
  }
  line(0,-W,0,W)
  for (const s of [-1,1]) {
    line(-L,s*W,L,s*W)
    line(s*L,-W,s*L,W)
    line(s*L*.73,-W*.51,s*L*.73,W*.51)
    for(const a of [-1,1]){
      line(s*L*.73,a*W*.51,s*L,a*W*.51)
      b.box(x+s*L,z+a*W*.19,t,t,.55,W*.2,paint)
    }
    b.box(x+s*L,z,t,W*.41,W*.2+.55,t,paint)
  }
  for(let i=0;i<16;i++) {
    const a=i*Math.PI/8,c=(i+1)*Math.PI/8,r=.249*W
    line(r*Math.cos(a),r*Math.sin(a),r*Math.cos(c),r*Math.sin(c))
  }
}

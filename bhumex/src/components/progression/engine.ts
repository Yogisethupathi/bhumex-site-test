import * as THREE from 'three'
import type { Part } from './scene'
/**
 * Orthographic site viewer. Y points up, X east, Z south. Public angles use
 * degrees. Positive yaw looks from the southeast, with north pointing right.
 */
export type Mesh = {position: Float32Array; rgb: Uint8Array; indices: Uint32Array; fitPosition?: Float32Array};
export type View = {
  yaw: number; tilt: number; zoom: number;
  center?: [number, number, number];
  // Points in world space for the current camera target, including roof heights.
  fit?: Float32Array;
};
export type Frame = {
  yaw: number; tilt: number; zoom: number;
  width: number; height: number;
  atHeight: (x:number,y:number,height:number)=>[number,number];
  project: (x: number, y: number, z: number) => {x: number; y: number};
};
export type Engine = {
  setMesh(mesh: Mesh): void;
  setParts(parts: Part[], update: (dt:number)=>boolean): void;
  invalidate(): void;
  focus(view: View): void;
  zoomBy(factor: number): void;
  resize(): void;
  destroy(): void;
};
type Renderer = {
  draw(m: Float32Array, w: number, h: number): void;
  dispose(): void;
};

const degree = Math.PI / 180;
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

// Three.js owns GPU buffers and the scene graph. The custom orthographic projection
// is retained so SVG parcel labels match the previous site explorer exactly.
function threeRenderer(gl: WebGL2RenderingContext, canvas: HTMLCanvasElement, parts:Part[]):Renderer {
  const renderer=new THREE.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true})
  renderer.setClearColor(0,0)
  const camera=new THREE.Camera()
  const scene=new THREE.Scene()
  const material=new THREE.ShaderMaterial({
    side:THREE.DoubleSide,
    vertexShader:'attribute vec3 tint; varying vec3 vTint; void main(){vTint=tint; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader:'varying vec3 vTint; void main(){gl_FragColor=vec4(vTint,1.0);}'
  })
  // Geometries stay allocated for the lifetime of the scene. Only transforms change.
  const nodes=parts.map(part=>{
    const geometry=new THREE.BufferGeometry()
    geometry.setAttribute('position',new THREE.BufferAttribute(part.mesh.position,3))
    geometry.setAttribute('tint',new THREE.BufferAttribute(part.mesh.rgb,3,true))
    geometry.setIndex(new THREE.BufferAttribute(part.mesh.indices,1))
    const node=new THREE.Mesh(geometry,material)
    node.frustumCulled=false
    scene.add(node)
    return node
  })
  let lastW=0,lastH=0
  return {
    draw(m,w,h){
      if(w!==lastW||h!==lastH){renderer.setSize(w,h,false);lastW=w;lastH=h}
      camera.projectionMatrix.fromArray(m)
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()
      nodes.forEach((node,i)=>{
        const p=parts[i];node.visible=p.visible
        if(p.drawCount!==undefined)node.geometry.setDrawRange(0,p.drawCount)
        node.position.set(...p.offset);node.scale.set(...p.scale);node.rotation.y=p.yaw
      })
      renderer.render(scene,camera)
    },
    dispose(){for(const node of nodes)node.geometry.dispose();material.dispose();renderer.dispose()}
  }
}
export function flattenParts(parts:Part[]):Mesh{
  const visible=parts.filter(p=>p.visible)
  const n=visible.reduce((sum,p)=>sum+p.mesh.position.length,0)
  const position=new Float32Array(n),rgb=new Uint8Array(n),indices=new Uint32Array(visible.reduce((sum,p)=>sum+(p.drawCount??p.mesh.indices.length),0))
  let a=0,b=0
  for(const p of visible){
    const c=Math.cos(p.yaw),s=Math.sin(p.yaw),v=p.mesh.position
    rgb.set(p.mesh.rgb,a)
    for(let j=0;j<v.length;j+=3){
      const x=v[j]*p.scale[0],z=v[j+2]*p.scale[2]
      position[a+j]=c*x+s*z+p.offset[0]
      position[a+j+1]=v[j+1]*p.scale[1]+p.offset[1]
      position[a+j+2]=-s*x+c*z+p.offset[2]
    }
    const count=p.drawCount??p.mesh.indices.length
    for(let j=0;j<count;j++)indices[b++]=p.mesh.indices[j]+a/3
    a+=v.length
  }
  return {position,rgb,indices}
}
// CPU fallback uses a depth buffer so long road triangles don't cover nearby trees.
export function softwareRenderer(ctx: CanvasRenderingContext2D, mesh: Mesh): Renderer {
  const {position: p, rgb, indices} = mesh, q = new Float32Array(p.length);
  let frame: ImageData | undefined, zBuffer = new Float32Array(0);
  return {
    draw(m, w, h) {
      if (!frame || frame.width !== w || frame.height !== h) {
        frame = ctx.createImageData(w, h);
        zBuffer = new Float32Array(w * h);
      }
      const out = frame.data;
      out.fill(0);
      zBuffer.fill(Infinity);
      for (let i = 0; i < p.length; i += 3) {
        const x = p[i], y = p[i+1], z = p[i+2];
        q[i]   = (1 + m[0]*x + m[4]*y + m[8]*z + m[12]) * w / 2 - .5;
        q[i+1] = (1 - m[1]*x - m[5]*y - m[9]*z - m[13]) * h / 2 - .5;
        q[i+2] = m[2]*x + m[6]*y + m[10]*z + m[14];
      }
      for (let t = 0; t < indices.length; t += 3) {
        const a = 3*indices[t], b = 3*indices[t+1], c = 3*indices[t+2];
        const ax=q[a], ay=q[a+1], az=q[a+2], bx=q[b], by=q[b+1], cx=q[c], cy=q[c+1];
        const ux=bx-ax, uy=by-ay, vx=cx-ax, vy=cy-ay, det=ux*vy-vx*uy;
        if (Math.abs(det) < 1e-7) continue;
        const x0=Math.max(0, Math.ceil(Math.min(ax,bx,cx))), x1=Math.min(w-1, Math.floor(Math.max(ax,bx,cx)));
        const y0=Math.max(0, Math.ceil(Math.min(ay,by,cy))), y1=Math.min(h-1, Math.floor(Math.max(ay,by,cy)));
        const du=vy/det, dv=-uy/det, dz1=q[b+2]-az, dz2=q[c+2]-az;
        const flat = rgb[a] === rgb[b] && rgb[a] === rgb[c] &&
          rgb[a+1] === rgb[b+1] && rgb[a+1] === rgb[c+1] &&
          rgb[a+2] === rgb[b+2] && rgb[a+2] === rgb[c+2];
        for (let y = y0; y <= y1; ++y) {
          let u=((x0-ax)*vy-(y-ay)*vx)/det, v=((y-ay)*ux-(x0-ax)*uy)/det;
          let i = y*w + x0;
          for (let x=x0; x<=x1; ++x, ++i, u+=du, v+=dv) {
            if (u < -1e-7 || v < -1e-7 || u+v > 1.0000001) continue;
            const z = az + u*dz1 + v*dz2;
            if (z > zBuffer[i]) continue;
            zBuffer[i]=z;
            const j=4*i;
            if (flat) {
              out[j]=rgb[a]; out[j+1]=rgb[a+1]; out[j+2]=rgb[a+2];
            } else {
              for(let k=0;k<3;k++) out[j+k]=(1-u-v)*rgb[a+k]+u*rgb[b+k]+v*rgb[c+k];
            }
            out[j+3]=255;
          }
        }
      }
      ctx.putImageData(frame, 0, 0);
    },
    dispose() { frame = undefined; zBuffer = new Float32Array(0); }
  };
}


/**
 * Create once per canvas, then call setMesh. Switching the mesh retains the
 * current camera, including its focus point and any pending interpolation.
 */
export type Insets = {top:number; bottom:number; side:number}
export function createEngine(canvas: HTMLCanvasElement, onViewChange: (frame: Frame) => void,
    insets: (w:number,h:number)=>Insets=()=>({top:0, bottom:0, side:0})): Engine {
  const gl = canvas.getContext('webgl2', {alpha:true, antialias:true, depth:true, preserveDrawingBuffer:true});
  const ctx = gl ? null : canvas.getContext('2d');
  if (!gl && !ctx) throw Error('No drawing context available.');
  let renderer: Renderer | undefined, mesh: Mesh | undefined, parts:Part[]|undefined, updateParts:((dt:number)=>boolean)|undefined;
  let lastSoftware=0;
  // Weight the center by zoom for interpolation: a selected point moves
  // smoothly to the middle of the screen even when zoom changes dramatically.
  const current = {yaw:21, tilt:53, zoom:1, dx:0, dy:0, auto:1, cx:0, cy:0, cz:0};
  const target = {...current};
  const keys = Object.keys(current) as (keyof typeof current)[];
  const pointers = new Map<number,{x:number;y:number}>(), events = new AbortController();
  const oldTouchAction = canvas.style.touchAction;
  canvas.style.touchAction = 'none';
  let width = 0, height = 0, raf = 0, last = 0, disposed = false, lost = false, inView = true;

  let usableW=1,usableH=1,offsetY=0, preset:View|undefined
  // Traffic doesn't change the projected extents. Cache them until the camera moves.
  function measure(p:Float32Array,yaw:number,tilt:number) {


    const c=Math.cos(yaw*degree), s=Math.sin(yaw*degree);
    const ct=Math.cos(tilt*degree), st=Math.sin(tilt*degree);
    let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity,z0=Infinity,z1=-Infinity;
    for (let i=0;i<p.length;i+=3) {
      const a=p[i]*s+p[i+2]*c;
      const x=p[i]*c-p[i+2]*s, y=p[i+1]*ct-a*st, z=a*ct+p[i+1]*st;
      x0=Math.min(x0,x); x1=Math.max(x1,x);
      y0=Math.min(y0,y); y1=Math.max(y1,y);
      z0=Math.min(z0,z); z1=Math.max(z1,z);
    }
    const scale=.924*Math.min(usableW/(x1-x0 || 1),usableH/(y1-y0 || 1))
    return {c,s,ct,st,x0,x1,y0,y1,z0,z1,scale}
  }
  let cache:{yaw:number;tilt:number;mesh:Mesh;data:ReturnType<typeof measure>}|undefined
  function getBounds(yaw:number,tilt:number){
    if(!cache||cache.mesh!==mesh||cache.yaw!==yaw||cache.tilt!==tilt){
      cache={yaw,tilt,mesh:mesh!,data:measure(mesh!.fitPosition??mesh!.position,yaw,tilt)}
    }
    return cache.data
  }

  function render(moving: boolean) {
    const w=width, h=height;
    if (!mesh || lost || disposed || !w || !h) return;
    if(!gl&&parts){renderer?.dispose();renderer=softwareRenderer(ctx!,flattenParts(parts))}
    if(!renderer)return;
    const {yaw,tilt,zoom,dx,dy,auto,cx,cy,cz}=current;
    const {c,s,ct,st,x0,x1,y0,y1,z0,z1,scale}=getBounds(yaw,tilt)
    const X=2*scale*zoom/w, Y=2*scale*zoom/h, Z=-1.95/Math.max(1, z1-z0);
    const centerU=auto*(x0+x1)/2+cx*c-cz*s;
    const centerV=auto*(y0+y1)/2+cy*ct-(cx*s+cz*c)*st;
    const m = new Float32Array([
      X*c,-Y*s*st,Z*s*ct,0,
      0,Y*ct,Z*st,0,
      -X*s,-Y*c*st,Z*c*ct,0,
      -2*scale*centerU/w+2*dx,-2*scale*centerV/h-2*dy-2*offsetY/h,-Z*(z0+z1)/2,1
    ]);
    const ratio = Math.min(gl ? clamp(window.devicePixelRatio || 1,1.25,2.5) : moving ? 1 : 2,
      Math.sqrt((gl ? 7000000 : moving ? 750000 : 3500000)/(w*h)), 4096/Math.max(w,h));
    const W=Math.max(1,Math.round(ratio*w)), H=Math.max(1,Math.round(ratio*h));
    if (canvas.width!==W) canvas.width=W;
    if (canvas.height!==H) canvas.height=H;
    renderer.draw(m,W,H);
    onViewChange({
      yaw,tilt,zoom,
      width: w, height: h,
      // Intersect the orthographic screen ray with an arbitrary horizontal plane.
      atHeight: (x,y,height) => {
        const u=(2*x/w-1-m[12])/X
        const v=(height*ct-(1-2*y/h-m[13])/Y)/st
        return [u*c+v*s,-u*s+v*c]
      },
      project: (x,y,z) => ({
        x:w*(1+m[0]*x+m[4]*y+m[8]*z+m[12])/2,
        y:h*(1-m[1]*x-m[5]*y-m[9]*z-m[13])/2
      })
    });
  }
  function resize() {
    width=canvas.clientWidth;
    height=canvas.clientHeight;
    const padding=insets(width,height)
    usableW=Math.max(width*.55,width-2*padding.side)
    usableH=Math.max(height*.50,height-padding.top-padding.bottom)
    offsetY=(padding.top-padding.bottom)/2
    cache=undefined
    if(preset?.fit && mesh)focus(preset)
    render(false);
  }
  function setMesh(next: Mesh) {
    if (disposed) return;
    if (next.position.length<3 || next.position.length%3 || next.rgb.length!==next.position.length ||
        next.indices.length%3) throw Error('Expected XYZ and RGB triples with triangle indices.');
    mesh=next;
    parts=undefined;updateParts=undefined;
    if (lost) return;
    renderer?.dispose();
    renderer=undefined;
    renderer=gl ? threeRenderer(gl,canvas,[{mesh:next,visible:true,offset:[0,0,0],scale:[1,1,1],yaw:0}]) : softwareRenderer(ctx!,next);
    resize();
  }
  function setParts(next:Part[],update:(dt:number)=>boolean){
    if(disposed||!next.length)return
    parts=next;updateParts=update;mesh=next[0].mesh
    renderer?.dispose()
    renderer=gl?threeRenderer(gl,canvas,next):undefined
    update(0);resize();request()
  }
  function animate(now: number) {
    raf=0;
    if (disposed) return;
    if (document.hidden || !inView) { last=0; return; }
    const dt=last ? Math.max(1,now-last) : 16;
    last=now;
    const weight = pointers.size ? 1 : 1-Math.exp(-Math.min(dt,80)/104);
    let moving=false;
    for (const k of keys) {
      const d=target[k]-current[k];
      if (Math.abs(d)<.00005 || weight===1) current[k]=target[k];
      else {current[k]+=d*weight; moving=true;}
    }
    const animating=updateParts?.(Math.min(dt,100)/1000)??false
    if(gl||!animating||now-lastSoftware>60){render(moving || pointers.size>0 || animating);lastSoftware=now}
    if (moving||animating) request();
    else last=0;
  }
  function request() {
    if (!raf && !disposed) raf=requestAnimationFrame(animate);
  }
  function constrain() {
    target.tilt=clamp(target.tilt,10,90);
    const limit=.15+Math.max(0, (target.zoom-1)*.48);
    target.dx=clamp(target.dx,-limit,limit);
    target.dy=clamp(target.dy,-limit,limit);
    request();
  }
  function focus(view: View) {
    // Position is computed from the selected world points. No geometry is swapped.
    preset=view
    let zoom=clamp(view.zoom,.55,24)
    let [x,y,z]=view.center || [0,0,0]
    if(mesh && view.fit?.length){
      const {c,s,st,x0,x1,y0,y1,scale}=measure(view.fit,view.yaw,view.tilt)
      zoom=clamp(scale/getBounds(view.yaw,view.tilt).scale*view.zoom,1.13,24)
      const u=(x0+x1)/2, v=-(y0+y1)/(2*st)
      x=u*c+v*s; y=0; z=-u*s+v*c
    }
    target.yaw=view.yaw;
    current.yaw-=Math.round((current.yaw-target.yaw)/360)*360;
    target.tilt=view.tilt;
    target.dx=target.dy=0;
    target.auto=view.center||view.fit ? 0 : zoom;
    target.cx=x*zoom;target.cy=y*zoom;target.cz=z*zoom;
    target.zoom=zoom;
    constrain();
  }
  function zoomBy(factor: number, x=0, y=0) {
    if (!Number.isFinite(factor) || factor<=0) return;
    preset=undefined
    const zoom=clamp(target.zoom*factor,.55,24), amount=zoom/target.zoom;
    target.dx=x+(target.dx-x)*amount;
    target.dy=y+(target.dy-y)*amount;
    target.auto*=amount;
    target.cx*=amount;target.cy*=amount;target.cz*=amount;
    target.zoom=zoom;
    constrain();
  }
  const opts={signal:events.signal,passive:false};
  canvas.addEventListener('wheel',e=>{
    e.preventDefault();
    const r=canvas.getBoundingClientRect();
    if (!r.width || !r.height) return;
    zoomBy(Math.exp(-clamp(e.deltaY*(e.deltaMode===1 ? 16 : e.deltaMode===2 ? height : 1),-160,160)*.0019),
      (e.clientX-r.left)/r.width-.5,(e.clientY-r.top)/r.height-.5);
  },opts);
  canvas.addEventListener('pointerdown',e=>{
    if (e.button!==0 && e.button!==1) return;
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  },opts);
  canvas.addEventListener('pointermove',e=>{
    const a=pointers.get(e.pointerId), w=width, h=height;
    if (!a || !w || !h) return;
    const dx=e.clientX-a.x,dy=e.clientY-a.y;
    if(dx||dy)preset=undefined
    if (pointers.size===2) {
      const b=Array.from(pointers.values()).find(v=>v!==a)!;
      const before=Math.hypot(b.x-a.x,b.y-a.y), after=Math.hypot(b.x-e.clientX,b.y-e.clientY);
      const r=canvas.getBoundingClientRect();
      if (before>1 && after>1 && r.width && r.height) {
        zoomBy(after/before, ((a.x+b.x)/2-r.left)/r.width-.5, ((a.y+b.y)/2-r.top)/r.height-.5);
      }
      target.dx+=dx/(2*w);target.dy+=dy/(2*h);
    } else if (e.shiftKey || (e.buttons & 4)) {
      target.dx+=dx/w;target.dy+=dy/h;
    } else if (pointers.size===1) {
      target.yaw-=dx*360/Math.max(450,w);
      target.tilt+=dy*180/Math.max(550,h);
    }
    a.x=e.clientX;a.y=e.clientY;
    constrain();
  },opts);
  function release(e: PointerEvent) {
    if (pointers.delete(e.pointerId)) request();
  }
  canvas.addEventListener('pointerup',release,opts);
  canvas.addEventListener('pointercancel',release,opts);
  canvas.addEventListener('lostpointercapture',release,opts);
  canvas.addEventListener('keydown',e=>{
    if (e.altKey || e.metaKey || e.ctrlKey) return;
    if(e.key.startsWith("Arrow"))preset=undefined
    switch(e.key) {
      case 'ArrowLeft': target.yaw-=10; break;
      case 'ArrowRight': target.yaw+=10; break;
      case 'ArrowUp': target.tilt+=6; break;
      case 'ArrowDown': target.tilt-=6; break;
      case '+': case '=': zoomBy(1.2); break;
      case '-': case '_': zoomBy(1/1.2); break;
      default: return;
    }
    e.preventDefault();constrain();
  },opts);
  if (gl) {
    canvas.addEventListener('webglcontextlost',e=>{
      e.preventDefault();
      lost=true;
      renderer=undefined;
    },opts);
    canvas.addEventListener('webglcontextrestored',()=>{
      lost=false;
      if (parts&&updateParts)setParts(parts,updateParts);else if (mesh) setMesh(mesh);
    },opts);
  }
  document.addEventListener('visibilitychange',()=>{
    if (document.hidden) { last=0; }
    else if (inView && parts && updateParts) { last=0; request(); }
  }, {signal: events.signal});
  const visObserver = new IntersectionObserver((entries)=>{
    inView = entries[0]?.isIntersecting ?? true;
    if (!inView) { last=0; }
    else if (!document.hidden && parts && updateParts) { last=0; request(); }
  }, { threshold: 0.01 });
  visObserver.observe(canvas);
  const observer=new ResizeObserver(resize);
  observer.observe(canvas);
  return {
    setMesh, setParts, invalidate:request, focus, zoomBy, resize,
    destroy() {
      if (disposed) return;
      disposed=true;
      events.abort();observer.disconnect();visObserver.disconnect();cancelAnimationFrame(raf);
      pointers.forEach((_,id)=>{if(canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id);});
      pointers.clear();
      canvas.style.touchAction=oldTouchAction;
      renderer?.dispose();
      mesh=renderer=undefined;
    }
  };
}

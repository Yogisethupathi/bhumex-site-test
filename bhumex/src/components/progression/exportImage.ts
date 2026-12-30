// Render exactly the visible map projection on transparency. The interface
// is a sibling of the artwork and is never drawn into the output.
function encode(surface: HTMLCanvasElement):Promise<Blob>{
 return new Promise((resolve,reject)=>surface.toBlob(b=>b?resolve(b):reject(new Error('PNG export unavailable')),'image/png'))
}
async function exportPlan(svg:SVGSVGElement){
 const copy=svg.cloneNode(true) as SVGSVGElement
 copy.querySelector('[data-targets]')?.remove()
 const photo=copy.querySelector('image')
 if(photo && !photo.href.baseVal.startsWith('data:')){
  const res=await fetch(photo.href.baseVal)
  if(!res.ok)throw Error('Aerial unavailable')
  const blob=await res.blob()
  const url=await new Promise<string>((res,rej)=>{const reader=new FileReader()
    reader.onload=()=>res(reader.result as string);reader.onerror=()=>rej(reader.error);reader.readAsDataURL(blob)})
  photo.setAttribute('href',url)
 }
 const {width,height}=svg.viewBox.baseVal
 const k=3600/Math.max(width,height)
 const surface=document.createElement('canvas')
 surface.width=Math.round(width*k);surface.height=Math.round(height*k)
 copy.setAttribute('width',String(surface.width));copy.setAttribute('height',String(surface.height))
 const xml=new XMLSerializer().serializeToString(copy)
 const url=URL.createObjectURL(new Blob([xml],{type:'image/svg+xml;charset=utf-8'}))
 try{
  const img=new Image();img.src=url;await img.decode()
  surface.getContext('2d')!.drawImage(img,0,0)
  return await encode(surface)
 }finally{URL.revokeObjectURL(url)}
}
// Match the projected lot outline and darken only opaque neighbouring
// geometry. Transparent pixels must stay transparent for design exports.
async function export3D(canvas:HTMLCanvasElement){
 const d=document.querySelector('#active-plot')?.getAttribute('d')
 const pins=document.querySelector<SVGSVGElement>('svg.pins')
 if(!d&&!pins)return encode(canvas)
 const surface=document.createElement('canvas')
 surface.width=canvas.width
 surface.height=canvas.height
 const ctx=surface.getContext('2d')!
 ctx.drawImage(canvas,0,0)
 ctx.scale(canvas.width/canvas.clientWidth,canvas.height/canvas.clientHeight)
 if(d){
  const outside=new Path2D(d)
  outside.rect(0,0,canvas.clientWidth,canvas.clientHeight)
  ctx.globalCompositeOperation='source-atop'
  ctx.fillStyle='rgba(7,25,28,.43)'
  ctx.fill(outside,'evenodd')
  ctx.globalCompositeOperation='source-over'
  const ring=new Path2D(d)
  ctx.lineJoin='round'
  ctx.lineWidth=5
  ctx.strokeStyle='#ffad31'
  ctx.stroke(ring)
  ctx.lineWidth=1.7
  ctx.strokeStyle='#fff8d2'
  ctx.stroke(ring)
 }
 // Render the same SVG badges at native canvas resolution.
 if(pins){
  const overlay=pins.cloneNode(true) as SVGSVGElement
  overlay.setAttribute('viewBox','0 0 '+canvas.clientWidth+' '+canvas.clientHeight)
  overlay.setAttribute('width',String(surface.width))
  overlay.setAttribute('height',String(surface.height))
  const xml=new XMLSerializer().serializeToString(overlay)
  const url=URL.createObjectURL(new Blob([xml],{type:'image/svg+xml;charset=utf-8'}))
  try{
   const img=new Image()
   img.src=url
   await img.decode()
   ctx.resetTransform()
   ctx.drawImage(img,0,0)
  }finally{URL.revokeObjectURL(url)}
 }
 return encode(surface)
}
export async function savePNG(name:string){
 const svg=document.querySelector<SVGSVGElement>('svg.artwork')
 const canvas=document.querySelector('canvas')
 if(!svg&&!canvas)throw Error('Map not ready')
 const file=svg?await exportPlan(svg):await export3D(canvas!)
 const a=document.createElement('a')
 a.download=name+'.png';a.href=URL.createObjectURL(file)
 document.body.appendChild(a);a.click();a.remove()
 setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}

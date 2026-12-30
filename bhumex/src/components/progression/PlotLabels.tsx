import type {Frame} from './engine'
import {sites,type Parcel,type Point} from './sites'

// All area values come from sites.ts. Coordinates only choose where the text goes.
const anchors:Point[][]=[
 [[779,419],[1009,418],[1254,419],[1465,430],[807,580],[1007,612],[1255,596],[1464,597],[813,762]],
 [[268,532],[457,548],[307,613],[270,690],[474,655],[477,802],[244,791],[279,453],[214,591]],
 [[413,353],[752,408],[484,486]],
 [[440,434],[710,473],[1041,550],[654,687],[694,923],[1000,826]]
]
const campusNames=['Academic NW','Academic NE','Research','Student life','Teaching','Residential','Innovation','Private land','Pond']
const shortName=(site:number,p:Parcel)=>{
 if(site===1)return campusNames[p.id-1]
 if(site===2)return ['West zone','East zone','Blue parcel'][p.id-1]||p.name
 return p.name
}
export function titleOf(p:Parcel){
 if(p.kind==='water')return 'Protected pond'
 if(p.kind==='private')return 'Private land'
 if(p.kind==='reserve')return p.name.replace('Marked ','').replace(/^./,x=>x.toUpperCase())+' '+String(p.id).padStart(2,'0')
 return p.name
}
export const acreage=(p:Parcel)=>p.acres!==undefined?p.acres+' '+(p.acres===1?'acre':'acres'):'Area unlisted'
export const caption=(p:Parcel)=>titleOf(p)+' · '+acreage(p)
export const markedPlots=(index:number)=>sites[index].plots.filter(p=>p.kind==='build'||p.acres!==undefined)

function badgeWidth(name:string,area:string){
 return Math.ceil(Math.max(78,name.length*7.25+21,area.length*6.6+19))
}

// Native SVG type and shapes also render in the transparent download.
function Badge({name,area,active=false}:{name:string,area:string,active?:boolean}){
 const w=badgeWidth(name,area)
 return <g textAnchor="middle" fontFamily="DM, Arial, sans-serif" fontWeight="700">
  <rect x={-w/2} y="-21" width={w} height="42" rx="10" fill={active?'#112528':'#12292a'} fillOpacity={active?'1':'.94'}
    stroke={active?'#ffd383':'#e4f6ea'} strokeOpacity={active?'1':'.34'} strokeWidth={active?1.45:1}/>
  <text x="0" y="-4" fontSize="13" fill="#fffef9">{name}</text>
  <text x="0" y="12" fontSize="12" fill="#ffdc91">{area}</text>
 </g>
}
export function PlanLabels({index,choose}:{index:number,choose:(id:number)=>void}){
 const base=[1.04,1.02,1.03,1.83][index]
 return <g data-labels={index} aria-hidden="true" pointerEvents="none">{markedPlots(index).map(p=>{
  const [x,y]=anchors[index][p.id-1]
  const scale=index===1&&p.id===2 ? .86 : base
  const callout=index===2&&p.id===3
  return <g data-lot={p.id} key={p.id} transform={'translate('+x+' '+y+') scale('+scale+')'}>
   {callout&&<path d="M0 6V27" stroke="#314a4a" strokeWidth="1.6"/>}
   <g transform={callout?'translate(0 46)':undefined}>
    <g className="plan-badge" pointerEvents="all" onClick={()=>choose(p.id)}><title>{caption(p)}</title><Badge name={shortName(index,p)} area={acreage(p)}/></g>
   </g>
  </g>
 })}</g>
}

export function ModelLabel({index,plot,active,choose}:{index:number,plot:Parcel,active:boolean,choose:(n:number)=>void}){
 const name=active?titleOf(plot):shortName(index,plot)
 const area=acreage(plot)
 return <g role="button" aria-label={caption(plot)} tabIndex={0} data-lot={plot.id} data-width={badgeWidth(name,area)}
   className="model-badge" onClick={()=>choose(plot.id)}
   onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose(plot.id)}}}>
  <title>{caption(plot)}</title>
  <path data-leader="" fill="none" stroke={active?'#ffcf71':'#f5f3db'} strokeWidth="1.3" strokeOpacity=".86"/>
  <Badge name={name} area={area} active={active}/>
 </g>
}
type Box={x:number,y:number,w:number,h:number}
const clamp=(n:number,lo:number,hi:number)=>Math.min(hi,Math.max(lo,n))
// Reproject the label group without touching the underlying 3D scene. If a
// camera angle crowds two badges together, use a short leader to the parcel.
export function layoutLabels(svg:SVGSVGElement,f:Frame,index:number,active:number,w:number,h:number,building:boolean,clean:boolean){
 const scale=active ? (w<540 ? .95 : 1.1) : w<480 ? .76 : w<770 ? .81 : w<1100||h<650 ? .90 : 1
 const bounds:Box[]=[]
 const wide=w>h&&h<=530
 const top=clean?8:wide?54:w<=760?116:Math.min(36,Math.max(17,w*.0215))+58
 const bottom=h-(clean?8:wide?54:w<=760?65:top)
 for(const element of Array.from(svg.children) as SVGGElement[]){
  const id=Number(element.dataset.lot)
  const plot=sites[index].plots.find(p=>p.id===id)!
  const width=Number(element.dataset.width)*scale,height=42*scale
  const coord=anchors[index][id-1]||plot.outline[0]
  const [cx,cz]=coord
  let pos=f.project(cx,building&&plot.kind==='build'?22:2,cz)
  if(active){
   // Keep the selected name above the projection, clear of its entrance.
   const ring=plot.outline.map(([x,z])=>f.project(x,0,z))
   const xs=ring.map(p=>p.x)
   const north=Math.min(...ring.map(p=>p.y))
   pos={x:clamp((Math.min(...xs)+Math.max(...xs))/2,width/2+8,w-width/2-8),y:Math.max(top+height/2+3,north-height/2-18)}
  }else if(building&&[2,5,1,2][index]===id){
   pos=f.project(cx,54,cz-25)
  }
  if(!active&&(pos.x<0||pos.x>w||pos.y<0||pos.y>h)){
   element.style.display='none'
   continue
  }
  element.style.display=''
  const y0=top+height/2+2,y1=bottom-height/2-2
  let x=0,y=0,best=Infinity
  for(const [dx,dy] of [[0,0],[0,-1],[0,1],[-1,0],[1,0],[-.6,-1],[.6,-1],[-.6,1],[.6,1],[0,2],[0,-2],[-1.15,-1],[1.15,1],[0,3],[0,-3]]){
   const v=clamp(pos.y+dy*(height+6),y0,y1)
   const byTools=!clean&&(w<=760&&!wide?v>h-251:Math.abs(v-h/2)<115)
   const u=clamp(pos.x+dx*(width+6),width/2+5,w-width/2-(byTools?(w<=760?62:84):6))
   let cost=Math.hypot(u-pos.x,v-pos.y)
   for(const b of bounds){
    const a=Math.max(0,(width+b.w)/2+4-Math.abs(b.x-u))
    const d=Math.max(0,(height+b.h)/2+4-Math.abs(b.y-v))
    cost+=a*d*4
   }
   if(cost<best){x=u;y=v;best=cost}
   if(!cost)break
  }
  bounds.push({x,y,w:width,h:height})
  const transform='translate('+x.toFixed(1)+' '+y.toFixed(1)+') scale('+scale+')'
  if(element.getAttribute('transform')!==transform)element.setAttribute('transform',transform)
  const length=Math.hypot(pos.x-x,pos.y-y)
  const path=!active&&length>height*.7?'M0 0L'+((pos.x-x)/scale).toFixed(1)+' '+((pos.y-y)/scale).toFixed(1):''
  const leader=element.firstElementChild?.nextElementSibling
  if(leader&&leader.getAttribute('d')!==path)leader.setAttribute('d',path)
 }
}

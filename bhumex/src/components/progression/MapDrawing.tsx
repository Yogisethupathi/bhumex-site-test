import {forwardRef, memo, useEffect, useImperativeHandle, useRef} from 'react'
import {sites, type Parcel, type Point} from './sites'
import {PlanLabels,caption} from './PlotLabels'
import {fieldLines} from './fieldLines'
import original from './site.json'

/** All ink in the plan is geometry. Keep paper furniture out of the map layer. */
const outline=(pts:Point[])=>'M'+pts.map(p=>p.join(',')).join('L')+'Z'
const line=(pts:Point[])=>'M'+pts.map(p=>p.join(',')).join('L')
const layouts=[[551,298,1054,710],[73,106,530,849],[211,150,1023,614],sites[3].bounds]
const acres=[[760,420],[1002,425],[1245,428],[1475,434],[809,580],[1009,614],[1250,596],[1470,585],[817,793]]
function Blend({x,y,w,h,fromX=x,fromY,sourceW=w,sourceH=h}:{x:number;y:number;w:number;h:number;fromX?:number;fromY:number;sourceW?:number;sourceH?:number}){
 // Feather inside a small local window. The source texture stays on this site.
 return <g transform={`translate(${x} ${y}) scale(${w} ${h})`}>
  <g mask="url(#feather)"><svg width={1} height={1} overflow="hidden" viewBox={[fromX,fromY,sourceW,sourceH].join(' ')} preserveAspectRatio="none"><use href="#aerial"/></svg></g>
 </g>
}
function Aerial(){
 // Window the original aerial onto its survey footprint. Cover printed callouts
 // with neighbouring ground texture, never copying a paper frame into the view.
 return <g clipPath="url(#landmass)" pointerEvents="none" opacity=".92">
  <defs>
   <linearGradient id="falloff"><stop stopColor="black"/><stop offset=".14" stopColor="white"/><stop offset=".86" stopColor="white"/><stop offset="1" stopColor="black"/></linearGradient>
   <linearGradient id="falloffY" href="#falloff" x2="0" y2="1"/>
   <mask id="featherX" maskUnits="userSpaceOnUse" x="0" y="0" width="1" height="1" maskContentUnits="userSpaceOnUse"><rect width="1" height="1" fill="url(#falloff)"/></mask>
   <mask id="feather" maskUnits="userSpaceOnUse" x="0" y="0" width="1" height="1" maskContentUnits="userSpaceOnUse"><rect width="1" height="1" fill="url(#falloffY)" mask="url(#featherX)"/></mask>
  </defs>
  <g filter="url(#land-colour)">
   <use href="#aerial"/>
   {acres.map(([x,y],i)=><Blend key={i} x={x-57} y={y-18} w={114} h={36} fromY={y-47} sourceH={31}/>)}
   <Blend x={1051} y={298} w={274} h={75} fromY={366} sourceH={42}/>
   <Blend x={634} y={331} w={89} h={69} fromX={767} fromY={353} sourceH={50}/>
   <Blend x={724} y={924} w={170} h={93} fromX={772} fromY={849} sourceW={81} sourceH={79}/>
  </g>
 </g>
}
function fillFor(index:number,p:Parcel){
 if(p.kind==='private')return 'url(#private)'
 if(p.kind==='water')return 'url(#water)'
 if(p.kind==='reserve')return p.id===3?'#527dde':p.name.includes('yellow')?'#f6d356':'#54c56a'
 if(index===1)return [1,2,6,7].includes(p.id)?'url(#sun)':'url(#ochre)'
 if(index===2)return p.id===1?'url(#sage)':'url(#mint)'
 if(index===3)return p.id<=2?'url(#sky)':p.id<=4?'url(#periwinkle)':'url(#mauve)'
 return ['#83ab63','#9dbb6e','#83a864'][p.id%3]
}
function Roads({index}:{index:number}){
 const site=sites[index]
 const roads:Point[][]=index===0?[[[740,323],[882,333],[875.5,843]],[[881,511],[1558,519.5]]]
  :index===1?[[[400,833],[400,441],[416,391],[370,382],[370,196]],[[230,123],[346,187],[483,217]],[[215,196],[370,196]],[[193,335],[370,335]],[[262,198],[263,419]],[[370,382],[370,421]]]
  :index===2?[...site.roads,[[590,561],[812,555],[882,567],[923,580],[971,594],[991,601],[1021,603]]]
  :site.roads
 const width=(i:number)=>index===1?(i===0?12:8):index===2&&i===3?5:index===3&&i===2?11.5:site.roadWidth
 const d=roads.map(line)
 return <g fill="none" strokeLinejoin="round" strokeLinecap="butt" pointerEvents="none" clipPath={index===0?'url(#landmass)':undefined}>
  {d.map((a,i)=><path key={i} d={a} stroke="#eee8c5" strokeWidth={width(i)+2}/>)}
  {d.map((a,i)=><path key={i} d={a} stroke="#3a4749" strokeWidth={width(i)}/>)}
  {d.map((a,i)=><path key={i} d={a} stroke="#f7f2ce" opacity=".86" strokeWidth={width(i)*.07} strokeDasharray={width(i)*.6+' '+width(i)*.58}/>)}
 </g>
}
function texture(index:number){
 // Read the original parcel positions. Small edge groves visually connect
 // survey and model views without covering the cadastral lines.
 let seed=index*4874+877
 function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const items:React.ReactElement[]=[]
 for(const p of sites[index].plots.filter(p=>p.kind==='build')){
  for(let a=0;a<p.outline.length;a++){
   const [x,z]=p.outline[a], [x1,z1]=p.outline[(a+1)%p.outline.length]
   const l=Math.hypot(x1-x,z1-z)
   const area=p.outline.reduce((v,[x,y],k)=>{const [u,w]=p.outline[(k+1)%p.outline.length];return v+x*w-u*y},0)
   const sign=area>0?1:-1
   for(let i=random()*26+7;i<l-7;i+=random()*32+24){
    if(random()<(index===2?.57:.28))continue
    const count=2+Math.floor(4*random())
    for(let k=0;k<count;k++){
     const radius=(index===0?5.5:index===2?2.45:index===3?6.7:3.2)*(.65+random()*.55),t=i+k*radius*1.18
     if(t>l-3)break
     const offset=sign*radius*(1.6+random()*1.7)
     const cx=x+((x1-x)*t-(z1-z)*offset)/l,cz=z+((z1-z)*t+(x1-x)*offset)/l
     items.push(<use key={items.length} href={'#leaf'+(k%3)} transform={'translate('+cx.toFixed(2)+' '+cz.toFixed(2)+') scale('+radius.toFixed(2)+')'}/>)
    }
   }
  }
 }
 return items
}
type Props={index:number;labels:boolean;trees:boolean;lines:boolean;onOpen:(id:number)=>void}
export const Artwork=memo(function Artwork({index,trees,lines,labels,onOpen}:Props){
 const site=sites[index],build=site.plots.filter(q=>q.kind==='build')
 const land=index===0?outline(original.outline as Point[]):build.map(q=>outline(q.outline)).join(' ')
 const stroke=index===0?2.2:index===1?1.5:index===3?3:1.25
 const treesSVG=trees?texture(index):null
 return <svg xmlns="http://www.w3.org/2000/svg" className="artwork" viewBox={layouts[index].join(' ')} preserveAspectRatio="xMidYMid meet" aria-label={site.name+' site plan'}>
  <defs>
   <clipPath id="landmass"><path d={land}/></clipPath>
   <clipPath id="fields">{build.map(p=><path key={p.id} d={outline(p.outline)}/>)}</clipPath>
   {index===0&&<image id="aerial" href={site.reference} width="1600" height="1131"/>}
   <filter id="land-colour" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
    <feColorMatrix values="1.93 -.20 -.2 0 -.72  .06 1.93 -.27 0 -.67 -.07 0 1.51 0 -.47 0 0 0 1 0"/>
   </filter>
   {([['sun','#f3e6a2','#d6dc86'],['ochre','#f8d382','#e2ac63'],['sage','#c6d999','#98bb7f'],['mint','#a2cc99','#7ab59c'],['water','#6ac9df','#2f96c8'],['private','#efac91','#dc8a78'],
     ['sky','#b8e6f5','#7db9dd'],['periwinkle','#c5caf7','#929fdd'],['mauve','#e9bddd','#c38dbd']] as string[][]).map(([name,a,b])=>
    <linearGradient id={name} key={name} x1="0" x2=".6" y1="0" y2="1"><stop stopColor={a}/><stop offset="1" stopColor={b}/></linearGradient>)}
   {index===3&&<pattern id="survey-hatch" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M2 0V9" stroke="#fff" strokeWidth="1.6" opacity=".22"/></pattern>}
   {['#326749','#438357','#5b9251'].map((color,i)=><g key={i} id={'leaf'+i}><ellipse cx=".55" cy=".55" rx="1.12" ry=".9" fill="#183b29" fillOpacity=".26"/><path d="M-1 0L-.65-.76 .16-1 .85-.53 1 .23 .45 1 -.53 .86Z" fill={color}/><path d="M-1 0L-.65-.76 .16-1 .47-.34 -.06 .4 -.53 .86Z" fill="#b2d667" fillOpacity=".58"/></g>)}
   <pattern id="protected" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(36)"><path stroke="#955143" strokeOpacity=".28" strokeWidth="2" d="M1 0V8"/></pattern>
  </defs>
  <g strokeLinejoin="round">
   {build.map(p=><path key={p.id} d={outline(p.outline)} fill={fillFor(index,p)} strokeWidth={index===1?1:0} stroke={fillFor(index,p)}/>)}
   {index===0&&<Aerial/>}
   {index===2&&<path clipPath="url(#fields)" d={fieldLines} fill="none" stroke="#456e55" strokeWidth=".85" opacity=".79"/>}
   {index===3&&<path d={land} fill="url(#survey-hatch)" pointerEvents="none"/>}
   <g clipPath="url(#fields)" pointerEvents="none">{treesSVG}</g>
   {lines&&build.map(p=><path key={p.id} d={outline(p.outline)} strokeWidth={stroke} stroke={index===1?'#b57642':index===3?'#f9faff':'#fff1c2'} fill="none"/>)}
   <Roads index={index}/>
   {site.plots.filter(p=>p.kind!=='build').map(p=><g key={p.id}><path d={outline(p.outline)} stroke={p.kind==='private'?'#bd7462':'#fff1c2'} strokeWidth={stroke} fill={fillFor(index,p)}/>{p.kind==='private'&&<path d={outline(p.outline)} fill="url(#protected)"/>}</g>)}
   {lines&&index===0&&<path d={land} stroke="#ffce76" strokeWidth="4.2" fill="none"/>}
   <g data-targets="true">{site.plots.map(p=><path key={p.id} data-id={p.id} d={outline(p.outline)} role="button" aria-label={caption(p)} tabIndex={0} className="site-parcel" fill="transparent"
      onClick={()=>onOpen(p.id)} onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onOpen(p.id)}}}><title>{caption(p)}</title></path>)}</g>
   {labels&&<PlanLabels index={index} choose={onOpen}/>}
  </g>
 </svg>
})
export type MapView={zoom:(factor:number)=>void;reset:()=>void}
export const SiteMap=forwardRef<MapView,Props>((props,ref)=>{
 const outer=useRef<HTMLDivElement>(null),inner=useRef<HTMLDivElement>(null)
 const t=useRef({x:0,y:0,k:1}),dragged=useRef(false),fingers=useRef(new Map<number,Point>())
 function apply(){
  const b=outer.current!.getBoundingClientRect(),s=t.current
  const m=(val:number,dim:number)=>Math.sign(val)*Math.min(Math.abs(val),dim*Math.max(0,s.k-1)/2)
  s.x=m(s.x,b.width);s.y=m(s.y,b.height)
  // Limit badge growth when zooming into the survey. PNG export
  // uses the full plan and the default SVG sizes.
  inner.current!.style.setProperty('--label-zoom',String(Math.min(1,1.5/s.k)))
  inner.current!.style.transform='translate('+s.x+'px,'+s.y+'px) scale('+s.k+')'
 }
 function zoom(f:number,x=0,y=0){const s=t.current,n=Math.max(.65,Math.min(8,s.k*f));s.x=x+(s.x-x)*n/s.k;s.y=y+(s.y-y)*n/s.k;s.k=n;apply()}
 function reset(){t.current={x:0,y:0,k:1};apply()}
 useImperativeHandle(ref,()=>({zoom,reset}))
 useEffect(()=>{
  const el=outer.current!
  const wheel=(e:WheelEvent)=>{e.preventDefault();const r=el.getBoundingClientRect();zoom(Math.exp(-Math.max(-180,Math.min(180,e.deltaY*(e.deltaMode===1?16:1)))*.002),e.clientX-r.x-r.width/2,e.clientY-r.y-r.height/2)}
  el.addEventListener('wheel',wheel,{passive:false})
  return ()=>el.removeEventListener('wheel',wheel)
 },[])
 const release=(e:React.PointerEvent)=>{fingers.current.delete(e.pointerId)}
 return <div ref={outer} className="map-viewport" onPointerDown={e=>{
  if(e.button!==0)return
  const f=fingers.current;dragged.current=!!f.size;f.set(e.pointerId,[e.clientX,e.clientY]);(e.target as Element).setPointerCapture(e.pointerId)
 }} onPointerMove={e=>{
  const f=fingers.current,p=f.get(e.pointerId);if(!p)return
  const dx=e.clientX-p[0],dy=e.clientY-p[1]
  if(!dragged.current&&Math.hypot(dx,dy)<5)return
  dragged.current=true
  if(f.size===2){const q=[...f.values()].find(a=>a!==p)!;zoom(Math.hypot(q[0]-e.clientX,q[1]-e.clientY)/Math.max(1,Math.hypot(q[0]-p[0],q[1]-p[1])))}
  t.current.x+=dx/f.size;t.current.y+=dy/f.size;f.set(e.pointerId,[e.clientX,e.clientY]);apply()
 }} onClickCapture={e=>{if(dragged.current&&e.detail)e.stopPropagation()}} onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release}>
  <div ref={inner} className="map-inner"><Artwork {...props}/></div>
 </div>
})

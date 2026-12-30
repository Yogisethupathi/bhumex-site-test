// A local 144 × 90 drawing grid makes both the entrance court and the roof
// details scale with the available pad. The wing heights are in model units.
type V = [number, number, number]
type RGB = [number, number, number]
interface Builder {
  box(x:number,z:number,w:number,d:number,y:number,h:number,color:RGB):void
  face(points:V[],color:RGB):void
}
const white:RGB=[248,249,241], ivory:RGB=[233,234,223], stone:RGB=[199,207,202]
const steel:RGB=[119,147,159], ink:RGB=[26,53,75], cobalt:RGB=[29,78,112]
const glass:RGB=[69,132,163], charcoal:RGB=[52,68,78], paving:RGB=[203,206,196]
const shades:RGB[]=[[37,82,115],[42,99,135],[44,106,141],[48,116,150],[34,79,112]]
const greens:RGB[]=[[51,115,80],[78,148,82],[114,165,78],[72,143,99]]
const sides=[-1,1]
const tau=2*Math.PI
const tone=(c:RGB,f:number)=>c.map(a=>Math.min(255,Math.round(a*f))) as RGB

export function landmark(b:Builder,x:number,z:number,w:number,d:number,siteIndex:number):void {
  const sx=w/144,sz=d/90
  const accent:RGB=([[42,112,143],[204,111,66],[189,145,74],[38,165,158]] as RGB[])[siteIndex] || cobalt
  function box(cx:number,cz:number,width:number,depth:number,y:number,h:number,c:RGB) {
    b.box(x+sx*cx,z+sz*cz,sx*width,sz*depth,y,h,c)
  }
  function face(v:V[],c:RGB) {
    b.face(v.map(([u,h,r])=>[x+sx*u,h,z+sz*r]),c)
  }
  function flat(cx:number,cz:number,width:number,depth:number,y:number,c:RGB){
    const a=cx-width/2,r=cx+width/2,f=cz-depth/2,s=cz+depth/2
    face([[a,y,f],[r,y,f],[r,y,s],[a,y,s]],c)
  }
  function ring(cx:number,cz:number,y:number,rx:number,rz:number,n=12):V[] {
    return Array.from({length:n},(_,i)=>[cx+rx*Math.cos(i*tau/n),y,cz+rz*Math.sin(i*tau/n)] as V)
  }
  function drum(cx:number,cz:number,y:number,r:number,h:number,c:RGB,n=12) {
    const top=ring(cx,cz,y+h,r,r,n),low=ring(cx,cz,y,r,r,n)
    for(let i=0;i<n;i++) {
      const k=(i+1)%n
      face([low[i],low[k],top[k],top[i]],tone(c,.78+.16*Math.cos(tau*(i+.5)/n+1)))
    }
    face(top,c)
  }
  function hedge(cx:number,cz:number,length:number) {
    box(cx,cz,length,3.4,.41,.7,stone)
    box(cx,cz,length-.4,3.1,1.11,1.16,greens[0])
    const count=Math.max(2,Math.round(length/3)),step=(length-2.8)/(count-1)
    for(let i=0;i<count;i++){
      const tx=cx-length/2+1.4+i*step
      const outline=ring(tx,cz,2.15,1.57,1.57,6)
      const tip:V=[tx-.22,3.45+(i%3)*.28,cz-.15]
      for(let j=0;j<6;j++) face([outline[j],outline[(j+1)%6],tip],tone(greens[(i+1)%4],j<3?.86:1.06))
    }
  }
  function car(tx:number,tz:number,color:RGB) {
    flat(tx+.52,tz+.6,3.56,6.92,.54,[53,63,66])
    box(tx,tz,3.04,6.65,.59,1.28,color)
    box(tx,tz-.19,2.84,3.57,1.87,.94,ink)
    box(tx,tz-.29,2.78,2.7,2.81,.14,color)
    for(const s of sides) {
      box(tx+s*1.52,tz-1.83,.27,1.18,.51,.97,charcoal)
      box(tx+s*1.52,tz+1.92,.27,1.18,.51,.97,charcoal)
      flat(tx+s*.96,tz+3.05,.72,.35,1.89,white)
    }
  }
  // Pavement, recessed gardens, and the arrival lane with two parking banks.
  flat(1,1.3,140,86,.082,[111,140,82])
  box(0,0,137,84,.1,.24,paving)
  flat(0,0,135,82,.355,[173,184,178])
  flat(0,-6,130,66,.367,[193,201,192])
  flat(0,31.9,134,18.2,.395,[85,100,106])
  flat(0,33,18,22,.415,ivory)
  flat(0,33,12,22,.44,[192,199,191])
  for(const s of sides){
    const colors:RGB[]=[white,[180,84,62],[39,86,131],[233,188,84],[149,172,179],ivory]
    for(let i=0;i<=8;i++) {
      const tx=(15.3+i*5.78)*s
      flat(tx,27.27,.25,7.83,.47,[220,225,211])
      if(i<8 && (i+siteIndex+(s===1?1:0))%4!==0) car(tx+2.89*s,27.32,colors[(i+siteIndex+(s===1?2:0))%6])
    }
    for(let i=0;i<6;i++)flat((15.5+i*8.65)*s,36.4,4.13,.3,.47,ivory)
    flat(s*63.55,29.8,5.83,14,.43,stone)
    for(let i=0;i<3;i++)hedge(s*63.55,25.7+i*4,5)
    hedge(s*39.3,20,40)
    hedge(s*39.3,-36.1,40)
  }

  function shadow(cx:number,cz:number,width:number,depth:number,height:number) {
    const a=cx-width/2,r=cx+width/2,t=cz-depth/2,f=cz+depth/2
    for(const layer of [0,1,2]){
      const mx=Math.min(68-r,height*(.21-.055*layer)),mz=Math.min(17.8-f,height*(.17-.04*layer)),y=.45+.009*layer
      face([[a,y,t],[r,y,t],[r+mx,y,t+mz],[r+mx,y,f+mz],[a+mx,y,f+mz],[a,y,f]],([ [164,174,166],[138,154,154],[122,138,143] ] as RGB[])[layer])
    }
  }
  // Window walls are flat shaded panes set behind a projecting white frame.
  function wing(cx:number,cz:number,width:number,depth:number,floors:number,style:'office'|'atrium'|'screen'='office',plinth=1) {
    const floor=6.2,top=plinth+floors*floor
    const atrium=style==='atrium',screen=style==='screen'
    const a=cx-width/2,r=cx+width/2,t=cz-depth/2,f=cz+depth/2
    if(plinth<2)shadow(cx,cz,width,depth,top)
    box(cx,cz,width+.8,depth+.8,plinth-.54,.57,steel)
    box(cx,cz,width,depth,plinth,top-plinth,ink)
    for(const side of sides)for(const alongZ of [false,true]){
      const length=alongZ?depth:width
      const start=alongZ?t:a
      const plane=(alongZ?cx:cz)+side*((alongZ?width:depth)/2+.07)
      const count=Math.max(2,Math.round(length/(atrium?4.2:6.1)))
      const span=(length-1.5)/count
      function point(u:number,y:number,offset=0):V{
        return alongZ?[plane+side*offset,y,u]:[u,y,plane+side*offset]
      }
      function pane(left:number,right:number,y0:number,y1:number,c:RGB,o=0){
        face([point(left,y0,o),point(right,y0,o),point(right,y1,o),point(left,y1,o)],c)
      }
      for(let i=0;i<count;i++) {
        const lo=start+.75+i*span,hi=lo+span-.22
        const toneIndex=(i+(side===1?1:0)+(alongZ?2:0))%shades.length
        const tint=shades[toneIndex]
        pane(lo,hi,plinth+.25,top-.1,alongZ?tone(tint,.87):tint)
        // Wide diagonal sky reflections are continuous across adjacent panes.
        const y0=plinth+(top-plinth)*(.13+.41*i/count),y1=y0+.41*(top-plinth)/count
        face([point(lo,y0,.023),point(hi,y1,.023),point(hi,y1+.22*(top-plinth),.023),point(lo,y0+.22*(top-plinth),.023)],tone(tint,1.23))
        if(!atrium && (i===0||i%2===1||screen)) {
          const spanWidth=screen?.58:.78
          if(alongZ)box(plane,lo,.74,spanWidth,plinth,top-plinth,ivory)
          else box(lo,plane,spanWidth,.74,plinth,top-plinth,white)
        }
      }
      for(let i=1;i<floors;i++){
        const y=plinth+floor*i
        pane(start+.46,start+length-.46,y-.77,y+.02,ink,.05)
        if(atrium)pane(start+.45,start+length-.45,y-.17,y+.08,steel,.09)
      }
    }
    for(const xx of [a,r])for(const zz of [t,f])box(xx,zz,1.38,1.38,plinth,top-plinth,white)
    for(let i=1;i<floors;i++)if(!atrium) {
      const layer=screen&&i%2===1
      box(cx,cz,width+(layer?2.64:1.22),depth+(layer?2.64:1.22),plinth+i*floor-.63,layer?1.23:.94,white)
    }
    if(atrium) {
      for(const s of sides) {
        box(cx+s*(width/2-.46),f+.4,1.9,1.68,plinth,top-plinth,white)
        box(cx+s*(width/2-1.68),f+.6,.53,.68,plinth,top-plinth,accent)
      }
    }
    box(cx,cz,width+1,depth+1,top-.61,.7,accent)
    box(cx,cz,width+2.16,depth+2.16,top+.09,1.23,white)
    flat(cx,cz,width-.8,depth-.8,top+1.34,stone)
    flat(cx+.34,cz+.34,width-1.6,depth-1.6,top+1.37,[209,218,213])
    return top+1.4
  }

  function chiller(cx:number,cz:number,y:number,n:number) {
    const width=4.9*n+1
    flat(cx+.87,cz+.93,width+.9,6,y+.03,[131,149,151])
    box(cx,cz,width,5.6,y+.055,2.51,[171,190,194])
    box(cx,cz,width+.27,5.8,y+2.565,.32,white)
    for(let j=0;j<n;j++) {
      const ax=cx+(j-(n-1)/2)*4.9
      face(ring(ax,cz,y+2.91,2,2,8),charcoal)
      face(ring(ax,cz,y+2.94,1.37,1.37,8),steel)
      face(ring(ax,cz,y+2.965,.61,.61,6),charcoal)
    }
  }
  function solar(cx:number,cz:number,y:number,count:number,rows:number) {
    const length=count*4.6
    for(let i=0;i<rows;i++){
      const p=cz+3.8*(i-(rows-1)/2)
      flat(cx+.64,p+.51,length,3.2,y+.08,steel)
      for(let j=0;j<count;j++){
        const u=cx-length/2+j*4.6
        face([[u,y+1.2,p-1.54],[u+4.32,y+1.2,p-1.54],[u+4.32,y+.36,p+1.54],[u,y+.36,p+1.54]],j%2?cobalt:[44,91,131])
      }
    }
  }
  function crown(cx:number,cz:number,y:number,width:number,depth:number) {
    flat(cx+1.3,cz+1.59,width+1.4,depth+.95,y+.04,steel)
    box(cx,cz,width,depth,y+.12,3.36,[216,226,224])
    box(cx,cz,width+.71,depth+.71,y+3.48,.42,white)
    for(let i=0;i<4;i++)flat(cx+(i-1.5)*width*.207,cz,width*.165,depth*.77,y+3.94,[97,147,167])
  }

  // Fit the buildings around a common entrance axis. Keeping it at +Z lets
  // individual parcel viewers start from the same bearing as the site model.
  let facadeZ=12
  switch(siteIndex) {
    case 0: {
      // Production headquarters with symmetrical end pavilions, glazed link
      // blocks and a double-height curtain wall at the recessed lobby.
      for(const s of sides) {
        const link=wing(s*29,-10.5,24.8,29,4)
        const top=wing(s*50,-11.4,17,43.6,5,'screen')
        chiller(s*50,-21,top,2)
        solar(s*50,-4,top,3,4)
        crown(s*29,-11,link,12,5)
        box(s*44,10.86,4,1.67,1,30.98,white)
        box(s*44,11.73,1.6,.24,4,24.6,ink)
      }
      const top=wing(0,-8.4,33.8,40.8,6,'atrium')
      crown(0,-10,top,19,13)
      chiller(0,-22,top,3)
      break
    }
    case 1: {
      // An academic quadrangle with paired classroom wings, low galleries
      // and a lantern over the library reading room.
      for(const s of sides) {
        const link=wing(s*29.25,-18,27.8,23.2,3)
        const top=wing(s*51.2,-10,16,46,4)
        solar(s*51.2,-10,top,3,6)
        crown(s*29.25,-18,link,17,5)
        box(s*29,-5.2,26.8,3.6,7.4,.87,ivory)
        for(let m=0;m<4;m++)box(s*(19+m*7),-3.95,1.12,1.12,.37,7.04,white)
        hedge(s*29,10.6,15)
        hedge(s*29,3.2,15)
      }
      facadeZ=8
      const top=wing(0,-11,31,38,5,'atrium')
      wing(0,-12,19.2,19,1,'screen',top)
      drum(0,-12,top+7.59,6.2,1.9,cobalt,12)
      drum(0,-12,top+9.49,6.73,.7,white,12)
      break
    }
    case 2: {
      // Two offset commercial towers and an inhabited bridge above the lobby.
      const lobby=wing(0,-6.5,36,37,4,'atrium')
      crown(1,-1,lobby,19,9)
      const tall=wing(-34,-11,31,41.2,8,'office')
      box(-45,10,4.1,1.5,1,49.2,white)
      crown(-34,-16,tall,18,12)
      chiller(-34,0,tall,3)
      const east=wing(32.6,-16,28.6,32,6,'screen')
      solar(32.6,-14,east,4,5)
      wing(0,-18.2,40,11.3,1,'atrium',lobby+5)
      const annex=wing(47.5,7,22,12.7,3)
      chiller(47.5,7,annex,3)
      for(const tx of [-54,55])hedge(tx,-34,7)
      break
    }
    default: {
      // A research campus with broad roof gardens and a faceted rotunda.
      for(const s of sides) {
        const top=wing(s*37,-15.5,42,33,3,'screen')
        const tower=wing(s*44,-19.2,23,21,3,'atrium',top)
        chiller(s*44,-22,tower,3)
        solar(s*44,-14,tower,3,1)
        const side=wing(s*44,7.3,23,11.3,2,'office')
        crown(s*44,7.3,side,12,4)
        box(s*23,-13.4,8.5,19.8,top+.05,.45,greens[1])
        for(const v of [-19,-13,-7])box(s*23,v,7.4,1.5,top+.5,1.3,greens[0])
      }
      const y=wing(0,-22,31.52,19,5)
      chiller(0,-26,y,3)
      const floorHeight=6.35,R=16.7
      shadow(0,-3.3,2*R,2*R,45)
      drum(0,-3.3,.86,R,44.45,[55,131,165],16)
      for (let j=0;j<16;j++) {
        const ang=tau*j/16
        box(R*Math.cos(ang),R*Math.sin(ang)-3.3,.59,.6,.86,44.45,ivory)
      }
      for(let i=0;i<=7;i++)drum(0,-3.3,.75+i*floorHeight,R+1.04,i===7?1.55:.87,white,16)
      drum(0,-3.3,46.78,14.86,.28,steel,16)
      drum(0,-3.3,47.06,11.02,.71,ivory,16)
      drum(0,-3.3,47.77,9.65,1.5,glass,16)
      drum(0,-3.3,49.27,7.82,.45,white,16)
      facadeZ=13.4
      break
    }
  }

  // Portico, shaded glazing, low stone steps, flanking planters, and drop-off.
  const archWidth=siteIndex===1 ? 23:20
  const front=facadeZ+7.5
  for(let step=0;step<4;step++){
    box(0,front+1-step*.95,archWidth+2.4,1.2,.43,.21*(step+1),ivory)
  }
  box(0,facadeZ+2.65,archWidth+1.95,5.45,.4,.87,stone)
  box(0,facadeZ,11.8,1.12,1.25,5.43,ink)
  for(const u of [-3.85,0,3.85])box(u,facadeZ+.67,3.48,.34,1.31,4.52,glass)
  for(const s of sides) {
    box(s*(archWidth/2-1.16),front-1.21,1.27,1.2,.4,7.63,white)
    box(s*(archWidth/2-1.16),front-1.21,1.7,1.69,.4,.79,stone)
    box(s*14.7,facadeZ+4.2,4.48,7.84,.35,.62,white)
    box(s*14.7,facadeZ+4.2,4.15,7.46,.97,1.51,greens[1])
  }
  box(0,facadeZ+3.73,archWidth,8.32,7.89,.65,accent)
  box(0,facadeZ+3.73,archWidth+.42,8.46,8.54,.66,white)
  for(let i=-2;i<=2;i++)flat(i*3.28,facadeZ+3.7,3.07,6.33,9.26,[144,190,202])
  for(let i=-2;i<=2;i++)flat(i*2.53,36.7,1.28,7.86,.49,white)
}

'use client'

import { useStore } from '@/store'
import { TYPE_CONFIG, DNA_LABELS, DNA_KEYS, getSimilar, getDifferent } from '@/lib/wines'
import { Wine } from '@/types'
import { useEffect, useRef, useState } from 'react'

function RadarChart({ wine, color }: { wine: Wine; color: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return
    const ctx = canvas.getContext('2d'); if (!ctx) return
    const dp = window.devicePixelRatio || 1
    const W = canvas.offsetWidth, H = 190
    canvas.width = W*dp; canvas.height = H*dp; ctx.scale(dp,dp)
    const cx=W/2,cy=H/2,R=68,n=12
    const order=[0,5,6,7,8,9,10,11,3,2,1,4]
    const vals=order.map(d=>wine.dna[DNA_KEYS[d]]/10)
    const lbls=order.map(d=>DNA_LABELS[DNA_KEYS[d]])
    ctx.clearRect(0,0,W,H)
    for(let r=1;r<=4;r++){const ri=R*r/4;ctx.beginPath();for(let i=0;i<n;i++){const a=(i/n)*Math.PI*2-Math.PI/2;i===0?ctx.moveTo(cx+Math.cos(a)*ri,cy+Math.sin(a)*ri):ctx.lineTo(cx+Math.cos(a)*ri,cy+Math.sin(a)*ri)}ctx.closePath();ctx.strokeStyle=`rgba(168,114,58,${r===4?.14:.05})`;ctx.lineWidth=.7;ctx.stroke()}
    for(let i=0;i<n;i++){const a=(i/n)*Math.PI*2-Math.PI/2;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R);ctx.strokeStyle='rgba(168,114,58,.07)';ctx.lineWidth=.6;ctx.stroke();ctx.font='7px Montserrat,sans-serif';ctx.fillStyle='rgba(232,220,200,.32)';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(lbls[i],cx+Math.cos(a)*(R+16),cy+Math.sin(a)*(R+16))}
    ctx.beginPath();for(let i=0;i<n;i++){const a=(i/n)*Math.PI*2-Math.PI/2,r2=vals[i]*R;i===0?ctx.moveTo(cx+Math.cos(a)*r2,cy+Math.sin(a)*r2):ctx.lineTo(cx+Math.cos(a)*r2,cy+Math.sin(a)*r2)}ctx.closePath();ctx.fillStyle=color+'22';ctx.fill();ctx.strokeStyle=color;ctx.lineWidth=1.5;ctx.stroke()
    for(let i=0;i<n;i++){const a=(i/n)*Math.PI*2-Math.PI/2,r2=vals[i]*R;ctx.beginPath();ctx.arc(cx+Math.cos(a)*r2,cy+Math.sin(a)*r2,2.5,0,Math.PI*2);ctx.fillStyle=color;ctx.fill()}
  },[wine,color])
  return <canvas ref={ref} style={{width:'100%',height:190,display:'block'}}/>
}

function SimilarItem({wine,score,dim,onClick}:{wine:Wine;score:number;dim?:boolean;onClick:()=>void}){
  const [hov,setHov]=useState(false)
  const config=TYPE_CONFIG[wine.type]
  return(
    <button onClick={onClick} onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)} style={{width:'100%',display:'flex',alignItems:'center',gap:10,padding:'10px 12px',borderRadius:8,border:`1px solid rgba(168,114,58,${hov?.25:.1})`,background:`rgba(168,114,58,${hov?.09:.04})`,cursor:'pointer',transition:'all .18s',textAlign:'left'}}>
      <div style={{width:7,height:7,borderRadius:'50%',background:config.color,flexShrink:0}}/>
      <div style={{flex:1,minWidth:0}}>
        <div style={{fontSize:11,color:'#E8DCC8',whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{wine.name}</div>
        <div style={{fontSize:9,color:'rgba(232,220,200,.3)'}}>{wine.winery}</div>
      </div>
      <div style={{fontSize:11,color:dim?'rgba(232,220,200,.28)':config.color,flexShrink:0}}>{score}%</div>
    </button>
  )
}

function Sec({title,children}:{title:string;children:React.ReactNode}){
  return(
    <div style={{marginTop:20}}>
      <div style={{fontSize:8,letterSpacing:'.18em',textTransform:'uppercase',color:'#A8723A',marginBottom:9,paddingBottom:5,borderBottom:'1px solid rgba(168,114,58,.13)'}}>{title}</div>
      {children}
    </div>
  )
}

export function WinePanel(){
  const selectedWine=useStore(s=>s.selectedWine)
  const wines=useStore(s=>s.wines)
  const selectWine=useStore(s=>s.selectWine)
  const [visible,setVisible]=useState(false)
  const [displayed,setDisplayed]=useState<Wine|null>(null)

  useEffect(()=>{
    if(selectedWine){setDisplayed(selectedWine);setTimeout(()=>setVisible(true),10)}
    else{setVisible(false);setTimeout(()=>setDisplayed(null),420)}
  },[selectedWine])

  if(!displayed) return null
  const wine=displayed
  const config=TYPE_CONFIG[wine.type]
  const similar=getSimilar(wine,wines,4)
  const different=getDifferent(wine,wines,3)

  return(
    <div style={{position:'fixed',right:0,top:0,bottom:0,width:360,zIndex:50,background:'rgba(5,3,10,0.97)',borderLeft:'1px solid rgba(168,114,58,0.14)',backdropFilter:'blur(30px)',transform:visible?'translateX(0)':'translateX(100%)',transition:'transform 0.42s cubic-bezier(0.25,0.1,0.25,1)'}}>
      <div style={{height:'100%',overflowY:'auto',padding:'72px 26px 40px',scrollbarWidth:'thin',scrollbarColor:'rgba(168,114,58,.2) transparent'}}>
        <button onClick={()=>selectWine(null)} style={{position:'absolute',top:18,right:18,width:30,height:30,borderRadius:'50%',background:'none',border:'1px solid rgba(168,114,58,.22)',color:'rgba(232,220,200,.45)',cursor:'pointer',fontSize:12,display:'flex',alignItems:'center',justifyContent:'center'}}
          onMouseEnter={e=>{(e.currentTarget as any).style.borderColor='#A8723A';(e.currentTarget as any).style.color='#E8DCC8'}}
          onMouseLeave={e=>{(e.currentTarget as any).style.borderColor='rgba(168,114,58,.22)';(e.currentTarget as any).style.color='rgba(232,220,200,.45)'}}>✕</button>
        <div style={{display:'inline-block',marginBottom:12,fontSize:8,letterSpacing:'.15em',textTransform:'uppercase',padding:'3px 10px',borderRadius:20,background:config.color+'18',color:config.color,border:`1px solid ${config.color}44`}}>{config.label} · {wine.varietal}</div>
        <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:28,fontWeight:300,color:'#E8DCC8',lineHeight:1.15,marginBottom:4}}>{wine.name}</h2>
        <div style={{fontSize:10,letterSpacing:'.1em',textTransform:'uppercase',color:'rgba(201,160,96,.65)',marginBottom:2}}>{wine.winery}</div>
        <div style={{fontSize:11,color:'rgba(232,220,200,.3)'}}>{wine.region} · {wine.vintage}</div>
        <div style={{marginTop:20}}><RadarChart wine={wine} color={config.color}/></div>
        <Sec title="Notas de Cata"><p style={{fontSize:12,lineHeight:1.72,color:'rgba(232,220,200,.55)'}}>{wine.description}</p></Sec>
        <Sec title="Datos">
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:7}}>
            {[['Precio',`USD ${wine.price}`,true],['Temperatura',wine.temp,false],['Añada',String(wine.vintage),false],['Varietal',wine.varietal,false]].map(([l,v,g])=>(
              <div key={String(l)} style={{background:'rgba(168,114,58,.05)',border:'1px solid rgba(168,114,58,.1)',borderRadius:8,padding:'9px 11px'}}>
                <div style={{fontSize:8,textTransform:'uppercase',letterSpacing:'.1em',color:'rgba(232,220,200,.28)',marginBottom:2}}>{l}</div>
                <div style={{fontSize:13,color:g?'#C9A060':'#E8DCC8',fontWeight:300}}>{v}</div>
              </div>
            ))}
          </div>
        </Sec>
        <Sec title="Maridaje"><div style={{display:'flex',flexWrap:'wrap',gap:5}}>{wine.pairings.map(p=><span key={p} style={{fontSize:9,padding:'4px 10px',borderRadius:20,background:'rgba(168,114,58,.07)',border:'1px solid rgba(168,114,58,.16)',color:'rgba(232,220,200,.55)'}}>{p}</span>)}</div></Sec>
        <Sec title="Vinos Similares"><div style={{display:'flex',flexDirection:'column',gap:5}}>{similar.map(({wine:w,score})=><SimilarItem key={w.id} wine={w} score={score} onClick={()=>selectWine(w)}/>)}</div></Sec>
        <Sec title="Muy Distintos"><div style={{display:'flex',flexDirection:'column',gap:5}}>{different.map(({wine:w,score})=><SimilarItem key={w.id} wine={w} score={score} dim onClick={()=>selectWine(w)}/>)}</div></Sec>
      </div>
    </div>
  )
}

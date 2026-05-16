'use client'

import { useStore } from '@/store'
import { SEMANTIC_VIEWS, TYPE_CONFIG } from '@/lib/wines'
import { SemanticView } from '@/types'

export function Header() {
  const activeView   = useStore(s => s.activeView)
  const setView      = useStore(s => s.setView)
  const filterType   = useStore(s => s.filterType)
  const setFilter    = useStore(s => s.setFilterType)
  const selectedWine = useStore(s => s.selectedWine)

  return (
    <>
      <header style={{ position:'fixed', top:0, left:0, right:0, zIndex:40, display:'flex', alignItems:'center', justifyContent:'space-between', height:56, padding:'0 28px', background:'linear-gradient(to bottom,rgba(5,3,10,.97) 0%,transparent 100%)', paddingRight: selectedWine ? 388 : 28, transition:'padding-right 0.4s cubic-bezier(0.25,0.1,0.25,1)' }}>
        <div>
          <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:22, fontWeight:300, letterSpacing:'.2em', color:'#E8DCC8' }}>
            Vinum <span style={{color:'#A8723A'}}>Nexus</span>
          </div>
          <div style={{ fontSize:8, letterSpacing:'.28em', textTransform:'uppercase', color:'rgba(232,220,200,.25)', marginTop:-1 }}>
            Universo enológico relacional
          </div>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:6 }}>
          {[{id:'all',label:'Todos'}, ...Object.entries(TYPE_CONFIG).map(([id,{label}])=>({id,label}))].map(({id,label})=>(
            <button key={id} onClick={()=>setFilter(id)} style={{ fontFamily:"'Montserrat',sans-serif", fontSize:9, letterSpacing:'.1em', textTransform:'uppercase', padding:'5px 12px', borderRadius:99, border:`1px solid ${filterType===id?((TYPE_CONFIG as any)[id]?.color||'#A8723A')+'55':'rgba(168,114,58,.15)'}`, background: filterType===id?`${(TYPE_CONFIG as any)[id]?.color||'#A8723A'}20`:'none', color: filterType===id?((TYPE_CONFIG as any)[id]?.color||'#C9A060'):'rgba(232,220,200,.38)', cursor:'pointer' }}>
              {label}
            </button>
          ))}
        </div>
      </header>

      <div style={{ position:'fixed', bottom:32, left:'50%', transform: selectedWine ? 'translateX(calc(-50% - 180px))' : 'translateX(-50%)', transition:'transform 0.4s cubic-bezier(0.25,0.1,0.25,1)', zIndex:40, display:'flex', gap:5, background:'rgba(5,3,10,.75)', backdropFilter:'blur(20px)', border:'1px solid rgba(168,114,58,.18)', borderRadius:40, padding:'6px 8px' }}>
        {SEMANTIC_VIEWS.map(v=>(
          <button key={v.id} onClick={()=>setView(v.id as SemanticView)} style={{ fontFamily:"'Montserrat',sans-serif", fontSize:9, letterSpacing:'.1em', textTransform:'uppercase', padding:'6px 13px', borderRadius:30, border: activeView===v.id?`1px solid ${v.tint}55`:'1px solid transparent', background: activeView===v.id?`${v.tint}22`:'none', color: activeView===v.id?v.tint:'rgba(232,220,200,.38)', cursor:'pointer', whiteSpace:'nowrap' }}>
            {v.label}
          </button>
        ))}
      </div>

      <div style={{ position:'fixed', left:22, bottom:34, zIndex:40, display:'flex', flexDirection:'column', gap:6, opacity: selectedWine?0:1, transition:'opacity .3s' }}>
        {Object.entries(TYPE_CONFIG).map(([type,{color,label}])=>(
          <div key={type} style={{ display:'flex', alignItems:'center', gap:7, fontSize:9, color:'rgba(232,220,200,.38)' }}>
            <div style={{ width:7, height:7, borderRadius:'50%', background:color }}/>
            {label}
          </div>
        ))}
      </div>
    </>
  )
}

'use client'

import dynamic from 'next/dynamic'
import { Header } from '@/components/ui/Header'
import { WinePanel } from '@/components/ui/WinePanel'
import { useStore } from '@/store'

const WineUniverse = dynamic(
  () => import('@/components/3d/WineUniverse').then(m => ({ default: m.WineUniverse })),
  { ssr: false, loading: () => (
    <div style={{ position:'fixed', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:12, background:'#05030A' }}>
      <div style={{ fontFamily:'Georgia,serif', fontSize:48, fontWeight:300, letterSpacing:'.2em', color:'#E8DCC8' }}>Vinum <span style={{color:'#A8723A'}}>Nexus</span></div>
      <div style={{ fontSize:9, letterSpacing:'.28em', textTransform:'uppercase', color:'rgba(232,220,200,.22)' }}>Iniciando universo</div>
    </div>
  )}
)

export default function Home() {
  const selectedWine = useStore(s => s.selectedWine)
  return (
    <main style={{ position:'fixed', inset:0, background:'#05030A' }}>
      <div style={{ position:'absolute', inset:0, right: selectedWine ? 360 : 0, transition:'right 0.4s cubic-bezier(0.25,0.1,0.25,1)' }}>
        <WineUniverse />
      </div>
      <Header />
      <WinePanel />
    </main>
  )
}

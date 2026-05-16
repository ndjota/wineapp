'use client'

import { Suspense, useCallback, useRef, useEffect } from 'react'
import { Canvas, useThree, useFrame } from '@react-three/fiber'
import { OrbitControls, Preload, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import { useStore } from '@/store'
import { WineBottle } from './WineBottle'
import { WineEdges } from './WineEdges'
import { StarField } from './StarField'
import { TYPE_CONFIG } from '@/lib/wines'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'

function DynamicAtmosphere() {
  const { scene } = useThree()
  const activeView = useStore(s => s.activeView)
  const selectedWine = useStore(s => s.selectedWine)
  const fogColor = useRef(new THREE.Color('#06040C'))
  const target = useRef(new THREE.Color('#06040C'))
  const viewColors: Record<string, string> = {
    universe:'#08061A', freshness:'#04080F', structure:'#150408', complexity:'#0A0418', aromatic:'#04140A',
  }
  useEffect(() => { scene.fog = new THREE.FogExp2(fogColor.current, 0.036) }, [scene])
  useFrame(() => {
    const tc = selectedWine
      ? new THREE.Color(TYPE_CONFIG[selectedWine.type]?.glow || '#06040C').multiplyScalar(0.4)
      : new THREE.Color(viewColors[activeView] || '#08061A')
    target.current.copy(tc)
    fogColor.current.lerp(target.current, 0.01)
    if (scene.fog instanceof THREE.FogExp2) scene.fog.color.copy(fogColor.current)
  })
  return null
}

function CameraTracker() {
  const { camera } = useThree()
  const setCameraAngle = useStore(s => s.setCameraAngle)
  useFrame(() => {
    const dir = new THREE.Vector3()
    camera.getWorldDirection(dir)
    setCameraAngle([Math.atan2(dir.x, dir.z), Math.asin(dir.y)])
  })
  return null
}

function SmartCamera({ controlsRef }: { controlsRef: React.RefObject<OrbitControlsImpl | null> }) {
  const selectedWine = useStore(s => s.selectedWine)
  const nodes = useStore(s => s.nodes)
  const lastInteract = useRef(Date.now())
  const targetPos = useRef(new THREE.Vector3(0, 0.5, 5.5))
  const targetLook = useRef(new THREE.Vector3(0, 0, 0))
  const { camera } = useThree()

  useEffect(() => {
    const reset = () => { lastInteract.current = Date.now() }
    window.addEventListener('mousedown', reset)
    window.addEventListener('touchstart', reset)
    return () => {
      window.removeEventListener('mousedown', reset)
      window.removeEventListener('touchstart', reset)
    }
  }, [])

  useEffect(() => {
    if (selectedWine) {
      const node = nodes.find(n => n.id === selectedWine.id)
      if (node) {
        const [x, y, z] = node.position
        targetPos.current.set(x + 0.4, y + 0.15, z + 2.6)
        targetLook.current.set(x, y, z)
      }
    } else {
      targetPos.current.set(0, 0.5, 5.5)
      targetLook.current.set(0, 0, 0)
    }
  }, [selectedWine, nodes])

  useFrame(() => {
    if (!controlsRef.current) return
    const idle = !selectedWine && Date.now() - lastInteract.current > 5000
    if (selectedWine) {
      camera.position.lerp(targetPos.current, 0.038)
      controlsRef.current.target.lerp(targetLook.current, 0.038)
      controlsRef.current.autoRotate = false
    } else if (idle) {
      controlsRef.current.autoRotate = true
      controlsRef.current.autoRotateSpeed = 0.22
    } else {
      controlsRef.current.autoRotate = false
    }
    controlsRef.current.update()
  })
  return null
}

function SpaceDust() {
  const geoRef = useRef<THREE.BufferGeometry | null>(null)
  const matRef = useRef<THREE.ShaderMaterial | null>(null)

  useEffect(() => {
    const count = 220
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i*3]   = (Math.random()-0.5)*15
      pos[i*3+1] = (Math.random()-0.5)*10
      pos[i*3+2] = (Math.random()-0.5)*12
    }
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
    geoRef.current = g

    matRef.current = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: `uniform float uTime;void main(){vec3 p=position;p.y+=sin(uTime*.28+position.x*1.8)*.07;p.x+=cos(uTime*.18+position.z*1.3)*.05;vec4 mv=modelViewMatrix*vec4(p,1.);gl_PointSize=1.5*(160./-mv.z);gl_Position=projectionMatrix*mv;}`,
      fragmentShader: `void main(){float d=length(gl_PointCoord-.5);float a=exp(-d*7.)*.32;gl_FragColor=vec4(.78,.68,.48,a);}`,
      transparent:true, depthWrite:false, blending:THREE.AdditiveBlending,
    })
  }, [])

  useFrame(s => {
    if (matRef.current) matRef.current.uniforms.uTime.value = s.clock.elapsedTime
  })

  if (!geoRef.current || !matRef.current) return null
  return <points geometry={geoRef.current} material={matRef.current} />
}

function Scene() {
  const nodes        = useStore(s => s.nodes)
  const edges        = useStore(s => s.edges)
  const selectedWine = useStore(s => s.selectedWine)
  const hoveredId    = useStore(s => s.hoveredWineId)
  const filterType   = useStore(s => s.filterType)
  const selectWine   = useStore(s => s.selectWine)
  const hoverWine    = useStore(s => s.hoverWine)
  const controlsRef  = useRef<OrbitControlsImpl>(null)

  const handleClick = useCallback((wine: any) => {
    selectWine(selectedWine?.id === wine.id ? null : wine)
  }, [selectWine, selectedWine])

  return (
    <>
      <CameraTracker />
      <DynamicAtmosphere />
      <SmartCamera controlsRef={controlsRef} />

      <OrbitControls
        ref={controlsRef}
        enableDamping dampingFactor={0.04}
        rotateSpeed={0.42} zoomSpeed={0.65}
        minDistance={1.0} maxDistance={14}
        enablePan={false}
      />

      <ambientLight intensity={0.04} color="#100A1A" />
      <pointLight position={[0,4,2]}   intensity={0.5}  color="#C9A060" distance={16} decay={2}/>
      <pointLight position={[-4,-2,3]} intensity={0.18} color="#1A3A7A" distance={12} decay={2}/>
      <pointLight position={[4,2,-3]}  intensity={0.12} color="#7A1A2A" distance={10} decay={2}/>

      <StarField />
      <SpaceDust />
      <Sparkles count={35} scale={9} size={0.35} speed={0.08} opacity={0.07} color="#C9A060"/>

      <WineEdges
        nodes={nodes} edges={edges}
        selectedId={selectedWine?.id || null}
        hoveredId={hoveredId}
        filterType={filterType}
      />

      {nodes.map(node => (
        <WineBottle
          key={node.id} wine={node} position={node.position}
          isSelected={selectedWine?.id === node.id}
          isHovered={hoveredId === node.id}
          isFiltered={filterType !== 'all' && node.type !== filterType}
          onClick={() => handleClick(node)}
          onHover={hoverWine}
        />
      ))}

      <Preload all />
    </>
  )
}

export function WineUniverse() {
  return (
    <Canvas
      camera={{ position:[0, 0.5, 5.5], fov:56, near:0.05, far:120 }}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.2,
        alpha: false,
        powerPreference: 'high-performance',
      }}
      style={{ background:'#05030A' }}
      dpr={[1, 2]}
    >
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </Canvas>
  )
}

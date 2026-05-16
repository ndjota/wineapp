'use client'

import { useRef, useCallback } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Wine } from '@/types'
import { TYPE_CONFIG } from '@/lib/wines'

interface Props {
  wine: Wine
  position: [number, number, number]
  isSelected: boolean
  isHovered: boolean
  isFiltered: boolean
  onClick: () => void
  onHover: (id: string | null) => void
}

export function WineBottle({ wine, position, isSelected, isHovered, isFiltered, onClick, onHover }: Props) {
  const groupRef = useRef<THREE.Group>(null)
  const coreRef = useRef<THREE.Mesh>(null)
  const config = TYPE_CONFIG[wine.type]
  const priceNorm = (wine.price - 20) / 110
  const nodeSize = 0.04 + priceNorm * 0.048

  useFrame((state) => {
    if (!groupRef.current || !coreRef.current) return
    const t = state.clock.elapsedTime
    const ts = isSelected ? 1.5 : isHovered ? 1.2 : isFiltered ? 0.35 : 1.0
    const cs = groupRef.current.scale.x
    groupRef.current.scale.setScalar(cs + (ts - cs) * 0.1)
    if (!isSelected) {
      groupRef.current.position.y = position[1] + Math.sin(t * 0.55 + position[0] * 2.1) * 0.018
    } else {
      groupRef.current.position.y += (position[1] - groupRef.current.position.y) * 0.08
    }
  })

  const handleClick = useCallback((e: any) => { e.stopPropagation(); onClick() }, [onClick])
  const handleOver = useCallback((e: any) => { e.stopPropagation(); onHover(wine.id); document.body.style.cursor = 'pointer' }, [wine.id, onHover])
  const handleOut = useCallback(() => { onHover(null); document.body.style.cursor = 'auto' }, [onHover])

  return (
    <group ref={groupRef} position={position} onClick={handleClick} onPointerOver={handleOver} onPointerOut={handleOut}>
      <mesh ref={coreRef}>
        <sphereGeometry args={[nodeSize, 18, 18]} />
        <meshBasicMaterial color={isFiltered ? '#111' : config.color} transparent opacity={isFiltered ? 0.08 : 1} />
      </mesh>
      <mesh>
        <sphereGeometry args={[nodeSize * 4, 12, 12]} />
        <meshBasicMaterial color={config.color} transparent opacity={isSelected ? 0.16 : isHovered ? 0.09 : isFiltered ? 0.0 : 0.032} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      {isSelected && (
        <mesh>
          <sphereGeometry args={[nodeSize * 1.9, 18, 18]} />
          <meshBasicMaterial color={config.color} transparent opacity={0.28} depthWrite={false} blending={THREE.AdditiveBlending} />
        </mesh>
      )}
    </group>
  )
}
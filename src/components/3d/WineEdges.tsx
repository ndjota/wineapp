'use client'

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { WineNode, WineEdge } from '@/types'
import { TYPE_CONFIG } from '@/lib/wines'

interface Props {
  nodes: WineNode[]
  edges: WineEdge[]
  selectedId: string | null
  hoveredId: string | null
  filterType: string
}

export function WineEdges({ nodes, edges, selectedId, hoveredId, filterType }: Props) {
  const selRef = useRef<THREE.LineSegments>(null)
  const bgRef  = useRef<THREE.LineSegments>(null)

  const nodeMap = useMemo(() => {
    const m = new Map<string, WineNode>()
    nodes.forEach(n => m.set(n.id, n))
    return m
  }, [nodes])

  const { bgGeo, selGeo, hovGeo } = useMemo(() => {
    const bgPos: number[]  = [], bgCol: number[]  = []
    const selPos: number[] = [], selCol: number[] = []
    const hovPos: number[] = [], hovCol: number[] = []

    for (const edge of edges) {
      const a = nodeMap.get(edge.source)
      const b = nodeMap.get(edge.target)
      if (!a || !b) continue
      const aVis = filterType === 'all' || a.type === filterType
      const bVis = filterType === 'all' || b.type === filterType
      if (!aVis && !bVis) continue
      const [ax, ay, az] = a.position
      const [bx, by, bz] = b.position
      const ca = new THREE.Color(TYPE_CONFIG[a.type]?.color || '#888')
      const cb = new THREE.Color(TYPE_CONFIG[b.type]?.color || '#888')
      const mid = ca.clone().lerp(cb, 0.5)
      const isSel = selectedId && (a.id === selectedId || b.id === selectedId)
      const isHov = !isSel && hoveredId && (a.id === hoveredId || b.id === hoveredId)
      if (isSel) {
        const brightness = 0.5 + (edge.similarity / 100) * 0.5
        const lineColor = edge.similarity > 72
          ? new THREE.Color('#C9A060').lerp(mid, 1 - edge.similarity / 100)
          : mid.clone()
        lineColor.multiplyScalar(brightness)
        selPos.push(ax, ay, az, bx, by, bz)
        selCol.push(lineColor.r, lineColor.g, lineColor.b, lineColor.r, lineColor.g, lineColor.b)
      } else if (isHov) {
        hovPos.push(ax, ay, az, bx, by, bz)
        hovCol.push(mid.r, mid.g, mid.b, mid.r, mid.g, mid.b)
      } else {
        const dim = mid.clone().multiplyScalar(edge.similarity / 100 * 0.45)
        bgPos.push(ax, ay, az, bx, by, bz)
        bgCol.push(dim.r, dim.g, dim.b, dim.r, dim.g, dim.b)
      }
    }

    const make = (pos: number[], col: number[]) => {
      const g = new THREE.BufferGeometry()
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
      g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3))
      return g
    }
    return { bgGeo: make(bgPos, bgCol), selGeo: make(selPos, selCol), hovGeo: make(hovPos, hovCol) }
  }, [nodes, edges, selectedId, hoveredId, filterType, nodeMap])

  useFrame((state) => {
    if (selRef.current) {
      const pulse = Math.sin(state.clock.elapsedTime * 1.8) * 0.08 + 0.92
      ;(selRef.current.material as THREE.LineBasicMaterial).opacity = selectedId ? 0.85 * pulse : 0
    }
    if (bgRef.current) {
      const targetOp = selectedId ? 0.06 : 0.2
      const mat = bgRef.current.material as THREE.LineBasicMaterial
      mat.opacity += (targetOp - mat.opacity) * 0.05
    }
  })

  return (
    <group>
      <lineSegments ref={bgRef} geometry={bgGeo}>
        <lineBasicMaterial vertexColors transparent opacity={0.2} depthWrite={false} />
      </lineSegments>
      <lineSegments geometry={hovGeo}>
        <lineBasicMaterial vertexColors transparent opacity={0.5} depthWrite={false} />
      </lineSegments>
      <lineSegments ref={selRef} geometry={selGeo}>
        <lineBasicMaterial vertexColors transparent opacity={0.85} depthWrite={false} />
      </lineSegments>
    </group>
  )
}
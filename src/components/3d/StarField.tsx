'use client'

import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export function StarField() {
  const starsRef = useRef<THREE.Points>(null)

  const { geometry, material } = useMemo(() => {
    const count = 800
    const positions = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    const starColors = new Float32Array(count * 3)
    const palette = [
      new THREE.Color('#E8DCC8'),
      new THREE.Color('#C9A060'),
      new THREE.Color('#A8C4E8'),
      new THREE.Color('#D4A8C4'),
    ]
    for (let i = 0; i < count; i++) {
      const r = 8 + Math.random() * 12
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      positions[i*3]   = r * Math.sin(phi) * Math.cos(theta)
      positions[i*3+1] = r * Math.sin(phi) * Math.sin(theta)
      positions[i*3+2] = r * Math.cos(phi)
      sizes[i] = 0.5 + Math.random() * 2.5
      const c = palette[Math.floor(Math.random() * palette.length)]
      starColors[i*3] = c.r; starColors[i*3+1] = c.g; starColors[i*3+2] = c.b
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    geo.setAttribute('size', new THREE.Float32BufferAttribute(sizes, 1))
    geo.setAttribute('starColor', new THREE.Float32BufferAttribute(starColors, 3))

    const mat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: `
        attribute float size;
        attribute vec3 starColor;
        uniform float uTime;
        varying vec3 vColor;
        void main() {
          vColor = starColor;
          float twinkle = sin(uTime * 1.5 + position.x * 3.0 + position.y * 2.0) * 0.4 + 0.6;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * twinkle * (200.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          float alpha = exp(-d * 6.0);
          gl_FragColor = vec4(vColor, alpha * 0.85);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    return { geometry: geo, material: mat }
  }, [])

  useFrame((state) => {
    material.uniforms.uTime.value = state.clock.elapsedTime
    if (starsRef.current) starsRef.current.rotation.y = state.clock.elapsedTime * 0.008
  })

  return (
    <group>
      <points ref={starsRef} geometry={geometry} material={material} />
      {([[-3,1,-5,'#3D0E1E',6],[4,-1,-6,'#0D1A3D',5],[0,3,-4,'#1A0D2E',4]] as any[]).map(([x,y,z,c,s],i) => (
        <mesh key={i} position={[x,y,z]}>
          <sphereGeometry args={[s,8,8]} />
          <meshBasicMaterial color={c} transparent opacity={0.06} depthWrite={false} side={THREE.BackSide} />
        </mesh>
      ))}
    </group>
  )
}

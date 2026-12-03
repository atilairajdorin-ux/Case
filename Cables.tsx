import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Vec3 } from '../../data/hardware'
import { Part } from '../Part'
import { Cable } from '../helpers'
import { anim } from '../anim'

const off = (p: Vec3, dy: number, dz = 0): Vec3 => [p[0], p[1] + dy, p[2] + dz]

/** Braided power + data cables. Fade out during the exploded view. */
export function Cables() {
  const group = useRef<THREE.Group>(null)
  const white = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#eef0f6', roughness: 0.75, transparent: true }),
    [],
  )
  const black = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#16161d', roughness: 0.8, transparent: true }),
    [],
  )

  useFrame(() => {
    const o = 1 - Math.min(1, anim.explode * 2.2)
    white.opacity = o
    black.opacity = o
    if (group.current) group.current.visible = o > 0.01
  })

  // 24-pin ATX: five parallel strands fanning out along the board edge
  const atx = [0, 1, 2, 3, 4].map((i) => {
    const d = (i - 2) * 0.27
    const base: Vec3[] = [
      [0.5, 0.6, -0.6],
      [0.55, 0.7, -0.2],
      [0.65, 1.5, 0.15],
      [0.95, 2.2, 0.8],
      [1.2, 2.9, 0.83],
      [1.3, 3.5, 0.72],
    ]
    const w = [0, 0, 0.1, 0.4, 0.8, 1]
    return base.map((p, k) => off(p, d * w[k]))
  })

  const epsBase: Vec3[] = [
    [0.2, 0.8, -0.6],
    [0.45, 1.5, 0.1],
    [1.0, 2.3, 0.9],
    [1.2, 4.0, 0.95],
    [1.25, 5.3, 0.4],
    [1.3, 5.45, -1.0],
    [1.29, 5.2, -1.85],
  ]
  const eps: Vec3[][] = [-0.05, 0.05].map((d) => epsBase.map((p, k) => off(p, d, k > 4 ? d : 0)))

  const gpu: Vec3[] = [
    [-0.2, 0.75, -0.62],
    [-0.2, 1.4, 0.1],
    [-0.35, 2.0, 0.75],
    [-0.4, 2.8, 0.7],
    [-0.38, 3.0, 0.2],
    [-0.3, 3.0, -0.3],
    [-0.2, 3.0, -0.58],
  ]

  const sataPower: Vec3[] = [
    [0.0, 0.7, -0.62],
    [0.1, 1.4, 0.1],
    [0.55, 1.65, 0.6],
    [0.43, 1.85, 0.74],
  ]
  const sataData: Vec3[] = [
    [0.38, 1.75, 0.74],
    [0.6, 2.0, 0.95],
    [1.0, 2.5, 0.92],
    [1.3, 2.9, 0.68],
  ]

  return (
    <Part id="cables">
      <group ref={group}>
        {atx.map((pts, i) => (
          <Cable key={'a' + i} points={pts} radius={0.04} material={white} />
        ))}
        {eps.map((pts, i) => (
          <Cable key={'e' + i} points={pts} radius={0.04} material={white} />
        ))}
        <Cable points={gpu} radius={0.075} material={white} />
        <Cable points={sataPower} radius={0.03} material={black} />
        <Cable points={sataData} radius={0.025} material={black} />
      </group>
    </Part>
  )
}

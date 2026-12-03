import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Part } from '../Part'
import { B, Instanced, grid } from '../helpers'
import { M, rgb } from '../materials'
import { GPU_Y } from '../layout'
import { noRaycast } from '../anim'

const bladeGeo = new THREE.BoxGeometry(0.42, 0.08, 0.012)

function DownFan({ z }: { z: number }) {
  const r = useRef<THREE.Group>(null)
  useFrame((_, dt) => {
    if (r.current) r.current.rotation.y += dt * 12
  })
  return (
    <group position={[0, -0.205, z]}>
      <mesh material={M.black} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.55, 0.55, 0.012, 32]} />
      </mesh>
      <group ref={r}>
        {Array.from({ length: 11 }).map((_, i) => (
          <group key={i} rotation={[0, (i / 11) * Math.PI * 2, 0]}>
            <mesh geometry={bladeGeo} material={M.gun} position={[0.28, -0.01, 0]} rotation={[0, 0, 0.4]} />
          </group>
        ))}
        <mesh material={M.silver} position={[0, -0.01, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.02, 20]} />
        </mesh>
      </group>
    </group>
  )
}

/** NVIDIA RTX PRO 6000 Blackwell Workstation Edition (dual-slot, flow-through). */
export function Gpu() {
  const vents = useMemo(() => grid('yz', 0, 0, 0, 1, -1.35, 1.35, 28), [])
  const bracketHoles = useMemo(() => grid('yz', 0, -0.12, 0.12, 3, -0.55, 0.55, 6), [])

  return (
    <Part id="gpu">
      <group position={[0.575, GPU_Y, -1.13]}>
        {/* main shroud */}
        <B s={[1.3, 0.4, 3.0]} m={M.matte} />
        {/* glass-facing edge: brushed silver frame + vents */}
        <B p={[-0.665, 0, 0]} s={[0.04, 0.41, 3.04]} m={M.silver} />
        <group position={[-0.69, 0, 0]}>
          <Instanced positions={vents.map(([_x, y, z]) => [0, y, z] as [number, number, number])} size={[0.012, 0.26, 0.045]} material={M.black} />
        </group>
        {/* backplate (top face) */}
        <B p={[0, 0.205, 0]} s={[1.3, 0.012, 3.0]} m={M.gun} />
        {/* green accents + lit logo bar */}
        <mesh position={[-0.692, 0.14, 1.2]} material={M.green} raycast={noRaycast}>
          <boxGeometry args={[0.006, 0.03, 0.8]} />
        </mesh>
        <mesh position={[-0.692, -0.14, 1.2]} material={M.green} raycast={noRaycast}>
          <boxGeometry args={[0.006, 0.03, 0.8]} />
        </mesh>
        <mesh position={[-0.7, 0, 1.2]} material={rgb(1)} raycast={noRaycast}>
          <boxGeometry args={[0.004, 0.05, 0.5]} />
        </mesh>
        {/* 12V-2x6 connector */}
        <B p={[-0.74, 0, 0.55]} s={[0.12, 0.22, 0.3]} m={M.black} />
        {/* flow-through fan on the bottom face */}
        <DownFan z={-0.9} />
        <DownFan z={0.7} />
        {/* gold fingers into PCIe slot */}
        <B p={[0.67, 0, -1.2]} s={[0.04, 0.06, 0.85]} m={M.gold} cast={false} />
        {/* I/O bracket (rear) */}
        <B p={[0, 0, -1.52]} s={[1.3, 0.4, 0.025]} m={M.silver} />
        <group position={[0, 0, -1.535]}>
          <Instanced positions={bracketHoles.map(([_x, y, z]) => [z * 0.9, y, 0] as [number, number, number])} size={[0.18, 0.07, 0.01]} material={M.black} />
        </group>
      </group>
    </Part>
  )
}

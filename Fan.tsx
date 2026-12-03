import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Vec3 } from '../../data/hardware'
import { B } from '../helpers'
import { M, rgb } from '../materials'
import { noRaycast } from '../anim'

const BLADES = 9
const bladeGeo = new THREE.BoxGeometry(0.5, 0.2, 0.014)
const ringGeo = new THREE.TorusGeometry(0.53, 0.022, 8, 48)
const innerRingGeo = new THREE.TorusGeometry(0.3, 0.015, 8, 40)
const hubGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.06, 32)
const lcdGeo = new THREE.CircleGeometry(0.19, 32)

interface FanProps {
  position?: Vec3
  rotation?: Vec3
  /** Lian Li wireless LCD hub */
  lcd?: boolean
  slot?: number
  speed?: number
}

/** 120 mm fan. Local axis = +Z (air flows along Z). */
export function Fan({ position = [0, 0, 0], rotation = [0, 0, 0], lcd = false, slot = 0, speed = 8 }: FanProps) {
  const rotor = useRef<THREE.Group>(null)
  const blades = useMemo(() => Array.from({ length: BLADES }, (_, i) => (i / BLADES) * Math.PI * 2), [])

  useFrame((_, dt) => {
    if (rotor.current) rotor.current.rotation.z += dt * speed
  })

  return (
    <group position={position} rotation={rotation}>
      {/* frame: four rails + corner blocks */}
      <B p={[0, 0.56, 0]} s={[1.2, 0.08, 0.25]} m={M.white} />
      <B p={[0, -0.56, 0]} s={[1.2, 0.08, 0.25]} m={M.white} />
      <B p={[0.56, 0, 0]} s={[0.08, 1.04, 0.25]} m={M.white} />
      <B p={[-0.56, 0, 0]} s={[0.08, 1.04, 0.25]} m={M.white} />
      {/* inner shroud ring (white, thin) */}
      <mesh position={[0, 0, 0.09]} material={M.whiteSoft} raycast={noRaycast}>
        <torusGeometry args={[0.575, 0.03, 6, 48]} />
      </mesh>
      {/* ARGB light rings (front + back faces) */}
      <mesh geometry={ringGeo} material={rgb(slot)} position={[0, 0, 0.125]} raycast={noRaycast} />
      <mesh geometry={ringGeo} material={rgb(slot + 3)} position={[0, 0, -0.125]} raycast={noRaycast} />
      <mesh geometry={innerRingGeo} material={rgb(slot + 1)} position={[0, 0, 0.03]} raycast={noRaycast} />
      {/* infinity edge strips */}
      <B p={[0, 0.605, 0]} s={[1.0, 0.012, 0.2]} m={M.white} cast={false} />
      <mesh position={[0, 0.5, 0.125]} material={rgb(slot + 2)} raycast={noRaycast}>
        <boxGeometry args={[0.9, 0.012, 0.004]} />
      </mesh>
      <mesh position={[0, -0.5, 0.125]} material={rgb(slot + 2)} raycast={noRaycast}>
        <boxGeometry args={[0.9, 0.012, 0.004]} />
      </mesh>
      {/* spinning rotor */}
      <group ref={rotor}>
        {blades.map((a, i) => (
          <group key={i} rotation={[0, 0, a]}>
            <mesh geometry={bladeGeo} material={M.whiteGloss} position={[0.38, 0, 0]} rotation={[0.55, 0, 0]} castShadow />
          </group>
        ))}
        <mesh geometry={hubGeo} material={M.white} rotation={[Math.PI / 2, 0, 0]} />
        {lcd && (
          <>
            <mesh geometry={lcdGeo} material={M.screenDark} position={[0, 0, 0.036]} />
            <mesh geometry={lcdGeo} material={rgb(slot + 4)} position={[0, 0, 0.0365]} scale={[0.72, 0.72, 1]} />
            <mesh geometry={lcdGeo} material={M.screenDark} position={[0, 0, 0.037]} scale={[0.5, 0.5, 1]} />
          </>
        )}
      </group>
      {/* motor hub cap for non-LCD fans */}
      {!lcd && (
        <mesh position={[0, 0, 0.04]} material={rgb(slot + 4)} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.09, 0.09, 0.02, 20]} />
        </mesh>
      )}
    </group>
  )
}

import { useMemo } from 'react'
import { Part } from '../Part'
import { B, Instanced, grid } from '../helpers'
import { M, rgb } from '../materials'

/** ASUS ROG THOR 1600T2 in the basement. */
export function Psu() {
  const ports = useMemo(() => grid('xy', 0, -0.55, 0.55, 5, -0.28, 0.28, 3), [])
  return (
    <Part id="psu">
      <group position={[0, 0.55, -1.65]}>
        <B s={[1.5, 0.86, 2.0]} m={M.black} />
        {/* side label + OLED power display (visible through the smoked window) */}
        <B p={[-0.752, 0, 0]} s={[0.004, 0.7, 1.7]} m={M.gun} cast={false} />
        <B p={[-0.756, 0.12, 0.3]} s={[0.004, 0.2, 0.7]} m={M.screenDark} cast={false} />
        <mesh position={[-0.759, 0.12, 0.3]} material={rgb(7)}>
          <boxGeometry args={[0.002, 0.1, 0.5]} />
        </mesh>
        <mesh position={[-0.758, -0.15, -0.3]} material={M.red}>
          <boxGeometry args={[0.002, 0.04, 0.8]} />
        </mesh>
        <mesh position={[-0.758, -0.25, -0.3]} material={rgb(4)}>
          <boxGeometry args={[0.002, 0.02, 0.5]} />
        </mesh>
        {/* modular front face */}
        <B p={[0, 0, 1.01]} s={[1.4, 0.8, 0.02]} m={M.gun} cast={false} />
        <group position={[0, 0, 1.025]}>
          <Instanced positions={ports} size={[0.18, 0.12, 0.012]} material={M.black} />
        </group>
        {/* rear fan grill */}
        <B p={[0, 0, -1.01]} s={[1.4, 0.8, 0.02]} m={M.matte} cast={false} />
      </group>
    </Part>
  )
}

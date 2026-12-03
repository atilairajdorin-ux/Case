import { Part } from '../Part'
import { B } from '../helpers'
import { M, rgb } from '../materials'
import { BX, RAM_Z } from '../layout'

/** 4 × G.Skill Trident Z5 Neo RGB modules. */
export function Ram() {
  const cx = BX - 0.08 - 0.22
  return (
    <Part id="ram">
      {RAM_Z.map((z, i) => (
        <group key={i} position={[cx, 4.2, z]}>
          <B s={[0.44, 1.33, 0.085]} m={M.black} />
          {/* angular top spreader */}
          <B p={[-0.2, 0, 0]} s={[0.06, 1.33, 0.1]} m={M.gun} />
          <B p={[-0.05, 0.62, 0]} s={[0.3, 0.06, 0.095]} m={M.silver} cast={false} />
          <B p={[-0.05, -0.55, 0]} s={[0.3, 0.04, 0.095]} m={M.silver} cast={false} />
          {/* RGB light bar */}
          <mesh position={[-0.232, 0, 0]} material={rgb(i * 2)}>
            <boxGeometry args={[0.01, 1.18, 0.05]} />
          </mesh>
        </group>
      ))}
    </Part>
  )
}

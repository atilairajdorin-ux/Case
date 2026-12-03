import { Part } from '../Part'
import { B, Cable } from '../helpers'
import { M, rgb } from '../materials'
import { Fan } from './Fan'

const RAD = { x: 0.15, y: 6.0, z: 0.3 }

/** TRYX PANORAMA SE 360 AIO: LCD pump head, hoses, 360 mm radiator, 3 ARGB fans. */
export function Cooler() {
  return (
    <Part id="cooler">
      {/* pump head on the CPU */}
      <group position={[0.9, 4.35, -1.15]}>
        <B s={[0.5, 0.95, 0.95]} m={M.white} />
        <B p={[-0.255, 0, 0]} s={[0.012, 0.85, 0.85]} m={M.screenDark} />
        <mesh position={[-0.263, 0, 0]} material={rgb(2)}>
          <boxGeometry args={[0.004, 0.7, 0.7]} />
        </mesh>
        <mesh position={[-0.266, 0, 0]} material={M.screenDark}>
          <boxGeometry args={[0.004, 0.55, 0.55]} />
        </mesh>
        <mesh position={[-0.272, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={rgb(5)}>
          <torusGeometry args={[0.24, 0.012, 6, 40]} />
        </mesh>
        {/* hose ports */}
        <mesh position={[-0.02, 0.5, -0.17]} material={M.chrome}>
          <cylinderGeometry args={[0.1, 0.1, 0.1, 16]} />
        </mesh>
        <mesh position={[-0.02, 0.5, 0.17]} material={M.chrome}>
          <cylinderGeometry args={[0.1, 0.1, 0.1, 16]} />
        </mesh>
      </group>

      {/* hoses */}
      <Cable
        material={M.whiteSoft}
        radius={0.085}
        points={[
          [0.88, 4.9, -1.32],
          [0.72, 5.35, -1.45],
          [0.45, 5.78, -1.6],
          [0.3, 5.98, -1.72],
        ]}
      />
      <Cable
        material={M.whiteSoft}
        radius={0.085}
        points={[
          [0.88, 4.9, -0.98],
          [0.6, 5.3, -1.2],
          [0.25, 5.75, -1.55],
          [0.0, 5.98, -1.72],
        ]}
      />

      {/* radiator */}
      <group position={[RAD.x, RAD.y, RAD.z]}>
        <B s={[1.2, 0.27, 3.6]} m={M.white} />
        <B p={[0, 0, -1.82]} s={[1.24, 0.3, 0.3]} m={M.whiteGloss} />
        <B p={[0, 0, 1.82]} s={[1.24, 0.3, 0.3]} m={M.whiteGloss} />
        <B p={[0, -0.138, 0]} s={[1.0, 0.01, 3.2]} m={M.matte} cast={false} />
        <mesh position={[0, 0.145, 0]} material={rgb(3)}>
          <boxGeometry args={[0.7, 0.006, 0.02]} />
        </mesh>
      </group>

      {/* three ARGB radiator fans (blowing down into the case) */}
      {[-0.9, 0.3, 1.5].map((z, i) => (
        <Fan key={i} position={[RAD.x, 5.74, z]} rotation={[-Math.PI / 2, 0, 0]} slot={i * 2 + 1} speed={10} />
      ))}
    </Part>
  )
}

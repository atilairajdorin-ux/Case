import { Part } from '../Part'
import { B } from '../helpers'
import { M, rgb } from '../materials'
import { BX } from '../layout'

/** Sabrent Rocket 4 Plus 8TB — M.2 2280 with heatsink, under the CPU. */
export function Nvme() {
  return (
    <Part id="nvme">
      <group position={[BX - 0.05, 3.5, -1.15]}>
        <B s={[0.012, 0.22, 0.8]} m={M.pcb} />
        {[-0.25, 0, 0.25].map((z) => (
          <B key={z} p={[-0.02, 0, z]} s={[0.02, 0.14, 0.14]} m={M.black} cast={false} />
        ))}
        {/* heatsink shield */}
        <B p={[-0.09, 0, 0]} s={[0.1, 0.3, 0.92]} m={M.gun} />
        {Array.from({ length: 9 }).map((_, i) => (
          <B key={i} p={[-0.155, 0, -0.38 + i * 0.095]} s={[0.03, 0.3, 0.035]} m={M.silver} cast={false} />
        ))}
        <mesh position={[-0.172, 0, 0]} material={rgb(6)}>
          <boxGeometry args={[0.004, 0.02, 0.8]} />
        </mesh>
      </group>
    </Part>
  )
}

/** Mushkin Source HC 16TB 2.5" SATA SSD standing on the PSU shroud. */
export function Sata() {
  return (
    <Part id="ssd">
      <group position={[0.4, 1.77, 1.25]}>
        {/* tray */}
        <B p={[0, -0.38, 0]} s={[0.35, 0.04, 1.15]} m={M.whiteSoft} />
        {/* drive */}
        <B s={[0.07, 0.7, 1.0]} m={M.silver} />
        <B p={[-0.036, 0, 0]} s={[0.004, 0.55, 0.8]} m={M.black} cast={false} />
        <mesh position={[-0.039, 0.18, 0]} material={M.red}>
          <boxGeometry args={[0.002, 0.04, 0.6]} />
        </mesh>
        {/* SATA connectors (rear end) */}
        <B p={[0, -0.18, -0.54]} s={[0.05, 0.12, 0.08]} m={M.black} cast={false} />
        <B p={[0, 0.05, -0.54]} s={[0.05, 0.3, 0.08]} m={M.black} cast={false} />
      </group>
    </Part>
  )
}

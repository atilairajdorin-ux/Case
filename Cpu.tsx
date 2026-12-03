import { Part } from '../Part'
import { B } from '../helpers'
import { M } from '../materials'
import { CPU_POS } from '../layout'

/** Ryzen 9 9950X3D with its heat spreader (visible when the cooler is hidden). */
export function Cpu() {
  const [x, y, z] = CPU_POS
  return (
    <Part id="cpu">
      <group position={[x - 0.07, y, z]}>
        {/* PCB substrate */}
        <B p={[0, 0, 0]} s={[0.03, 0.72, 0.72]} m={M.pcb} />
        {/* integrated heat spreader (octopus cutouts) */}
        <B p={[-0.045, 0, 0]} s={[0.06, 0.6, 0.6]} m={M.chrome} />
        <B p={[-0.08, 0, 0]} s={[0.01, 0.46, 0.46]} m={M.silver} cast={false} />
        {[-0.28, 0.28].map((o) => (
          <B key={o} p={[-0.015, o, 0]} s={[0.03, 0.06, 0.34]} m={M.gold} cast={false} />
        ))}
      </group>
    </Part>
  )
}

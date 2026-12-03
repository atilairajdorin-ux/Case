import { Part } from '../Part'
import { B } from '../helpers'
import { M, rgb } from '../materials'
import { BOARD, BX, CPU_POS } from '../layout'

export function Motherboard() {
  const cy = (BOARD.y0 + BOARD.y1) / 2
  const cz = (BOARD.z0 + BOARD.z1) / 2
  const h = BOARD.y1 - BOARD.y0
  const d = BOARD.z1 - BOARD.z0

  return (
    <Part id="motherboard">
      {/* PCB */}
      <B p={[BX + 0.01, cy, cz]} s={[0.02, h, d]} m={M.pcb} />

      {/* rear I/O armour */}
      <B p={[BX - 0.3, 4.4, -2.08]} s={[0.6, 1.55, 0.45]} m={M.gun} />
      <B p={[BX - 0.61, 4.4, -2.08]} s={[0.02, 1.2, 0.3]} m={M.black} cast={false} />
      <mesh position={[BX - 0.62, 4.4, -2.08]} material={rgb(6)}>
        <boxGeometry args={[0.01, 1.3, 0.03]} />
      </mesh>
      {/* VRM heatsinks */}
      <B p={[BX - 0.24, 5.06, -1.45]} s={[0.48, 0.3, 1.6]} m={M.gun} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <B key={i} p={[BX - 0.5, 5.06, -2.15 + i * 0.22]} s={[0.04, 0.26, 0.05]} m={M.silver} cast={false} />
      ))}
      <mesh position={[BX - 0.49, 5.06, -1.45]} material={rgb(7)}>
        <boxGeometry args={[0.01, 0.02, 1.4]} />
      </mesh>

      {/* CPU socket frame (AM5) */}
      <B p={[CPU_POS[0] - 0.03, CPU_POS[1], CPU_POS[2]]} s={[0.06, 0.95, 0.95]} m={M.silver} />

      {/* DIMM slots */}
      {[-0.56, -0.47, -0.38, -0.29].map((z, i) => (
        <B key={i} p={[BX - 0.04, 4.2, z]} s={[0.08, 1.4, 0.07]} m={M.black} cast={false} />
      ))}

      {/* PCIe slots (x16 armoured) */}
      <B p={[BX - 0.05, 3.0, -1.6]} s={[0.1, 0.12, 0.95]} m={M.silver} />
      <B p={[BX - 0.05, 2.55, -1.6]} s={[0.1, 0.12, 0.65]} m={M.black} />
      <B p={[BX - 0.05, 2.1, -1.6]} s={[0.1, 0.12, 0.95]} m={M.silver} />

      {/* chipset heatsink + dashboard screen */}
      <B p={[BX - 0.16, 2.2, 0.08]} s={[0.32, 0.5, 1.2]} m={M.gun} />
      <B p={[BX - 0.33, 2.2, 0.08]} s={[0.02, 0.38, 1.0]} m={M.screenDark} />
      <mesh position={[BX - 0.345, 2.2, 0.08]} material={rgb(3)}>
        <boxGeometry args={[0.005, 0.32, 0.9]} />
      </mesh>

      {/* connectors: 24-pin, EPS ×2, SATA ×4, USB headers */}
      <B p={[BX - 0.07, 3.55, 0.67]} s={[0.14, 1.2, 0.08]} m={M.black} />
      <B p={[BX - 0.07, 5.1, -2.2]} s={[0.14, 0.11, 0.35]} m={M.black} cast={false} />
      <B p={[BX - 0.07, 5.1, -1.8]} s={[0.14, 0.11, 0.35]} m={M.black} cast={false} />
      {[0, 1, 2, 3].map((i) => (
        <B key={i} p={[BX - 0.05, 2.85 + i * 0.08, 0.64]} s={[0.1, 0.06, 0.1]} m={M.gun} cast={false} />
      ))}

      {/* edge RGB */}
      <mesh position={[BX - 0.02, 3.55, 0.735]} material={rgb(1)}>
        <boxGeometry args={[0.02, 3.2, 0.025]} />
      </mesh>
      <mesh position={[BX - 0.02, 1.93, -0.775]} material={rgb(2)}>
        <boxGeometry args={[0.02, 0.025, 2.95]} />
      </mesh>
    </Part>
  )
}

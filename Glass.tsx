import { Part } from '../Part'
import { B } from '../helpers'
import { M, rgb } from '../materials'
import { noRaycast } from '../anim'

const W = 2.9
const H = 6.2
const D = 5.4

/** Tempered glass side panel. The pane itself is click-through; its metal border is selectable. */
export function Glass() {
  const x = -W / 2 - 0.07
  return (
    <Part id="glass">
      <mesh position={[x, H / 2, 0]} material={M.glassPane} raycast={noRaycast} renderOrder={5}>
        <boxGeometry args={[0.03, H - 0.3, D - 0.35]} />
      </mesh>
      {/* border frame */}
      <B p={[x, 0.17, 0]} s={[0.05, 0.08, D - 0.2]} m={M.chrome} cast={false} />
      <B p={[x, H - 0.17, 0]} s={[0.05, 0.08, D - 0.2]} m={M.chrome} cast={false} />
      <B p={[x, H / 2, D / 2 - 0.1]} s={[0.05, H - 0.2, 0.08]} m={M.chrome} cast={false} />
      <B p={[x, H / 2, -D / 2 + 0.1]} s={[0.05, H - 0.2, 0.08]} m={M.chrome} cast={false} />
      {/* thumbscrews */}
      {[
        [0.25, 0.25],
        [0.25, -0.25],
        [H - 0.25, 0.25],
        [H - 0.25, -0.25],
      ].map(([y, zz], i) => (
        <mesh key={i} position={[x - 0.03, y, (zz > 0 ? 1 : -1) * (D / 2 - 0.1) * 0.995]} rotation={[0, 0, Math.PI / 2]} material={M.silver}>
          <cylinderGeometry args={[0.06, 0.06, 0.04, 16]} />
        </mesh>
      ))}
      {/* subtle glass edge glow */}
      <mesh position={[x - 0.02, H - 0.1, 0]} material={rgb(5)} raycast={noRaycast}>
        <boxGeometry args={[0.01, 0.02, D - 0.5]} />
      </mesh>
    </Part>
  )
}

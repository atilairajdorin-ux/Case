import { useMemo } from 'react'
import * as THREE from 'three'
import { Part } from '../Part'
import { B, Instanced, grid } from '../helpers'
import { M, rgb } from '../materials'
import { noRaycast } from '../anim'

// Interior volume: x -1.45..1.45, y 0..6.2, z -2.7..2.7  (1 unit = 10 cm). Front faces +Z, glass at -X.
const W = 2.9
const H = 6.2
const D = 5.4

function Logo() {
  // Angular ROG-style slashes (original shapes)
  const shape = useMemo(() => {
    const s = new THREE.Shape()
    s.moveTo(0, 0)
    s.lineTo(0.9, 0)
    s.lineTo(1.15, 0.16)
    s.lineTo(0.25, 0.16)
    s.closePath()
    return s
  }, [])
  const geo = useMemo(() => new THREE.ExtrudeGeometry(shape, { depth: 0.02, bevelEnabled: false }), [shape])
  return (
    <group>
      {[0, 1, 2].map((i) => (
        <mesh key={i} geometry={geo} material={rgb(i + 1)} position={[0, i * 0.26, 0]} scale={[1 - i * 0.18, 1, 1]} raycast={noRaycast} />
      ))}
    </group>
  )
}

export function Chassis() {
  const topSlots = useMemo(() => grid('xz', H + 0.08, -1.15, 1.15, 7, -2.45, 2.45, 22), [])
  const frontSlots = useMemo(() => grid('xy', D / 2 + 0.07, -1.2, 1.2, 9, 0.35, 5.9, 20), [])
  const rearVents = useMemo(() => grid('xy', -D / 2 - 0.056, -0.9, 0.9, 4, 0.2, 0.9, 1), [])

  return (
    <Part id="case">
      {/* base plate + feet */}
      <B p={[0, 0.06, 0]} s={[W + 0.1, 0.12, D + 0.1]} m={M.white} />
      {[
        [-1.2, -2.3],
        [1.2, -2.3],
        [-1.2, 2.3],
        [1.2, 2.3],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, -0.06, z]} material={M.rubber} castShadow>
          <cylinderGeometry args={[0.2, 0.22, 0.12, 20]} />
        </mesh>
      ))}

      {/* motherboard tray wall (+X) */}
      <B p={[W / 2 + 0.02, H / 2, 0]} s={[0.06, H, D]} m={M.whiteSoft} />
      <B p={[W / 2 + 0.056, 3.7, 0.95]} s={[0.01, 2.2, 0.35]} m={M.black} cast={false} />
      <B p={[W / 2 + 0.056, 5.55, -1.0]} s={[0.01, 0.45, 1.6]} m={M.black} cast={false} />
      <B p={[W / 2 + 0.056, 2.3, 0.4]} s={[0.01, 0.5, 0.9]} m={M.black} cast={false} />

      {/* rear panel with slot covers + vents */}
      <B p={[0, H / 2, -D / 2 - 0.02]} s={[W, H, 0.06]} m={M.white} />
      <Instanced positions={rearVents} size={[0.35, 0.07, 0.02]} material={M.black} />
      {Array.from({ length: 7 }).map((_, i) => (
        <B key={i} p={[0.1, 2.15 + i * 0.2, -D / 2 - 0.05]} s={[2.1, 0.15, 0.03]} m={M.gun} cast={false} />
      ))}
      {/* rear I/O opening */}
      <B p={[0.9, 4.65, -D / 2 - 0.05]} s={[0.9, 1.35, 0.03]} m={M.black} cast={false} />

      {/* top panel: white frame + ventilated mesh */}
      <B p={[0, H + 0.03, 0]} s={[W, 0.06, D]} m={M.white} />
      <B p={[0, H + 0.065, 0]} s={[W - 0.5, 0.01, D - 0.5]} m={M.matte} cast={false} />
      <Instanced positions={topSlots} size={[0.15, 0.012, 0.1]} material={M.black} />

      {/* front panel: white frame + ventilated mesh */}
      <B p={[0, H / 2, D / 2 + 0.02]} s={[W, H, 0.06]} m={M.white} />
      <B p={[0, H / 2, D / 2 + 0.056]} s={[W - 0.4, H - 0.4, 0.012]} m={M.matte} cast={false} />
      <Instanced positions={frontSlots} size={[0.1, 0.18, 0.012]} material={M.black} />

      {/* glass-side frame: corner pillars + rails (clickable border of the glass) */}
      {[
        [-D / 2 + 0.03, 0],
        [D / 2 - 0.03, 0],
      ].map(([z], i) => (
        <B key={i} p={[-W / 2 - 0.02, H / 2, z]} s={[0.06, H, 0.12]} m={M.white} />
      ))}
      <B p={[-W / 2 - 0.02, 0.15, 0]} s={[0.06, 0.3, D]} m={M.white} />
      <B p={[-W / 2 - 0.02, H - 0.1, 0]} s={[0.06, 0.2, D]} m={M.white} />

      {/* PSU shroud deck + window */}
      <B p={[0, 1.33, -0.3]} s={[W - 0.1, 0.06, D - 1.5]} m={M.white} />
      <B p={[0, 1.34, 1.9]} s={[W - 0.1, 0.05, 0.9]} m={M.whiteSoft} />
      {/* basement side wall with a smoked PSU window */}
      <B p={[-W / 2 + 0.02, 0.68, 1.3]} s={[0.05, 1.2, 2.4]} m={M.whiteSoft} />
      <B p={[-W / 2 + 0.02, 0.68, -2.5]} s={[0.05, 1.2, 0.4]} m={M.whiteSoft} />
      <B p={[-W / 2 + 0.02, 1.22, -1.1]} s={[0.05, 0.14, 2.4]} m={M.whiteSoft} />
      <B p={[-W / 2 + 0.02, 0.16, -1.1]} s={[0.05, 0.08, 2.4]} m={M.whiteSoft} />
      <mesh position={[-W / 2 + 0.02, 0.68, -1.1]} material={M.smoke} raycast={noRaycast} renderOrder={4}>
        <boxGeometry args={[0.02, 0.98, 2.4]} />
      </mesh>
      {/* shroud accent slashes */}
      <group position={[-W / 2 - 0.03, 0.42, 0.9]} rotation={[0, -Math.PI / 2, 0]}>
        <Logo />
      </group>
      {/* shroud RGB strip */}
      <mesh position={[-W / 2 + 0.03, 1.4, 1.0]} material={rgb(2)}>
        <boxGeometry args={[0.02, 0.03, 3.2]} />
      </mesh>

      {/* top-front I/O */}
      <B p={[0, H + 0.08, D / 2 - 0.28]} s={[1.4, 0.05, 0.3]} m={M.gun} />
      <mesh position={[0.45, H + 0.115, D / 2 - 0.28]} material={rgb(4)}>
        <cylinderGeometry args={[0.07, 0.07, 0.012, 24]} />
      </mesh>
      {[-0.1, -0.3, -0.5].map((x, i) => (
        <B key={i} p={[x, H + 0.11, D / 2 - 0.28]} s={[0.12, 0.012, 0.05]} m={M.black} cast={false} />
      ))}

      {/* top-mounted radiator frame rails */}
      <B p={[-1.3, H - 0.55, -0.1]} s={[0.1, 0.05, 4.2]} m={M.whiteSoft} />
      <B p={[1.3, H - 0.55, -0.1]} s={[0.1, 0.05, 4.2]} m={M.whiteSoft} />

      {/* front fan bracket */}
      <B p={[-1.3, 3.5, D / 2 - 0.2]} s={[0.1, 4.0, 0.05]} m={M.whiteSoft} />
      <B p={[1.3, 3.5, D / 2 - 0.2]} s={[0.1, 4.0, 0.05]} m={M.whiteSoft} />

      {/* front vertical ROG slash accent */}
      <group position={[-1.1, 5.3, D / 2 + 0.07]}>
        <Logo />
      </group>
    </Part>
  )
}

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useStore } from '../store'
import { rgbMats, RGB_SLOTS } from './materials'
import { anim } from './anim'

const c = new THREE.Color()
const hsl = { h: 0, s: 0, l: 0 }
const OFF = new THREE.Color('#050507')
const slotCols = Array.from({ length: RGB_SLOTS }, () => new THREE.Color())

/** Drives all RGB materials + RGB point lights + explode easing. */
export function RGBDriver() {
  const l1 = useRef<THREE.PointLight>(null)
  const l2 = useRef<THREE.PointLight>(null)
  const l3 = useRef<THREE.PointLight>(null)

  useFrame((state, dt) => {
    const s = useStore.getState()
    const t = state.clock.elapsedTime

    // explode easing
    const target = s.exploded ? 1 : 0
    anim.explode += (target - anim.explode) * (1 - Math.exp(-dt * 3.2))
    if (Math.abs(anim.explode - target) < 0.0005) anim.explode = target

    const base = new THREE.Color(s.rgbColor)
    base.getHSL(hsl)

    for (let i = 0; i < RGB_SLOTS; i++) {
      if (!s.rgbOn) {
        rgbMats[i].color.copy(OFF)
        slotCols[i].set('#000000')
        continue
      }
      switch (s.rgbMode) {
        case 'rainbow':
          c.setHSL((t * 0.08 + i / RGB_SLOTS) % 1, 1, 0.55)
          break
        case 'breath':
          c.copy(base).multiplyScalar(0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * 1.8)))
          break
        case 'wave':
          c.setHSL((hsl.h + 0.18 * Math.sin(t * 1.2 + i * 0.8) + 1) % 1, Math.max(hsl.s, 0.6), 0.55)
          break
        default:
          c.copy(base)
      }
      slotCols[i].copy(c)
      rgbMats[i].color.copy(c).multiplyScalar(s.bloom ? 6 : 1.1)
    }

    const lights = [l1.current, l2.current, l3.current]
    lights.forEach((l, i) => {
      if (!l) return
      if (!s.rgbOn) {
        l.intensity = 0
        return
      }
      l.color.copy(slotCols[(i * 3) % RGB_SLOTS])
      l.intensity = 9
    })
  })

  return (
    <group>
      <pointLight ref={l1} position={[0, 3.5, 1.6]} distance={7} decay={2} />
      <pointLight ref={l2} position={[-0.4, 2.6, -0.8]} distance={6} decay={2} />
      <pointLight ref={l3} position={[0, 5.4, 0.2]} distance={6} decay={2} />
    </group>
  )
}

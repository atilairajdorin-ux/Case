import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { useStore } from '../store'

const ease = (t: number) => 1 - Math.pow(1 - t, 3)

/** OrbitControls + animated camera flights driven by the store's cameraCmd. */
export function CameraRig() {
  const controls = useRef<any>(null)
  const camera = useThree((s) => s.camera)
  const size = useThree((s) => s.size)
  const fly = useRef({ t: 1, fromP: new THREE.Vector3(), toP: new THREE.Vector3(), fromT: new THREE.Vector3(), toT: new THREE.Vector3() })
  const nonce = useStore((s) => s.cameraCmd.nonce)
  const autoRotate = useStore((s) => s.autoRotate)

  useEffect(() => {
    const c = controls.current
    if (!c) return
    const cmd = useStore.getState().cameraCmd
    // pull the camera back on narrow (portrait) screens so the whole PC stays in frame
    const aspect = size.width / size.height
    const k = aspect < 1.1 ? 1 + (1.1 / aspect - 1) * 0.75 : 1
    const target = new THREE.Vector3(...cmd.target)
    const pos = new THREE.Vector3(...cmd.pos)
    const dir = pos.clone().sub(target).multiplyScalar(k)
    const f = fly.current
    f.fromP.copy(camera.position)
    f.fromT.copy(c.target)
    f.toP.copy(target).add(dir)
    f.toT.copy(target)
    f.t = nonce === 0 ? 1 : 0
    if (nonce === 0) {
      camera.position.copy(f.toP)
      c.target.copy(f.toT)
      c.update()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nonce])

  useFrame((_, dt) => {
    const c = controls.current
    const f = fly.current
    if (!c || f.t >= 1) return
    f.t = Math.min(1, f.t + dt / 1.1)
    const e = ease(f.t)
    camera.position.lerpVectors(f.fromP, f.toP, e)
    c.target.lerpVectors(f.fromT, f.toT, e)
    c.update()
  })

  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enableDamping
      dampingFactor={0.08}
      enablePan
      enableZoom
      screenSpacePanning
      minDistance={2.5}
      maxDistance={42}
      autoRotate={autoRotate}
      autoRotateSpeed={0.9}
      onStart={() => {
        fly.current.t = 1
      }}
    />
  )
}

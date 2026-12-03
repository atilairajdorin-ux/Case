import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { byId } from '../data/hardware'
import { useStore } from '../store'
import { noRaycast } from './anim'

const box = new THREE.Box3()
const tmp = new THREE.Box3()
const size = new THREE.Vector3()
const center = new THREE.Vector3()

/** Animated glowing bounding box around every object tagged with the component id. */
function Box({ id, strong }: { id: string; strong: boolean }) {
  const scene = useThree((s) => s.scene)
  const group = useRef<THREE.Group>(null)
  const lineMat = useRef<THREE.LineBasicMaterial>(null)
  const fillMat = useRef<THREE.MeshBasicMaterial>(null)
  const frame = useRef(0)
  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), [])
  const color = byId(id).accent

  useFrame((state) => {
    const g = group.current
    if (!g) return
    frame.current++
    if (frame.current % 2 === 0) return
    box.makeEmpty()
    scene.traverse((o) => {
      if (o.userData && o.userData.cid === id) {
        if (!o.visible) return
        tmp.setFromObject(o)
        if (!tmp.isEmpty()) box.union(tmp)
      }
    })
    if (box.isEmpty()) {
      g.visible = false
      return
    }
    g.visible = true
    box.getSize(size)
    box.getCenter(center)
    g.position.copy(center)
    g.scale.set(size.x + 0.06, size.y + 0.06, size.z + 0.06)
    const pulse = 0.65 + 0.35 * Math.sin(state.clock.elapsedTime * 4)
    if (lineMat.current) lineMat.current.opacity = strong ? pulse : 0.45
    if (fillMat.current) fillMat.current.opacity = strong ? 0.07 + 0.03 * pulse : 0.03
  })

  return (
    <group ref={group} visible={false}>
      <lineSegments geometry={edges} raycast={noRaycast} renderOrder={20}>
        <lineBasicMaterial ref={lineMat} color={color} transparent depthTest={false} toneMapped={false} />
      </lineSegments>
      <mesh raycast={noRaycast} renderOrder={19}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial ref={fillMat} color={color} transparent depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  )
}

export function SelectionBoxes() {
  const selected = useStore((s) => s.selected)
  const hovered = useStore((s) => s.hovered)
  return (
    <>
      {selected && <Box key={'s' + selected} id={selected} strong />}
      {hovered && hovered !== selected && <Box key={'h' + hovered} id={hovered} strong={false} />}
    </>
  )
}

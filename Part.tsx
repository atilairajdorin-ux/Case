import { ReactNode, useRef } from 'react'
import { ThreeEvent, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { byId, Vec3 } from '../data/hardware'
import { useStore } from '../store'
import { anim } from './anim'

interface Props {
  id: string
  /** unique object name (defaults to id) */
  name?: string
  /** exploded-view offset override */
  offset?: Vec3
  children: ReactNode
}

/** A selectable, explodable, toggleable hardware component. */
export function Part({ id, name, offset, children }: Props) {
  const ref = useRef<THREE.Group>(null)
  const off = offset ?? byId(id).explode

  useFrame(() => {
    const g = ref.current
    if (!g) return
    g.visible = useStore.getState().visible[id]
    const e = anim.explode
    const k = e * e * (3 - 2 * e)
    g.position.set(off[0] * k, off[1] * k, off[2] * k)
  })

  const onClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation()
    useStore.getState().select(id)
  }
  const onOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    useStore.getState().hover(id)
    document.body.style.cursor = 'pointer'
  }
  const onOut = () => {
    useStore.getState().hover(null)
    document.body.style.cursor = ''
  }

  return (
    <group
      ref={ref}
      name={name ?? id}
      userData={{ cid: id }}
      onClick={onClick}
      onPointerOver={onOver}
      onPointerOut={onOut}
    >
      {children}
    </group>
  )
}

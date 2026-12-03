import { useLayoutEffect, useRef } from 'react'
import * as THREE from 'three'
import { Vec3 } from '../data/hardware'

/** Simple box mesh. */
export function B({
  p = [0, 0, 0],
  s,
  m,
  r,
  cast = true,
}: {
  p?: Vec3
  s: Vec3
  m: THREE.Material
  r?: Vec3
  cast?: boolean
}) {
  return (
    <mesh position={p} rotation={r} material={m} castShadow={cast} receiveShadow>
      <boxGeometry args={s} />
    </mesh>
  )
}

/** Many identical boxes in one draw call. */
export function Instanced({
  positions,
  size,
  material,
}: {
  positions: Vec3[]
  size: Vec3
  material: THREE.Material
}) {
  const ref = useRef<THREE.InstancedMesh>(null)
  useLayoutEffect(() => {
    const mesh = ref.current
    if (!mesh) return
    const m = new THREE.Matrix4()
    positions.forEach((p, i) => {
      m.makeTranslation(p[0], p[1], p[2])
      mesh.setMatrixAt(i, m)
    })
    mesh.instanceMatrix.needsUpdate = true
    mesh.computeBoundingBox()
    mesh.computeBoundingSphere()
  }, [positions])
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, positions.length]} material={material}>
      <boxGeometry args={size} />
    </instancedMesh>
  )
}

/** Grid of positions on a plane. axes: which two axes vary; fixed = value on third. */
export function grid(
  plane: 'xy' | 'xz' | 'yz',
  fixed: number,
  a0: number,
  a1: number,
  na: number,
  b0: number,
  b1: number,
  nb: number,
): Vec3[] {
  const out: Vec3[] = []
  for (let i = 0; i < na; i++) {
    for (let j = 0; j < nb; j++) {
      const a = na === 1 ? a0 : a0 + ((a1 - a0) * i) / (na - 1)
      const b = nb === 1 ? b0 : b0 + ((b1 - b0) * j) / (nb - 1)
      if (plane === 'xy') out.push([a, b, fixed])
      else if (plane === 'xz') out.push([a, fixed, b])
      else out.push([fixed, a, b])
    }
  }
  return out
}

/** Tube along a Catmull-Rom path. */
export function Cable({
  points,
  radius = 0.035,
  material,
}: {
  points: Vec3[]
  radius?: number
  material: THREE.Material
}) {
  const geo = new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', 0.4),
    64,
    radius,
    8,
    false,
  )
  return <mesh geometry={geo} material={material} castShadow />
}

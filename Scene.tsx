import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows } from '@react-three/drei'
import { Bloom, EffectComposer, ToneMapping } from '@react-three/postprocessing'
import { ToneMappingMode } from 'postprocessing'
import * as THREE from 'three'
import { useStore } from '../store'
import { Lights } from './Lights'
import { CameraRig } from './CameraRig'
import { RGBDriver } from './RGBDriver'
import { SelectionBoxes } from './SelectionBox'
import { Chassis } from './parts/Chassis'
import { Glass } from './parts/Glass'
import { Motherboard } from './parts/Motherboard'
import { Cpu } from './parts/Cpu'
import { Cooler } from './parts/Cooler'
import { Ram } from './parts/Ram'
import { Gpu } from './parts/Gpu'
import { Nvme, Sata } from './parts/Storage'
import { Psu } from './parts/Psu'
import { CaseFans } from './parts/CaseFans'
import { Cables } from './parts/Cables'

function World() {
  const bloom = useStore((s) => s.bloom)
  return (
    <>
      <Lights />
      <RGBDriver />
      <CameraRig />
      <group>
        <Chassis />
        <Glass />
        <Motherboard />
        <Cpu />
        <Cooler />
        <Ram />
        <Gpu />
        <Nvme />
        <Sata />
        <Psu />
        <CaseFans />
        <Cables />
        <SelectionBoxes />
      </group>
      <ContactShadows position={[0, -0.13, 0]} opacity={0.65} scale={26} blur={2.6} far={7} resolution={512} color="#000000" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.14, 0]} receiveShadow>
        <circleGeometry args={[14, 64]} />
        <meshStandardMaterial color="#0c0d14" roughness={0.35} metalness={0.7} transparent opacity={0.9} />
      </mesh>
      {bloom && (
        <EffectComposer multisampling={0}>
          <Bloom intensity={0.85} luminanceThreshold={1} luminanceSmoothing={0.15} mipmapBlur />
          <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
        </EffectComposer>
      )}
    </>
  )
}

export function Scene() {
  const select = useStore((s) => s.select)
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ fov: 32, near: 0.1, far: 200, position: [-10, 5.5, 12.5] }}
      gl={{ antialias: true, powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
      onPointerMissed={() => select(null)}
    >
      <Suspense fallback={null}>
        <World />
      </Suspense>
    </Canvas>
  )
}
